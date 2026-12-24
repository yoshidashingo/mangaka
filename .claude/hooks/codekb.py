#!/usr/bin/env python3
"""Claude Code が git commit を実行する前後に、CodeKB を確認する。

PreToolUse:  文書の候補があれば codekb check で検査し、不合格ならコミットを止める。
PostToolUse: 保存済みの文書が最新かを codekb status で確かめ、結果を知らせる。

対象は Bash のコマンドに直接書かれた git commit(cd、git -C、env などの前置き、
別名を含む)。bash -c の中やスクリプトの中で行うコミットは読み取らない。
コマンド全体が失敗すると、PostToolUse は呼ばれない。
"""

import json
import os
import re
import shlex
import subprocess
import sys
import tempfile
import time
from pathlib import Path

CANDIDATE = ".dark-factory/codekb-candidate.json"
CACHE = "plugins/cache/dark-factory/factory"
HEREDOC = re.compile(r"(?<!<)(<<-?\s*(['\"]?)(\w+)\2[^\n]*)\n(?:.*?\n)??[ \t]*\3[ \t]*(?=\n|$)", re.S)
DEADLINE = time.monotonic() + 45  # settings.json の timeout(60秒)より前に、結果を返す。
SEPARATORS = ";&|()\n"
KEYWORDS = {"if", "then", "elif", "else", "while", "until", "do", "!", "{"}
WRAPPERS = {"env", "sudo", "command", "exec", "nohup", "time"}
WRAPPER_VALUE_OPTIONS = {"-u", "-g", "--user", "--group", "--unset"}
WRAPPER_DIRECTORY_OPTIONS = {"env": {"-C", "--chdir"}, "sudo": {"-D", "--chdir"}}
GIT_ENVIRONMENT = {"GIT_DIR": "--git-dir", "GIT_WORK_TREE": "--work-tree"}
GIT_VALUE_OPTIONS = {"-C", "-c", "--git-dir", "--work-tree", "--namespace", "--exec-path", "--config-env"}
GIT_LOCATION_OPTIONS = {"-C", "--git-dir", "--work-tree"}


def simple_commands(command):
    """コマンド行を (語の並び, 直後の区切り) に分ける。引用符の中とコメントは区切らない。"""
    command = HEREDOC.sub(r"\1", command.replace("\\\n", " ")) + "\n"
    start, quote, position, word_start = 0, "", 0, True
    while position < len(command):
        character = command[position]
        at_word_start, word_start = word_start, not quote and character in " \t" + SEPARATORS
        if character == "\\" and quote != "'":
            position += 1
        elif quote:
            quote = "" if character == quote else quote
        elif character in "'\"":
            quote = character
        elif character == "#" and at_word_start:
            end = command.index("\n", position)
            command = command[:position] + command[end:]
            continue
        elif character in SEPARATORS:
            try:
                yield shlex.split(command[start:position]), character
            except ValueError:
                yield [], character
            start = position + 1
        position += 1


def strip_prefix(words, cwd):
    """代入、予約語、env や sudo などの前置きを除き、(語, 作業場所, git の場所) を返す。"""
    words, wrapper, location = list(words), None, []
    while words:
        name, equals, value = words[0].partition("=")
        if wrapper and name.startswith("-"):
            if wrapper == "command" and set(name) & set("vV"):
                return [], cwd, []  # 場所を調べるだけで、実行しない。
            del words[0]
            if name in WRAPPER_DIRECTORY_OPTIONS.get(wrapper, ()):
                cwd = move(cwd, value if equals else words.pop(0) if words else "") or None
            elif wrapper == "env" and name in {"-", "-i", "--ignore-environment"}:
                location = []
            elif name in WRAPPER_VALUE_OPTIONS:
                value = value if equals else words.pop(0) if words else ""
                if wrapper == "env" and value in GIT_ENVIRONMENT:
                    location = [o for o in location if not o.startswith(GIT_ENVIRONMENT[value] + "=")]
        elif equals and name.isidentifier():
            if name in GIT_ENVIRONMENT:
                location.append(f"{GIT_ENVIRONMENT[name]}={expand(value)}")
            del words[0]
        elif words[0] in KEYWORDS:
            del words[0]
        elif os.path.basename(words[0]) in WRAPPERS:
            wrapper = os.path.basename(words.pop(0))
        else:
            break
    return words, cwd, location


