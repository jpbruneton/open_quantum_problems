"""Replay the integer certificate for the six mutually unbiased bases of C^5.

Run from the repository root (paths are resolved from this entry directory):

    python research/entries/six-mub-entropy-ququint/checks/replay.py            # sample of tiles
    python research/entries/six-mub-entropy-ququint/checks/replay.py --all      # all 4096 tiles
    python research/entries/six-mub-entropy-ququint/checks/replay.py --tiles 0:64

Steps:
1. Check the stored transcript data/global_entropy_tiles.txt: 4096 distinct tiles, the
   binary-tree identity nodes = 2 * leaves - 1 in every row, totals, SHA-256.
2. Regenerate the rational input with global_entropy_input.py and compare its SHA-256.
3. Compile global_entropy.cpp with the undefined-behaviour sanitizer (every signed
   overflow aborts) and assertions enabled, run the requested tiles, and compare each
   output row with the stored transcript.
4. Write data/replay_record.json.

Requires Python 3 and g++ with C++17, __int128 and OpenMP.
"""
import argparse, datetime, hashlib, json, os, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ENTRY = os.path.dirname(HERE)
DATA = os.path.join(ENTRY, "data")
TRANSCRIPT = os.path.join(DATA, "global_entropy_tiles.txt")
TRANSCRIPT_SHA = "f48a337de8e286c9ec41e1910f2bdc0b07154510659e85aa194df5076a9bc1d1"
INPUT_SHA = "66618744222b13a8c589a627b320ea331182978b9c865573dc5c6dca3a615215"
LEVEL, NTILES = 12, 4096
SAMPLE = [0, 1, 16, 31, 100, 1000, 2047, 2048, 3000, 4095]


def sha(data):
    return hashlib.sha256(data).hexdigest()


def check_transcript():
    raw = open(TRANSCRIPT, "rb").read()
    rows = {}
    totals = [0, 0, 0, 0]
    depth = 0
    for line in raw.decode().splitlines():
        t, strict, local, outside, nodes, d = map(int, line.split())
        assert t not in rows, f"tile {t} repeated"
        assert nodes == 2 * (strict + local + outside) - 1, f"tile {t}: nodes != 2 leaves - 1"
        rows[t] = line.strip()
        for i, v in enumerate((strict, local, outside, nodes)):
            totals[i] += v
        depth = max(depth, d)
    assert sorted(rows) == list(range(NTILES)), "tiles missing"
    return rows, {
        "sha256": sha(raw), "sha256_expected": TRANSCRIPT_SHA, "tiles": len(rows),
        "strict_leaves": totals[0], "local_leaves": totals[1], "excluded_leaves": totals[2],
        "nodes": totals[3], "max_depth": depth,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--all", action="store_true", help="replay all 4096 tiles")
    ap.add_argument("--tiles", help="half-open range a:b of tiles to replay")
    ap.add_argument("--threads", type=int, default=os.cpu_count() or 1)
    args = ap.parse_args()

    rows, summary = check_transcript()
    ok = summary["sha256"] == TRANSCRIPT_SHA
    print("transcript:", json.dumps(summary))

    with tempfile.TemporaryDirectory() as tmp:
        gen = subprocess.run([sys.executable, os.path.join(HERE, "global_entropy_input.py")],
                             check=True, capture_output=True).stdout
        input_sha = sha(gen)
        ok &= input_sha == INPUT_SHA
        print("input sha256:", input_sha, "expected", INPUT_SHA)
        exe = os.path.join(tmp, "global_entropy")
        cmd = ["g++", "-std=c++17", "-O3", "-fsanitize=undefined", "-fno-sanitize-recover=undefined",
               "-fopenmp", os.path.join(HERE, "global_entropy.cpp"), "-o", exe]
        subprocess.run(cmd, check=True)
        compiler = subprocess.run(["g++", "--version"], capture_output=True, text=True).stdout.splitlines()[0]

        if args.all:
            ranges = [(0, NTILES)]
        elif args.tiles:
            a, b = map(int, args.tiles.split(":"))
            ranges = [(a, b)]
        else:
            ranges = [(t, t + 1) for t in SAMPLE]
        env = dict(os.environ, OMP_NUM_THREADS=str(args.threads))
        replayed, mismatches = 0, []
        for a, b in ranges:
            out = subprocess.run([exe, str(LEVEL), str(a), str(b)], input=gen, env=env,
                                 capture_output=True, check=True).stdout.decode()
            for line in out.splitlines():
                t = int(line.split()[0])
                replayed += 1
                if " ".join(line.split()) != rows[t]:
                    mismatches.append({"tile": t, "replayed": line.strip(), "stored": rows[t]})
        ok &= not mismatches and replayed == sum(b - a for a, b in ranges)

    record = {
        "date": datetime.date.today().isoformat(), "compiler": compiler, "flags": cmd[1:6],
        "transcript": summary, "input_sha256": input_sha, "input_sha256_expected": INPUT_SHA,
        "tiles_replayed": replayed, "ranges": ranges, "mismatches": mismatches, "ok": bool(ok),
    }
    with open(os.path.join(DATA, "replay_record.json"), "w") as f:
        json.dump(record, f, indent=1)
    print(f"replayed {replayed} tiles, {len(mismatches)} mismatches, ok = {ok}")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
