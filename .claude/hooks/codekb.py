#!/usr/bin/env python3
"""Claude Code が git commit を実行する前後に、CodeKB を確認する。

PreToolUse:  文書の候補があれば codekb check で検査し、不合格ならコミットを止める。
PostToolUse: 保存済みの文書が最新かを codekb status で確かめ、結果を知らせる。
"""

import json
import os
import re
import subprocess
import sys
from pathlib import Path

CANDIDATE = ".dark-factory/codekb-candidate.json"
CACHE = ".codex/plugins/cache/dark-factory/factory"
GIT_COMMIT = re.compile(
    r"(?:^|[;&|(\n])\s*(?:\w+=\S*\s+)*git"
    r"(?:\s+-[Cc]\s+(?:\"[^\"]*\"|'[^']*'|\S+)|\s+--?[\w-]+(?:=\S+)?)*"
    r"\s+commit(?=$|[\s;&|)])"
)


def find_factory():
    """FACTORY_BIN を優先し、なければインストール済みの最新版を返す。"""
    configured = os.environ.get("FACTORY_BIN")
    if configured:
        return configured if os.access(configured, os.X_OK) else None
    found = [p for p in (Path.home() / CACHE).glob("*/bin/factory") if os.access(p, os.X_OK)]
    version = lambda p: [int(n) for n in re.findall(r"\d+", p.parts[-3])]
    return str(max(found, key=version)) if found else None


def codekb(factory, command, root, stdin=None):
    return subprocess.run(
        [factory, "codekb", command, "--repo", str(root)],
        stdin=stdin or subprocess.DEVNULL, capture_output=True, text=True, timeout=50,
    )


def before_commit(factory, root):
    candidate = root / CANDIDATE
    if not candidate.is_file():
        return None
    if not factory:
        return {"systemMessage": "CodeKB: Factoryが見つからないため、候補を検査していません。FACTORY_BINを設定してください。"}
    with candidate.open() as stdin:
        result = codekb(factory, "check", root, stdin)
    if result.returncode == 0:
        return {"systemMessage": "CodeKB: 候補は検査に合格しました。"}
    detail = (result.stderr or result.stdout).strip()
    return {"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "deny",
        "permissionDecisionReason": f"CodeKBの候補が検査に不合格のため、コミットを止めました。{CANDIDATE} を直してください。\n{detail}",
    }}


def after_commit(factory, root):
    if not factory:
        return {"systemMessage": "CodeKB: Factoryが見つからないため、文書が最新か確認していません。"}
    result = codekb(factory, "status", root)
    try:
        status = json.loads(result.stdout)["status"]
    except (ValueError, KeyError, TypeError):
        status = None
    message = {
        "current": "CodeKB: 文書は最新です。",
        "stale": "CodeKB: 文書が古くなりました。候補を作り直す必要があります。",
        "missing": "CodeKB: 文書はまだ保存されていません。",
    }.get(status)
    if message is None:
        message = "CodeKB: 文書の状態を確認できません。\n" + (result.stdout + result.stderr).strip()
    output = {"systemMessage": message}
    if status != "current":
        output["hookSpecificOutput"] = {"hookEventName": "PostToolUse", "additionalContext": message}
    return output


def main():
    event = json.load(sys.stdin)
    if not GIT_COMMIT.search(event.get("tool_input", {}).get("command", "")):
        return
    top = subprocess.run(
        ["git", "-C", event.get("cwd") or ".", "rev-parse", "--show-toplevel"],
        capture_output=True, text=True,
    )
    if top.returncode != 0:
        return
    handler = before_commit if event["hook_event_name"] == "PreToolUse" else after_commit
    output = handler(find_factory(), Path(top.stdout.rstrip("\n")))
    if output:
        print(json.dumps(output, ensure_ascii=False))


if __name__ == "__main__":
    main()