def expand(path):
    return os.path.expanduser(os.path.expandvars(path))


def move(cwd, target):
    """cd の移動先を返す。存在しなければ False、値が分からなければ None にする。"""
    target = expand(target)
    if "$" in target or "`" in target or (cwd is None and not os.path.isabs(target)):
        return None
    moved = os.path.normpath(os.path.join(cwd or "/", target))
    return os.path.isdir(moved) and moved


def git(cwd, *arguments):
    timeout = max(0.1, min(10, DEADLINE - time.monotonic()))
    try:
        return subprocess.run(["git", *arguments], cwd=cwd, capture_output=True, text=True, timeout=timeout)
    except (OSError, subprocess.TimeoutExpired):
        return None


def commit_location(words, cwd, location):
    """git commit なら、コミット先を決める git のオプションを返す。違えば None。"""
    if not words or os.path.basename(words[0]) != "git":
        return None
    location, aliases, rest = list(location), {}, words[1:]
    while rest and rest[0].startswith("-"):
        name, equals, value = rest.pop(0).partition("=")
        if name in GIT_VALUE_OPTIONS and not equals:
            if name == "--exec-path" or not rest:
                continue
            value = rest.pop(0)
        if name in GIT_LOCATION_OPTIONS:
            location += [name, expand(value)] if name == "-C" else [f"{name}={expand(value)}"]
        elif name == "-c" and value.lower().startswith("alias."):
            key, _, body = value.partition("=")
            aliases[key.lower()] = body
        elif name == "--config-env" and value.lower().startswith("alias."):
            aliases[value.partition("=")[0].lower()] = "commit"  # 値を読めないため、コミットとみなす。
    if not rest:
        return None
    if rest[0] != "commit":
        key = f"alias.{rest[0].lower()}"
        if key not in aliases:
            found = git(cwd, *location, "config", "--get", key)
            aliases[key] = found.stdout if found and found.returncode == 0 else ""
        try:
            body = shlex.split(aliases[key])
        except ValueError:
            body = []
        if body[:1] != ["commit"]:
            return None
        commands = git(cwd, "--list-cmds=builtins,main")
        if commands and rest[0] in commands.stdout.split():
            return None  # git は、既存のコマンドと同じ名前の別名を無視する。
    return location


def commit_roots(command, cwd):
    """コミット先のリポジトリを順に返す。特定できないものは None にする。"""
    roots, outer, previous = [], [], None
    for words, separator in simple_commands(command):
        words, place, location = strip_prefix(words, cwd)
        if words and words[0] in {"cd", "pushd"}:
            target = next((w for w in words[1:] if w == "-" or not w.startswith("-")), "~")
            moved = previous if target == "-" else move(cwd, target)
            if moved is not False:  # 失敗した cd は、今の場所も直前の場所も変えない。
                cwd, previous = moved, cwd
        else:
            location = commit_location(words, place, location)
            if location is not None:
                top = git(place, *location, "rev-parse", "--show-toplevel") if place else None
                root = Path(top.stdout.rstrip("\n")) if top and top.returncode == 0 else None
                if root not in roots:
                    roots.append(root)
        if separator == "(":
            outer.append((cwd, previous))
        elif separator == ")" and outer:
            cwd, previous = outer.pop()
    return roots


