#!/usr/bin/env python3
"""Claude Code が git commit を実行する前後に、CodeKB を確認する。

PreToolUse:  文書の候補があれば codekb check で検査し、不合格ならコミットを止める。
PostToolUse: 保存済みの文書が最新かを codekb status で確かめ、結果を知らせる。

対象は Bash のコマンドに直接書かれた git commit(cd、git -C、env などの前置き、
別名を含む)。bash -c の中やスクリプトの中で行うコミットは読み取らない。
"""

import json
import os
import re
import shlex
import subprocess
import sys
from pathlib import Path

CANDIDATE = ".dark-factory/codekb-candidate.json"
CACHE = "plugins/cache/dark-factory/factory"
HEREDOC = re.compile(r"(?<!<)(<<-?\s*(['\"]?)(\w+)\2[^\n]*)\n(?:.*?\n)??[ \t]*\3[ \t]*(?=\n|$)", re.S)
ASSIGNMENT = re.compile(r"\w+=")
SEPARATORS = ";&|()\n"
KEYWORDS = {"if", "then", "elif", "else", "while", "until", "do", "!", "{"}
WRAPPERS = {"env", "sudo", "command", "exec", "nohup", "time"}
WRAPPER_VALUE_OPTIONS = {"-u", "-g"}
GIT_VALUE_OPTIONS = {"-C", "-c", "--git-dir", "--work-tree", "--namespace", "--exec-path", "--config-env"}
GIT_LOCATION_OPTIONS = {"-C", "--git-dir", "--work-tree"}


def simple_commands(command):
    """コマンド行を (語の並び, 直後の区切り) に分ける。引用符の中は区切らない。"""
    command = HEREDOC.sub(r"\1", command.replace("\\\n", " "))
    lexer = shlex.shlex(command, posix=True, punctuation_chars=SEPARATORS)
    lexer.whitespace = " \t\r"
    lexer.whitespace_split = True
    lexer.commenters = ""
    words = []
    try:
        for token in lexer:
            if token and not token.strip(SEPARATORS):
                yield words, token
                words = []
            else:
                words.append(token)
    except ValueError:  # 引用符が閉じていない。読めた範囲だけを使う。
        pass
    yield words, ""


def strip_prefix(words):
    """代入、シェルの予約語、env や sudo などの前置きを除く。"""
    words = list(words)
    wrapped = False
    while words:
        if wrapped and words[0] in WRAPPER_VALUE_OPTIONS:
            del words[:2]
        elif words[0] in KEYWORDS or ASSIGNMENT.match(words[0]) or (wrapped and words[0].startswith("-")):
            del words[0]
        elif os.path.basename(words[0]) in WRAPPERS:
            wrapped = True
            del words[0]
        else:
            break
    return words


def expand(path):
    return os.path.expanduser(os.path.expandvars(path))


def git(cwd, *arguments):
    try:
        return subprocess.run(["git", *arguments], cwd=cwd, capture_output=True, text=True, timeout=10)
    except (OSError, subprocess.TimeoutExpired):
        return None


def commit_location(words, cwd):
    """git commit なら、コミット先を決める git のオプションを返す。違えば None。"""
    if not words or os.path.basename(words[0]) != "git":
        return None
    location, rest = [], words[1:]
    while rest and rest[0].startswith("-"):
        name, equals, value = rest.pop(0).partition("=")
        if name in GIT_VALUE_OPTIONS and not equals:
            if name == "--exec-path" or not rest:
                continue
            value = rest.pop(0)
        if name in GIT_LOCATION_OPTIONS:
            location += [name, expand(value)] if name == "-C" else [f"{name}={expand(value)}"]
    if not rest:
        return None
    if rest[0] != "commit":
        alias = git(cwd, *location, "config", "--get", f"alias.{rest[0]}")
        if not alias or alias.returncode != 0 or alias.stdout.split()[:1] != ["commit"]:
            return None
    return location


def commit_roots(command, cwd, finished):
    """コミット先のリポジトリを順に返す。特定できないものは None にする。"""
    roots, outer = [], []
    for words, separator in simple_commands(command):
        words = strip_prefix(words)
        if words and words[0] in {"cd", "pushd"}:
            target = next((w for w in words[1:] if not w.startswith("-")), "~")
            moved = os.path.join(cwd, expand(target))
            # 実行後の cwd は cd が済んだ場所のことがあるため、二重に移動しない。
            if os.path.isdir(moved) or not finished:
                cwd = moved
        else:
            location = commit_location(words, cwd)
            if location is not None:
                top = git(cwd, *location, "rev-parse", "--show-toplevel")
                root = Path(top.stdout.rstrip("\n")) if top and top.returncode == 0 else None
                if root not in roots:
                    roots.append(root)
        for character in separator:
            if character == "(":
                outer.append(cwd)
            elif character == ")" and outer:
                cwd = outer.pop()
    return roots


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
            stdin=stdin or subprocess.DEVNULL, capture_output=True, text=True, timeout=50,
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
    with candidate.open() as stdin:
        code, stdout, stderr = codekb(factory, "check", root, stdin)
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
    outputs = []
    for root in commit_roots(command, event.get("cwd") or os.getcwd(), finished=not before):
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
