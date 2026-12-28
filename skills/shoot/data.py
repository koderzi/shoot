"""Shoot's look into data: tables, counts, odd values and all rows of small tables, so nobody has to write that query.
Use: python3 data.py <characters> <database, .csv, .tsv or .json>...      or, for every row that changed: python3 data.py changes (<name> <old file> <new file>)...
It reads copies, changes nothing and hides keys and contact details."""
import collections, csv, gc, itertools, json, os, re, shutil, sqlite3, sys, tempfile

gc.disable()  # millions of rows and nothing to collect: twice as fast
csv.field_size_limit(10 ** 9)
MOST = 200_000 if sys.argv[1] == "changes" else 20_000  # rows read from one table
KEYS = "passw", "passphrase", "pwd", "secret", "token", "apikey", "api_key", "api-key"
KEY = "|".join(KEYS)
NAME = re.compile(r"^[\w.-]{0,80}(?:%s)[\w.-]{0,80}$" % KEY, re.I | re.M)  # the limits keep it quick in long texts such as pictures
HIDDEN = re.compile(KEY + r"|^pass$|passport|hash|salt|iban|card_?n|mail|phone|mobile|street|address|birth|ssn|tax_?id|contact|session_?(key|data)|^tel|telefon|handy|mobil|adress|anschrift|stra(ss|ß)e|geburt|kennwort|correo|courriel|direcci", re.I)
NUMBER = re.compile(r"-?\d{1,6}([.,]\d+)?|true|false", re.I)  # "tokens_used" and "salt" hold no secret
PLAIN = re.compile(r"(-?\d{1,6}([.,]\d+)?|true|false|\d{4}-\d\d-\d\d([ T][\d:.+Z-]+)?)$", re.I)  # or a date
MAIL = re.compile(r"[^\s@\"]{1,80}@[^\s@\"]+\.\w+")
LOOKS = re.compile(r"\+\d[\d ()/-]{7,}|\b0\d{2,4}[ /-]\d{4,}\b|\b[srp]k_(?:live|test)_\w+|\b(?=\w*\d)(?=\w*[A-Za-z])\w{32,}")
INSIDE = re.compile(r'("[^"]{0,80}(?:%s|mail|phone|mobile|street|address|birth|iban)[^"]{0,80}"\s*:\s*)"[^"]*"' % KEY, re.I)


def clean(text):
    return LOOKS.sub("(hidden)", MAIL.sub("(hidden)", text) if "@" in text else text)


def named(row):  # the place of the cell with the name of a password or key, in a table of names and values
    return next((i for i, v in enumerate(row) if isinstance(v, str) and len(v) < 80 and NAME.search(v)), None)


def settings(rows):  # whether this is such a table; the words first, because they are found much faster
    text = "\n".join(v for cells in zip(*rows) for v in cells if isinstance(v, str))
    low = text.lower()
    return any(k in low for k in KEYS) and bool(NAME.search(text))


def hide(head, row):
    out = []
    if list(head) == ["name", "value"] and HIDDEN.search(str(row[0])):
        return [row[0], "(hidden)"]
    for h, v in zip(head, row):
        if v is None or v == "" or NUMBER.fullmatch(str(v)):
            out.append(v)
        else:
            out.append("(hidden)" if HIDDEN.search(str(h)) else clean(INSIDE.sub(r'\1"(hidden)"', v)) if isinstance(v, str) else v)
    name = named(row)
    if name is not None:
        out = [row[i] if i == name else "(hidden)" if isinstance(v, str) and v and not PLAIN.match(v) else v for i, v in enumerate(out)]
    return out


def code(path):  # UTF-8, or what Excel writes: UTF-16, or one byte for each letter
    with open(path, "rb") as f:
        if f.read(2) in (b"\xff\xfe", b"\xfe\xff"):
            return "utf-16"
    try:
        with open(path, encoding="utf-8-sig") as f:
            while f.read(1 << 20):
                pass
        return "utf-8-sig"
    except UnicodeDecodeError:
        return "cp1252"