def starting_directory(event, before):
    """コマンドを始めた場所を返す。実行後の cwd は cd の後の場所なので、実行前に控えておく。"""
    cwd = event.get("cwd") or os.getcwd()
    # 控えがなく、コマンドが場所を変えるなら、始めた場所は分からない。
    moves = re.search(r"\b(?:cd|pushd)\b", event["tool_input"]["command"])
    fallback = None if moves and not before else cwd
    identifier = re.sub(r"[^\w-]", "", str(event.get("tool_use_id") or ""))
    if not identifier:
        return fallback
    note =Path(tempfile.gettempdir()) / f"codekb-hook-{os.getuid()}-{identifier}"
    try:
        if before:
            with open(os.open(note, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w") as stream:
                stream.write(cwd)
        elif note.lstat().st_uid == os.getuid() and not note.is_symlink():
            fallback = note.read_text()
            note.unlink()
    except OSError:
        pass
    return fallback


def find_factory():
    """FACTORY_BIN を優先し、なければインストール済みの最新版を返す。"""
    configured = os.environ.get("FACTORY_BIN")
    if configured:
        return configured if os.path.isfile(configured) else None
    home = Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex")
    found = [p for p in (home / CACHE).glob("*/bin/factory") if p.is_file()]
    version = lambda p: [int(n) for n in re.findall(r"\d+", p.parts[-3])]
    return str(max(found, key=version)) if found else None


def codekb(factory, command, root, stdin=None):
    """終了コードと出力を返す。起動できない場合と時間切れでは、終了コードを None にする。"""
    launcher = [factory] if os.access(factory, os.X_OK) else [sys.executable, factory]
    try:
        result = subprocess.run(
            [*launcher, "codekb", command, "--repo", str(root)],
            stdin=stdin or subprocess.DEVNULL, capture_output=True, text=True,
            timeout=max(0.1, DEADLINE - time.monotonic()),
        )
    except (OSError, subprocess.TimeoutExpired) as error:
        return None, "", f"Factoryを実行できませんでした: {error}"
    return result.returncode, result.stdout, result.stderr


def before_commit(factory, root):
    candidate = root / CANDIDATE
    if not candidate.is_file():
        return None
    if not factory:
        return {"systemMessage": "CodeKB: Factoryが見つからないため、候補を検査していません。FACTORY_BINを設定してください。"}
    try:
        with candidate.open() as stdin:
            code, stdout, stderr = codekb(factory, "check", root, stdin)
    except OSError as error:
        code, stdout, stderr = None, "", f"候補を読めませんでした: {error}"
    if code == 0:
        return {"systemMessage": "CodeKB: 候補は検査に合格しました。"}
    problem = "候補を検査できなかった" if code is None else "候補が検査に不合格の"
    return {"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "deny",
        "permissionDecisionReason": f"CodeKBの{problem}ため、コミットを止めました。対象: {candidate}\n{(stderr or stdout).strip()}",
    }}


def after_commit(factory, root):
    if not factory:
        return {"systemMessage": "CodeKB: Factoryが見つからないため、文書が最新か確認していません。"}
    _, stdout, stderr = codekb(factory, "status", root)
    try:
        status = json.loads(stdout)["status"]
    except (ValueError, KeyError, TypeError):
        status = None
    message = {
        "current": "CodeKB: 文書は最新です。",
        "stale": "CodeKB: 文書が古くなりました。候補を作り直す必要があります。",
        "missing": "CodeKB: 文書はまだ保存されていません。",
    }.get(status)
    if message is None:
        message = "CodeKB: 文書の状態を確認できません。\n" + (stdout + stderr).strip()
    output = {"systemMessage": message}
    if status != "current":
        output["hookSpecificOutput"] = {"hookEventName": "PostToolUse", "additionalContext": message}
    return output


def main():
    event = json.load(sys.stdin)
    before = event["hook_event_name"] == "PreToolUse"
    command = event.get("tool_input", {}).get("command", "")
    if "git" not in command:
        return
    outputs = []
    for root in commit_roots(command, starting_directory(event, before)):
        if root is None:
            outputs.append({"systemMessage": "CodeKB: コミット先のリポジトリを特定できないため、確認していません。"})
        else:
            outputs.append((before_commit if before else after_commit)(find_factory(), root))
    outputs = [output for output in outputs if output]
    if not outputs:
        return
    # コミット先が複数あるときは、止める判断を優先し、知らせはまとめる。
    merged = dict(next((o for o in outputs if "hookSpecificOutput" in o), {}))
    messages = [o["systemMessage"] for o in outputs if "systemMessage" in o]
    if messages:
        merged["systemMessage"] = "\n".join(messages)
    print(json.dumps(merged, ensure_ascii=False))


if __name__ == "__main__":
    main()
