#!/usr/bin/env python3
"""Verify every PyForge lesson against the same harness the site runs in the browser.

Checks:
  1. every task/variant solution passes its own tests (and AST constraints)
  2. every predict-output check's marked answer matches the code's real output
  3. every inline runnable snippet runs without an error
  4. reading rhythm: formula-aware single-page word budget and zero consecutive prose-only pages
  5. style diagnostics: flags overly long sentences (use --all-style to print all, --strict-style to fail)
  6. Step replay and grading regressions, including deliberately incorrect attempts
  7. Stage 1 syntax examples, localized notes and optional hint limits
  8. Practice calls, trace frames, runtime feedback and linked Reference examples

Tests or snippets requiring optional scientific packages (numpy, matplotlib, scipy,
astropy, pandas) that are not installed in the active Python environment are reported
as skipped rather than failed.

Usage (from the project folder):  python3 tools/verify.py [--all-style] [--strict-style]
Needs: python3 and node (node only reads the ES-module lesson files).
Exit code 0 when all runnable checks pass, 1 otherwise. The printed counts are the
single source for lesson/test numbers; docs should not repeat them.
"""

import argparse
import ast
import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

MAX_WORDS_PER_PAGE = 125
MAX_WORDS_PER_SENTENCE = 38
OPTIONAL_PACKAGES = {"numpy", "matplotlib", "scipy", "astropy", "pandas"}

NODE_DUMP = r"""
import fs from "fs";
import { pathToFileURL } from "url";
const root = process.argv[1];
const { LESSONS } = await import(pathToFileURL(root + "/js/lessons/index.js").href);
const { UI_EN } = await import(pathToFileURL(root + "/js/i18n/index.js").href);
const { ROADMAP } = await import(pathToFileURL(root + "/js/roadmap.js").href);
const { REFERENCE_SECTIONS } = await import(pathToFileURL(root + "/js/reference.js").href);
let zhBundle = null;
const zhIndex = root + "/js/i18n/zh/index.js";
if (fs.existsSync(zhIndex)) {
  const mod = await import(pathToFileURL(zhIndex).href);
  zhBundle = mod.ZH_BUNDLE;
}
const src = fs.readFileSync(root + "/js/py-worker.js", "utf8");
const m = src.match(/const HARNESS_CODE = (`[\s\S]*?\n`);/);
const harness = (0, eval)(m[1]);
process.stdout.write(JSON.stringify({ lessons: LESSONS, roadmap: ROADMAP, reference: REFERENCE_SECTIONS, notes: UI_EN.referenceNotes, zhBundle, harness }));
"""

MATH_RE = re.compile(r"\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$[^$\n]+?(?<!\\)\$")
MISSING_MOD_RE = re.compile(r"No module named ['\"]([A-Za-z0-9_]+)")


