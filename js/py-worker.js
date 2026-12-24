/* PyForge Python Execution Worker (Pyodide WebAssembly) */
/* Runs in a dedicated Web Worker so infinite loops can be stopped cleanly. */

const PYODIDE_INDEX = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";
let pyodide = null;

const HARNESS_CODE = `
import ast
import builtins
import copy
import importlib
import io
import json
import numbers
import os
os.environ.setdefault("MPLBACKEND", "AGG")  # no DOM inside a Web Worker; render plots off-screen
import random
import shutil
import sys
import tempfile
import traceback
import warnings
warnings.filterwarnings("ignore", message=".*non-interactive.*")  # plt.show() under AGG

def _normalize_output(text):
    lines = text.replace("\\r\\n", "\\n").split("\\n")
    while lines and lines[-1] == "":
        lines.pop()
    return "\\n".join(line.rstrip() for line in lines)

def _diagnosis_key(t, m, code_line=""):
    m = str(m)
    if t == "IndentationError":
        return "indentation"
    if t == "TabError":
        return "tabError"
    if t == "SyntaxError":
        if "expected ':'" in m:
            return "syntaxColon"
        if "unterminated string" in m or "EOL while scanning" in m:
            return "syntaxQuote"
        if "was never closed" in m or "EOF" in m:
            return "syntaxBracket"
        if ("cannot assign to" in m or "invalid syntax" in m) and "=" in code_line and "==" not in code_line and code_line.strip().startswith(("if ", "elif ", "while ")):
            return "syntaxAssignInCond"
        return "syntaxGeneric"
    if t == "NameError":
        return "nameError"
    if t == "TypeError":
        text_add = "concatenate str" in m or ("unsupported operand type(s) for +" in m and "'str'" in m)
        if text_add and ("int" in m or "float" in m):
            return "textPlusNumber"
        if "NoneType" in m and "unsupported operand" in m:
            return "noneOperand"
        if "concatenate str" in m or "unsupported operand" in m:
            return "typeMismatch"
        if "not callable" in m:
            return "notCallable"
        if "unhashable type" in m:
            return "unhashable"
        return "typeGeneric"
    if t == "ValueError":
        if "values to unpack" in m:
            return "unpackMismatch"
        if "invalid literal for int()" in m:
            return "invalidInt"
        if "could not convert string to float" in m:
            return "invalidFloat"
        return "valueGeneric"
    if t == "ZeroDivisionError":
        return "zeroDivision"
    if t == "IndexError":
        return "indexError"
    if t == "KeyError":
        return "keyError"
    if t == "AttributeError":
        return "attributeError"
    if t == "FileNotFoundError":
        return "fileNotFound"
    if t == "UnboundLocalError":
        return "unboundLocal"
    if t == "EOFError":
        return "eofError"
    if t == "RecursionError":
        return "recursionError"
    if t == "AssertionError":
        return "assertionError"
    if t in ("ModuleNotFoundError", "ImportError"):
        return "importError"
    return None

def _diagnose_error(exc_type, msg, code_line="", key=None):
    t = exc_type
    m = str(msg)
    if key is None:
        key = _diagnosis_key(t, m, code_line)
    if key == "indentation":
        return "Python uses indentation (4 spaces) to mark code blocks. Check that lines inside an if, loop, function, or class are indented evenly."
    if key == "tabError":
        return "Tabs and spaces are mixed in your indentation. Use 4 spaces per indentation level consistently."
    if key == "syntaxColon":
        return "A colon (:) is missing at the end of a header line (such as if, elif, else, for, while, def, with, try, or class)."
    if key == "syntaxQuote":
        return "A string quote was opened but never closed on that line."
    if key == "syntaxBracket":
        return "An opening parenthesis (, bracket [, or brace { is missing its matching closing symbol."
    if key == "syntaxAssignInCond":
        return "Use == to compare two values in a condition; single = is only for assigning a variable."
    if key == "syntaxGeneric":
        return "Python could not parse this line. Check for missing colons, unmatched parentheses or quotes, or a typo in a keyword."
    if key == "nameError":
        return f"Python does not recognize a variable or function name here ({m}). Check spelling, capitalization, and make sure it is defined before use."
    if key == "textPlusNumber":
        return 'The + operator received text and a number. input() returns text: int("5") + 1 gives 6, while "5" + str(1) gives "51".'
    if key == "noneOperand":
        return "One operand is None. Check the value returned by the preceding call. print(), list.append() and list.sort() return None."
    if key == "typeMismatch":
        return "You mixed incompatible types in an operation (for example, adding a string and a number, or operating on None returned by a function without a return statement)."
    if key == "notCallable":
        return "You used parentheses () on something that is not a function — check whether you accidentally overwrote a built-in name like list, sum, str, or int."
    if key == "unhashable":
        return "You tried to use an unhashable object (like a list or dict) as a dictionary key or set element. Only hashable objects (such as str, int, or a tuple of immutables) can be hashed."
    if key == "typeGeneric":
        return f"An operation received a value of the wrong type ({m}). Check the types of each value involved."
    if key == "unpackMismatch":
        return "The number of values does not match the names on the left. Inspect the sequence before unpacking it. For example, a, b expects exactly two values."
    if key == "invalidInt":
        return 'int() needs one whole number. For example, "12" works, but "12.5" and "12 15" do not. Use float() for decimals or split() to separate multiple values.'
    if key == "invalidFloat":
        return 'float() needs a number such as "12.5". Check for an empty line, a comma, or units such as "km" in the text.'
    if key == "valueGeneric":
        return f"A function received the right type but an invalid value ({m})."
    if key == "zeroDivision":
        return "Division or modulo by zero is undefined. Guard the denominator (such as b != 0) or catch ZeroDivisionError."
    if key == "indexError":
        return "You tried to access an index outside the valid range. Remember indices start at 0, so a sequence of length n only has indices 0 to n - 1."
    if key == "keyError":
        return f"That key does not exist in the dictionary ({m}). Check spelling, test with in, or use .get(key, default)."
    if key == "attributeError":
        return f"That object does not have the method or attribute you called ({m}). Check the object's type and method spelling."
    if key == "fileNotFound":
        return f"Could not find that file ({m}). Check the exact filename and mode ('r' requires the file to exist; 'w' creates it)."
    if key == "unboundLocal":
        return "You read a local variable inside a function before assigning to it. Remember assigning anywhere in a function makes that name local."
    if key == "eofError":
        return "Your program asked for another line after reading all the test inputs. Check the number of input() calls and the condition that ends your loop. Check uses its own inputs, not your preset."
    if key == "recursionError":
        return "A function called itself too many times without reaching a base case."
    if key == "assertionError":
        return f"An assert check failed ({m or 'condition evaluated to False'}). Inspect the values right before the assert statement."
    if key == "importError":
        return f"Python could not import that module or name ({m}). Check the spelling of the package and imported names."
    return f"{t}: {m}"

def _extract_error_info(exc, code):
    lines = code.splitlines()
    exc_type = type(exc).__name__
    msg = str(exc)
    user_line = None

    if isinstance(exc, SyntaxError):
        user_line = exc.lineno
        code_line = lines[user_line - 1] if user_line and 1 <= user_line <= len(lines) else ""
        pointer = ""
        if exc.offset and code_line:
            pointer = "\\n    " + (" " * max(0, exc.offset - 1)) + "^"
        tb_text = f'  File "<main.py>", line {user_line}\\n    {code_line}{pointer}\\n{exc_type}: {exc.msg}'
        key = _diagnosis_key(exc_type, exc.msg or msg, code_line)
        return {
            "type": exc_type,
            "message": exc.msg or msg,
            "line": user_line,
            "traceback": tb_text,
            "diagnosisKey": key,
            "diagnosis": _diagnose_error(exc_type, exc.msg or msg, code_line, key),
        }

    tb_frames = traceback.extract_tb(exc.__traceback__)
    user_frames = [f for f in tb_frames if f.filename == "<main.py>"]
    formatted = ["Traceback (most recent call last):"]
    for frame in user_frames:
        user_line = frame.lineno
        src = lines[user_line - 1].strip() if 1 <= user_line <= len(lines) else ""
        formatted.append(f'  File "<main.py>", line {user_line}, in {frame.name}')
        if src:
            formatted.append(f"    {src}")
    formatted.append(f"{exc_type}: {msg}")
    code_line = lines[user_line - 1] if user_line and 1 <= user_line <= len(lines) else ""
    key = _diagnosis_key(exc_type, msg, code_line)
    return {
        "type": exc_type,
        "message": msg,
        "line": user_line,
        "traceback": "\\n".join(formatted),
        "diagnosisKey": key,
        "diagnosis": _diagnose_error(exc_type, msg, code_line, key),
    }

def pyforge_lint(code):
    if not code.strip():
        return json.dumps([])
    try:
        ast.parse(code, filename="<main.py>")
        return json.dumps([])
    except SyntaxError as exc:
        return json.dumps([{
            "line": exc.lineno or 1,
            "col": exc.offset or 1,
            "endLine": getattr(exc, "end_lineno", None) or exc.lineno or 1,
            "endCol": getattr(exc, "end_offset", None) or ((exc.offset or 1) + 1),
            "message": f"{type(exc).__name__}: {exc.msg}",
        }])

def _capture_matplotlib():
    images = []
    if "matplotlib.pyplot" in sys.modules:
        import base64
        plt = sys.modules["matplotlib.pyplot"]
        for num in plt.get_fignums():
            fig = plt.figure(num)
            buf = io.BytesIO()
            fig.savefig(buf, format="png", dpi=140, bbox_inches="tight")
            images.append("data:image/png;base64," + base64.b64encode(buf.getvalue()).decode("ascii"))
        plt.close("all")
    return images

def _unwrap_value(val):
    if hasattr(val, "tolist") and hasattr(val, "shape"):
        return val.tolist()
    if hasattr(val, "item") and isinstance(val, numbers.Number):
        return val.item()
    return val

def _values_equal(actual, expected, float_tol=1e-6):
    actual = _unwrap_value(actual)
    expected = _unwrap_value(expected)
    if isinstance(expected, bool) or isinstance(actual, bool):
        return type(actual) is type(expected) and actual == expected
    if isinstance(expected, numbers.Real) and isinstance(actual, numbers.Real):
        if isinstance(expected, float) or isinstance(actual, float):
            return abs(float(actual) - float(expected)) <= float_tol
        return int(actual) == int(expected)
    if isinstance(expected, tuple) and isinstance(actual, tuple):
        return len(actual) == len(expected) and all(_values_equal(a, e, float_tol) for a, e in zip(actual, expected))
    if isinstance(expected, list) and isinstance(actual, list):
        return len(actual) == len(expected) and all(_values_equal(a, e, float_tol) for a, e in zip(actual, expected))
    if isinstance(expected, dict) and isinstance(actual, dict):
        return actual.keys() == expected.keys() and all(_values_equal(actual[k], expected[k], float_tol) for k in expected)
    return actual == expected

class _NeedInput(BaseException):
    def __init__(self, prompt=""):
        self.prompt = prompt

class _StepLimit(BaseException):
    pass

def _exec_in_sandbox(code, inputs=None, files=None, inject_vars=None, after_exec=None, mock_choice=None, mock_randint=None, interactive=False, seed=None, tracer=None):
    inputs_list = list(inputs or [])
    input_idx = [0]
    echoes = []

    def fake_input(prompt=""):
        if input_idx[0] >= len(inputs_list):
            if interactive:
                raise _NeedInput(str(prompt))
            raise EOFError("No more input values available.")
        val = str(inputs_list[input_idx[0]])
        input_idx[0] += 1
        if interactive:
            echo = f"{prompt}{val}\\n"
            echoes.append((stdout_buf.tell(), echo))
            stdout_buf.write(echo)
        return val

    old_cwd = os.getcwd()
    old_sys_path = list(sys.path)
    tmpdir = os.path.realpath(tempfile.mkdtemp(prefix="pf_"))
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    old_input = builtins.input
    orig_choice = random.choice
    orig_randint = random.randint
    orig_random_state = random.getstate() if seed is not None else None
    ns = {"__name__": "__main__", "input": fake_input}
    if inject_vars:
        ns.update(inject_vars)

    error = None
    after_result = None
    awaiting_input = False
    input_prompt = ""
    input_line = None
    try:
        if seed is not None:
            random.seed(seed)
        if mock_choice is not None:
            choice_queue = list(mock_choice)
            choice_idx = [0]
            def _fake_choice(seq):
                if choice_idx[0] < len(choice_queue):
                    val = choice_queue[choice_idx[0]]
                    choice_idx[0] += 1
                    if val not in seq:
                        raise ValueError("The required test move is missing from the choices.")
                    return val
                return orig_choice(seq)
            random.choice = _fake_choice
        if mock_randint is not None:
            ri_queue = list(mock_randint)
            ri_idx = [0]
            def _fake_randint(a, b):
                if ri_idx[0] < len(ri_queue):
                    val = ri_queue[ri_idx[0]]
                    ri_idx[0] += 1
                    if not a <= val <= b:
                        raise ValueError("The test number is outside the supplied randint bounds.")
                    return val
                return orig_randint(a, b)
            random.randint = _fake_randint

        os.chdir(tmpdir)
        sys.path.insert(0, tmpdir)
        if files:
            for fname, content in files.items():
                parent = os.path.dirname(fname)
                if parent:
                    os.makedirs(parent, exist_ok=True)
                with open(fname, "w", encoding="utf-8") as fh:
                    fh.write(content)
        importlib.invalidate_caches()

        sys.stdout, sys.stderr = stdout_buf, stderr_buf
        builtins.input = fake_input  # Also cover input() inside an imported module.
        compiled = compile(code, "<main.py>", "exec")
        if tracer is not None:
            previous_trace = sys.gettrace()
            sys.settrace(tracer)
        try:
            exec(compiled, ns, ns)
            if after_exec is not None:
                after_result = after_exec(ns, tmpdir)
        except _StepLimit:
            pass
        finally:
            if tracer is not None:
                sys.settrace(previous_trace)
    except _NeedInput as ni:
        awaiting_input = True
        input_prompt = ni.prompt
        input_line = next((f.lineno for f in reversed(traceback.extract_tb(ni.__traceback__))
                           if f.filename == "<main.py>"), None)
    except Exception as exc:
        error = _extract_error_info(exc, code)
    finally:
        if orig_random_state is not None:
            random.setstate(orig_random_state)
        random.choice = orig_choice
        random.randint = orig_randint
        builtins.input = old_input
        sys.stdout, sys.stderr = old_out, old_err
        sys.path[:] = old_sys_path
        for mod_name in list(sys.modules.keys()):
            mod = sys.modules.get(mod_name)
            mfile = getattr(mod, "__file__", None)
            if mfile and os.path.realpath(mfile).startswith(tmpdir):
                sys.modules.pop(mod_name, None)
            elif mod is not None and hasattr(mod, "__path__"):
                mpaths = list(getattr(mod, "__path__", []))
                if any(os.path.realpath(p).startswith(tmpdir) for p in mpaths):
                    sys.modules.pop(mod_name, None)
        os.chdir(old_cwd)
        shutil.rmtree(tmpdir, ignore_errors=True)

    if tracer is None:
        images = _capture_matplotlib()
    else:
        # Never leak figures from a trace into the next Run or Check.
        images = []
        if "matplotlib.pyplot" in sys.modules:
            sys.modules["matplotlib.pyplot"].close("all")
    stderr_text = "".join(
        line for line in stderr_buf.getvalue().splitlines(keepends=True)
        if not line.startswith("Matplotlib is building the font cache")
    )
    return {
        "ok": error is None,
        "stdout": stdout_buf.getvalue(),
        "stderr": stderr_text,
        "error": error,
        "images": images,
        "ns": ns,
        "after": after_result,
        "awaitingInput": awaiting_input,
        "inputPrompt": input_prompt,
        "inputLine": input_line,
        "echoes": echoes,
    }

def _example_call(source):
    # Curriculum examples can include setup statements before the final expression.
    # Run them in the draft's namespace, without changing its source or line numbers.
    def run(ns, tmpdir):
        tree = ast.parse(source, filename="<example>")
        last = tree.body.pop()
        if not isinstance(last, ast.Expr):
            raise ValueError("Expected a final expression in the example.")
        exec(compile(tree, "<example>", "exec"), ns, ns)
        expression = compile(ast.Expression(last.value), "<example>", "eval")
        return repr(eval(expression, ns, ns))
    return run

def pyforge_run(code, inputs_json="[]", files_json="null", interactive=False, seed=None, example=""):
    inputs = json.loads(inputs_json)
    files = json.loads(files_json) if files_json else None
    res = _exec_in_sandbox(code, inputs=inputs, files=files, interactive=bool(interactive), seed=seed,
                           after_exec=_example_call(example) if example else None)
    return json.dumps({
        "ok": res["ok"],
        "stdout": res["stdout"],
        "stderr": res["stderr"],
        "error": res["error"],
        "images": res["images"],
        "exampleResult": res["after"],
        "awaitingInput": res["awaitingInput"],
        "inputPrompt": res["inputPrompt"],
        "inputLine": res["inputLine"],
        "echoes": res["echoes"],
    })

def _safe_repr(val):
    try:
        cls = type(val)
        if cls.__repr__ is object.__repr__ and hasattr(val, "__dict__"):
            fields = ", ".join(f"{k}={v!r}" for k, v in val.__dict__.items() if not k.startswith("_"))
            r = f"{cls.__name__}({fields})"
        else:
            r = repr(val)
    except Exception:
        r = f"<{type(val).__name__}>"
    return r if len(r) <= 72 else r[:69] + "..."

def _snapshot_vars(frame_locals):
    out = []
    for k, v in frame_locals.items():
        if k.startswith("__") or k == "input":
            continue
        tname = type(v).__name__
        if tname in ("module", "function", "type", "builtin_function_or_method"):
            continue
        out.append({"name": k, "type": tname, "value": _safe_repr(v)})
    return out

def _call_arguments(test):
    # JSON represents lists directly. A few lessons need Python tuple literals.
    args = ast.literal_eval(test["argsPy"]) if "argsPy" in test else test.get("args", [])
    return args, test.get("kwargs", {})

def pyforge_trace(code, inputs_json="[]", files_json="null", max_steps=250, replay_json="null"):
    inputs = json.loads(inputs_json)
    files = json.loads(files_json) if files_json else None
    try:
        tree = ast.parse(code, filename="<main.py>")
    except SyntaxError as exc:
        return json.dumps({
            "ok": False,
            "steps": [],
            "truncated": False,
            "onlyDefs": False,
            "error": _extract_error_info(exc, code),
        })

    only_defs = bool(tree.body) and all(
        isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef, ast.Import, ast.ImportFrom))
        for node in tree.body
    )

    replay = json.loads(replay_json) or {}
    fn_name = replay.get("call")
    example = replay.get("example")

    def run_case(ns, tmpdir):
        fn = ns.get(fn_name)
        if not callable(fn):
            raise NameError(f"Function {fn_name!r} was not defined.")
        args, kwargs = _call_arguments(replay)
        fn(*args, **kwargs)

    steps = []
    truncated = False
    # Distinguish calls even when two frames share a function name (recursion).
    frames = {}
    next_frame = 0

    def tracer(frame, event, arg):
        nonlocal truncated, next_frame
        if frame.f_code.co_filename != "<main.py>":
            return None
        if event == "call":
            next_frame += 1
            frames[frame] = {"id": next_frame, "first": True, "raising": False}
            return tracer
        state = frames.get(frame)
        if state is None:
            return None
        if event == "exception":
            state["raising"] = True
        elif event == "line":
            state["raising"] = False
        elif event == "return":
            del frames[frame]
            if state["raising"] or ((fn_name or example) and frame.f_code.co_name == "<module>"):
                return tracer  # No normal return on exception; sample calls follow file setup.
        if event in ("line", "return"):
            if len(steps) >= max_steps:
                truncated = True
                raise _StepLimit()
            func_name = frame.f_code.co_name
            steps.append({
                "line": frame.f_lineno,
                "event": event,
                "frameId": state["id"],
                "entering": state["first"] and func_name != "<module>",
                "scope": "main" if func_name == "<module>" else func_name + "()",
                "vars": _snapshot_vars(frame.f_locals),
                "stdout": sys.stdout.getvalue() if hasattr(sys.stdout, "getvalue") else "",
                "returnVal": _safe_repr(arg) if event == "return" and func_name != "<module>" else None,
            })
            state["first"] = False
        return tracer

    # Run and Step must see identical module paths, files and deterministic test inputs.
    result = _exec_in_sandbox(
        code, inputs=inputs, files=files, tracer=tracer,
        interactive=bool(replay.get("interactive")), seed=replay.get("seed"),
        mock_choice=replay.get("mockChoice"), mock_randint=replay.get("mockRandint"),
        inject_vars=replay.get("injectVars"),
        after_exec=_example_call(example) if example else (run_case if fn_name else None),
    )
    return json.dumps({
        "ok": result["ok"],
        "awaitingInput": result["awaitingInput"],
        "inputPrompt": result["inputPrompt"],
        "inputLine": result["inputLine"],
        "stdout": result["stdout"],
        "echoes": result["echoes"],
        "steps": steps,
        "truncated": truncated,
        "onlyDefs": only_defs and not (fn_name or example),
        "exampleResult": result["after"],
        "error": result["error"],
    })

def _check_style(code):
    tips = []
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return tips

    seen = set()
    def add_tip(key, text):
        if key not in seen and len(tips) < 2:
            seen.add(key)
            tips.append(text)

    for node in ast.walk(tree):
        if isinstance(node, ast.Compare) and len(node.ops) == 1:
            op = node.ops[0]
            comp = node.comparators[0]
            if isinstance(op, (ast.Eq, ast.NotEq)) and isinstance(comp, ast.Constant) and isinstance(comp.value, bool):
                add_tip("bool_cmp", "You can test boolean expressions directly (for example, write \`if is_valid:\` or \`if not is_valid:\` instead of comparing with \`== True\` or \`== False\`).")

        if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
            target = node.targets[0].id
            val = node.value
            if isinstance(val, ast.BinOp) and isinstance(val.left, ast.Name) and val.left.id == target:
                if isinstance(val.op, (ast.Add, ast.Sub, ast.Mult)):
                    sym = {ast.Add: "+=", ast.Sub: "-=", ast.Mult: "*="}[type(val.op)]
                    add_tip("aug_assign", f"Shorthand assignment works here: \`{target} {sym} ...\` updates \`{target}\` cleanly.")

        if isinstance(node, ast.BoolOp) and isinstance(node.op, ast.And) and len(node.values) == 2:
            v1, v2 = node.values
            if isinstance(v1, ast.Compare) and isinstance(v2, ast.Compare) and len(v1.ops) == 1 and len(v2.ops) == 1:
                if isinstance(v1.left, ast.Name) and isinstance(v2.left, ast.Name) and v1.left.id == v2.left.id:
                    ops = (type(v1.ops[0]), type(v2.ops[0]))
                    if (ops[0] in (ast.Gt, ast.GtE) and ops[1] in (ast.Lt, ast.LtE)) or (ops[0] in (ast.Lt, ast.LtE) and ops[1] in (ast.Gt, ast.GtE)):
                        name = v1.left.id
                        add_tip("chained_cmp", f"Python supports chained comparisons like \`0 <= {name} <= 100\`, which reads directly like mathematics.")

        if isinstance(node, ast.If) and len(node.body) == 1 and len(node.orelse) == 1:
            b, e = node.body[0], node.orelse[0]
            if isinstance(b, ast.Return) and isinstance(e, ast.Return):
                if isinstance(b.value, ast.Constant) and isinstance(e.value, ast.Constant) and isinstance(b.value.value, bool) and isinstance(e.value.value, bool) and b.value.value != e.value.value:
                    add_tip("return_bool", "You can return the boolean condition directly instead of an if/else returning True/False (for example, \`return x > 0\` or \`return bool(expr)\`).")

        if isinstance(node, ast.For) and isinstance(node.iter, ast.Call):
            if isinstance(node.iter.func, ast.Name) and node.iter.func.id == "range" and len(node.iter.args) == 1:
                arg0 = node.iter.args[0]
                if isinstance(arg0, ast.Call) and isinstance(arg0.func, ast.Name) and arg0.func.id == "len":
                    add_tip("range_len", "Instead of \`for i in range(len(items)):\`, you can iterate directly (\`for item in items:\`) or use \`enumerate(items)\` when you also need the index.")

    return tips

def _check_ast_constraints(code, constraints):
    if not constraints:
        return None
    try:
        tree = ast.parse(code)
    except SyntaxError:
        return None

    for rule in constraints:
        kind = rule.get("kind")
        if kind == "require_op":
            op_map = {"FloorDiv": ast.FloorDiv, "Mod": ast.Mod, "Pow": ast.Pow}
            cls = op_map.get(rule["op"])
            if not any(isinstance(n, ast.BinOp) and isinstance(n.op, cls) for n in ast.walk(tree)):
                return rule["message"]
        elif kind == "require_node":
            node_map = {
                "JoinedStr": ast.JoinedStr,
                "If": ast.If,
                "For": ast.For,
                "While": ast.While,
                "FunctionDef": ast.FunctionDef,
                "ListComp": ast.ListComp,
                "DictComp": ast.DictComp,
                "SetComp": ast.SetComp,
                "Try": ast.Try,
                "With": ast.With,
                "ClassDef": ast.ClassDef,
                "Raise": ast.Raise,
                "Assert": ast.Assert,
            }
            cls = node_map.get(rule["node"]) or getattr(ast, rule["node"], None)
            if cls is not None and not any(isinstance(n, cls) for n in ast.walk(tree)):
                return rule["message"]
        elif kind == "require_call":
            target = rule["name"]
            found = any(
                isinstance(n, ast.Call) and (
                    (isinstance(n.func, ast.Name) and n.func.id == target) or
                    (isinstance(n.func, ast.Attribute) and n.func.attr == target)
                )
                for n in ast.walk(tree)
            )
            if not found:
                return rule["message"]
    return None

def pyforge_check(code, spec_json):
    spec = json.loads(spec_json)
    tests = spec.get("tests", [])
    constraints = spec.get("astConstraints", [])

    try:
        ast.parse(code, filename="<main.py>")
    except SyntaxError as exc:
        err = _extract_error_info(exc, code)
        return json.dumps({
            "allPassed": False,
            "syntaxError": err,
            "results": [],
            "styleTips": [],
            "constraintError": None,
        })

    results = []
    all_passed = True
    last_images = []

    for idx, t in enumerate(tests):
        inputs = t.get("inputs", [])
        files = t.get("files", None)
        inject_vars = t.get("injectVars", None)
        mock_choice = t.get("mockChoice", None)
        mock_randint = t.get("mockRandint", None)
        label = t.get("label", f"Test {idx + 1}")
        float_tol = t.get("floatTol", 1e-6)

        passed = True
        fail_reason = None
        actual_display = ""
        expected_display = None
        input_display = t.get("displayInput", None)
        if input_display is None and inputs:
            input_display = "\\n".join(str(x) for x in inputs)

        # Mode B: Function Call Test
        if "call" in t:
            fn_name = t["call"]
            args, kwargs = _call_arguments(t)
            if input_display is None:
                parts = [repr(a) for a in args] + [f"{k}={v!r}" for k, v in kwargs.items()]
                input_display = f"{fn_name}({', '.join(parts)})"

            expected_exc = t.get("expectedException", None)
            has_expected_ret = ("expectedReturn" in t) or ("expectedReturnPy" in t)
            expected_val = eval(t["expectedReturnPy"], {"__builtins__": __builtins__}, {}) if "expectedReturnPy" in t else t.get("expectedReturn", None)
            expected_files = t.get("expectedFiles", None)
            check_unmutated = t.get("checkUnmutated", False)

            if expected_exc:
                expected_display = f"Raises {expected_exc}"
            elif has_expected_ret:
                expected_display = repr(expected_val)

            def _after_call(ns, tmpdir):
                if fn_name not in ns or not callable(ns[fn_name]):
                    return {"missing": True}
                fn = ns[fn_name]
                call_args = copy.deepcopy(args)
                orig_args = copy.deepcopy(args)
                call_kwargs = copy.deepcopy(kwargs)
                raised = None
                ret = None
                try:
                    ret = fn(*call_args, **call_kwargs)
                except Exception as e:
                    raised = e
                mutated = check_unmutated and (call_args != orig_args)
                file_reads = {}
                if expected_files:
                    for ef_name in expected_files:
                        if os.path.exists(ef_name):
                            with open(ef_name, "r", encoding="utf-8") as fh:
                                file_reads[ef_name] = fh.read()
                        else:
                            file_reads[ef_name] = None
                return {"missing": False, "ret": ret, "raised": raised, "mutated": mutated, "file_reads": file_reads}

            res = _exec_in_sandbox(code, inputs=inputs, files=files, inject_vars=inject_vars, after_exec=_after_call, mock_choice=mock_choice, mock_randint=mock_randint)
            if not res["ok"]:
                passed = False
                fail_reason = res["error"]["diagnosis"]
            else:
                info = res["after"]
                if info["missing"]:
                    passed = False
                    actual_display = "(not defined)"
                    fail_reason = f"Function \`{fn_name}\` was not defined."
                elif expected_exc:
                    if info["raised"] is None:
                        passed = False
                        actual_display = f"Returned {info['ret']!r} (no exception)"
                        fail_reason = f"Expected \`{fn_name}\` to raise \`{expected_exc}\`, but it returned normally."
                    elif type(info["raised"]).__name__ != expected_exc:
                        passed = False
                        actual_display = f"Raised {type(info['raised']).__name__}: {info['raised']}"
                        fail_reason = f"Expected \`{expected_exc}\`, but got \`{type(info['raised']).__name__}\`."
                    else:
                        actual_display = f"Raised {expected_exc}"
                else:
                    if info["raised"] is not None:
                        passed = False
                        res["error"] = _extract_error_info(info["raised"], code)
                        fail_reason = res["error"]["diagnosis"]
                    else:
                        actual_display = repr(info["ret"])
                        if has_expected_ret and not _values_equal(info["ret"], expected_val, float_tol):
                            passed = False
                            if info["ret"] is None and res["stdout"].strip():
                                fail_reason = f"Your function returned \`None\` (it printed \`{res['stdout'].strip()}\` instead of using \`return\`)."
                            elif type(info["ret"]) is not type(expected_val) and str(info["ret"]) == str(expected_val):
                                fail_reason = f"Type mismatch: returned \`{type(info['ret']).__name__}\` ({info['ret']!r}), expected \`{type(expected_val).__name__}\` ({expected_val!r})."
                        if passed and info["mutated"]:
                            passed = False
                            fail_reason = "Your function modified the caller's original input list/dict in place. Build and return a new copy instead."
                        if passed and expected_files:
                            for ef_name, ef_exp in expected_files.items():
                                got_txt = info["file_reads"].get(ef_name)
                                if got_txt is None:
                                    passed = False
                                    fail_reason = f"Expected file \`{ef_name}\` to be created."
                                    break
                                if ef_name.endswith(".json"):
                                    try:
                                        if json.loads(got_txt) != json.loads(ef_exp):
                                            passed = False
                                            actual_display = got_txt.strip()
                                            expected_display = ef_exp.strip()
                                            fail_reason = f"Contents of \`{ef_name}\` did not match expected JSON."
                                            break
                                    except Exception:
                                        passed = False
                                        actual_display = got_txt.strip()
                                        expected_display = ef_exp.strip()
                                        fail_reason = f"File \`{ef_name}\` does not contain valid JSON."
                                        break
                                elif _normalize_output(got_txt) != _normalize_output(ef_exp):
                                    passed = False
                                    actual_display = _normalize_output(got_txt)
                                    expected_display = _normalize_output(ef_exp)
                                    fail_reason = f"Contents of \`{ef_name}\` did not match expected text."
                                    break

        # Mode C: Custom Test Script (for Classes & Multi-Step Tests)
        elif "testCode" in t:
            test_code = t["testCode"]
            expected_val = eval(t["expectedReturnPy"], {"__builtins__": __builtins__}, {}) if "expectedReturnPy" in t else t.get("expectedReturn", None)
            expected_display = t.get("expectedDisplay", repr(expected_val))

            def _after_script(ns, tmpdir):
                local_ns = dict(ns)
                local_ns["_user_code"] = code
                exec(test_code, local_ns, local_ns)
                return {
                    "result": local_ns.get("_result"),
                    "actualDisplay": local_ns.get("_actual_display"),
                    "failReason": local_ns.get("_fail_reason"),
                }

            res = _exec_in_sandbox(code, inputs=inputs, files=files, inject_vars=inject_vars, after_exec=_after_script, mock_choice=mock_choice, mock_randint=mock_randint)
            if not res["ok"]:
                passed = False
                fail_reason = res["error"]["diagnosis"]
            else:
                info = res["after"]
                got = info["result"]
                actual_display = info["actualDisplay"] if info["actualDisplay"] is not None else repr(got)
                if not _values_equal(got, expected_val, float_tol):
                    passed = False
                    if info["failReason"]:
                        fail_reason = info["failReason"]

        # Mode A: Script stdout / variables / files Test
        else:
            expected_files = t.get("expectedFiles", None)
            def _after_script_files(ns, tmpdir):
                if not expected_files:
                    return {}
                reads = {}
                for ef_name in expected_files:
                    if os.path.exists(ef_name):
                        with open(ef_name, "r", encoding="utf-8") as fh:
                            reads[ef_name] = fh.read()
                    else:
                        reads[ef_name] = None
                return reads

            res = _exec_in_sandbox(code, inputs=inputs, files=files, inject_vars=inject_vars, after_exec=_after_script_files if expected_files else None, mock_choice=mock_choice, mock_randint=mock_randint)
            actual_display = _normalize_output(res["stdout"])
            expected_display = _normalize_output(t["expected"]) if "expected" in t else None

            if not res["ok"]:
                passed = False
                fail_reason = res["error"]["diagnosis"]
            else:
                matches = actual_display == expected_display
                if t.get("numericOutput") and not matches:
                    try:
                        matches = float(actual_display) == float(expected_display)
                    except ValueError:
                        pass
                if expected_display is not None and not matches:
                    passed = False
                    if not actual_display:
                        fail_reason = "Your code printed nothing. Make sure you call \`print(...)\`."
                    elif actual_display.lower() == expected_display.lower():
                        fail_reason = "Capitalization mismatch — check uppercase and lowercase letters."
                    elif actual_display.replace(" ", "") == expected_display.replace(" ", ""):
                        fail_reason = "Spacing mismatch — check spaces between values or around punctuation."
                if passed and "expectedVars" in t:
                    for var_name, expected_val in t["expectedVars"].items():
                        if var_name not in res["ns"]:
                            passed = False
                            fail_reason = f"Expected variable \`{var_name}\` to be defined."
                            break
                        actual_val = res["ns"][var_name]
                        if not _values_equal(actual_val, expected_val, float_tol):
                            passed = False
                            fail_reason = f"Variable \`{var_name}\` was {actual_val!r}, expected {expected_val!r}."
                            break
                if passed and expected_files:
                    file_reads = res["after"] or {}
                    for ef_name, ef_exp in expected_files.items():
                        got_txt = file_reads.get(ef_name)
                        if got_txt is None:
                            passed = False
                            fail_reason = f"Expected file \`{ef_name}\` to be created."
                            break
                        if ef_name.endswith(".json"):
                            try:
                                if json.loads(got_txt) != json.loads(ef_exp):
                                    passed = False
                                    actual_display = got_txt.strip()
                                    expected_display = ef_exp.strip()
                                    fail_reason = f"Contents of \`{ef_name}\` did not match expected JSON."
                                    break
                            except Exception:
                                passed = False
                                actual_display = got_txt.strip()
                                expected_display = ef_exp.strip()
                                fail_reason = f"File \`{ef_name}\` does not contain valid JSON."
                                break
                        elif _normalize_output(got_txt) != _normalize_output(ef_exp):
                            passed = False
                            actual_display = _normalize_output(got_txt)
                            expected_display = _normalize_output(ef_exp)
                            fail_reason = f"Contents of \`{ef_name}\` did not match expected text."
                            break

        if res.get("images"):
            last_images = res["images"]

        if not passed:
            all_passed = False

        results.append({
            "label": label,
            "passed": passed,
            "inputs": inputs,
            "inputDisplay": input_display,
            "canStep": "call" in t or (bool(inputs) and "testCode" not in t),
            "actual": actual_display,
            "expected": expected_display,
            "error": res["error"],
            "reason": fail_reason,
        })

    constraint_error = None
    if all_passed:
        constraint_error = _check_ast_constraints(code, constraints)
        if constraint_error:
            all_passed = False

    style_tips = _check_style(code) if all_passed else []

    return json.dumps({
        "allPassed": all_passed,
        "syntaxError": None,
        "results": results,
        "styleTips": style_tips,
        "constraintError": constraint_error,
        "images": last_images,
    })
`;

