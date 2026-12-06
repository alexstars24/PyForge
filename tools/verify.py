#!/usr/bin/env python3
"""Verify every PyForge lesson against the same harness the site runs in the browser.

Checks:
  1. every task/variant solution passes its own tests (and AST constraints)
  2. every predict-output check's marked answer matches the code's real output
  3. every inline runnable snippet runs without an error

Usage (from the project folder):  python3 tools/verify.py
Needs: python3 and node (node only reads the ES-module lesson files).
Exit code 0 when everything passes, 1 otherwise. The printed counts are the
single source for lesson/test numbers; docs should not repeat them.
"""

import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

NODE_DUMP = r"""
import fs from "fs";
import { pathToFileURL } from "url";
const root = process.argv[1];
const { LESSONS } = await import(pathToFileURL(root + "/js/lessons/index.js").href);
const src = fs.readFileSync(root + "/js/py-worker.js", "utf8");
const m = src.match(/const HARNESS_CODE = (`[\s\S]*?\n`);/);
const harness = (0, eval)(m[1]);
process.stdout.write(JSON.stringify({ lessons: LESSONS, harness }));
"""


def load():
    out = subprocess.run(
        ["node", "--input-type=module", "-e", NODE_DUMP, str(ROOT)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


def plain(fragment):
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def main():
    data = load()
    harness_ns = {}
    exec(data["harness"], harness_ns)
    check = harness_ns["pyforge_check"]
    run = harness_ns["pyforge_run"]

    lessons = data["lessons"]
    problems = []
    n_tasks = n_tests = n_predict = n_snippets = 0

    for les in lessons:
        lid = les["id"]
        for kind in ("task", "variant"):
            task = les.get(kind)
            if not task:
                continue
            n_tasks += 1
            n_tests += len(task["tests"])
            spec = {"tests": task["tests"], "astConstraints": task.get("astConstraints", [])}
            res = json.loads(check(task["solution"]["code"], json.dumps(spec)))
            if not res["allPassed"]:
                failed = [r["label"] for r in res["results"] if not r["passed"]]
                problems.append(f"{lid} {kind}: solution fails {failed or res.get('constraintError')}")

        # Check reading rhythm: page word budget and zero consecutive prose-only pages
        pages = [[]]
        for block in les.get("body", []):
            if block["type"] == "break":
                pages.append([])
            else:
                pages[-1].append(block)
        pages = [p for p in pages if p]
        prev_prose_only = False
        for pidx, page in enumerate(pages, 1):
            wc = sum(len(plain(b.get("html", "")).split()) for b in page if b["type"] == "p")
            if wc > 125:
                problems.append(f"{lid} page {pidx}: {wc} words (exceeds 125-word single-page budget)")
            prose_only = all(b["type"] == "p" for b in page)
            if prose_only and prev_prose_only:
                problems.append(f"{lid} pages {pidx - 1}-{pidx}: consecutive prose-only pages")
            prev_prose_only = prose_only

        for i, block in enumerate(les.get("body", [])):
            if block["type"] == "predict":
                n_predict += 1
                if block.get("verify") is False:
                    continue  # conceptual question, or code that relies on an earlier snippet
                res = json.loads(run(block["code"]))
                got = res["stdout"].strip() if res["ok"] else "Error"
                marked = plain(block["options"][block["correctIndex"]])
                # Some questions ask about part of the output (last line, a later state);
                # flag only when the marked answer appears nowhere in the real output.
                if marked != got and marked not in got.splitlines() and not (got == "Error" and "rror" in marked):
                    problems.append(f"{lid} predict #{i}: marked {marked!r}, real output {got!r} (check the question wording)")
            elif block["type"] == "code":
                n_snippets += 1
                res = json.loads(run(block["code"], json.dumps(block.get("inputs", [])), json.dumps(block.get("files"))))
                if not res["ok"]:
                    problems.append(f"{lid} snippet #{i}: {res['error']['type']}: {res['error']['message']}")

    print(f"{len(lessons)} lessons · {n_tasks} tasks · {n_tests} tests · "
          f"{n_predict} predict checks · {n_snippets} snippets")
    if problems:
        print(f"\n{len(problems)} to look at:")
        for line in problems:
            print("  " + line)
        return 1
    print("All checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