def load():
    out = subprocess.run(
        ["node", "--input-type=module", "-e", NODE_DUMP, str(ROOT)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


def plain(fragment):
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def prose_for_counting(fragment):
    """Strip HTML and collapse LaTeX math expressions to a single token each."""
    text = plain(fragment)
    return MATH_RE.sub("MATH", text)


def split_sentences(text):
    """Split prose into approximate sentences while ignoring common abbreviations and decimals."""
    protected = re.sub(r"\b(e\.g|i\.e|vs|Dr|Mr|Ms)\.", r"\1<DOT>", text)
    parts = re.split(r"(?<=[.!?])\s+", protected.strip())
    return [p.replace("<DOT>", ".").strip() for p in parts if p.strip()]


def extract_missing_optional_pkg(val):
    if not val:
        return None
    if isinstance(val, dict):
        text = " ".join(str(v) for v in val.values() if v)
    else:
        text = str(val)
    m = MISSING_MOD_RE.search(text)
    if m:
        top = m.group(1).split(".")[0]
        if top in OPTIONAL_PACKAGES:
            return top
    return None


CJK_RE = re.compile(r"[\u4e00-\u9fff]")


def verify_zh_bundle(lessons, roadmap, reference, zh_bundle, problems):
    if not zh_bundle:
        problems.append("i18n/zh: ZH_BUNDLE missing")
        return 0
    zh_rm = zh_bundle.get("roadmap") or {}
    for group in ("stage1", "stage2"):
        for ch in roadmap.get(group, []):
            cid = ch["id"]
            entry = zh_rm.get(cid)
            if not entry or not entry.get("title") or not entry.get("summary"):
                problems.append(f"i18n/zh roadmap: missing title or summary for {cid}")
    zh_ref = zh_bundle.get("reference") or {}
    for sec in reference:
        sid = sec["id"]
        entry = zh_ref.get(sid)
        if not entry or len(entry.get("descs") or []) != len(sec["items"]):
            problems.append(
                f"i18n/zh reference: {sid} expected {len(sec['items'])} descs"
            )

    zh_lessons = zh_bundle.get("lessons") or {}
    checked_lessons = 0
    for les in lessons:
        lid = les["id"]
        zh = zh_lessons.get(lid)
        if not zh:
            problems.append(f"i18n/zh {lid}: missing lesson translation")
            continue
        checked_lessons += 1
        if not zh.get("title") or not CJK_RE.search(zh["title"]):
            problems.append(f"i18n/zh {lid}: title missing or untranslated")

        zh_body = zh.get("body") or {}
        for idx, blk in enumerate(les.get("body", [])):
            btype = blk["type"]
            if btype in ("break", "code"):
                continue
            patch = zh_body.get(str(idx))
            if patch is None:
                problems.append(f"i18n/zh {lid}: missing body[{idx}] ({btype})")
                continue
            if btype == "p":
                if not isinstance(patch, str) or not CJK_RE.search(patch):
                    problems.append(f"i18n/zh {lid}: body[{idx}] prose missing Chinese text")
                elif patch.count("<code>") != patch.count("</code>"):
                    problems.append(f"i18n/zh {lid}: body[{idx}] unbalanced <code> tags")
            elif btype == "syntax":
                if not isinstance(patch, dict) or not patch.get("title") or not CJK_RE.search(patch["title"]):
                    problems.append(f"i18n/zh {lid}: body[{idx}] syntax missing Chinese title")
                else:
                    en_items = blk.get("items") or []
                    zh_items = patch.get("items") or []
                    if len(zh_items) != len(en_items):
                        problems.append(f"i18n/zh {lid}: body[{idx}] syntax items length mismatch")
                    else:
                        for si, pair in enumerate(zh_items):
                            if not isinstance(pair, list) or len(pair) != 2 or not CJK_RE.search(str(pair[1])):
                                problems.append(f"i18n/zh {lid}: body[{idx}] syntax item {si} missing Chinese text")
            elif btype == "table":
                if not isinstance(patch, dict):
                    problems.append(f"i18n/zh {lid}: body[{idx}] table must be an object")
                else:
                    if len(patch.get("headers") or []) != len(blk["headers"]):
                        problems.append(f"i18n/zh {lid}: body[{idx}] table headers length mismatch")
                    rows = patch.get("rows") or []
                    if len(rows) != len(blk["rows"]):
                        problems.append(f"i18n/zh {lid}: body[{idx}] table rows length mismatch")
                    else:
                        for ri, (r_zh, r_en) in enumerate(zip(rows, blk["rows"])):
                            if len(r_zh) != len(r_en):
                                problems.append(f"i18n/zh {lid}: body[{idx}] table row {ri} column count mismatch")
            elif btype == "predict":
                if not isinstance(patch, dict) or not patch.get("question") or not patch.get("explanation"):
                    problems.append(f"i18n/zh {lid}: body[{idx}] predict missing question or explanation")
                elif "options" in patch and len(patch["options"]) != len(blk["options"]):
                    problems.append(f"i18n/zh {lid}: body[{idx}] predict options length mismatch")
            elif btype == "lab":
                if not isinstance(patch, dict) or not patch.get("title"):
                    problems.append(f"i18n/zh {lid}: body[{idx}] lab missing title")
                elif len(patch.get("steps") or []) != len(blk.get("steps") or []):
                    problems.append(f"i18n/zh {lid}: body[{idx}] lab steps length mismatch")

        for kind in ("task", "variant"):
            t_en = les.get(kind)
            if not t_en:
                continue
            t_zh = zh.get(kind)
            if not isinstance(t_zh, dict):
                problems.append(f"i18n/zh {lid}: missing {kind} translation")
                continue
            if kind == "task" and t_en.get("syntax"):
                for lang, task in (("en", t_en), ("zh", t_zh)):
                    pair = task.get("reflection", [])
                    if len(pair) != 2 or not all(pair) or (lang == "zh" and not all(map(CJK_RE.search, pair))):
                        problems.append(f"{lid}: missing {lang} reflection question or answer")
            if t_en.get("syntax") and not CJK_RE.search(t_zh.get("syntaxNote", "")):
                problems.append(f"i18n/zh {lid} {kind}: missing syntax note")
            for field in ("title", "prompt"):
                if not t_zh.get(field) or not CJK_RE.search(t_zh[field]):
                    problems.append(f"i18n/zh {lid} {kind}: {field} missing Chinese text")
            for arr_en, arr_zh_name in (
                (t_en.get("specs") or [], "specs"),
                (t_en.get("hints") or [], "hints"),
                ((t_en.get("solution") or {}).get("explain") or [], "explain"),
                (t_en.get("tests") or [], "testLabels"),
            ):
                arr_zh = t_zh.get(arr_zh_name) or []
                if len(arr_zh) != len(arr_en):
                    problems.append(
                        f"i18n/zh {lid} {kind}: {arr_zh_name} length {len(arr_zh)} != {len(arr_en)}"
                    )

    return checked_lessons


def verify_input(harness, problems):
    """Run and Step should wait at the same input lines and echo each answer exactly once."""
    source = 'a = input("First: ")\nb = input("Second: ")\nprint(repr((a, b)))'
    options = {"interactive": True, "seed": 42}
    for name in ("pyforge_run", "pyforge_trace"):
        kwargs = options if name == "pyforge_run" else {"replay_json": json.dumps(options)}
        for inputs, line, prompt in [([], 1, "First: "), ([""], 2, "Second: "), (["", " α "], None, "")]:
            result = json.loads(harness[name](source, json.dumps(inputs), **kwargs))
            if (not result["ok"] or result["awaitingInput"] != (line is not None)
                    or result["inputLine"] != line or result["inputPrompt"] != prompt
                    or len(result["echoes"]) != len(inputs)):
                problems.append(f"{name}: incorrect live prompt after {len(inputs)} answers")
        if result["stdout"] != "First: \nSecond:  α \n('', ' α ')\n":
            problems.append(f"{name}: live input changed whitespace or duplicated output")


def verify_replay(trace, problems):
    """Exercise the worker without a browser, including reuse of a module name across runs."""
    source = "import sample_module\ndef scale(point, factor=1):\n    return point[0] * factor + sample_module.offset"
    case = {"call": "scale", "argsPy": "[(2, 3)]", "kwargs": {"factor": 4}}
    for offset in (1, 9):
        files = {"sample_module.py": f"offset = {offset}"}
        result = json.loads(trace(source, files_json=json.dumps(files), replay_json=json.dumps(case)))
        step = result["steps"][-1] if result["steps"] else {}
        if (not result["ok"] or result["onlyDefs"] or step.get("scope") != "scale()"
                or step.get("returnVal") != str(8 + offset) or step.get("line") != 3):
            problems.append(f"Step: failed to replay function with preloaded module (offset {offset})")
    limit = json.loads(trace("for i in range(50):\n    print(i)", max_steps=5))
    if not limit["ok"] or not limit["truncated"] or len(limit["steps"]) != 5:
        problems.append("Step: trace limit failed")


def verify_workbench(data, harness, problems):
    run, trace = harness["pyforge_run"], harness["pyforge_trace"]
    code = "def show(x):\n    print(x)"
    result = json.loads(run(code, example="show(5)"))
    if result["stdout"] != "5\n" or result["exampleResult"] != "None":
        problems.append("Run example: printed output and return value must be separate")
    code = "def depth(n):\n    if not n: return 0\n    return 1 + depth(n - 1)"
    result = json.loads(trace(code, replay_json=json.dumps({"example": "depth(2)"})))
    entries = [s for s in result["steps"] if s.get("entering")]
    if result.get("exampleResult") != "2" or len({s["frameId"] for s in entries}) != 3:
        problems.append("Step example: recursive calls must have independent frames")
    broken = json.loads(trace("def f():\n    return 1 / 0\nf()"))
    if broken["ok"] or any(s["event"] == "return" for s in broken["steps"]):
        problems.append("Step: exception unwinding must not be shown as a normal return")
    for source, key in [("print(input() + 1)", "textPlusNumber"),
                        ("print([].append(3) + 1)", "noneOperand"),
                        ("x, y = [2]", "unpackMismatch"),
                        ("if True\n    print(1)", "syntaxColon"),
                        ("print(unknown_var)", "nameError"),
                        ("print(1 / 0)", "zeroDivision")]:
        error = json.loads(run(source, '["5"]'))["error"] or {}
        if error.get("diagnosisKey") != key:
            problems.append(f"Run: missing specific explanation for {key}")

    lessons = {lesson["id"]: lesson for lesson in data["lessons"]}
    zh_notes = (data.get("zhBundle") or {}).get("ui", {}).get("referenceNotes", {})
    for section in data["reference"]:
        for item in section["items"]:
            ex = item.get("example")
            if not ex:
                continue
            key = ex["key"]
            if not data["notes"].get(key) or not CJK_RE.search(zh_notes.get(key, "")):
                problems.append(f"Reference: missing bilingual note for {key}")
            body = lessons.get(ex["lesson"], {}).get("body", [])
            if not body or not 0 <= ex["page"] <= sum(b["type"] == "break" for b in body):
                problems.append(f"Reference: bad lesson link for {key}")
            actual = json.loads(run(ex["code"], json.dumps(ex.get("inputs", []))))
            if not actual["ok"] or actual["stdout"].rstrip() != ex["output"]:
                problems.append(f"Reference: incorrect output for {key}")


def verify_example(lid, task, ex, harness, problems):
    """Exercise the same built-in example path as the Run example button."""
    source = task["solution"]["code"]
    if task["usesInput"]:
        case = {"label": "Sample", "inputs": ex["input"].split("\n"), "expected": ex["output"]}
        if lid == "2.6" and ex["output"].startswith("Computer:"):
            case["mockChoice"] = [ex["output"].splitlines()[0].split(": ")[1]]
        if lid == "3.6":
            case["mockRandint"] = [63]
        result = json.loads(harness["pyforge_check"](source, json.dumps({"tests": [case]})))
        valid = result["allPassed"]
    else:
        result = json.loads(harness["pyforge_run"](source, example=ex["input"]))
        valid = result["ok"]
        # Valid 24-point expressions are non-unique and checked by the exercise grader.
        if valid and task.get("widget") != "cards24":
            try:
                valid = ast.literal_eval(result["exampleResult"]) == ast.literal_eval(ex["output"])
            except (ValueError, SyntaxError):
                valid = False
    if not valid:
        problems.append(f"{lid}: displayed example disagrees with reference solution: {ex['input']!r}")


def verify_grading(lid, task, harness, problems):
    """Run counterexamples only when the reference answer passed with available packages."""
    source = task["solution"]["code"]
    spec = json.dumps({"tests": task["tests"], "astConstraints": task.get("astConstraints", [])})

    def expect(code, should_pass, description):
        result = json.loads(harness["pyforge_check"](code, spec))
        if result["allPassed"] != should_pass:
            problems.append(f"{lid}: incorrect verdict for {description}")

    if lid in ("2.6", "3.6"):
        for test in task["tests"]:
            result = json.loads(harness["pyforge_trace"](
                source, json.dumps(test["inputs"]), replay_json=json.dumps(test)))
            if (not result["ok"] or not result["steps"]
                    or result["steps"][-1]["stdout"].rstrip() != test["expected"]):
                problems.append(f"{lid}: Step diverged from Check for {test['label']}")

    if lid == "1.4":
        expect(source.replace("print(round(share, 2))", 'print(f"{share:.2f}")'), True, "trailing zero")
        expect(source.replace("print(round(share, 2))", "print(share + 1)"), False, "incorrect amount")
    elif lid == "2.2":
        expect(source.replace("score >= 90", "score > 90"), False, "missing grade boundary")
    elif lid == "2.6":
        expect(source.replace('random.choice(["rock", "paper", "scissors"])', 'random.choice(["rock"])'),
               False, "move missing from the computer's choices")
        expect(source.replace('player == "scissors" and cpu == "paper"', 'False'), False, "missing winning pair")
    elif lid == "2.4":
        expect('cmd = input().strip().lower()\n'
               'print({"": "Empty", "start": "Starting", "s": "Starting", "q": "Stopping"}.get(cmd, "Unknown"))',
               False, "missing quit command")
    elif lid == "2.7":
        expect(source.replace("hour >= 22", "hour > 22"), False, "missed night boundary")
    elif lid == "6.5":
        expect(source.replace("i + 1,", "i,"), False, "using a single card twice")
        expect(source.replace("pairs = set()", "cards = list(set(cards))\n    pairs = set()"),
               False, "discarding pairs made of two equal cards")
    elif lid == "5.7":
        expect(source.replace("line.split()", 'line.split(" ")'), False, "literal-space parsing")
    elif lid == "3.6":
        for boundary in (5, 8):
            wrong = source.replace(f"tries <= {boundary}", f"tries < {boundary}")
            expect(wrong, False, f"wrong rating at {boundary} tries")


def main():
    parser = argparse.ArgumentParser(description="Verify PyForge lessons.")
    parser.add_argument("--all-style", action="store_true", help="List every long-sentence notice.")
    parser.add_argument("--strict-style", action="store_true", help="Exit 1 if any long-sentence notice exists.")
    args = parser.parse_args()

    data = load()
    harness_ns = {}
    exec(data["harness"], harness_ns)
    check = harness_ns["pyforge_check"]
    run = harness_ns["pyforge_run"]

    lessons = data["lessons"]
    problems = []
    skipped = []
    missing_pkgs = set()
    long_sentences = []
    n_tasks = n_tests = n_predict = n_snippets = n_syntax = 0
    verify_input(harness_ns, problems)
    verify_workbench(data, harness_ns, problems)
    verify_replay(harness_ns["pyforge_trace"], problems)

    for les in lessons:
        lid = les["id"]
        for kind in ("task", "variant"):
            task = les.get(kind)
            if not task:
                continue
            n_tasks += 1
            if les["chapterId"].startswith("ch"):
                if not 1 <= len(task.get("hints", [])) <= 2:
                    problems.append(f"{lid} {kind}: expected one or two optional hints")
                if not task.get("syntax") or not task.get("syntaxNote"):
                    problems.append(f"{lid} {kind}: missing syntax example or note")
                else:
                    n_syntax += 1
                    example = json.loads(run(task["syntax"], json.dumps(task.get("syntaxInputs", []))))
                    if not example["ok"]:
                        problems.append(f"{lid} {kind}: syntax example failed: {example['error']}")
                    elif "syntaxOutput" in task:
                        if example["stdout"].rstrip("\n") != task["syntaxOutput"]:
                            problems.append(f"{lid} {kind}: incorrect syntax output")
                    elif "import random" not in task["syntax"]:
                        problems.append(f"{lid} {kind}: missing syntax output")
                    inputs = task.get("syntaxInputs", [])
                    if inputs and json.loads(run(task["syntax"], json.dumps(inputs[:-1])))["ok"]:
                        problems.append(f"{lid} {kind}: unused syntax input")
            n_tests += len(task["tests"])
            for ex_i, ex in enumerate(task.get("examples") or []):
                ex_kind = ex.get("kind")
                if task.get("syntax") and not ex_kind and isinstance(ex.get("input"), str):
                    verify_example(lid, task, ex, harness_ns, problems)
                if ex_kind not in (None, "format", "contract"):
                    problems.append(f"{lid} {kind} example #{ex_i}: invalid kind {ex_kind!r}")
                if ex.get("input") is None and ex_kind != "format":
                    problems.append(
                        f"{lid} {kind} example #{ex_i}: fixed-input example must either be omitted or use kind='format' (no answer spoiler)"
                    )
            spec = {"tests": task["tests"], "astConstraints": task.get("astConstraints", [])}
            res = json.loads(check(task["solution"]["code"], json.dumps(spec)))
            if not res["allPassed"]:
                failed_rows = [r for r in res["results"] if not r["passed"]]
                row_pkgs = [
                    extract_missing_optional_pkg(r.get("error"))
                    or extract_missing_optional_pkg(r.get("diagnostic"))
                    or extract_missing_optional_pkg(r.get("actual"))
                    for r in failed_rows
                ]
                if failed_rows and all(row_pkgs):
                    missing_pkgs.update(row_pkgs)
                    skipped.append(f"{lid} {kind} (missing {', '.join(sorted(set(row_pkgs)))})")
                else:
                    failed = [r["label"] for r in failed_rows]
                    problems.append(f"{lid} {kind}: solution fails {failed or res.get('constraintError')}")

            elif kind == "task":
                verify_grading(lid, task, harness_ns, problems)

        # Check reading rhythm: formula-aware page word budget, zero consecutive prose-only pages, long sentences
        pages = [[]]
        for block in les.get("body", []):
            if block["type"] == "break":
                pages.append([])
            else:
                pages[-1].append(block)
        pages = [p for p in pages if p]
        prev_prose_only = False
        for pidx, page in enumerate(pages, 1):
            wc = sum(len(prose_for_counting(b.get("html", "")).split()) for b in page if b["type"] == "p")
            if wc > MAX_WORDS_PER_PAGE:
                problems.append(
                    f"{lid} page {pidx}: {wc} words (exceeds {MAX_WORDS_PER_PAGE}-word single-page budget)"
                )
            prose_only = all(b["type"] == "p" for b in page)
            if prose_only and prev_prose_only:
                problems.append(f"{lid} pages {pidx - 1}-{pidx}: consecutive prose-only pages")
            prev_prose_only = prose_only

            for b in page:
                if b["type"] == "p":
                    for sent in split_sentences(prose_for_counting(b.get("html", ""))):
                        sw = len(sent.split())
                        if sw > MAX_WORDS_PER_SENTENCE:
                            preview = sent[:76] + ("..." if len(sent) > 76 else "")
                            long_sentences.append((sw, f"{lid} p.{pidx} ({sw}w): {preview}"))

        for i, block in enumerate(les.get("body", [])):
            if block["type"] == "predict":
                n_predict += 1
                if block.get("verify") is False:
                    continue
                res = json.loads(run(block["code"], json.dumps(block.get("inputs", []))))
                if not res["ok"]:
                    err = res.get("error") or {}
                    pkg = extract_missing_optional_pkg(err.get("message", ""))
                    if err.get("type") == "ModuleNotFoundError" and pkg:
                        missing_pkgs.add(pkg)
                        skipped.append(f"{lid} predict #{i} (missing {pkg})")
                        continue
                got = res["stdout"].strip() if res["ok"] else "Error"
                marked = plain(block["options"][block["correctIndex"]])
                if marked != got and marked not in got.splitlines() and not (got == "Error" and "rror" in marked):
                    problems.append(
                        f"{lid} predict #{i}: marked {marked!r}, real output {got!r} (check the question wording)"
                    )
            elif block["type"] == "code":
                n_snippets += 1
                res = json.loads(
                    run(block["code"], json.dumps(block.get("inputs", [])), json.dumps(block.get("files")))
                )
                if not res["ok"]:
                    err = res.get("error") or {}
                    pkg = extract_missing_optional_pkg(err.get("message", ""))
                    if err.get("type") == "ModuleNotFoundError" and pkg:
                        missing_pkgs.add(pkg)
                        skipped.append(f"{lid} snippet #{i} (missing {pkg})")
                        continue
                    problems.append(f"{lid} snippet #{i}: {err.get('type')}: {err.get('message')}")

    zh_checked = verify_zh_bundle(lessons, data["roadmap"], data["reference"], data.get("zhBundle"), problems)

    print(
        f"{len(lessons)} lessons · {n_tasks} tasks · {n_tests} tests · "
        f"{n_predict} predict checks · {n_snippets} snippets · {n_syntax} syntax examples · {zh_checked} zh-CN lessons"
    )
    if skipped:
        pkgs_str = ", ".join(sorted(missing_pkgs))
        print(f"Skipped ({len(skipped)} checks; missing optional packages: {pkgs_str}):")
        for line in skipped:
            print("  " + line)
    if long_sentences:
        long_sentences.sort(key=lambda x: -x[0])
        shown = long_sentences if args.all_style else long_sentences[:8]
        print(f"\nLong sentences (>{MAX_WORDS_PER_SENTENCE}w): {len(long_sentences)} found"
              + ("" if args.all_style or len(long_sentences) <= 8 else " (top 8 shown; pass --all-style for all)"))
        for _, line in shown:
            print("  " + line)
    if problems:
        print(f"\n{len(problems)} to look at:")
        for line in problems:
            print("  " + line)
        return 1
    if args.strict_style and long_sentences:
        return 1
    if skipped:
        print("\nAll runnable checks passed (some optional scientific checks skipped).")
    else:
        print("\nAll checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