def flat(data, name=""):  # every value of any other JSON with its full name
    if isinstance(data, (dict, list)) and data:
        for k, v in data.items() if isinstance(data, dict) else enumerate(data):
            yield from flat(v, "%s.%s" % (name, k) if name else str(k))
    else:
        yield [name, json.dumps(data) if isinstance(data, (dict, list)) else data]


def tables(path):
    """name, column names, rows read, rows in all"""
    if path.lower().endswith((".csv", ".tsv")):
        with open(path, newline="", encoding=code(path), errors="backslashreplace") as f:
            first = f.readline()
            f.seek(0)
            read = csv.reader(f, delimiter=max(",;\t|", key=first.count))
            head, *rows = itertools.islice(read, MOST + 1)
            more = sum(1 for _ in read)
        if any(clean(h) != h or NUMBER.fullmatch(h) for h in head):  # no line with names: the first line is data, too
            rows.insert(0, head)
            head = ["column %d" % (i + 1) for i in range(len(head))]
        yield "", head, [(r + [None] * len(head))[:len(head)] for r in rows if r], len(rows) + more
    elif path.lower().endswith(".json"):
        with open(path, encoding=code(path)) as f:
            data = json.load(f)
        rest = data
        for name, rows in data.items() if isinstance(data, dict) else [("", data)]:
            if isinstance(rows, list) and rows and all(isinstance(r, dict) for r in rows):
                head = list(dict.fromkeys(k for r in rows for k in r))
                yield name, head, [[json.dumps(r[k], ensure_ascii=False) if isinstance(r.get(k), (list, dict)) else r.get(k) for k in head] for r in rows], len(rows)
                rest = {k: v for k, v in rest.items() if k != name} if isinstance(rest, dict) else []
        if rest and sys.argv[1] == "changes":
            rows = list(flat(rest))
            yield "names and values", ["name", "value"], rows, len(rows)
    else:
        with tempfile.TemporaryDirectory() as box:
            for end in "", "-wal", "-shm":
                if os.path.exists(path + end):
                    shutil.copy(path + end, box + "/x.db" + end)
            db = sqlite3.connect(box + "/x.db")
            db.text_factory = lambda b: b.decode("utf-8", "replace")
            for name, sql in db.execute("SELECT name, sql FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").fetchall():
                table = '"%s"' % name.replace('"', '""')
                try:
                    read = db.execute("SELECT * FROM %s LIMIT %d" % (table, MOST))
                    rows = read.fetchall()
                    yield " ".join(sql.split())[:600], [c[0] for c in read.description], rows, len(rows) if len(rows) < MOST else db.execute("SELECT count(*) FROM " + table).fetchone()[0]
                except sqlite3.Error as e:
                    print("%s %s: not readable (%.100s)" % (path, name, e))
            db.close()


def column(name, values, secret):
    full = [v for v in values if v not in (None, "")]
    kinds = sorted({type(v).__name__ for v in full})
    different = collections.Counter(map(str, full))
    short = lambda v: clean("%.300s" % (v,))[:40]
    if (secret or HIDDEN.search(str(name))) and not all(map(PLAIN.match, different)):
        out = "(hidden), %d different" % len(different)
    elif len(different) <= 8:
        out = ", ".join(sorted("%s (%d)" % (short(v), n) for v, n in different.items()))
    else:
        out = ("%s to %s, " % (short(min(full)), short(max(full))) if len(kinds) == 1 else "") + "%d different" % len(different)
    return "%s: %s" % (name, out) + (", types " + "+".join(kinds) if len(kinds) > 1 else "") + (", %d empty" % (len(values) - len(full)) if len(full) < len(values) else "")


def line(row):
    return "|".join("" if v is None else "%.80s" % v for v in row)


