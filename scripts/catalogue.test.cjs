const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const katex = require("katex");
const { transformSync } = require("next/dist/build/swc");

const root = path.resolve(__dirname, "..");
const cache = new Map();

// Compile the actual app modules with the project's existing compiler. No
// browser, network, generated files or extra dependencies are needed.
function loadApp(relative) {
  const filename = path.resolve(root, relative);
  if (cache.has(filename)) return cache.get(filename).exports;
  let source = fs.readFileSync(filename, "utf8");
  const { code } = transformSync(source, {
    filename,
    jsc: {
      parser: { syntax: "ecmascript", jsx: true },
      target: "es2020",
      transform: { react: { runtime: "automatic" } },
    },
    module: { type: "commonjs" },
  });
  const module = { exports: {} };
  cache.set(filename, module);
  const localRequire = (id) => {
    if (!id.startsWith(".")) return require(id);
    const target = path.resolve(path.dirname(filename), id.endsWith(".js") ? id : `${id}.js`);
    return loadApp(path.relative(root, target).split(path.sep).join("/"));
  };
  const run = vm.runInThisContext(`(function(module, exports, require) { ${code}\n})`, { filename });
  run(module, module.exports, localRequire);
  return module.exports;
}

const data = loadApp("app/data/problems.js");
const { ALL_PROBLEMS, PROBLEMS, ARCHIVED_PROBLEMS, CATEGORIES, HORIZONS, STATUSES, EVIDENCE_KINDS, REVIEW, LITERATURE_UPDATE, LITERATURE_UPDATES, CORRECTION_LOG, CORRECTION_LOGS, getProblem, problemsByCat } = data;
const views = loadApp("app/views.js");
const render = (view, props) => renderToStaticMarkup(React.createElement(view, props));
const originalSeries = { M: 11, B: 12, QF: 10, E: 15, N: 10, C: 10, A: 18, U: 5, O: 9, F: 11 };
const additions = ["M12", "M13", "B13", "B14", "B15", "E16", "N11", "C11", "C12", "A19", "QF11", "O10"];
const archiveTargets = { M3: ["M2"], M11: ["C10"], E2: ["E1"], E15: ["F7"], N9: ["N6", "N5"], A16: ["A11"], QF4: ["QF1", "QF3", "QF5"], F2: ["F3", "F1"], F11: ["F8", "O7"], U5: [] };

function validUrl(value, label) {
  const url = new URL(value);
  assert.equal(url.protocol, "https:", `${label}: source must use HTTPS`);
  assert.ok(!url.username && !url.password, `${label}: no credentials in URLs`);
}

test("all 111 original IDs remain addressable; 12 additions and 10 archives are counted correctly", () => {
  assert.equal(ALL_PROBLEMS.length, 296);
  assert.equal(PROBLEMS.length, 286);
  assert.equal(ARCHIVED_PROBLEMS.length, 10);
  assert.equal(new Set(ALL_PROBLEMS.map((p) => p.id)).size, ALL_PROBLEMS.length);
  for (const [prefix, n] of Object.entries(originalSeries)) {
    for (let i = 1; i <= n; i++) assert.ok(getProblem(`${prefix}${i}`), `lost original ${prefix}${i}`);
  }
  for (const id of additions) assert.ok(PROBLEMS.some((p) => p.id === id), `missing active addition ${id}`);
  assert.equal(REVIEW.added, additions.length);
});

test("archives point to active parents and never appear in active category lists", () => {
  assert.deepEqual(ARCHIVED_PROBLEMS.map((p) => p.id).sort(), Object.keys(archiveTargets).sort());
  for (const p of ARCHIVED_PROBLEMS) {
    assert.deepEqual([...p.archive.targets].sort(), [...archiveTargets[p.id]].sort(), p.id);
    assert.equal(p.archive.kind, p.id === "U5" ? "background" : "merged");
    assert.ok(p.archive.reason);
    assert.ok(!problemsByCat(p.cat).some((entry) => entry.id === p.id), p.id);
    for (const id of p.archive.targets) assert.ok(getProblem(id) && !getProblem(id).archive, `${p.id} -> ${id}`);
  }
});

test("every entry has valid metadata, references and internal relations", () => {
  for (const p of ALL_PROBLEMS) {
    for (const key of ["id", "title", "statement", "cat"]) assert.ok(typeof p[key] === "string" && p[key].trim(), `${p.id}.${key}`);
    assert.ok(typeof (p.definition || p.context) === "string" && (p.definition || p.context).trim(), `${p.id}: definition or context`);
    assert.ok(CATEGORIES.some((c) => c.slug === p.cat), p.id);
    assert.ok(HORIZONS[p.horizon] && STATUSES[p.status], p.id);
    assert.equal(new Date(p.reviewedAt).toISOString().slice(0, 10), p.reviewedAt, `${p.id}: review date`);
    assert.ok(p.reviewedAt >= REVIEW.date && p.reviewedAt <= LITERATURE_UPDATE.date, `${p.id}: review date outside recorded review window`);
    assert.ok(p.refs.length > 0, `${p.id}: references`);
    for (const ref of p.refs) {
      assert.ok(ref.label, `${p.id}: source label`);
      assert.ok(ref.url, `${p.id}: missing source URL for ${ref.label}`);
      validUrl(ref.url, p.id);
    }
    for (const rel of p.relations) {
      assert.ok(getProblem(rel.id), `${p.id}: unknown related ID ${rel.id}`);
      assert.notEqual(rel.id, p.id, `${p.id}: self-relation`);
      assert.ok(["parent", "benchmark", "reduction", "related"].includes(rel.type), `${p.id}: relation type`);
    }
    for (const item of p.evidence) {
      assert.ok(EVIDENCE_KINDS[item.kind], `${p.id}: unknown evidence kind ${item.kind}`);
      assert.ok(item.summary, `${p.id}: evidence scope`);
      validUrl(item.url, p.id);
      if (item.date) {
        assert.equal(new Date(item.date).toISOString().slice(0, 10), item.date, `${p.id}: evidence date`);
        const correction = CORRECTION_LOGS.find((log) => log.ids.includes(p.id));
        const sourceReviewDate = correction && correction.date > p.reviewedAt
          ? correction.date : p.reviewedAt;
        assert.ok(item.date <= sourceReviewDate, `${p.id}: future evidence presented as already reviewed`);
      }
      if (item.version) assert.match(item.version, /^v[1-9]\d*$/, `${p.id}: version`);
    }
    for (const item of p.provenance) {
      assert.ok(item.summary, `${p.id}: provenance summary`);
      validUrl(item.url, p.id);
    }
  }
});