async function initPyodide() {
  try {
    importScripts(PYODIDE_INDEX + "pyodide.js");
    pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX });
    await pyodide.runPythonAsync(HARNESS_CODE);
    self.postMessage({ type: "ready" });
  } catch (err) {
    self.postMessage({ type: "init-error", message: String(err) });
  }
}

initPyodide();

// Load any Pyodide packages (numpy, scipy, matplotlib, astropy, ...) that the code imports.
// Only reports progress when something actually needs downloading.
async function ensurePackages(id, source) {
  try {
    await pyodide.loadPackagesFromImports(source, {
      messageCallback: (text) => {
        if (/^Loading /.test(text)) self.postMessage({ id, type: "status", text: "Loading packages…" });
      },
      errorCallback: () => {},
    });
  } catch {
    // A failed import will surface as ModuleNotFoundError when the code runs.
  }
}

self.onmessage = async (event) => {
  const { id, type, code, inputs, files, spec, interactive, seed, example, replay } = event.data;
  if (!pyodide) {
    self.postMessage({ id, type: "error", message: "Python runtime is still loading." });
    return;
  }

  try {
    if (type === "run" || type === "trace" || type === "check") {
      const extra = type === "check" ? (spec?.tests || []).map((t) => t.testCode || "").join("\n") : "";
      await ensurePackages(id, code + "\n" + extra);
      self.postMessage({ id, type: "started" });
    }

    if (type === "lint") {
      pyodide.globals.set("_pf_code", code);
      const out = pyodide.runPython("pyforge_lint(_pf_code)");
      self.postMessage({ id, type: "lint-result", diagnostics: JSON.parse(out) });
    } else if (type === "run") {
      pyodide.globals.set("_pf_code", code);
      pyodide.globals.set("_pf_inputs", JSON.stringify(inputs || []));
      pyodide.globals.set("_pf_files", JSON.stringify(files || null));
      pyodide.globals.set("_pf_interactive", Boolean(interactive));
      pyodide.globals.set("_pf_seed", seed ?? null);
      pyodide.globals.set("_pf_example", example ?? "");
      const out = pyodide.runPython("pyforge_run(_pf_code, _pf_inputs, _pf_files, _pf_interactive, _pf_seed, _pf_example)");
      self.postMessage({ id, type: "run-result", result: JSON.parse(out) });
    } else if (type === "trace") {
      pyodide.globals.set("_pf_code", code);
      pyodide.globals.set("_pf_inputs", JSON.stringify(inputs || []));
      pyodide.globals.set("_pf_files", JSON.stringify(files || null));
      pyodide.globals.set("_pf_replay", JSON.stringify(replay || null));
      const out = pyodide.runPython("pyforge_trace(_pf_code, _pf_inputs, _pf_files, replay_json=_pf_replay)");
      self.postMessage({ id, type: "trace-result", result: JSON.parse(out) });
    } else if (type === "check") {
      pyodide.globals.set("_pf_code", code);
      pyodide.globals.set("_pf_spec", JSON.stringify(spec || {}));
      const out = pyodide.runPython("pyforge_check(_pf_code, _pf_spec)");
      self.postMessage({ id, type: "check-result", result: JSON.parse(out) });
    }
  } catch (err) {
    self.postMessage({ id, type: "error", message: String(err) });
  }
};