def pair(old, new):  # of two long texts only the part that differs
    if not (isinstance(old, str) and isinstance(new, str) and max(len(old), len(new)) > 400):
        return "%s -> %s" % (old, new)
    i = max(0, len(os.path.commonprefix([old, new])) - 60)
    return " -> ".join("..." * (i > 0) + v[i:i + 300] + "..." * (len(v) > i + 300) for v in (old, new))


def changes(name, old, new, most):
    a, b = [{t.split(" (")[0]: (head, rows) for t, head, rows, _ in tables(p)} if os.path.exists(p) else {} for p in (old, new)]
    same = []
    for t in dict.fromkeys([*a, *b]):
        (ha, ra), (hb, rb) = a.get(t, ([], [])), b.get(t, ([], []))
        one = ha == hb and all(len({r[0] for r in rows}) == len(rows) for rows in (ra, rb) if rows) and ra and rb  # the first column names the row
        A, B = [{(r[0] if one else (tuple(map(str, r)), n)): r for r, n in numbered(rows)} for rows in (ra, rb)]
        out = [("- ", k) for k in A if k not in B] + [("+ ", k) for k in B if k not in A] + [("  ", k) for k, r in B.items() if k in A and list(A[k]) != list(r)]
        if out or ha != hb:
            print("\n===== %s %s, %d rows differ (- gone, + new, old -> new): %s" % (name, t.replace("CREATE TABLE ", ""), len(out), "|".join(map(str, hb or ha))))
            for sign, k in out[:min(120, most)]:
                x, y = [hide(h, rows[k]) if k in rows else None for h, rows in ((ha, A), (hb, B))]
                print(sign + ("|".join(pair(p, q) if o != n else line([q]) for o, n, p, q in zip(A[k], B[k], x, y)) if x and y else line(x or y)))
            if len(out) > min(120, most):
                print("... and %d more" % (len(out) - min(120, most)))
            most -= min(len(out), 120, most)
        else:
            same.append("%s (%d rows)" % (t.replace("CREATE TABLE ", "") or name, len(rb)))
        if len(rb) == MOST:
            print("Only the first %d rows of this table were compared; near the end, a row that only moved can be listed." % MOST)
    print("%s, unchanged: %s" % (name, ", ".join(same) or "nothing"))
    return most


def numbered(rows):  # equal rows are counted, so that one more of them shows
    seen = {}
    for r in rows:
        k = tuple(map(str, r))
        seen[k] = seen.get(k, 0) + 1
        yield r, seen[k]


if sys.argv[1] == "changes":
    most = 240  # rows printed in all
    for i in range(2, len(sys.argv), 3):
        try:
            most = changes(*sys.argv[i:i + 3], most)
        except Exception as e:
            print("%s: changed, but not readable (%.100s)" % (sys.argv[i], e))
    sys.exit()
room = int(sys.argv[1])
for path in sys.argv[2:]:
    try:
        found = sorted(tables(path), key=lambda t: t[3])
    except Exception as e:
        print("%s: not readable (%.100s)" % (path, e))
        continue
    for name, head, rows, total in found:
        text = "\n===== %s %s, %d rows: %s" % (path, name, total, "|".join(head))
        lines = [line(hide(head, [v[:500] if isinstance(v, str) else v for v in r])) for r in (rows if len(rows) <= 400 else rows[:3] + rows[-1:])]
        if len(rows) <= 400 and sum(map(len, lines)) + len(lines) < min(room, 5000):
            text += "\n" + "\n".join(lines)
        elif rows:
            secret = settings(rows)
            text += ("\nof the first %d rows:" % len(rows) if total > len(rows) else "") + "\n" + "\n".join(column(h, [r[i] for r in rows], secret) for i, h in enumerate(head)) + "\nfirst and last rows:\n" + "\n".join(lines[:3]) + "\n...\n" + lines[-1]
        if len(text) > room:
            text = "\n===== %s %.60s: %d rows, not shown" % (path, name, total)
        room -= len(text)
        print(text)