test("targeted literature updates preserve untouched review dates and expose pending claims", () => {
  // 9 December (superseded as latest by 10 December): issues #103-#110, the arXiv listing of 9 December, new versions of cited works and third-party Lean formalizations of cited sources.
  // 10 December (superseded as latest by 11 December): issues #111-#117 (N21, E9 and E17, N22, A32, F12; PN6 is a proposal), the arXiv listing of 10 December (C6, E31, A32, A6, N10) and new versions of sources cited in C12, F9 and C15.
  // 11 December (superseded as latest by 14 December): the arXiv listing of 11 December (C18, F15) and the second B14 torus claim with the earlier unsubmitted torus candidate proof of Hou (16 October); no status change.
  // 14 December (superseded as latest by 15 December): issues #120 and #122-#127 (E35, N22, PM2 and PO4 are proposals, E9, A24, B19) the completed N15 ridge closure (issue #105) and issue #128 (Lean verified for O13 and A37, not PN6); PM2 claimed solved, PO4 improved. The arXiv listing of 14 December adds E36 (claimed solved) and progress on A41; new versions of cited sources update R3, A54, M6 and M18.
  // 15 December (superseded as latest by 16 December): issues #131 (F12), #132 (E28), #133 (C11) and #134 (PQF3, a proposal, improved); the arXiv listing of 15 December (E35, U4, E7 and F20 claimed solved; a second claimed solution of A31, Lean verified; progress on C11, C1, C2, C5, C10, C16, A5, A24, B10 and B14; new entries C21, C22, C23, M22, M23, R5 and A58) and new versions of sources cited in E9, QF5, C13, C2, C10 and F9.
  // 16 December (superseded as latest by 17 December): issues #135-#140. A36 claimed solved by combining Ye's conditional theorem (issue #136) with OpenAI's claimed proof of Schanuel's conjecture, Lean verified on both halves linked by identical statements (maintainer, 16 December); C21 was already excluded in October (trureturing #14443). PO4 (a proposal) claimed solved and Lean verified (issue #138). Progress on E28 (#135), F12 (#137), N22 (#139) and A50 (#140, four layers impossible).
  // 17 December: issues #141-#150 (A59, A52, A60 claimed solved; A59 and A60 Lean verified; A43 and A57 progress; new N23 and E37; PN6, a proposal, Lean verified; M6 declined) and the arXiv listing of 17 December (E20 claimed solved, R4 improved, new N24 claimed solved and Lean verified; C11 corrected to Mao-Fang v2). Lean verified entries are closed to further proofs (maintainer, 17 December).
  // 18 December: follow-ups to #142, #147 and #148 (smaller A59 witness, A60 verification log) and issues #151-#157: A59 positive results for q <= 20 (#151), N12 chronology (#152), C14 claimed solved and Lean verified (#153, after trureturing PR #30875 and an anonymous Zenodo preprint), A43 read for strip tripartitions (#155), A52 Lean verified (#156), A57 parametrization (#157); #154 (N22) declined.
  // 21 December: issues #160-#173 (A41 claimed solved, negative, by Yuxuan Zhang's 59-qubit code; progress on A41, A50, A57, E14, N18, C11, F12, F19, F16; Jaime Nistal's unsubmitted F19 and F16 results; new B28, E38, E39; #171 (QF1) declined).
  // 22 December: issues #174-#178 (N13 progress; new C24, negative, and C25, both claimed solved; E3 and E12 progress) and the arXiv listing of 21 December with replacements, Palomar and Hexagon since 18 December: N7, M14 and new B29 claimed solved; A24 (Lu-Ding as main claimed solution) and A30 Lean verified; progress on O6 (with Gladden's earlier proof), O5, O12, C1, C6, A50, E27, A48, A34, N14, A32, E14, N11, E1, E19, N12, E30, A33, E6, M2, U1, B1 and O10 (xiaotai-yang/open-math-physics before Goel).
  // 23 December: issues #189 (revision), #191, #193-#199 and the arXiv listing of 23 December with replacements, Palomar and Hexagon: N16 claimed solved and Lean verified (#197, with Bo Chen's earlier result); A43 (#191) and G2 (#194, #195) improved; progress on N12 (Wildberger's earlier Lean bound), A57, B26 (Zhang-Cui first for K = 4), B28, E14 and twenty other entries; then issues #200 (B26 through 22 orbitals and 12 particles) and #201 (A40 one-output M3 codes through 27 inputs), both progress.
  // 24 December: issues #202-#209 and the arXiv listing of 24 December with replacements, Palomar and Hexagon: progress on N18, N12, B28, C11, QF5 (claimed, improved), A36, F18; #206 (N1) declined; proposal PO1 claimed solved (Chen, Ding and Lu, not h = 0), no badge; progress on 21 other entries. #183 and #210 not integrated.
  // 26 December: issues #211-#224 and the arXiv listing of 25 December with replacements, Palomar, Hexagon and Physics Commons: N14 (#217) and N18 (#222 with #202) claimed solved, no badge; G6 improved; Lean verified for M14, E32, E36, N23, C24, F17 and O12 (Kuprel, #211-#214 and #219-#221, builds not rerun) and E18 (Kuprel, public repository; #210 was withdrawn and is not cited); proposal PA3 improved; new entries A61 (qubit chains, improved) and A62 (few-round query simulation, open); proposal PN5 claimed solved (#215), no badge; progress on E14 (#216), N22 (#218) and 33 other entries, with revisions of #200, #201 and #203.
  // 27 December: issue #225 (A60 progress: uniform average mixing on every cycle, Quantum4242; status and badge unchanged) and the 26 December update of issue #205 (C11: three-word optimality, q5 < 0.221493956, degree-two constant 1/250000).
  // 29 December: issues #227 (N15, Yang's earlier argument, with Zhang's general proof first), #228 (F16 certified few-photon bounds), #229 (E14 AME(15,24)) and #231 (C11 lower bound 0.2214481322), #230 (E28) declined; Palomar, Hexagon, Physics Commons and the watched repositories since 26 December: E22 claimed solved and Lean verified (Bogner, sqrt-CDS, build not rerun); M15 claimed solved, negative, no badge; B4 improved; progress on 22 other entries.
  // 30 December: issues #232 (N8, Romashov), #242 (B28, Kuprel: the first zero lies below 0.47, Lean, no badge, status unchanged), #233 (M20, Amin), #234-#236, #239, #240 (N5, Maley, I3322 in dimensions 5-10), #237 (C11, Aharodni) and #241 (N6, Yang), all progress; the arXiv listing of 30 December with replacements (math.CO screened from today), Palomar, Hexagon, Physics Commons and the watched repositories: E39 claimed solved (negative, Sen-Lami-Rubboli) and C18 claimed solved (Yi Yu, Theorem M), no badge; M15 re-anchored on Jiang-Liu's nine-proton counterexample; progress on 26 other entries, with earlier F19 results now credited.
  // 31 December: issues #243 (proposal PU2, Ye: qubit cutoffs 4 and 3 in Lean, exact qutrit chain cutoff 14, qutrit squares at least 18; Wakaura's and Stone's earlier results credited) and #244 (B26, Zhao and Yu: growing even cuts with the middle half-degree at most quadratic in the smallest), both progress; B26 brought up to date with Nie's later versions and Zhang-Cui's later notes.
  // 1 January 2027: OpenAI Math Release of 31 December (vacuum-collapse series, family 390): G3 classical context (weak and strong censorship fail on an open set of asymptotically flat vacuum data), H2 adjacent progress (Lean-only smooth Cauchy-horizon crossing near AdS, no black hole claimed); singularity survey: G10 (OpenAI family 260, classical spacetime Penrose inequality claimed; Yao's two-vacuum scope counterexample) and G3 (OpenAI family 264, near-Kerr square-integrable inextendibility); no status change.
  // 2 January 2027: the arXiv listing of 1 January with replacements and the sweep: A32 (Kuprel) and M15 (atomic counterexample) Lean verified, builds not rerun; B27 partial Lean (boxes of Z^D), no badge; progress or new versions on E4, A36, A42, A49, B8, B9, E14, E31, M17 and proposals PN3 and SE1.
  assert.equal(LITERATURE_UPDATE.date, "2027-01-02");
  assert.deepEqual(LITERATURE_UPDATE.ids, ["A32", "M15", "E4", "A28", "B6", "F3", "E9", "A36", "A42", "A49", "B8", "B9", "B27", "E14", "E31", "M17", "A43", "N22", "E40", "G3", "G6", "G10", "H2", "A45", "M12", "M19", "E20", "E13", "B16", "E1", "E2", "E19", "F22", "A41", "C6", "N15", "M7", "LS4", "M2"]);
  for (const id of ["A32", "M15"]) assert.ok(getProblem(id).status === "claimed-solved" && getProblem(id).lean?.url && /not re(run|built)/.test(getProblem(id).lean.note), `${id}: Lean verified, build not rerun`);
  assert.ok(!getProblem("A45").lean && JSON.stringify(getProblem("A45")).includes("/issues/262") && JSON.stringify(getProblem("A45")).includes("zenodo.25882504"), "A45: large-loop disproof recorded (#262), no badge");
  assert.ok(getProblem("E20").evidence.filter((e) => e.role === "claimed-solution").length === 3 && getProblem("E20").evidence[0].url.includes("locking-distillable-entanglement"), "E20: earlier manuscripts credited first");
  assert.ok(!getProblem("M12").residual.includes("remains open, even granting"), "M12: residual corrected");
  assert.ok(!getProblem("B27").lean && JSON.stringify(getProblem("B27")).includes("c159df9b58d968143190e1c4f052f6ab9b36608e"), "B27: partial Lean recorded, no badge");
  assert.ok(JSON.stringify(getProblem("E14")).includes("suhailahmadrather/Real-AME-4-6-state"), "E14: Rather's earlier matrices credited");
  // 2 January, discussion #226: He's two preprints of 30 November, read from the author's copies (Zenodo records deleted); statuses unchanged.
  for (const [id, wrs, status] of [["A43", "WRS-P000661", "improved"], ["N22", "WRS-P000302", "open"]]) assert.ok((getProblem(id).status || "open") === status && getProblem(id).evidence.some((e) => e.role === "progress" && e.url.includes(wrs)), `${id}: He recorded as progress`);
  assert.equal(LITERATURE_UPDATES[1].date, "2027-01-01");
  // 1 January, issues #254-#258: #255 (A45 claimed solved, negative: Maley's 88-vertex cubic counterexample at depth four; Tiwari, Qian-Yu and Song's archive credited), #258 (M15, Leach's nine- and twelve-proton gaps, with Nie's eight-proton minimum at large separation), #254 (F19, W. Ma's factor 1.117210; chronology corrected, Wang's notes of 27 November credited), #256 (B26, Lean formalization of Zhao-Yu v3, no badge); #257 (QF1) declined.
  assert.deepEqual(LITERATURE_UPDATES[1].ids, ["A45", "M15", "F19", "B26", "G3", "G9", "G10", "G13", "G14", "H2", "G15", "G16", "G17", "G18", "LS1", "LS2", "LS3", "LS4", "LS5", "LS6", "LS7"]);
  assert.ok(getProblem("A45").status === "claimed-solved" && !getProblem("A45").lean && JSON.stringify(getProblem("A45")).includes("/issues/255") && JSON.stringify(getProblem("A45")).includes("zenodo.25867937"), "A45: claimed solved (#255), no badge");
  assert.ok(getProblem("M15").status === "claimed-solved" && getProblem("M15").evidence.some((e) => e.url.includes("2701.00688v1") && e.role === "progress") && getProblem("M15").evidence.some((e) => e.url.includes("2701.00445v1")), "M15: #258 and Nie recorded as progress");
  assert.ok(getProblem("F19").status === "improved" && JSON.stringify(getProblem("F19")).includes("/issues/254") && JSON.stringify(getProblem("F19")).includes("0ba5e43"), "F19: #254 and Wang's notes");
  assert.ok(!getProblem("B26").lean && JSON.stringify(getProblem("B26")).includes("0b534e790d9dc489aa6033bc50550a6a40dba359") && JSON.stringify(getProblem("B26")).includes("/issues/256"), "B26: Lean of Zhao-Yu v3 recorded, no badge");
  assert.ok(!JSON.stringify(getProblem("QF1")).includes("/issues/257"), "QF1: #257 declined");
  for (const [id, source, kind] of [["G13", "2605.05326v1", "preprint"], ["G14", "2509.03587v3", "published"]]) {
    const entry = getProblem(id);
    assert.equal(entry.status, "open");
    assert.equal(entry.horizon, "programme");
    assert.ok(entry.reviewedAt >= "2027-01-01", id);
    assert.ok(entry.evidence.some(e => e.url.endsWith(source) && e.kind === kind), id);
  }
  for (const [id, status, source] of [["G9", "open", "/pc91569/proof.md"]]) {
    const entry = getProblem(id);
    assert.equal(entry.status, status);
    assert.ok(entry.reviewedAt >= "2027-01-01", id);
    assert.ok(entry.evidence.some(e => e.url.includes(source)), id);
    assert.ok(entry.provenance.length, id);
  }
  assert.ok(getProblem("G10").refs.some((r) => r.url.includes("The-spacetime-Penrose-inequality-and-enclosing-area")) && getProblem("G10").evidence.some((e) => e.url.includes("zenodo.org/records/25562452")) && getProblem("G10").status === "open", "G10: OpenAI classical claim and Yao's scope counterexample, status unchanged");
  assert.ok(getProblem("G3").refs.some((r) => r.url.includes("Square-Integrable-Connection-Near-a-Fixed-Kerr")), "G3: OpenAI near-Kerr censorship context");
  assert.ok(getProblem("H2").evidence.some((e) => e.url.includes("a2bbc6fd79ca59f967fa6599169d1e688ca75185")) && getProblem("H2").status === "open", "H2: OpenAI AdS statement as progress, status unchanged");
  assert.ok(getProblem("G3").refs.some((r) => r.url.includes("Vacuum-gravitational-collapse-I")) && getProblem("G3").status === "improved", "G3: OpenAI vacuum-collapse context");
  // G11 and G12 of the morning of 1 January were moved the same day to the proposals PG3 and PG4 (formulations of this catalogue, maintainer's decision); G13 and G14 keep their IDs.
  assert.ok(!getProblem("G11") && !getProblem("G12"), "G11 and G12 moved to proposals PG3 and PG4");
  // Their old /p/ URLs redirect permanently to the proposals, and the identifiers stay reserved.
  assert.deepEqual(data.MOVED_TO_PROPOSALS.map((it) => [it.id, it.key]), [["G11", "PG3"], ["G12", "PG4"]]);
  {
    const { PRIORITY_RECORDS } = loadApp("app/data/proposals.js");
    for (const it of data.MOVED_TO_PROPOSALS) assert.ok(!getProblem(it.id) && PRIORITY_RECORDS.some((p) => p.key === it.key && !p.withdrawal), `${it.id}: redirect target ${it.key} exists`);
    const route = fs.readFileSync(path.join(root, "app/p/[id]/page.js"), "utf8");
    assert.ok(route.includes("MOVED_TO_PROPOSALS") && route.includes("permanentRedirect(`/np/${m.key}`)"), "/p/G11 and /p/G12 redirect to /np/PG3 and /np/PG4");
    const config = fs.readFileSync(path.join(root, "next.config.mjs"), "utf8");
    for (const it of data.MOVED_TO_PROPOSALS) assert.ok(config.includes(`source: "/p/${it.id}", destination: "/np/${it.key}", permanent: true`), `${it.id}: HTTP redirect`);
  }
  assert.equal(LITERATURE_UPDATES[2].date, "2026-12-31");
  // 31 December, second part: issues #245 (G2 claimed solved, Gibson), #252 (G2, Ramirez Atienza), #246-#247 (N15, N17, N6, Yang), #248 (E14, Ge-Zang-Tian), #250 (B26, Zhao-Yu v3, with Nie v7.0-v8.0 and Zhang-Cui), #251 (M17, Maley), #253 (C24, Malkoochi, with Stone); the arXiv listing of 31 December and the sweep: PM3 claimed solved conditional on M5 (Teufel), N1 Khodaiemehr v2 (no badge), H1, M4, C6, E13, N5, C25, F19, A57, U1, B8, B10.
  assert.deepEqual(LITERATURE_UPDATES[2].ids, ["B26", "G2", "H1", "E14", "E13", "N1", "N15", "N17", "N6", "N5", "C24", "C6", "C25", "M17", "M5", "M4", "U1", "F19", "A57", "B8", "B10"]);
  assert.ok(getProblem("G2").status === "claimed-solved" && !getProblem("G2").lean && getProblem("G2").provenance.some((x) => x.url?.includes("/issues/245")) && getProblem("G2").provenance.some((x) => x.url?.includes("/issues/252")), "G2: claimed solved (#245), #252 progress, no badge");
  assert.ok(!getProblem("N1").lean && getProblem("N1").evidence.some((e) => e.url.includes("2611.01524v2")), "N1: Khodaiemehr v2, no badge");
  for (const [id, n] of [["N15", 247], ["E14", 248], ["B26", 250], ["M17", 251], ["C24", 253]]) assert.ok(JSON.stringify(getProblem(id)).includes(`/issues/${n}`), `${id}: issue #${n} recorded`);
  {
    const pm3 = loadApp("app/data/proposals.js").PROPOSALS.flatMap((g) => g.items).find((x) => x.key === "PM3");
    assert.ok(pm3.status === "claimed-solved" && !pm3.lean && JSON.stringify(pm3).includes("2612.48330v1"), "PM3: claimed solved conditional on M5, no badge");
  }
  assert.ok(getProblem("B26").provenance.some((x) => x.url?.endsWith("/issues/244")) && getProblem("B26").status === "improved", "B26: #244 recorded as progress");
  {
    const pu2 = loadApp("app/data/proposals.js").PROPOSALS.flatMap((g) => g.items).find((x) => x.key === "PU2");
    assert.ok(pu2.why.includes("/issues/243") && pu2.why.includes("deeptell-inc/ff-cutoff-square-lattice") && pu2.why.includes("blakestone-x/math") && !pu2.status, "PU2: #243 recorded as progress with Wakaura and Stone credited");
  }
  assert.equal(LITERATURE_UPDATES[3].date, "2026-12-30");
  assert.deepEqual(LITERATURE_UPDATES[3].ids, ["E39", "C18", "N6", "N5", "N8", "C11", "M20", "M15", "N4", "A36", "M1", "F19", "E19", "B29", "F22", "A60", "N7", "E9", "E23", "E27", "C1", "C16", "C25", "B21", "A57", "A11", "F3", "F16", "O10", "B28"]);
  for (const [id, n] of [["N8", 232], ["M20", 233], ["N5", 240], ["C11", 237], ["N6", 241], ["B28", 242]]) assert.ok(JSON.stringify(getProblem(id)).includes(`/issues/${n}`), `${id}: issue #${n} recorded`);
  assert.ok(getProblem("E39").status === "claimed-solved" && !getProblem("E39").lean, "E39: claimed solved, no badge");
  assert.ok(getProblem("C18").status === "claimed-solved" && !getProblem("C18").lean, "C18: claimed solved, no badge");
  assert.ok(getProblem("M15").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.01926")), "M15: Jiang-Liu nine-proton counterexample");
  assert.equal(getProblem("M20").status, "improved", "M20: #233 recorded as progress");
  assert.ok(!JSON.stringify(PROBLEMS).includes("/issues/238"), "#238 withdrawn by its author, not cited");
  assert.equal(LITERATURE_UPDATES[4].date, "2026-12-29");
  assert.deepEqual(LITERATURE_UPDATES[4].ids, ["E22", "M15", "B4", "C11", "N15", "E14", "F16", "N17", "B26", "A60", "E19", "E35", "C12", "C23", "A48", "B1", "B14", "B27", "C5", "C16", "E1", "M5", "M19", "N24", "O10", "M4", "M2", "N6", "N5", "N1", "O6", "A29", "E20", "E31", "G6"]);
  for (const [id, n] of [["N15", 227], ["F16", 228], ["E14", 229], ["C11", 231]]) assert.ok(getProblem(id).provenance.some((item) => item.url?.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  assert.ok(getProblem("E22").status === "claimed-solved" && getProblem("E22").lean?.url.includes("37edfaced1acb1d52d74996767aa7fc4be917118") && /build was not rerun here/.test(getProblem("E22").lean.note), "E22: claimed solved, Lean verified, build not rerun");
  assert.equal(getProblem("M15").status, "claimed-solved", "M15: claimed solved (badge added on 2 January 2027)");
  assert.equal(getProblem("B4").status, "improved");
  assert.ok(!JSON.stringify(getProblem("E28")).includes("/issues/230"), "E28: #230 declined");
  assert.equal(LITERATURE_UPDATES[5].date, "2026-12-27");
  assert.deepEqual(LITERATURE_UPDATES[5].ids, ["A60", "C11", "N15"]);
  assert.ok(getProblem("A60").status === "claimed-solved" && getProblem("A60").lean && getProblem("A60").provenance.some((x) => x.url?.endsWith("/issues/225")), "A60: #225 recorded, status and badge unchanged");
  assert.equal(LITERATURE_UPDATES[6].date, "2026-12-26");
  assert.deepEqual(LITERATURE_UPDATES[6].ids, ["N14", "N18", "G6", "N15", "M14", "E18", "E32", "E36", "N23", "C24", "F17", "O12", "A61", "A62", "E14", "N22", "N12", "B26", "A40", "N13", "N11", "N5", "E6", "E13", "E16", "E17", "E19", "E25", "E37", "C1", "M1", "M2", "M6", "M13", "M17", "B10", "B14", "B16", "QF1", "QF8", "A6", "A11", "A12", "A42", "A53", "U1", "F3", "F4", "QG6"]);
  for (const [id, n] of [["M14", 211], ["E32", 212], ["N23", 213], ["E36", 214], ["E14", 216], ["N14", 217], ["N18", 222], ["N22", 218], ["N11", 223], ["N15", 224], ["C24", 219], ["F17", 220], ["O12", 221]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  for (const [id, commit] of [["M14", "ebb9968ecf611255464786fae9cdf7214ed09093"], ["E32", "42f9915771facbd82915d371811617c074f6347f"], ["N23", "8afda7aab96b4b56b974c49845e38ffeff469715"], ["E36", "21715e91cc8955c40a0bb4e71c49a7ef3a774a6a"], ["C24", "d1830acbfd0310c01cd5891875596ade60c889b3"], ["F17", "907e12dd67613e6b8870f5d15fe4cb883dc07109"], ["O12", "159ef72b85a033955505732594344b16b974a61c"]]) {
    const p = getProblem(id);
    assert.ok(p.status === "claimed-solved" && p.lean?.url.includes(commit) && /build was not rerun here|No build was rerun here/.test(p.lean.note), `${id}: claimed solved, Lean verified at ${commit.slice(0, 7)}, build not rerun`);
    assert.ok(p.evidence.some((e) => e.lean && e.role === "claimed-solution" && e.url.includes(commit)), `${id}: evidence of Kuprel's formalization`);
  }
  assert.ok(getProblem("M14").lean.note.includes("Not formalized: the equality cases"), "M14: scope of the badge stated");
  assert.ok(getProblem("N14").status === "claimed-solved" && !getProblem("N14").lean && getProblem("N14").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("zenodo.25562778")), "N14: Huang's claimed solution, no badge (part A outside Lean)");
  assert.ok(getProblem("N14").leanFormulations.some((f) => f.url.includes("AkihiM/bell-rigidity-lean/tree/8e91430fb1510d697a6ee74c5413941aa0c989e6")), "N14: Huang's Lean source for part B");
  assert.ok(getProblem("N18").status === "claimed-solved" && !getProblem("N18").lean && ["c26e1b0864df77aae85d2b1250a5f874770bff4d", "6d3c320f843d58418d929c8990c54d9e02237fd8"].every((c) => getProblem("N18").evidence.some((e) => e.role === "claimed-solution" && e.url.includes(c))), "N18: Escrig and Kuprel, claimed solved, no badge");
  assert.ok(getProblem("E18").status === "claimed-solved" && getProblem("E18").lean?.url.includes("614b0ab2af52c7aacc80dcfaeb27be8975034224") && !JSON.stringify(getProblem("E18")).includes("/issues/210"), "E18: Lean verified; the withdrawn issue #210 is not cited");
  assert.ok(getProblem("E19").status === "improved" && getProblem("E19").evidence.some((e) => e.url.includes("zenodo.25472047")) && !JSON.stringify(getProblem("E19")).includes("rc.3"), "E19: Li and Wang announced for 3x3 only");
  assert.ok(getProblem("N11").status === "improved" && getProblem("N11").evidence.some((e) => e.url.includes("zenodo.25649275")), "N11: violation at 173/250 (issue #223)");
  assert.ok(getProblem("N15").status === "improved" && ["7a99bd59d713afd0f1091fbfd01f8f6b87fa25d3", "2612.25533v1", "910ecf237e65dbc159a3db8f20e4755b88e05ce3"].every((u) => getProblem("N15").evidence.some((e) => e.url.includes(u))) && !getProblem("N15").residual.includes("the 2023 list is not certified complete"), "N15: quantum sharpness (Nistal first, issue #224) and the complete (2,2,4,4) list (Omar first)");
  assert.ok(getProblem("G6").status === "improved" && getProblem("G6").evidence.some((e) => e.url.includes("2612.39793v2")), "G6: improved");
  for (const id of ["E14", "N12", "B26", "A40"]) assert.ok(getProblem(id).status === "improved" && !getProblem(id).lean, `${id}: still improved, no badge`);
  for (const [id, commit] of [["B26", "a217db4d8600002361676c1fa807b57dbf223470"], ["A40", "67a87cbf37a2de666e0fa91d096d9907679d1753"], ["N12", "ab96b8b7c286f709bd407e6b0fcf12d43830f0ee"]]) assert.ok(getProblem(id).evidence.some((e) => e.url.includes(commit)), `${id}: revised pin of 25 December`);
  assert.ok(getProblem("N22").evidence.some((e) => e.role === "progress" && e.url.includes("2bcd782e7eee6155a00aa9895c65d7e0a5c18c87")), "N22: visibility 21/25 for a restricted class (issue #218)");
  const december24 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-24");
  assert.deepEqual(december24.ids, ["N18", "N12", "B28", "C11", "QF5", "A36", "F18", "O10", "E6", "C3", "A42", "F3", "F14", "H3", "M20", "A26", "E13", "M2", "C6", "M19", "B1", "E14", "U1", "C5", "N2", "N4", "A53", "A40"]);
  for (const [id, n] of [["N18", 202], ["N12", 203], ["B28", 204], ["C11", 205], ["QF5", 207], ["A36", 208], ["F18", 209]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  for (const id of ["N12", "B28", "C11", "QF5", "M20", "O10"]) assert.ok(getProblem(id).status === "improved" && !getProblem(id).lean, `${id}: still improved, no badge`);
  assert.ok(!JSON.stringify(getProblem("N1")).includes("/issues/206"), "N1: issue #206 declined");
  assert.ok(!JSON.stringify(getProblem("E6")).includes("2612.39274"), "E6: 2612.39274 set aside");
  const december23 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-23");
  assert.deepEqual(december23.ids, ["N16", "N12", "A43", "A57", "G2", "B26", "B28", "E14", "A40", "A41", "A53", "C1", "C3", "C6", "C11", "C12", "E6", "E9", "E11", "E28", "B11", "B14", "M4", "M5", "M6", "M13", "M19", "N6", "O10", "QG2", "R2"]);
  assert.ok(getProblem("N16").status === "claimed-solved" && getProblem("N16").lean, "N16: claimed solved, Lean verified (#197)");
  assert.equal(getProblem("A43").status, "improved", "A43: improved");
  for (const [id, n] of [["N16", 197], ["A43", 191], ["A57", 193], ["G2", 194], ["G2", 195], ["B26", 196], ["B28", 198], ["E14", 199], ["B26", 200], ["A40", 201]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  for (const id of ["B26", "A40"]) assert.equal(getProblem(id).status, "improved", `${id}: still improved after #200/#201`);
  assert.ok(getProblem("A40").evidence.some((e) => e.url.includes("DTitovAI")) && !JSON.stringify(getProblem("A40")).includes("issues/534"), "A40: Titov cited, Hernandez #534 (needs-changes) not cited");
  assert.ok(getProblem("B26").residual.includes("(7,22,30)") && !getProblem("B26").residual.includes("(5,14,24)") && !getProblem("B26").residual.includes("(5,10,16)"), "B26: residual follows #200 and the 31 December update (Nie v6.0, Zhang-Cui)");
  assert.ok(getProblem("N12").evidence.some((e) => e.url.includes("2612.05797v1")), "N12: Wildberger's earlier Lean bound");
  for (const id of ["A43", "N7", "N16"]) assert.ok(!JSON.stringify(getProblem(id)).includes("gjf-web"), `${id}: Gu's repository not cited`);
  const december22 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-22");
  assert.deepEqual(december22.ids, ["N13", "C24", "E3", "C25", "E12", "N7", "A24", "A30", "M14", "O6", "O5", "O12", "C1", "C6", "A50", "E27", "A48", "A34", "N14", "A32", "E14", "N11", "E1", "E19", "N12", "E30", "A33", "E6", "M2", "U1", "B1", "O10", "B29", "B28", "A57", "C11", "N23", "F15", "C2", "C5", "C10", "C13", "C16", "C20", "E16", "E9", "A23", "A25", "A42", "A45", "B5", "B10", "B16", "F9", "F21", "QF5", "QG3", "F19", "A41", "A40"]);
  // 22 December, third pass: issues #184-#190 (E14 power-of-two family, A41 n_min(8) >= 45, N11 POVM 0.631964, A40 finite-block obstructions, F19 three Fock levels, N12 filtered realignment, C11 five-use 0.221494076); #183 (F19) held; no status change.
  for (const [id, n] of [["E14", 184], ["A41", 185], ["N11", 186], ["A40", 187], ["F19", 188], ["N12", 189], ["C11", 190]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  for (const id of ["E14", "N11", "A40", "F19", "N12", "C11"]) assert.equal(getProblem(id).status, "improved", `${id}: improved`);
  assert.ok(getProblem("A41").status === "claimed-solved" && !getProblem("A41").lean, "A41: claimed solved, no Lean badge");
  assert.ok(!getProblem("F19").provenance.some((item) => item.url.includes("/issues/183")), "F19: issue #183 held");
  // 23 December: revision of issue #189 (commit 3934bb9): undetected entangled states exist, so the N12 residual no longer calls them open.
  assert.ok(!getProblem("N12").residual.includes("whether such entangled states exist is open") && getProblem("N12").residual.includes("Undetected entangled states exist"), "N12: residual follows the #189 revision");
  assert.ok(!JSON.stringify(getProblem("N12")).includes("35a4959") && getProblem("N12").refs.some((r) => r.url.includes("zenodo.24610879")), "N12: revised commit and Pullagurla's earlier one-copy bound");
  // 22 December, second pass: issues #179 (B28 window 0.4601-0.4992), #180 (A57 four questions), #181 (C11 qudit context) and the #141 follow-ups (N23 consolidated source, partial Lean).
  for (const id of ["B28", "A57", "C11"]) assert.equal(getProblem(id).status, "improved", `${id}: improved`);
  assert.ok(getProblem("N23").status === "claimed-solved" && getProblem("N23").lean, "N23: claimed solved, Lean verified since 26 December (issue #213)");
  for (const [id, n] of [["B28", 179], ["A57", 180], ["C11", 181]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  assert.ok(getProblem("A57").progress.includes("withdrew that claim"), "A57: #161 classification claim withdrawn by its author (#180)");
  for (const id of ["C25", "N7", "B29"]) assert.ok(getProblem(id).status === "claimed-solved" && !getProblem(id).lean, `${id}: claimed solved, no Lean badge`);
  for (const id of ["A24", "A30", "M2"]) assert.ok(getProblem(id).status === "claimed-solved" && getProblem(id).lean, `${id}: claimed solved, Lean verified`);
  assert.ok(getProblem("A24").lean.url.includes("Imine20") && getProblem("A24").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.01599v1")), "A24: Lu-Ding main claimed solution with its Lean formalization");
  for (const id of ["E3", "E12", "O6", "O10", "E14", "E30"]) assert.equal(getProblem(id).status, "improved", `${id}: improved`);
  assert.ok(getProblem("O6").evidence.some((e) => e.url.includes("VanGogh7777/c126-lean")), "O6: Gladden's earlier public proof");
  assert.ok(getProblem("O10").evidence.some((e) => e.url.includes("xiaotai-yang/open-math-physics")), "O10: the earlier repository draft credited");
  assert.ok(!JSON.stringify(getProblem("N7")).includes("gjf-web"), "N7: Gu's repository not cited");
  for (const [id, n] of [["N13", 174], ["C24", 175], ["E3", 176], ["C25", 177], ["E12", 178]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  const december21 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-21");
  assert.deepEqual(december21.ids, ["A41", "A50", "A57", "E14", "N18", "C11", "F12", "F19", "F16", "B28", "E38", "E39"]);
  assert.ok(getProblem("A41").status === "claimed-solved" && !getProblem("A41").lean, "A41: claimed solved (negative), no Lean badge");
  for (const id of ["A50", "A57", "E14", "C11", "F19", "B28", "E38"]) assert.equal(getProblem(id).status, "improved", `${id}: improved`);
  assert.equal(getProblem("E39").status, "claimed-solved", "E39: claimed solved (negative) on 30 December");
  assert.ok(getProblem("F12").status === "claimed-solved" && getProblem("F12").lean, "F12: still claimed solved, Lean verified");
  for (const [id, n] of [["E14", 160], ["A57", 161], ["A50", 162], ["N18", 163], ["B28", 164], ["C11", 166], ["A50", 169], ["F12", 170], ["A41", 172]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  const december18 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-18");
  assert.deepEqual(december18.ids, ["A59", "A60", "N12", "C14", "A43", "A52", "A57", "U1", "C17", "U4", "A42", "N11", "A35", "A18", "A28", "C1", "C2", "C11", "C18", "E26", "E19", "E10", "QG6", "F9", "R1", "F22", "B27", "O10"]);
  for (const id of ["C14", "A52"]) assert.ok(getProblem(id).status === "claimed-solved" && getProblem(id).lean, `${id}: claimed solved, Lean verified`);
  assert.ok(getProblem("A43").status === "improved" && getProblem("A57").status === "improved" && getProblem("N12").status === "improved", "A43 (improved since 23 December), A57 and N12 improved");
  assert.ok(getProblem("C14").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("trureturing/pull/30875")), "C14: trureturing first claimed solution");
  for (const [id, n] of [["A59", 151], ["C14", 153], ["A43", 155], ["A52", 156], ["A57", 157]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: provenance of issue #${n}`);
  const december17 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-17");
  assert.deepEqual(december17.ids, ["A59", "A43", "A52", "A57", "A60", "N23", "E37", "E20", "N24", "R4", "C11", "C12", "C1", "C2", "C3", "C7", "C10", "C16", "C20", "A5", "A24", "E6", "E7", "E9", "E10", "E11", "F3", "B10", "N3", "N4", "N5", "N12", "N17"]);
  for (const id of ["A59", "A60", "N24"]) assert.ok(getProblem(id).status === "claimed-solved" && getProblem(id).lean, `${id}: claimed solved, Lean verified`);
  assert.ok(getProblem("A52").status === "claimed-solved", "A52: claimed solved (Lean verified since 18 December, issue #156)");
  assert.ok(getProblem("A43").status === "improved" && getProblem("A57").status === "improved" && getProblem("R4").status === "improved", "A43 (improved since 23 December), A57 and R4 improved");
  assert.ok(getProblem("N23").status === "claimed-solved" && getProblem("N23").lean && getProblem("E37").status === "improved", "New entries N23 and E37");
  for (const [id, n] of [["A59", 142], ["A43", 143], ["A52", 144], ["A57", 146], ["A60", 147], ["N23", 141], ["E37", 150]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(`/issues/${n}`)), `${id}: AI-use statement of issue #${n}`);
  const december16 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-16");
  assert.deepEqual(december16.ids, ["E28", "A36", "F12", "A50", "N22", "E7", "E35", "E9", "E3", "N12", "N3", "C22", "C13", "C2", "C1", "C10", "C15", "B19", "B10", "B15", "B26", "O5", "M15", "QG3"]);
  assert.ok(getProblem("E7").lean && getProblem("E7").lean.url.includes("3b469f3037d3dec5b8d8fe912cfa8bcadd8e2261") && getProblem("E7").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.23769v2")), "E7: Douglas and Mghirbi, second claimed solution, Lean verified (build not rerun)");
  assert.equal(getProblem("N12").status, "improved", "N12: Barizien et al.");
  assert.ok(getProblem("B26") && getProblem("B26").status === "improved" && getProblem("B26").evidence.some((e) => e.url.includes("2612.22877v1")), "B26: Yang's 1962 conjecture (Reuvers)");
  const december15 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-15");
  assert.deepEqual(december15.ids, ["F12", "E28", "E35", "C1", "U4", "E9", "QF5", "C13", "B14", "B10", "C21", "C2", "C10", "F9", "M22", "M23", "R5", "C11", "C16", "C5", "E7", "A5", "A31", "F20", "A24", "C22", "A58", "C23", "A23", "A35", "E16", "N21", "N11", "M18", "G2", "QG3", "E14", "F16", "H4", "B8", "F21", "A59", "QF1", "A60", "B25"]);
  assert.equal(getProblem("A36").status, "claimed-solved", "A36: Ye under Schanuel, with OpenAI's claimed proof");
  assert.ok(getProblem("A36").lean && getProblem("A36").lean.note.includes("third-party") && getProblem("A36").lean.url.includes("108a44b9bf3faa1dc761f56cda30cee7a407e4f9"), "A36: Lean verified on both halves, linked by identical statements (maintainer, 16 December)");
  assert.ok(getProblem("A36").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("108a44b9bf3faa1dc761f56cda30cee7a407e4f9")) && getProblem("A36").evidence.some((e) => e.url.includes("openai/math") && e.role === "claim-input"), "A36: pinned claim and Schanuel input");
  assert.ok(getProblem("A36").progress.includes("pull/14443") && !getProblem("A36").statement.includes("smallest open case is $C_{21}$"), "A36: C21 settled in October");
  assert.ok(getProblem("A36").residual.includes("Mullin") || getProblem("A36").residual.includes("root-of-unity"), "A36: Mullin's conjecture stays open");
  assert.ok(getProblem("E28").progress.includes("issue #135") && getProblem("E28").status === "improved" && !getProblem("E28").residual.includes("strictly below $\\log(256/31)$, or"), "E28: four-qubit separation (issue #135), status unchanged");
  assert.ok(getProblem("F12").progress.includes("issue #137") && !getProblem("F12").residual.includes("three or more regular polygons"), "F12: any number of polygons (issue #137)");
  assert.ok(getProblem("A50").progress.includes("issue #140") && getProblem("A50").status === "improved" && !getProblem("A50").residual.includes("can four layers suffice"), "A50: g(4) = infinity (issue #140)");
  assert.ok(getProblem("N22").progress.includes("issue #139") && getProblem("N22").evidence.some((e) => e.url.includes("d7da2380b43ee7f6da6b763bc7d784488f9f458c")), "N22: revision 2 of issue #139");
  for (const [id, n] of [["E28", 135], ["A36", 136], ["F12", 137], ["N22", 139], ["A50", 140]]) assert.ok(getProblem(id).provenance.some((item) => item.url.endsWith(`/issues/${n}`)), `${id}: AI-use statement of issue #${n}`);
  const december14 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-14");
  assert.deepEqual(december14.ids, ["E35", "N22", "E9", "A24", "B19", "N15", "O13", "A37", "E36", "A41", "R3", "A54", "M6", "M18"]);
  const december11 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-11");
  assert.deepEqual(december11.ids, ["C18", "F15", "B14"]);
  assert.equal(getProblem("E35").status, "claimed-solved", "E35: Singh's two-ququart state (15 December); the real variant of issue #120 alone did not settle it");
  assert.ok(getProblem("E35").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.20617v1")) && !getProblem("E35").lean, "E35: Singh, unrefereed, no Lean");
  assert.equal(getProblem("U4").status, "claimed-solved", "U4: Xiao, negative answer, unrefereed");
  assert.ok(!getProblem("U4").lean && getProblem("U4").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.19998v1")), "U4: no badge pending the patched Lean dependencies");
  assert.ok(getProblem("E7").status === "claimed-solved" && getProblem("E7").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.22293v1")) && getProblem("E7").lean.note.includes("Gu"), "E7: Gu, Wang and Qiu, unrefereed, outside the formalization");
  assert.ok(getProblem("A31").lean && getProblem("A31").lean.url.includes("b0e3495edad5ba021fe341f3e5e31b5c4ae3665f") && getProblem("A31").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.20543v1")), "A31: Berry, Rawat, Simon and Low, Lean verified on the authors' formalization (build not rerun)");
  assert.ok(getProblem("A5").progress.includes("2612.22902v1") && getProblem("A5").status === "improved", "A5: full-LOCC de Finetti, restricted verifiers only");
  assert.ok(getProblem("F12").progress.includes("issue #131") && getProblem("F12").status === "claimed-solved", "F12: regular polygons (issue #131), status unchanged");
  assert.ok(getProblem("E28").progress.includes("issue #132") && getProblem("E28").status === "improved", "E28: two qutrits (issue #132), status unchanged");
  assert.ok(getProblem("C1").refs.some((r) => r.url.includes("2612.21033v1")) && getProblem("C1").refs.some((r) => r.url.includes("2612.22733v1")), "C1: two five-qubit Holevo nonadditivity channels");
  assert.ok(getProblem("E9").progress.includes("2610.00187v2") && !getProblem("E9").progress.includes("2610.00187v1"), "E9: Fang v2, isotropic states in every dimension");
  assert.ok(getProblem("C13").progress.includes("2611.29650v3") && getProblem("C13").residual.includes("separate LOCC from separable"), "C13: Pirandola v3");
  assert.ok(getProblem("E35").progress.includes("issue #120") && getProblem("E35").evidence.some((e) => e.url.includes("zenodo.25101118")), "E35: Xiang's real PPT state");
  assert.ok(getProblem("N22").residual.includes("v_3\\ge0.76") && getProblem("N22").progress.includes("issue #122"), "N22: v3 >= 19/25 (issue #122)");
  assert.ok(getProblem("E9").progress.includes("issue #125") && getProblem("E9").refs.some((r) => r.url.includes("1809.09592v2")), "E9: zero-error LOCC cost of isotropic states");
  assert.equal(getProblem("A24").status, "claimed-solved", "A24: the qudit extension (issue #126) changes nothing in the qubit target");
  assert.ok(getProblem("A24").progress.includes("issue #126") && getProblem("A24").progress.includes("rajvardhan270"), "A24: qudits, with the earlier prime-dimension claim");
  assert.ok(getProblem("B19").progress.includes("issue #127") && getProblem("B19").residual.includes("four or more points per cell") && getProblem("B19").progress.includes("2612.23538v1"), "B19: two-point-basis comparison claimed");
  assert.ok(getProblem("N15").progress.includes("for all 1,191 classes"), "N15: ridge closure complete (issue #105)");
  // 14 December, arXiv listing and new versions of cited sources.
  assert.equal(getProblem("E36").status, "claimed-solved", "E36: Brambilla and Perinotti, unrefereed");
  assert.ok(getProblem("QF3").status !== "claimed-solved" && getProblem("QF3").progress.includes("issue #129") && getProblem("QF3").progress.includes("not addressed"), "QF3: Park's finite-volume screening is progress, status unchanged");
  assert.ok(getProblem("E36").lean && !getProblem("E36").lean.url.includes("trureturing"), "E36: badge from Kuprel's formalization (issue #214); the trureturing file concerns the false channel extension");
  assert.ok(getProblem("E36").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.17726v1")), "E36: claimed solution");
  assert.equal(getProblem("A41").status, "claimed-solved", "A41: claimed solved since 21 December (negative)");
  assert.ok(getProblem("A41").evidence.some((e) => e.url.includes("2612.19024v1")), "A41: van Meer et al.");
  assert.ok(getProblem("R3").progress.includes("2611.28205v2") && !getProblem("R3").progress.includes("leaves $\\phi^3$ theory near six dimensions open"), "R3: phi^3 near six dimensions treated in v2");
  assert.ok(getProblem("A54").claim.includes("Corollary 3.3") && getProblem("A54").claim.includes("qq\\text{-}QAM}[1]"), "A54: v2 amplification and one-qubit reply");
  assert.ok(getProblem("M6").progress.includes("He, Xu and Zhou") && getProblem("M6").refs.some((r) => r.url.endsWith("2612.10362v3")), "M6: v3 authors");
  assert.ok(getProblem("M18").refs.some((r) => r.url.endsWith("2601.17924v5")), "M18: pinned v5");
  assert.equal(getProblem("C18").status, "claimed-solved", "C18: claimed solved on 30 December (Yu, Theorem M; Li's bound with an order-one input)");
  assert.ok(getProblem("C18").evidence.some((e) => e.url.includes("2612.16469v1")), "C18: Qiu and Xiong");
  assert.ok(getProblem("F15").evidence.some((e) => e.url.includes("2612.17141v1")), "F15: Alencar, Moreira and Silva; Purification fails");
  assert.equal(getProblem("B14").status, "claimed-solved", "B14: torus claims are progress on the residual, status unchanged");
  assert.ok(getProblem("B14").claim.includes("An unattributed submission") && getProblem("B14").claim.includes("1/23") && getProblem("B14").claim.includes("certainpineapple/Laughlin-torus-gap"), "B14: both torus claims recorded");
  assert.ok(!getProblem("B14").evidence.some((e) => e.lean && e.url.includes("laughlin-torus-gap")), "B14: no Lean flag for the conditional torus transfer");
  assert.equal(getProblem("N21").status, "claimed-solved", "N21: Lean formalization of the Werner half only (issue #111), no badge");
  assert.ok(!getProblem("N21").evidence.some((e) => e.lean && e.role === "claimed-solution"), "N21: no Lean badge from issue #111");
  assert.ok(getProblem("E9").progress.includes("issue #113") && getProblem("E9").progress.includes("issue #114"), "E9: issues #113 and #114");
  assert.ok(getProblem("F12").progress.includes("issue #117"), "F12: Liu's classification");
  assert.equal(getProblem("C6").status, "improved", "C6: Theta_* < theta is progress on a programme entry");
  assert.ok(getProblem("C6").evidence.some((e) => e.url.includes("2612.15316v1")), "C6: Yinan Li separation");
  assert.equal(getProblem("E31").status, "claimed-solved", "E31: third preprint, no status change");
  assert.ok(getProblem("E31").evidence.some((e) => e.url.includes("2612.15380v1")), "E31: Shi, Ling, Gu, Du and Ma");
  assert.equal(getProblem("A32").status, "claimed-solved", "A32: Zhang's review draft (v1.1) claims c(e,n) = n/(e²+1) + O(1); not peer reviewed");
  assert.ok(getProblem("A32").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("tough-error-models") && e.version === "v1" && e.summary.includes("Version 1.1")), "A32: version read pinned");
  assert.equal(getProblem("A6").status, "open", "A6: subexponential algorithm does not decide quantum PCP");
  for (const [id, source] of [["A32", "2612.14414v1"], ["A6", "2612.15446v1"], ["N10", "2612.13818v1"], ["C12", "2607.15947v2"]]) assert.ok(getProblem(id).provenance.some((item) => item.url.includes(source)), `${id}: AI-use statement of ${source}`);
  const december9 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-09");
  assert.deepEqual(december9.ids, ["A56", "A55", "A35", "A57", "M17", "N15", "A41", "A49", "E28", "F12", "M19", "E22", "E23", "E24", "A20", "E31", "A39", "E35", "C5", "A17", "A24", "E26", "A11", "A5"]);
  for (const id of ["A56", "A55", "A35", "F12"]) assert.equal(getProblem(id).status, "claimed-solved", `${id}: unrefereed full claim of 9 December`);
  assert.ok(getProblem("A35").lean && !getProblem("A56").lean && !getProblem("A55").lean, "Lean badge only for A35 (issue #106) on 9 December");
  assert.ok(getProblem("F12").lean, "F12: Lean verified from Nistal's two-disk formalization of 4 December, at the maintainer's request on 10 December (build to be reproduced)");
  assert.equal(getProblem("A49").status, "improved", "A49: K = 26 excluded (issue #109)");
  assert.equal(getProblem("A57").status, "improved", "A57: new entry with rank-two family (issue #107)");
  assert.equal(getProblem("A41").status, "claimed-solved", "A41: claimed solved since 21 December (negative)");
  assert.ok(getProblem("A41").evidence.some((e) => e.url.includes("2612.00683v1")) && getProblem("A41").evidence.some((e) => e.url.includes("zenodo.24191305")), "A41: Zhang-Chen and Yuxuan Zhang");
  assert.ok(!/c>0\.4/.test(getProblem("A41").residual), "A41: sub-target c > 0.4 met");
  for (const [id, n] of [["A56", 103], ["M17", 104], ["N15", 105], ["A35", 106], ["A57", 107], ["A41", 108], ["A49", 109], ["E28", 110]]) assert.ok(getProblem(id).provenance.some((item) => item.url.endsWith(`/issues/${n}`)), `${id}: AI-use statement of issue #${n}`);
  const december8 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-08");
  assert.deepEqual(december8.ids, ["E34", "E35", "C19", "A50", "F12", "N19", "N13", "E1", "E2", "E14", "M20", "E27", "U1", "A43", "A15", "A22", "A1", "A11", "N4", "M6", "E23", "E24", "B8", "F9", "A39"]);
  assert.equal(getProblem("A11").status, "claimed-solved", "A11: Bansal-Lovett-Sinha is progress on the simulation, not a new claim");
  assert.ok(getProblem("A11").evidence.some((e) => e.role === "progress" && e.url.includes("2612.10644v1")), "A11: average-case Talagrand inequality");
  assert.ok(getProblem("N4").evidence.some((e) => e.url.includes("2612.09484v2")), "N4: synchronous five-question separation");
  assert.ok(getProblem("A39").evidence.some((e) => e.url.includes("2611.41046v4")), "A39: Luo v4");
  // Issues #100 (A50) and #101 (F12) are progress; #102 makes C19 claimed solved (checked below). New entries E34 and E35 from the listing.
  assert.ok(getProblem("A50").residual.includes("42 CNOTs") && getProblem("A50").progress.includes("issues/100)"), "A50: issue #100");
  assert.ok(getProblem("F12").progress.includes("issues/101)"), "F12: issue #101 is recorded as partial progress");
  assert.ok(getProblem("F12").provenance.some((item) => item.url.endsWith("/issues/101")), "F12: contributor's AI-use statement for issue #101");
  assert.equal(getProblem("E34").status, "improved", "E34: new entry with partial progress"); // E35 became claimed solved on 15 December.
  // 7 December: live issue #97, claimed isotropic half of N21; with Zhang and Chen's Werner claim the entry becomes claimed solved.
  const december7 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-07");
  assert.deepEqual(december7.ids, ["N21", "E27", "E31", "E32", "QG4", "A38"]);
  // Issue #99: rank seven on every bipartition, progress on E27 (status stays Improved).
  assert.equal(getProblem("E27").status, "improved", "E27: rank seven only, progress");
  assert.ok(getProblem("E27").progress.includes("issues/99)"), "E27: progress bullet for issue #99");
  assert.ok(getProblem("E27").provenance.some((item) => item.url.endsWith("/issues/99")), "E27: contributor's AI-use statement for issue #99");
  // 7 December arXiv listing: BB84 bound secrecy (E31) and D6 walls (QG4) as progress; Lyu v2 (E32) and Ni et al. v2 (A38).
  assert.equal(getProblem("E31").status, "claimed-solved", "E31: the six-state claim is unchanged");
  assert.ok(getProblem("E31").evidence.some((e) => e.role === "progress" && e.url.includes("2612.06566v2")), "E31: BB84 extension");
  assert.ok(getProblem("QG4").evidence.some((e) => e.role === "progress" && e.url.includes("2612.07967v1")), "QG4: backreacted D6 walls");
  assert.ok(getProblem("A38").progress.includes("2505.12615v2"), "A38: v2 of the inverse nonlinear FFT");
  assert.equal(getProblem("N21").status, "claimed-solved", "N21: both halves claimed, neither peer reviewed");
  assert.ok(getProblem("N21").provenance.some((item) => item.url.endsWith("/issues/97")), "N21: contributor's AI-use statement for issue #97");
  assert.ok(getProblem("N21").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("4333415b78f376b8a1aca5e74d3bb0162cc62c84")), "N21: frozen source of issue #97");
  // 6 December: live issues #82-#92, all partial progress; no status changes. #60 (proposal PB5) is recorded as conditional progress.
  const december6 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-06");
  assert.deepEqual(december6.ids, ["N15", "E27", "A41", "E17", "N21", "E28", "N22", "C12", "O6"]);
  for (const [id, n] of [["N15", 82], ["E27", 83], ["A41", 84], ["E17", 85], ["N21", 86], ["E28", 87], ["E27", 88], ["N22", 89], ["C12", 90], ["E27", 91], ["O6", 92]]) {
    assert.ok(getProblem(id).progress.includes(`issues/${n})`), `${id}: progress bullet for issue #${n}`);
    assert.ok(getProblem(id).provenance.some((item) => item.url.endsWith(`/issues/${n}`)), `${id}: contributor's AI-use statement for issue #${n}`);
  }
  assert.ok(!getProblem("E17").status || getProblem("E17").status === "open", "E17: convergence of d·E_D does not change the status");
  assert.ok(getProblem("E27").progress.includes("trureturing/issues/23105"), "E27: earlier α = 1/2 counterexample credited");
  assert.equal(getProblem("C12").status, "claimed-solved", "C12: the qubit-anywhere theorem (issue #90) does not change the status");
  assert.ok(getProblem("E27").progress.includes("shunyaekam/oo-research"), "E27: earlier rank-seven note credited");
  assert.ok(!getProblem("N22").status || getProblem("N22").status === "open", "N22: universal bounds (issue #89) leave both optimality claims open");
  // 4 December: live issue #79 (A38) and the arXiv listing of 4 December (progress only on B8, E13, A11, C1, C10).
  const december4 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-04");
  assert.deepEqual(december4.ids, ["A38", "B8", "E13", "A11", "C1", "C10"]);
  assert.equal(getProblem("A38").status, "claimed-solved", "A38: unrefereed GitHub claim (issue #79)");
  assert.ok(getProblem("A38").lean && getProblem("A38").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("fb47c5b20d27165dfd1f417dcef00d1fc4e347b7")), "A38: frozen source and author's Lean formalization");
  // 3 December: live issues #71 and #73-#76, plus the midweek arXiv review.
  const december3 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-03");
  assert.deepEqual(december3.ids, ["A6", "A7", "A24", "A33", "A39", "A40", "E1", "E2", "E13", "E29", "E33", "N18", "N21", "C12", "QF5", "O10", "B16", "QG7"]);
  // The earlier accepted contributions retain their evidence and history.
  const december2 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-02");
  assert.deepEqual(december2.ids, ["A52", "M7", "C18", "B21", "N22", "N10"]);
  // Issue #68 (andrewprojansky): N10 literature on resource theories and noncontextual Pauli Hamiltonians; N10 stays a programme.
  assert.ok(getProblem("N10").progress.includes("2611.26315") && getProblem("N10").refs.some((r) => r.url.includes("1904.04182")), "N10: literature from issue #68");
  // 3 December 2026: Jinfu Gu withdrew all his submissions; their content is removed and the statuses restored.
  for (const [id, status] of [["C18", "claimed-solved"], ["B21", "open"], ["F20", "claimed-solved"], ["B24", "open"]]) {
    assert.equal(getProblem(id).status, status, `${id}: withdrawn contribution removed`);
    assert.ok(!getProblem(id).lean, `${id}: no badge from a withdrawn contribution`);
  }
  // F20 is claimed solved on 15 December from the arXiv preprint of Wang, Gu and Qiu (arXiv:2612.22372); the withdrawn issues #47 and #55 stay uncited.
  assert.ok(!/issues\/(47|55)\b/.test(JSON.stringify(getProblem("F20"))) && getProblem("F20").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2612.22372v1")), "F20: arXiv claim, no link to the withdrawn submissions");
  // A35, A55 and A56 were later claimed independently (9 December); the withdrawn submissions stay uncited.
  for (const id of ["A35", "A55", "A56"]) assert.ok(!/issues\/(50|54)b|pull\/78b/.test(JSON.stringify(getProblem(id))), `${id}: no link to a withdrawn submission`);
  // C19 was restored to open on 3 December; Butler's independent claim (issue #102, 8 December) makes it claimed solved, without citing the withdrawn submission.
  assert.equal(getProblem("C19").status, "claimed-solved", "C19: Butler, issue #102");
  assert.ok(!getProblem("C19").lean, "C19: partial Lean only, no badge");
  for (const field of ["claim", "progress", "residual"]) assert.ok(!/issues\/51\b|9245c4e|6bcfa69|\bGu\b/.test(getProblem("C19")[field]), `C19: no trace of the withdrawn submission in ${field}`);
  assert.equal(getProblem("M7").status, "improved", "M7: partial progress only");
  assert.ok(getProblem("M7").evidence.some((e) => e.role === "progress" && e.url.includes("m7-peps-gap-bounds")), "M7: progress from issue #64");
  assert.equal(getProblem("N22").status, "open", "N22: partial progress only");
  assert.ok(getProblem("N22").evidence.some((e) => e.role === "progress" && e.url.includes("nonprojective-povm-d4")), "N22: progress from issue #67");
  // 1 December 2026: new entries A56 and C19.
  const december1 = LITERATURE_UPDATES.find((update) => update.date === "2026-12-01");
  assert.deepEqual(december1.ids, ["A56", "C19", "A55", "E32", "E9", "C1", "R2", "QG6", "M5", "M15", "A39", "C20"]);
  assert.ok(getProblem("C20").lean && getProblem("C20").status === "claimed-solved", "C20: Kitamura and Wu, Lean verified");
  assert.equal(getProblem("E32").status, "claimed-solved", "E32: unrefereed claim");
  assert.ok(getProblem("E32").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2611.40361v2")), "E32");
  assert.ok(getProblem("A56").evidence.some((e) => e.role === "progress" && e.url.includes("yuxuanzhang1995")), "A56: Zhang's lower bound credited");
  for (const id of ["E9", "C1", "R2", "QG6", "A39"]) assert.notEqual(getProblem(id).status, "claimed-solved", `${id}: progress only`);
  // 30 November 2026: arXiv sweep of 26–27 November and new versions of cited sources.
  const november30 = LITERATURE_UPDATES.find((update) => update.date === "2026-11-30");
  for (const id of ["E16", "E1", "N15", "E22", "N3", "A44"]) assert.ok(november30.ids.includes(id), `${id}: 30 November update`);
  assert.ok(getProblem("E16").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2611.37775v2")), "E16: second, NPT claimed example");
  assert.equal(getProblem("E16").status, "claimed-solved", "E16: claims not independently assessed");
  assert.ok(getProblem("N15").evidence.some((e) => e.url.includes("2611.37893v1")) && getProblem("N15").status === "improved", "N15: setting cutoff is progress only");
  assert.ok(getProblem("E22").evidence.some((e) => e.url.includes("2608.05775v4")), "E22: Bogner v4");
  // Monday 30 November listing: Gao and Adesso, Rényi Gaussian optimizers (progress on E21 and C10, no status change).
  for (const id of ["E21", "C10"]) assert.ok(november30.ids.includes(id) && getProblem(id).evidence.some((e) => e.role === "progress" && e.url.includes("2611.33955v1")), `${id}: Gao–Adesso Rényi optimizers`);
  assert.equal(getProblem("C10").status, "improved", "C10: a programme entry stays Improved");
  const ids = LITERATURE_UPDATE.ids;
  assert.equal(LITERATURE_UPDATE, LITERATURE_UPDATES[0]);
  for (const [index, update] of LITERATURE_UPDATES.entries()) {
    assert.equal(new Set(update.ids).size, update.ids.length);
    assert.ok(update.date > REVIEW.date);
    if (index) assert.ok(update.date < LITERATURE_UPDATES[index - 1].date, "updates must be newest first");
    // Archived benchmarks can receive source updates without becoming active again.
    for (const id of update.ids) assert.ok(ALL_PROBLEMS.some((p) => p.id === id), `updated entry ${id} must exist`);
    validUrl(update.reportUrl, update.date);
    assert.ok(fs.existsSync(path.join(root, "docs/reviews", `${update.date}-literature-update.md`)), "missing update report");
  }
  for (const p of ALL_PROBLEMS) {
    const latest = LITERATURE_UPDATES.find((update) => update.ids.includes(p.id));
    assert.equal(p.reviewedAt, latest?.date ?? REVIEW.date, p.id);
    // A source frozen at a commit (GitHub tree or blob link with a full SHA) is as stable as a versioned preprint.
    if (ids.includes(p.id)) assert.ok(p.evidence.some((e) => e.date && (e.version || e.kind === "published" || /\/(tree|blob)\/[0-9a-f]{40}\//.test(e.url))), `${p.id}: missing dated, versioned, frozen or published evidence`);
  }
  for (const [id, source] of [["C4", "2609.08998v1"], ["C5", "2609.10520v1"], ["A4", "2609.13032v1"], ["A7", "2609.20780v2"], ["E10", "2610.03630v1"]]) {
    assert.equal(getProblem(id).status, id === "C5" ? "improved" : "claimed-solved", `${id}: distinguish partial progress from a full pending claim`);
    assert.ok(getProblem(id).evidence.some((e) => e.kind === "preprint" && e.url.includes(source)), id);
  }
  assert.deepEqual(PROBLEMS.filter((p) => p.status === "claimed-solved").map((p) => p.id).sort(), ["A11", "A20", "A23", "A24", "A28", "A30", "A31", "A32", "A33", "A34", "A35", "A36", "A37", "A38", "A4", "A41", "A42", "A45", "A46", "A47", "A52", "A54", "A55", "A56", "A58", "A59", "A60", "A7", "B1", "B14", "B16", "B17", "B18", "B23", "B27", "B29", "C12", "C14", "C17", "C18", "C19", "C20", "C21", "C22", "C23", "C24", "C25", "C4", "E1", "E10", "E16", "E18", "E20", "E21", "E22", "E23", "E24", "E26", "E29", "E31", "E32", "E33", "E35", "E36", "E39", "E4", "E40", "E7", "F12", "F15", "F17", "F18", "F20", "F21", "F22", "G2", "LS1", "LS5", "LS6", "M1", "M12", "M14", "M15", "M18", "M2", "M22", "M23", "M5", "N1", "N13", "N14", "N16", "N18", "N19", "N2", "N20", "N21", "N23", "N24", "N7", "O12", "O13", "U4"]);
  assert.equal(getProblem("C10").status, "improved", "a solved subcase must not close the broader programme");
  assert.equal(PROBLEMS.filter((p) => p.status === "solved").length, 0, "pending claims must not count as established solutions");
  const earlierE10 = getProblem("E10").evidence.find((e) => e.url.includes("2609.29539v1"));
  assert.match(earlierE10.summary, /counterexample.*Lemma 2/);
  assert.match(earlierE10.summary, /historical claim/);
  for (const id of ["A3", "B5", "E5", "N3"]) assert.equal(getProblem(id).status, "improved", id);
  // Partial OpenAI claims must not be promoted beyond their stated scope.
  for (const id of ["B2", "B13", "N4", "QF5"]) assert.equal(getProblem(id).status, "improved", id);
  assert.equal(getProblem("B14").status, "claimed-solved", "the restored spherical Laughlin problem has full pending claims");
  for (const [id, path] of [["M1", "Uniform-excess-charge"], ["M2", "Absolutely-Continuous-Spectrum"], ["M5", "The-periodic-spin-one-Haldane-gap"], ["B1", "A-two-dimensional-area-law"], ["B13", "A-density-uniform-condensate-bound"], ["E16", "Entanglement-with-zero-distillable-secret-key"], ["C12", "Entanglement-with-zero-distillable-secret-key"], ["N2", "The-maximum-number-of-mutually-unbiased-bases"]]) {
    const source = getProblem(id).evidence.find((e) => e.url.includes(path));
    assert.ok(source && source.kind === "preprint" && source.url.startsWith("https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/"), `${id}: pinned OpenAI source`);
    assert.match(source.summary, /OpenAI GitHub manuscript|OpenAI/, id);
  }
  assert.match(getProblem("M12").progress, /does not assert exponential eigenfunction decay|explicitly does not assert exponential/);
  assert.match(getProblem("M5").statement, /even length/);
  // 26 October 2026: the OpenAI verification package is recorded as numerical evidence pinned to its own commit, without a status change.
  const mubPackage = getProblem("N2").evidence.find((e) => e.url.includes("verification/saved-run/VERIFY.md"));
  assert.ok(mubPackage && mubPackage.kind === "numerical" && mubPackage.url.startsWith("https://github.com/openai/math/blob/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/"), "N2: pinned verification package");
  assert.match(mubPackage.summary, /does not rerun/);
  for (const id of ["O4", "QF9"]) assert.equal(getProblem(id).status, "improved", id);
  assert.equal(getProblem("A6").status, "open", "gap amplification is a tool, not a quantum PCP theorem");
  assert.ok(getProblem("A6").refs.some((r) => r.url.includes("2610.04952v1") && r.label.includes("FOCS 2026")));
  assert.ok(getProblem("A12").evidence.some((e) => e.url.includes("2610.27065v1") && /simulab/i.test(e.summary)));
  assert.ok(getProblem("C3").evidence.some((e) => e.url.includes("2610.26783v2") && /PPT/.test(e.summary)));
  // 8 November 2026 (QIQCOP comparison): eleven new entries; N1 and A20 become pending claims.
  for (const id of ["A20", "A21", "A22", "A23", "A24", "A25", "C13", "E17", "E18", "N12", "N13", "N14", "A26", "A27", "A28", "A29", "A30", "A31", "B16", "B17", "B18", "E19"]) assert.ok(PROBLEMS.some((p) => p.id === id), `new entry ${id}`);
  assert.ok(getProblem("N1").evidence.some((e) => e.url.includes("danrad.net")), "N1: Radchenko-Wheeler claim recorded");
  assert.ok(getProblem("N1").catalogues.some((x) => x.catalogue === "QIQCOP Zoo"), "N1: cross-referenced");
  // 8 November 2026: independent engagement does not by itself promote a pending claim.
  assert.ok(getProblem("N2").evidence.some((e) => e.url.includes("2611.06917v1")), "N2: independent second proof recorded");
  assert.ok(getProblem("M5").evidence.some((e) => e.url.includes("2610.34330v2")), "M5: follow-up recorded");
  assert.equal(getProblem("QF1").status, "improved", "QF1: assessed existence half, no mass gap (15 December 2026)");
  assert.match(getProblem("QF1").statement, /mass gap/);
  assert.ok(getProblem("QF1").evidence.some((e) => e.role === "progress" && e.url.includes("yang-mills-group/YM/blob/319ecd5274241200b27bb5b143a59133fd670ea6/")) && !getProblem("QF1").lean, "QF1: pinned group assessment, no Lean badge");
  assert.equal(getProblem("N19").status, "claimed-solved", "the general geometric criterion is a pending resolution claim");
  assert.ok(getProblem("N19").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2601.21801v1")));
  assert.doesNotMatch(getProblem("N19").statement, /locally unbiased estimator then attains it/);
  assert.match(getProblem("N19").statement, /measurement level/);
  assert.match(getProblem("B19").statement, /BCC periodic order/);
  // 9 November 2026: four new areas and 31 promoted entries.
  for (const slug of ["semiclassical-gravity", "holography", "quantum-gravity", "renormalization"]) assert.ok(problemsByCat(slug).length >= 4, slug);
  assert.equal(LITERATURE_UPDATES.find((update) => update.date === "2026-11-09").ids.length, 31);
  // 12 November 2026: arXiv review of 9–11 November; claims and partial progress only, no new entries.
  assert.ok(LITERATURE_UPDATES.some((update) => update.date === "2026-11-12"));
  assert.equal(getProblem("O6").status, "improved", "O6: catalyst-free asymptotic pure-state rate determined");
  for (const id of ["A11", "M5"]) assert.equal(getProblem(id).status, "claimed-solved", `${id}: expert engagement is not peer review`);
  assert.ok(!getProblem("M5").lean, "M5: Lu's Lean formalization keeps finite trace totals as hypotheses");
  assert.ok(getProblem("A11").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2611.09773v1")));
  // 20 November full-text follow-up: partial advances retain the broader open targets.
  for (const id of ["QF11", "QG8", "QG3", "G1", "H1", "QG7", "F14", "QG6"]) assert.equal(getProblem(id).status, "improved", `${id}: restricted progress does not settle the full target`);
  // 14 November 2026: new entry A34 (Kimmel's n/2 query question), a pending claim whose lower bounds are formalized.
  assert.deepEqual(LITERATURE_UPDATES.find((update) => update.date === "2026-11-14").ids, ["A34"]);
  assert.equal(getProblem("A34").status, "claimed-solved", "A34: a single unrefereed preprint");
  assert.ok(getProblem("A34").lean, "A34: the lower bounds that answer the question are formalized");
  assert.ok(getProblem("A34").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2611.09809v1")));
  assert.match(getProblem("A34").residual, /non-symmetric/);
  // 16 November 2026: citation check of the 2024–2026 quant-ph corpus; two pending claims, seven entries improved.
  const november16 = LITERATURE_UPDATES.find((update) => update.date === "2026-11-16");
  for (const [id, source] of [["A23", "2611.06751v1"], ["N13", "2609.18865v1"]]) {
    assert.equal(getProblem(id).status, "claimed-solved", `${id}: a single unrefereed preprint`);
    // 8 December: N13 receives the badge for Google DeepMind's third-party formalization (maintainer decision).
    assert.equal(Boolean(getProblem(id).lean), id === "N13", `${id}: formalization of the claimed solution`);
    assert.ok(getProblem(id).evidence.some((e) => e.role === "claimed-solution" && e.url.includes(source)), id);
  }
  for (const id of ["A26", "B3", "M6", "M7", "N5", "O2"]) assert.equal(getProblem(id).status, "improved", id);
  assert.equal(getProblem("O3").status, "open", "O3: a Gaussian, factorized-state scheme is outside the stated scope");
  // 16 November 2026, carte v2 batch: 36 new entries from nine uncovered themes of the quant-ph corpus.
  const carteV2 = ["E23", "E24", "E25", "A35", "A36", "E26", "F16", "F17", "N20", "F18", "A37", "A38", "E27", "E28", "E29", "A39", "A40", "A41", "M17", "B20", "B21", "A42", "A43", "N21", "N22", "C14", "A44", "A45", "M18", "B22", "O11", "O12", "A46", "A47", "O13", "A48"];
  for (const id of carteV2) assert.ok(november16.ids.includes(id), `${id}: in the 16 November update`);
  // 21 November 2026: full-reading bibliography of F4 (Frauchiger–Renner critiques, Local Friendliness theorems and tests).
  const november21 = LITERATURE_UPDATES.find((update) => update.date === "2026-11-21");
  assert.deepEqual(november21.ids, ["F4"]);
  assert.ok(fs.existsSync(path.join(root, "docs/reviews/2026-11-21-literature-update.md")), "missing F4 report");
  assert.equal(getProblem("F4").status, "open", "F4: a conceptual programme, no status change");
  assert.ok(getProblem("F4").provenance.some((item) => item.url.includes("2611.17431")), "F4: Polino et al. AI-use disclosure");
  // 23 November 2026: three pending resolution claims. N20 is claimed by a research note of this site;
  // O12 and F17 by pull requests of a public GitHub repository, with no article or preprint.
  const november23 = LITERATURE_UPDATES.find((update) => update.date === "2026-11-23");
  for (const id of ["N20", "O12", "F17"]) assert.ok(november23.ids.includes(id), `${id}: in the 23 November update`);
  assert.ok(fs.existsSync(path.join(root, "docs/reviews/2026-11-23-literature-update.md")), "missing 23 November report");
  for (const [id, source] of [["N20", "research/entries/kd-z3x3"], ["O12", "trureturing/pull/17892"], ["F17", "trureturing/pull/14609"]]) {
    assert.equal(getProblem(id).status, "claimed-solved", `${id}: unassessed resolution claim`);
    // 26 December: O12 and F17 receive the badge for Kuprel's formalizations (issues #221 and #220); N20 has none.
    assert.equal(Boolean(getProblem(id).lean), id !== "N20", `${id}: Lean verified badge`);
    assert.ok(getProblem(id).claim, `${id}: claim text`);
    assert.ok(getProblem(id).provenance.length > 0, `${id}: provenance of the claim`);
    assert.ok(getProblem(id).evidence.some((e) => e.role === "claimed-solution" && e.url.includes(source)), id);
  }
  const november20 = LITERATURE_UPDATES.find((update) => update.date === "2026-11-20");
  assert.deepEqual([...november20.ids].sort(), ["A24", "A49", "A50", "A51", "A52", "A53", "B12", "B15", "B16", "B23", "C10", "C11", "E21", "E30", "F14", "F8", "G1", "G3", "H1", "H4", "M19", "M20", "N2", "N3", "O2", "QF11", "QF5", "QF7", "QG3", "QG4", "QG6", "QG7", "QG8", "R3"]);
  assert.ok(fs.existsSync(path.join(root, "docs/reviews/2026-11-16-new-problems-carte-v2.md")), "missing carte v2 report");
  for (const [id, source] of [["E23", "2610.00527v2"], ["A46", "2610.23560v1"], ["A47", "2609.31312v2"]]) {
    assert.equal(getProblem(id).status, "claimed-solved", `${id}: unassessed preprint claim`);
    assert.ok(!getProblem(id).lean, `${id}: no formalization`);
    assert.ok(getProblem(id).evidence.some((e) => e.role === "claimed-solution" && e.url.includes(source)), id);
  }
  assert.equal(getProblem("A48").status, "improved", "A48: the multivariate QSP preprints use broader query models");
  assert.equal(getProblem("O13").status, "claimed-solved", "O13: an unrefereed GitHub proof (issue #34), Lean verified on the author's formalization (issue #128)");
  assert.ok(getProblem("O13").lean && getProblem("O13").lean.url.includes("67fd424680670ba120544f5f64c52af037d75abb"), "O13: Lean verified badge pinned (issue #128)");
  assert.ok(getProblem("A37").lean && getProblem("A37").lean.url.includes("8ba6316f46dc00a92e4a6b011fe9222d6916df47"), "A37: Lean verified badge pinned (issue #128)");
  assert.ok([...getProblem("F16").evidence, ...getProblem("F16").refs].some((e) => e.url.includes("2609.24670")), "F16: cite the refutation of the 1 + ln π conjecture");
  // 23 November 2026: arXiv announcements of 20 and 23 November and replacements of cited sources.
  assert.deepEqual(november23.ids, ["E26", "A3", "C2", "O10", "N20", "O12", "F17"]);
  assert.equal(getProblem("E26").status, "claimed-solved", "E26: an unrefereed GitHub proof with an unrebuilt Lean formalization");
  assert.ok(getProblem("E26").lean, "E26: the full claim is formalized");
  assert.ok(getProblem("E26").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("rrajasek95/krenn-conjecture")), "E26: claimed solution");
  assert.equal(getProblem("A3").status, "improved", "A3: a relativized separation");
  assert.equal(getProblem("C2").status, "improved", "C2: the capacity is still undetermined");
  assert.ok(getProblem("O10").evidence.some((e) => e.url.includes("2411.04300v3")), "O10: cite the corrected v3");
  // 25 November 2026: F18 claimed by a GitHub manuscript submitted in issue #21 (LaTeX and PDF, not on arXiv).
  const november25 = LITERATURE_UPDATES.find((update) => update.date === "2026-11-25");
  assert.deepEqual(november25.ids, ["F18"]);
  assert.ok(fs.existsSync(path.join(root, "docs/reviews/2026-11-25-literature-update.md")), "missing 25 November report");
  assert.equal(getProblem("F18").status, "claimed-solved", "F18: an unrefereed GitHub manuscript");
  // 27 November 2026 (issue #27): M18 improved by Zhang's Zenodo working paper; partial progress, so no Lean badge.
  // 30 November 2026 (issue #33, local session): Han's analytic proof and Zhang's computer-assisted proof of the third inequality.
  assert.equal(getProblem("M18").status, "claimed-solved", "M18: two unrefereed Zenodo working papers");
  assert.ok(!getProblem("M18").lean, "M18: Zhang's Lean covers only a finite statement, so no Lean verified badge");
  assert.equal(getProblem("M18").evidence.filter((e) => e.role === "claimed-solution").length, 2, "M18: Han and Zhang");
  assert.match(getProblem("M18").claim, /closed to further proofs/, "M18: closed to further proofs except a Lean formalization");
  // 30 November 2026 (issue #42, local session): Han's ballistic limit law for the leftmost up-spin.
  assert.equal(getProblem("B23").status, "claimed-solved", "B23: an unrefereed Zenodo preprint");
  assert.ok(getProblem("B23").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("zenodo.24695837")), "B23: claimed solution");
  assert.ok(getProblem("M18").evidence.some((e) => e.role === "progress" && e.url.includes("zenodo.24591166")), "M18: Zhang v1.4.1");
  assert.ok(getProblem("M18").provenance.some((item) => item.url.includes("/issues/27")), "M18: AI-use disclosure");
  // 27 November 2026 (issue #28): Wang's proof formalized for every spin and rebuilt locally at commit ac94e79.
  assert.ok(getProblem("F18").lean && getProblem("F18").lean.url.includes("ac94e7985878e2c5e51cca02bc1c9120d0c23161"), "F18: all-spin Lean formalization pinned to its commit");
  assert.match(getProblem("F18").lean.note, /j = 1\/2 and j = 1 only/, "F18: Clebsch–Gordan identification caveat");
  assert.ok(getProblem("F18").claim && getProblem("F18").provenance.length > 0, "F18: claim text and AI-use disclosure");
  assert.ok(getProblem("F18").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("HandsomeSteven666/spherical-wigner-negativity-for-all-pure-spin-states")), "F18: claimed solution");
  // 26 November 2026: QF5 partial progress from two GitHub releases submitted in issue #22 (vector-like overlap, 2D U(1)).
  assert.deepEqual(LITERATURE_UPDATES.find((update) => update.date === "2026-11-27").ids, ["M18", "F18", "B8", "M21", "E26", "N22", "C16", "C11", "F19", "QF5"]);
  assert.equal(getProblem("C16").status, "improved", "C16: zero-capacity qubit channels, partial progress only");
  assert.ok(getProblem("N22").evidence.some((e) => e.url.includes("zenodo.24594294")), "N22: Wang, WH-covariant qutrit POVMs (issue #29)");
  assert.ok(!getProblem("N22").lean, "N22: partial progress carries no Lean badge");
  assert.equal(getProblem("M21").status, "open", "M21: triple correlation open for almost every flat 2-torus");
  assert.ok(getProblem("B8").evidence.some((e) => e.url.includes("2610.40235v3")), "B8: Yang's 3D QCA result");
  const november26 = LITERATURE_UPDATES.find((update) => update.date === "2026-11-26");
  for (const id of ["QF5", "N19", "QF11"]) assert.ok(november26.ids.includes(id), `${id}: in the 26 November update`);
  assert.ok(fs.existsSync(path.join(root, "docs/reviews/2026-11-26-literature-update.md")), "missing 26 November report");
  assert.equal(getProblem("QF5").status, "improved", "QF5: partial progress only");
  for (const slug of ["overlap-link-rp-2x2-witness", "dwf-overlap-link-rp-second-order"]) {
    assert.ok(getProblem("QF5").evidence.some((e) => e.role === "progress" && e.url.includes(`Multi-DAC/releases/tree/095e7de`) && e.url.endsWith(slug)), `QF5: ${slug}`);
  }
  assert.ok(getProblem("QF5").provenance.some((item) => item.summary.includes("Clawd")), "QF5: Multi-DAC AI-authorship disclosure");
  // 26 November 2026: a strictly sharper converse for amplitude damping; the capacity is still open.
  assert.equal(getProblem("C13").status, "improved", "C13: the sector converse narrows but does not close the gap");
  assert.ok(getProblem("C13").evidence.some((e) => e.role === "progress" && e.url.includes("2611.29650v3")), "C13: sector converse");
  assert.ok(getProblem("A20").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("shivakintali.github.io/blob/55042dd")), "A20: Kintali simplification pinned to its commit");
  // 26 November 2026: E1 claimed solved by an explicit NPT Werner state undistillable for every number of copies (arXiv:2611.34921v1).
  assert.equal(getProblem("E1").status, "claimed-solved", "E1: unrefereed single-author preprint");
  assert.ok(getProblem("E1").claim && getProblem("E1").provenance.some((item) => item.url.includes("2611.34921v1")), "E1: claim text and AI-use disclosure");
  assert.ok(getProblem("E1").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2611.34921v1")), "E1: claimed solution");
  // 26 November 2026: new entry A54 (QIP(2) versus PSPACE), claimed solved by a single-author arXiv preprint.
  assert.equal(getProblem("A54").status, "claimed-solved", "A54: unrefereed single-author preprint");
  assert.ok(!getProblem("A54").lean, "A54: no formalization");
  assert.ok(getProblem("A54").claim && getProblem("A54").provenance.length > 0, "A54: claim text and AI-use disclosure");
  assert.ok(getProblem("A54").evidence.some((e) => e.role === "claimed-solution" && e.url.includes("2611.31236v2")), "A54: claimed solution (v2 of 11 December)");
  const home = render(views.Home);
  assert.ok(home.includes(LITERATURE_UPDATE.label) && home.includes("Last update"));
});

test("correction log is published", () => {
  assert.equal(CORRECTION_LOG, CORRECTION_LOGS[0]);
  for (const [i, log] of CORRECTION_LOGS.entries()) {
    validUrl(log.reportUrl, "correction log");
    assert.ok(log.reportUrl.endsWith(`${log.date}-correction-log.md`));
    assert.ok(fs.existsSync(path.join(root, "docs/reviews", `${log.date}-correction-log.md`)), "missing correction log");
    if (i) assert.ok(log.date < CORRECTION_LOGS[i - 1].date, "corrections must be newest first");
  }
});

test("priority scientific corrections retain the supporting sources", () => {
  const anchors = {
    A4: "0806.0450", N3: "CJM-1989-049-4", N7: "s41467-026-70829-x",
    M2: "1706.06135", B12: "2103.15828", U4: "2601.22471v3",
    O6: "2510.05642", F9: "2605.08351", QF8: "s00220-025-05465-5",
  };
  for (const [id, source] of Object.entries(anchors)) {
    assert.ok(getProblem(id).refs.some((ref) => ref.url?.includes(source)), `${id}: missing corrective source ${source}`);
  }
  const werner = getProblem("E2");
  assert.ok(werner.refs.some((r) => r.url.includes("2607.24479") && r.label.includes("Bharti")));
  assert.ok(werner.refs.some((r) => r.url.includes("2607.24309") && r.label.includes("Fraser")));
  assert.ok(werner.provenance.some((p) => p.url.includes("2607.21367v2")));
  assert.ok(getProblem("A17").provenance.some((p) => p.url.includes("2608.20113v1")));
});

test("all mathematical expressions parse with KaTeX and have balanced delimiters", () => {
  const { PROPOSALS, SECONDARY_PROPOSALS } = loadApp("app/data/proposals.js");
  const entries = [
    ...ALL_PROBLEMS.map((p) => ({ id: p.id, texts: [p.statement, p.context, p.definition, p.progress, p.claim, p.residual, p.statusNote, ...p.evidence.map((e) => e.summary), ...p.provenance.map((e) => e.summary)] })),
    ...PROPOSALS.flatMap((g) => g.items).map((p) => ({ id: p.key, texts: [p.statement, p.why, p.baseline, p.caveat, p.assessment?.summary] })),
    ...SECONDARY_PROPOSALS.map((p) => ({ id: p.key, texts: [p.note] })),
  ];
  for (const { id, texts } of entries) {
    for (const text of texts.filter(Boolean)) {
      let at = 0;
      while ((at = text.indexOf("$", at)) !== -1) {
        const delimiter = text.startsWith("$$", at) ? "$$" : "$";
        const end = text.indexOf(delimiter, at + delimiter.length);
        assert.notEqual(end, -1, `${id}: unclosed math delimiter`);
        const math = text.slice(at + delimiter.length, end);
        assert.doesNotThrow(() => katex.renderToString(math, { throwOnError: true, strict: false, displayMode: delimiter === "$$" }), `${id}: ${math}`);
        at = end + delimiter.length;
      }
    }
  }
});

test("every active and archived detail view renders with valid links and Astra & Opus 5.5 credit", () => {
  for (const p of ALL_PROBLEMS) {
    const html = render(views.ProblemView, { id: p.id });
    assert.match(html, /<\/h2><h4>Statement<\/h4><div class="statement">/, `${p.id}: the statement comes first`);
    assert.ok(!html.includes("Powered by"), p.id);
    const leanHeading = "<h4>Lean formulation</h4>";
    const leanStart = html.indexOf(leanHeading);
    assert.equal(leanStart >= 0, p.leanFormulations.length > 0, p.id);
    if (p.leanFormulations.length) {
      const definition = html.indexOf("<h4>Definition</h4>");
      const nextHeading = html.indexOf("<h4>", leanStart + leanHeading.length);
      assert.ok(definition >= 0 && definition < leanStart, p.id);
      if (p.progress) assert.equal(nextHeading, html.indexOf("<h4>Progress</h4>"), p.id);
      const section = html.slice(leanStart, nextHeading);
      for (const { url } of p.leanFormulations) {
        assert.equal(new URL(url).protocol, "https:", p.id);
        assert.ok(section.includes(`href="${url.replaceAll("&", "&amp;")}"`), p.id);
      }
    }
    assert.ok(!html.includes("katex-error"), `${p.id}: math rendering error`);
    assert.ok(!html.includes('href="undefined"'), `${p.id}: broken href`);
    for (const match of html.matchAll(/href="\/p\/([^"<>]+)"/g)) assert.ok(getProblem(match[1]), `${p.id}: broken rendered link ${match[1]}`);
    if (p.archive) {
      assert.ok(html.includes("Catalogue disposition"), p.id);
      for (const status of Object.keys(STATUSES)) assert.ok(!html.includes(`st-${status}`), `${p.id}: archive presented as active`);
    } else {
      assert.ok(html.includes(`class="badge st-${p.status}"`), `${p.id}: missing status badge`);
      assert.ok(html.includes(STATUSES[p.status].label), `${p.id}: missing status label`);
    }
  }
});

test("home, all categories, filtered lists and missing-page views render", () => {
  const home = render(views.Home);
  assert.ok(home.includes("286") && home.includes("Active entries"));
  assert.ok(home.includes(`Read the ${LITERATURE_UPDATE.label} report`));
  for (const id of ["G13", "G14"]) assert.ok(home.includes(`href="/p/${id}"`), id);
  for (const key of ["PG3", "PG4"]) assert.ok(home.includes(`href="/np/${key}"`), key);
  assert.ok(!home.includes("#review") && !home.includes("Powered by"));
  assert.ok(home.includes('href="/improved"'));
  assert.ok(home.includes('href="/claimed-solved"'));
  assert.ok(home.includes('href="/lean-verified"'));
  assert.ok(home.includes('See open sharp problems'));
  assert.ok(home.includes('aria-label="See all 108 improved problems"'));
  assert.ok(home.includes('aria-label="See all 103 claimed solved problems"'));
  assert.ok(home.includes('href="https://quantumlectures.org/en"'));
  assert.ok(home.includes('href="https://learnthermo.org/"'));
  assert.ok(!home.includes("IDs M1–"), "category count must not fabricate contiguous IDs");
  for (const c of CATEGORIES) {
    const html = render(views.CategoryView, { slug: c.slug });
    for (const p of problemsByCat(c.slug)) assert.ok(html.includes(`/p/${p.id}`), `${c.slug}: missing ${p.id}`);
  }
  const sharp = render(views.SharpView);
  const leanVerified = render(views.FilteredProblemsView, { leanOnly: true });
  for (const p of PROBLEMS) {
    assert.equal(sharp.includes(`href="/p/${p.id}"`), p.horizon === "sharp" && p.status !== "claimed-solved" && !p.lean, `${p.id}: open sharp list membership`);
    assert.equal(leanVerified.includes(`href="/p/${p.id}"`), p.status === "claimed-solved" && Boolean(p.lean), `${p.id}: Lean verified list membership`);
  }
  for (const p of ARCHIVED_PROBLEMS) assert.ok(!sharp.includes(`href="/p/${p.id}"`), `archived ${p.id} in sharp list`);
  const improved = render(views.ImprovedView);
  const claimedSolved = render(views.ClaimedSolvedView);
  assert.ok(claimedSolved.includes("independent assessment is pending"));
  assert.ok(claimedSolved.includes('aria-label="Filter claimed solved problems"'));
  for (const p of ALL_PROBLEMS) {
    assert.equal(improved.includes(`href="/p/${p.id}"`), !p.archive && p.status === "improved", `${p.id}: improved list membership`);
    assert.equal(claimedSolved.includes(`href="/p/${p.id}"`), !p.archive && p.status === "claimed-solved", `${p.id}: claimed-solved list membership`);
  }
  assert.ok(render(views.ProblemView, { id: "missing" }).includes("Not found"));
  // Closure rule (maintainer, 17 December 2026): Lean verified entries are closed; other claimed-solved entries take only new approaches.
  assert.ok(render(views.ProblemView, { id: "A59" }).includes("Closed to further proofs"), "A59: Lean verified, closed");
  assert.ok(render(views.ProblemView, { id: "N14" }).includes("Further submissions"), "N14: claimed solved without badge, new approaches only");
  assert.ok(render(views.ProblemView, { id: "N23" }).includes("Closed to further proofs"), "N23: Lean verified since 26 December, closed");
  assert.ok(render(views.ProblemView, { id: "A52" }).includes("Closed to further proofs") && render(views.ProblemView, { id: "C14" }).includes("Closed to further proofs"), "A52 and C14: Lean verified since 18 December, closed");
  assert.ok(!render(views.ProblemView, { id: "A43" }).includes("Further submissions"), "A43: improved, no closure note");
  // Home: two entry boxes and the compact legend.
  assert.ok(home.includes("Known open problems") && home.includes('href="/new-problems"'));
  assert.doesNotMatch(home, /says how far it has gone|Zero entries are Solved/);
  assert.ok(!home.includes("Evidence matters"));
  // New-problems page: proposals render, link only to existing entries, are not counted.
  const { PROPOSALS, SECONDARY_PROPOSALS, WITHDRAWN_PROPOSALS, PRIORITY_RECORDS, PROPOSAL_COUNT, PROPOSALS_EVIDENCE_REVIEW, PROPOSALS_META_NEW_AREAS, PROPOSALS_META_CARTE_V2, PROMOTED_PROPOSALS, proposalBatch } = loadApp("app/data/proposals.js");
  const newProblems = render(views.NewProblemsView);
  assert.ok(newProblems.includes("New problems suggested by AI") && newProblems.includes("not counted"));
  assert.ok(!newProblems.includes("katex-error"), "proposals: math rendering error");
  assert.equal(PROPOSAL_COUNT, PROPOSALS.reduce((n, g) => n + g.items.length, 0));
  const keys = new Set();
  for (const group of PROPOSALS) {
    assert.ok(CATEGORIES.some((c) => c.slug === group.cat), `proposals: unknown category ${group.cat}`);
    for (const it of group.items) {
      assert.ok(!keys.has(it.key), `duplicate proposal key ${it.key}`); keys.add(it.key);
      assert.ok(HORIZONS[it.horizon], `${it.key}: horizon`);
      assert.ok(it.statement.length > 40 && it.why.length > 40, `${it.key}: incomplete`);
      const detail = render(views.ProposalView, { pkey: it.key });
      assert.ok(detail.includes("<h4>Statement</h4>") && detail.indexOf("<h4>Statement</h4>") === detail.indexOf("<h4>"), `${it.key}: the statement comes first`);
      assert.ok(!detail.includes("katex-error"), `${it.key}: detail math rendering error`);
      const statementHtml = detail.split('<div class="statement">')[1].split("<h4>")[0];
      assert.equal((statementHtml.match(/<p>/g) || []).length, it.statement.split(/\n\n+/).length, `${it.key}: statement paragraphs must stay separate`);
      for (const id of it.extends) assert.ok(getProblem(id), `${it.key}: extends unknown ${id}`);
      assert.ok(newProblems.includes(it.title.replace(/&/g, "&amp;")) || newProblems.includes(it.key), `${it.key}: not rendered`);
    }
  }
  assert.equal(PROPOSAL_COUNT, 56);
  // The social-share image is an edge function (2 MB limit on Vercel): it prints these counts and must not import the catalogue.
  const { SITE_COUNTS } = loadApp("app/data/site-counts.js");
  assert.deepEqual({ ...SITE_COUNTS }, { entries: PROBLEMS.length, claimedSolved: PROBLEMS.filter((p) => p.status === "claimed-solved").length, proposals: PROPOSAL_COUNT }, "update app/data/site-counts.js");
  assert.doesNotMatch(fs.readFileSync(path.join(__dirname, "..", "app/opengraph-image.js"), "utf8"), /data\/(?:problems|proposals|cat-)/, "the image must not bundle the catalogue");
  // 14 December 2026: PM2 claimed solved (issue #123, numerical inputs are Lean hypotheses, no badge); PO4 improved (issue #124).
  const pm2 = PRIORITY_RECORDS.find((it) => it.key === "PM2");
  assert.equal(pm2.status, "claimed-solved", "PM2: Yuan's 1/120000 claim");
  assert.ok(!pm2.lean && pm2.claimStanding.some(([k, v]) => k === "Lean" && v.includes("hypotheses")), "PM2: no Lean badge");
  assert.ok(pm2.assessment.summary.includes("issue #123") && pm2.assessment.summary.includes("eb3ee0a"), "PM2: note and J/6200 manuscript");
  const po1 = PRIORITY_RECORDS.find((it) => it.key === "PO1");
  assert.ok(po1.status === "claimed-solved" && !po1.lean && JSON.stringify(po1.claimStanding).includes("2612.38475v1"), "PO1: claimed solved for h > 0 (24 December), partial Lean, no badge");
  const pn5 = PRIORITY_RECORDS.find((it) => it.key === "PN5");
  assert.ok(pn5.status === "claimed-solved" && !pn5.lean && pn5.claimStanding.some(([k, v]) => k === "Lean" && v.startsWith("Partial")) && pn5.assessment.summary.includes("issue #215"), "PN5: claimed solved (26 December, issue #215), partial Lean, no badge");
  const po4 = PRIORITY_RECORDS.find((it) => it.key === "PO4");
  // 16 December 2026: PO4 claimed solved and Lean verified (issue #138, square-root law for qubit batteries).
  assert.equal(po4.status, "claimed-solved", "PO4: F(k) = Θ(√k), issue #138");
  assert.equal(PRIORITY_RECORDS.find((it) => it.key === "PA3").status, "improved", "PA3: better exponents (Song and Yue), trade-off open");
  assert.ok(po4.lean && po4.lean.url.includes("7b1196e005ca0e0e2be8f9eecfc1a80f99d78b27") && po4.claimStanding.some(([k]) => k === "Lean"), "PO4: Lean verified on the qubit theorem");
  assert.ok(PRIORITY_RECORDS.find((it) => it.key === "PN6").lean?.url.includes("9afaf29b2a5b531676beb0aca12056dc463f6004"), "PN6: statistical-model bridge formalized (issue #148), Lean verified (17 December)");
  assert.equal(PRIORITY_RECORDS.find((it) => it.key === "PE1").status, "claimed-solved", "PE1: Correia and Faisal counterexample");
  assert.ok(po4.assessment.summary.includes("issue #124") && !/F(ü|u)redi|Nesterov/.test(po4.assessment.summary), "PO4: unread external theorems not cited");
  // Issue #130: second, independent proof of PN4, formalized in Lean by its authors (statement file read, build not rerun).
  const pn4 = PRIORITY_RECORDS.find((it) => it.key === "PN4");
  assert.equal(pn4.status, "claimed-solved", "PN4: research note and second proof");
  assert.ok(pn4.lean && pn4.lean.url.includes("25047014") && pn4.lean.note.includes("not rerun"), "PN4: Lean verified from the second proof (issue #130)");
  assert.ok(pn4.assessment.summary.includes("issue #130"), "PN4: second proof recorded");
  // 1 December 2026: PC3 moved to the catalogue as C20; its /np/ route redirects there.
  assert.deepEqual(PROMOTED_PROPOSALS.map((it) => [it.key, it.entry]), [["PC3", "C20"]]);
  for (const it of PROMOTED_PROPOSALS) assert.ok(!keys.has(it.key) && getProblem(it.entry) && !getProblem(it.entry).archive, `${it.key}: promoted to an active entry`);
  assert.equal(SECONDARY_PROPOSALS.length, 21);
  assert.deepEqual(WITHDRAWN_PROPOSALS.map(it => it.key).sort(), ["PA9", "PB2", "PG2", "PH3", "PM5", "PM7", "SF2", "SO1", "SQF1"]);
  const report = fs.readFileSync(path.join(root, "docs/reviews/2026-11-19-proposal-selection.md"), "utf8");
  const decisions = [...report.matchAll(/<a name="([a-z0-9]+)"><\/a>\*\*([A-Z0-9]+)\*\* \| (Keep|Withdraw)/g)];
  const withdrawn = new Set(WITHDRAWN_PROPOSALS.map(it => it.key));
  const reviewed = [...PRIORITY_RECORDS, ...SECONDARY_PROPOSALS, ...WITHDRAWN_PROPOSALS.filter(it => !it.statement), ...PROMOTED_PROPOSALS];
  const original = reviewed.filter(it => it.batch !== PROPOSALS_EVIDENCE_REVIEW.date && it.batch !== "2027-01-01");
  assert.deepEqual(reviewed.filter(it => it.batch === "2027-01-01").map(it => [it.key, it.status || "open"]), [["PG3", "improved"], ["PG4", "open"], ["PLS1", "open"], ["PLS2", "open"]]);
  assert.deepEqual(decisions.map(m => m[2]).sort(), original.map(it => it.key).sort());
  const current = fs.readFileSync(path.join(root, "docs/reviews/2026-11-27-proposal-review.md"), "utf8");
  const anchors = [...current.matchAll(/<a name="([a-z0-9]+)"><\/a>/g)].map(m => m[1]);
  assert.deepEqual(anchors.sort(), reviewed.map(it => it.key.toLowerCase()).sort());
  const additions = reviewed.filter(it => proposalBatch(it) === PROPOSALS_EVIDENCE_REVIEW);
  assert.deepEqual(additions.map(it => it.key).sort(), ["PC4", "PE5", "PE6", "PN6"]);
  assert.match(render(views.ProposalView, { pkey: "PN4" }), /dimension five/);
  for (const [, anchor, id, decision] of decisions) {
    assert.equal(anchor, id.toLowerCase());
    assert.equal(decision, withdrawn.has(id) ? "Withdraw" : "Keep");
  }
  for (const it of WITHDRAWN_PROPOSALS) {
    assert.ok(!keys.has(it.key) && !SECONDARY_PROPOSALS.some(s => s.key === it.key));
    if (!it.statement) continue;
    const page = render(views.ProposalView, { pkey: it.key });
    assert.ok(page.includes("Reason for withdrawal") && !page.includes("Open, substantive") && !page.includes("katex-error"));
    if (it.formerly) assert.equal(render(views.ProposalView, { pkey: it.formerly }), page);
  }
  const secondBatch = PROPOSALS.flatMap((g) => g.items).filter((it) => proposalBatch(it) === PROPOSALS_META_NEW_AREAS).map((it) => it.key);
  assert.deepEqual(secondBatch.sort(), ["PG1", "PH1", "PH2", "PQG1"]);
  const thirdBatch = PROPOSALS.flatMap((g) => g.items).filter((it) => proposalBatch(it) === PROPOSALS_META_CARTE_V2).map((it) => it.key);
  assert.deepEqual(thirdBatch.sort(), ["PA10", "PA11", "PA8", "PB5", "PM8", "PN4", "PN5", "PO4", "PO5"]);
  for (const it of PROPOSALS.flatMap((g) => g.items)) if (proposalBatch(it) === PROPOSALS_META_CARTE_V2) assert.ok(it.caveat, `${it.key}: inferred formulations carry a caveat`);
  const formerly = new Set(PROPOSALS.flatMap((g) => g.items).map((it) => it.formerly));
  for (const key of ["P47", "P57", "P75", "P84"]) assert.ok(!formerly.has(key), `${key} was promoted and must not remain a proposal`);
  for (const it of SECONDARY_PROPOSALS) {
    assert.ok(!keys.has(it.key), `duplicate proposal key ${it.key}`); keys.add(it.key);
    for (const id of it.extends) assert.ok(getProblem(id), `${it.key}: extends unknown ${id}`);
  }
  // Identifiers: tier letter (P priority, S secondary) + area code + number; the area of a
  // secondary lead is that of the first entry it extends. Old keys stay unique in `formerly`.
  const codeOf = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.code]));
  const codes = CATEGORIES.map((c) => c.code).sort((a, b) => b.length - a.length).join("|");
  const idPattern = new RegExp(`^([PS])(${codes})([1-9]\\d*)$`);
  for (const group of PROPOSALS) for (const it of group.items) {
    const m = it.key.match(idPattern);
    assert.ok(m && m[1] === "P" && m[2] === codeOf[group.cat], `${it.key}: identifier must be P + ${codeOf[group.cat]} + number`);
    // Batches before 16 November 2026 keep their old P-number; the carte v2 batch never had one.
    if ([PROPOSALS_META_CARTE_V2, PROPOSALS_EVIDENCE_REVIEW].includes(proposalBatch(it)) || it.batch === "2027-01-01") assert.equal(it.formerly, undefined, `${it.key}: later batches have no former key`);
    else assert.match(it.formerly, /^P\d+$/, `${it.key}: formerly`);
  }
  for (const it of SECONDARY_PROPOSALS) {
    const m = it.key.match(idPattern);
    const area = it.extends[0].match(/^[A-Z]+/)[0];
    assert.ok(m && m[1] === "S" && m[2] === area, `${it.key}: identifier must be S + ${area} + number`);
    assert.match(it.formerly, /^S\d+$/, `${it.key}: formerly`);
  }
  const allFormerly = [...PROPOSALS.flatMap((g) => g.items), ...SECONDARY_PROPOSALS].map((it) => it.formerly).filter(Boolean);
  assert.equal(new Set(allFormerly).size, allFormerly.length, "formerly keys must be unique");
  // Old links keep working: /np/P20 and /np/PU2 open the same page.
  const byNew = render(views.ProposalView, { pkey: "PU2" });
  assert.ok(byNew.includes("Explicit frustration-freeness cutoffs") && byNew.includes("Formerly P20"));
  assert.equal(render(views.ProposalView, { pkey: "P20" }), byNew);
  for (const match of newProblems.matchAll(/href="\/p\/([^"<>]+)"/g)) assert.ok(getProblem(match[1]), `proposals: broken link ${match[1]}`);
  assert.ok(newProblems.includes(`${PROBLEMS.length} active entries`), "proposals page keeps the catalogue count unchanged");
  assert.ok(render(views.CategoryView, { slug: "missing" }).includes("Not found"));
});

test("inline markup renders when links and bold passages contain formulas", () => {
  const { MathText } = loadApp("app/components/Math.js");
  const html = (text) => render(MathText, { text });
  const link = html("see [bound on $x_1$](https://example.org/a(1)b) and **for $d\\ge3$ only**");
  assert.match(link, /<a href="https:\/\/example\.org\/a\(1\)b"[^>]*>bound on <span>/);
  assert.match(link, /<b>for <span>.*<\/span> only<\/b>/);
  assert.equal(html("costs 5$ today"), "costs 5$ today");
  const visible = (s) => s.replace(/<annotation[^>]*>[^<]*<\/annotation>/g, "").replace(/<[^>]+>/g, "");
  const { PRIORITY_RECORDS } = loadApp("app/data/proposals.js");
  const pages = [...ALL_PROBLEMS.map((p) => [p.id, render(views.ProblemView, { id: p.id })]), ...PRIORITY_RECORDS.map((it) => [it.key, render(views.ProposalView, { pkey: it.key })])];
  for (const [id, page] of pages) {
    const text = visible(page);
    assert.ok(!text.includes("](http"), `${id}: raw link`);
    assert.ok(!text.includes("**"), `${id}: raw bold`);
  }
});

test("statement previews never cut an inline formula", () => {
  for (const p of PROBLEMS) {
    const preview = views.truncate(p.statement, 150);
    assert.equal((preview.match(/\$/g) || []).length % 2, 0, p.id);
  }
});

test("audit appendices cover the 111 original IDs and all relative report links resolve", () => {
  const directory = path.join(root, "docs/reviews");
  const rows = [];
  for (const filename of fs.readdirSync(directory).filter((f) => f.endsWith(".md"))) {
    const text = fs.readFileSync(path.join(directory, filename), "utf8");
    assert.ok(!text.includes("\uFFFD"), filename);
    if (filename.endsWith("-audit.md")) {
      rows.push(...[...text.matchAll(/^\| ([A-Z]+\d+) \| (?:Keep|Reframe|Merge|Retire)[^|]*\|/gm)].map((m) => m[1]));
    }
    for (const match of text.matchAll(/\]\(([^)]+\.md)(?:#[^)]*)?\)/g)) {
      if (!match[1].includes("://")) assert.ok(fs.existsSync(path.resolve(directory, match[1])), `${filename}: ${match[1]}`);
    }
  }
  assert.equal(rows.length, 111);
  assert.equal(new Set(rows).size, 111);
  for (const id of rows) assert.ok(getProblem(id), id);
});

test("Lean verified is reserved for claimed solved entries", () => {
  for (const p of ALL_PROBLEMS) {
    if (p.lean) assert.equal(p.status, "claimed-solved", `${p.id}: entry Lean badge requires a full claim`);
    if (p.status !== "claimed-solved") {
      const html = renderToStaticMarkup(React.createElement(views.ProblemView, { id: p.id }));
      assert.ok(!html.includes(">Lean verified</span>"), `${p.id}: partial progress must not display Lean verified`);
    }
  }
  assert.equal(getProblem("N16").status, "claimed-solved");
  assert.ok(getProblem("N16").evidence.some((e) => e.lean));
});

test("static page metadata keeps the shared social images and canonical URLs", () => {
  for (const [relative, params, canonical] of [
    ["app/p/[id]/page.js", { id: "O13" }, "/p/O13"],
    ["app/np/[key]/page.js", { key: "P20" }, "/np/PU2"],
    ["app/c/[slug]/page.js", { slug: "spectral" }, "/c/spectral"],
  ]) {
    const metadata = loadApp(relative).generateMetadata({ params });
    assert.equal(metadata.alternates.canonical, canonical);
    assert.equal(metadata.openGraph.images[0].url, "https://openquantumproblems.com/opengraph-image");
    assert.equal(metadata.twitter.images[0], "https://openquantumproblems.com/twitter-image");
    assert.equal(metadata.twitter.card, "summary_large_image");
  }
});

test("legacy fragments redirect after mount while ordinary page anchors stay local", () => {
  const filename = path.join(root, "app/components/ClientEffects.js");
  const { code } = transformSync(fs.readFileSync(filename, "utf8"), {
    filename,
    jsc: { parser: { syntax: "ecmascript", jsx: true }, target: "es2020" },
    module: { type: "commonjs" },
  });
  const module = { exports: {} };
  const listeners = new Map();
  const effects = [];
  const redirected = [];
  const eventTarget = (prefix) => ({
    addEventListener: (name, handler) => listeners.set(`${prefix}:${name}`, handler),
    removeEventListener: (name, handler) => {
      assert.equal(listeners.get(`${prefix}:${name}`), handler);
      listeners.delete(`${prefix}:${name}`);
    },
  });
  const location = { hash: "", replace: (url) => redirected.push(url) };
  vm.runInNewContext(code, {
    module, exports: module.exports,
    require: (id) => {
      assert.equal(id, "react");
      return { useEffect: (effect) => effects.push(effect) };
    },
    window: { ...eventTarget("window"), location },
    document: eventTarget("document"),
    sessionStorage: { getItem: () => "1" },
  }, { filename });
  module.exports.default();
  const cleanup = effects[0]();
  const onHashChange = listeners.get("window:hashchange");
  assert.equal(typeof onHashChange, "function");
  for (const [hash, expected] of [
    ["#p/N1", "/p/N1"], ["#/c/spectral", "/c/spectral"],
    ["#np/P20", "/np/P20"], ["#about", "/similar"],
  ]) {
    location.hash = hash;
    onHashChange();
    assert.equal(redirected.at(-1), expected);
  }
  const n = redirected.length;
  for (const hash of ["#np-secondary", "#np-complexity", "#tr-gaps", ""]) {
    location.hash = hash;
    onHashChange();
  }
  assert.equal(redirected.length, n);
  cleanup();
  assert.equal(listeners.size, 0, "all event listeners must be removed on unmount");
});

test("draft trends page renders, is not linked from home, and its entry links resolve", () => {
  const { TRENDS } = loadApp("app/data/trends-data.js");
  // This historical map links to /np/ pages, including proposals since withdrawn.
  const { PRIORITY_RECORDS } = loadApp("app/data/proposals.js");
  const proposalKeys = new Set(PRIORITY_RECORDS.map(it => it.key));
  const html = render(views.TrendsView);
  assert.ok(html.includes("Quantum trends") && html.includes("Draft."));
  assert.ok(html.includes("words, not meaning"), "method caveat must stay on the page");
  assert.ok(!render(views.Home).includes('href="/trends"'), "draft page must not be linked from home");
  const flaggedIds = new Set(TRENDS.flagged.map((f) => f.cluster));
  for (const list of [TRENDS.rising, TRENDS.declining, TRENDS.gaps]) {
    for (const t of list) {
      assert.ok(!flaggedIds.has(t.cluster), `${t.label}: flagged group must not be ranked`);
      assert.equal(t.monthly.length, TRENDS.meta.months.length, t.label);
      for (const e of t.entries) {
        if (e.kind === "catalogue") assert.ok(getProblem(e.id), `${t.label}: unknown entry ${e.id}`);
        else assert.ok(proposalKeys.has(e.id), `${t.label}: unknown proposal ${e.id}`);
      }
    }
  }
  for (const t of TRENDS.gaps) assert.equal(t.entries.length, 0, `${t.label}: gap with entries`);
});

test("OQM Contributors page renders every contribution with valid entries and links", () => {
  const { CONTRIBUTORS } = loadApp("app/data/contributions.js");
  const html = render(views.ContributorsView);
  const keys = new Set();
  for (const c of CONTRIBUTORS) {
    assert.ok(html.includes(`https://github.com/${c.login}`), c.login);
    for (const it of c.items) {
      const p = getProblem(it.entry);
      assert.ok(p && !p.archive, `${it.entry} must be an active entry`);
      assert.ok(["claimed-solution", "progress"].includes(it.role), `${it.entry}: role`);
      assert.ok(it.issue || it.pullRequest, `${it.entry}: issue or pull request`);
      assert.match(it.date, /^\d{4}-\d{2}-\d{2}$/);
      validUrl(it.url, `${it.entry} manuscript`);
      assert.ok(!/arxiv\.org/.test(it.url), `${it.entry}: this page lists results outside arXiv`);
      assert.ok(fs.existsSync(path.join(root, `docs/reviews/${it.reportDate}-literature-update.md`)), `${it.entry}: report ${it.reportDate}`);
      assert.ok(html.includes(`href="/p/${it.entry}"`), it.entry);
      const key = `${c.login}-${it.entry}-${it.issue || it.pullRequest}`;
      assert.ok(!keys.has(key), `duplicate contribution ${key}`);
      keys.add(key);
    }
  }
  assert.ok(render(views.Home).includes('href="/contributors"'));
  assert.ok(render(views.Home).includes('href="/about"'));
  assert.ok(render(views.AboutView).includes('Using and citing the catalogue'));
});

test("the two Ising research notes expose their sources, certificates and matching PDFs", () => {
  const { NEW_RESEARCH_NOTES } = loadApp("app/data/research-notes.js");
  const html = render(views.NewResearchView);
  for (const slug of ["ising-square-positivity", "ising-cubic-pressure"]) {
    const note = NEW_RESEARCH_NOTES.find(n => n.pdf.split("?")[0] === `/research/${slug}.pdf`);
    assert.ok(note && html.includes(note.title), slug);
    assert.ok(html.includes(note.dossier) && html.includes(note.pdf), slug);
    const bundle = path.join(root, "research", "entries", slug);
    assert.deepEqual(fs.readFileSync(path.join(bundle, "manuscript", slug + ".pdf")),
      fs.readFileSync(path.join(root, "public", "research", slug + ".pdf")));
    for (const script of fs.readdirSync(path.join(bundle, "checks")).filter(f => f.endsWith(".py"))) {
      assert.ok(fs.existsSync(path.join(bundle, "data", script.replace(/\.py$/, ".txt"))), script);
    }
    for (const ref of note.refs) {
      const source = ref.url || ref.arxiv || ref.doi;
      validUrl(source, ref.label);
      assert.ok(html.includes(`href="${source}"`), source);
    }
  }
});

test("robots, sitemap and llms.txt expose every public page and keep the draft trends page out", () => {
  const { ALL_PROBLEMS, CATEGORIES, LITERATURE_UPDATES } = loadApp("app/data/problems.js");
  const { PRIORITY_RECORDS } = loadApp("app/data/proposals.js");
  const { NEW_RESEARCH_NOTES } = loadApp("app/data/research-notes.js");
  const site = "https://openquantumproblems.com";
  const robots = loadApp("app/robots.js").default();
  assert.equal(robots.sitemap, `${site}/sitemap.xml`);
  assert.equal(robots.rules.allow, "/");
  const sitemap = loadApp("app/sitemap.js").default();
  const urls = sitemap.map((u) => u.url);
  assert.equal(new Set(urls).size, urls.length, "duplicate sitemap URL");
  for (const p of ALL_PROBLEMS) assert.ok(urls.includes(`${site}/p/${p.id}`), p.id);
  for (const c of CATEGORIES) assert.ok(urls.includes(`${site}/c/${c.slug}`), c.slug);
  for (const it of PRIORITY_RECORDS) assert.ok(urls.includes(`${site}/np/${it.key}`), it.key);
  for (const path of ["/", "/new-problems", "/new-research", "/contributors", "/sharp", "/improved", "/claimed-solved", "/lean-verified", "/similar", "/about"]) assert.ok(urls.includes(`${site}${path}`), path);
  const pdfs = fs.readdirSync(path.join(root, "public/research")).filter((f) => f.endsWith(".pdf"));
  assert.equal(NEW_RESEARCH_NOTES.length, pdfs.length, "every published PDF has a New Research card");
  for (const n of NEW_RESEARCH_NOTES) {
    const pdf = n.pdf.split("?")[0];
    assert.ok(fs.existsSync(path.join(root, "public", pdf)), pdf);
    assert.ok(urls.includes(`${site}${pdf}`), pdf);
    assert.match(n.updated, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.ok(!urls.some((u) => u.includes("/trends")), "draft trends page must stay out of the sitemap");
  for (const u of sitemap) assert.match(u.lastModified, /^\d{4}-\d{2}-\d{2}$/, u.url);
  const latest = LITERATURE_UPDATES[0];
  for (const id of latest.ids) assert.equal(sitemap.find((u) => u.url === `${site}/p/${id}`).lastModified, latest.date, id);
  const { llmsTxt, llmsFullTxt } = loadApp("app/llms.js");
  const index = llmsTxt(), full = llmsFullTxt();
  assert.ok(index.startsWith("# Open Quantum Problems\n\n> "));
  for (const p of ALL_PROBLEMS) assert.ok(index.includes(`${site}/p/${p.id})`), p.id);
  for (const p of ALL_PROBLEMS.filter((q) => !q.archive)) assert.ok(full.includes(`## ${p.id} · `), p.id);
  assert.ok(!index.includes("into ."), "archive without a target");
  for (const p of ALL_PROBLEMS.filter((q) => !q.archive && q.claimStanding)) assert.ok(full.includes("Where the claim stands"), p.id);
  for (const text of [index, full]) assert.ok(!text.includes("/trends"), "draft trends page must stay out of llms.txt");
});

test("short strings carry no control characters from unescaped LaTeX backslashes", () => {
  // 15 December 2026: a claimStanding cell written with \rho in a double-quoted string rendered a carriage return.
  const bad = /[\x00-\x08\x0b\x0c\x0d]/;
  for (const p of ALL_PROBLEMS) {
    for (const row of p.claimStanding || []) for (const cell of row) assert.ok(!bad.test(cell), `${p.id}: claimStanding control character`);
    for (const e of [...(p.evidence || []), ...(p.provenance || [])]) assert.ok(!bad.test(e.summary || ""), `${p.id}: summary control character`);
    if (p.lean && p.lean.note) assert.ok(!bad.test(p.lean.note), `${p.id}: Lean note control character`);
  }
});
