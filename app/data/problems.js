// Aggregator for "Open Problems in Quantum Mechanics for AI Agents".
//
// Each problem carries a single evaluability badge (horizon):
//   "sharp"       a defined domain and resolution criterion; a proof or
//                 counterexample settles the full stated target.
//   "incremental" no binary finish; progress = better bound / larger class.
//   "programme"   several distinct research targets, not one proposition.
//   "conceptual"  framework, admissible class or criterion still to be fixed.
//
// status    : "open" | "improved" | "claimed-solved" | "solved" (default: "open").
// lean: { url, note } only for claimed-solved entries; partial formalizations belong in evidence.
// submissions: [{ who, model, date, kind: "solution"|"improvement"|"note", url, summary }]
// archive: { kind: "merged"|"background", targets: [id], reason }
// relations: [{ id, type: "parent"|"benchmark"|"reduction"|"related" }]
// evidence: [{ kind, summary, url, date?, version? }]
// provenance: [{ summary, url, version? }] — author disclosures, not proof status.
// catalogues: [{ catalogue, title, url, status?, note? }] — the same question in other open-problem catalogues.
//
// Problem statements, context and references live in the per-category files
// imported below. References are curated entry points, not exhaustive
// bibliographies. Contributions are made by pull request.

import { SPECTRAL } from "./cat-spectral";
import { MANYBODY } from "./cat-many-body";
import { QFT } from "./cat-qft";
import { ENTANGLEMENT } from "./cat-entanglement";
import { NONLOCALITY } from "./cat-nonlocality";
import { CHANNELS } from "./cat-channels";
import { COMPLEXITY } from "./cat-complexity";
import { UNDECIDABILITY } from "./cat-undecidability";
import { OPENSYSTEMS } from "./cat-open-systems";
import { FOUNDATIONS } from "./cat-foundations";
import { SEMICLASSICAL_GRAVITY } from "./cat-semiclassical-gravity";
import { HOLOGRAPHY } from "./cat-holography";
import { QUANTUM_GRAVITY } from "./cat-quantum-gravity";
import { RENORMALIZATION } from "./cat-renormalization";
import { LATTICE_SPIN_MODELS } from "./cat-lattice-spin-models";
import { CROSSREFS } from "./crossrefs";
import { LEAN_FORMULATIONS } from "./lean-formulations";

export const CATEGORIES = [
  { slug: "spectral", code: "M", name: "Mathematical QM & spectral theory",
    blurb: "Rigorous spectral theory of Schrödinger operators: binding, localization, gaps, quantum chaos." },
  { slug: "many-body", code: "B", name: "Quantum many-body theory",
    blurb: "Area laws, tensor networks, thermalization, phases, Bose condensation, Laughlin and kagome benchmarks." },
  { slug: "qft", code: "QF", name: "Mathematical quantum field theory",
    blurb: "Gauge-theory construction, mass gaps, scattering, continuum entanglement and local measurements." },
  { slug: "entanglement", code: "E", name: "Entanglement theory",
    blurb: "Distillability, LOCC, entanglement measures, marginals, the entropy cone, AME states." },
  { slug: "nonlocality", code: "N", name: "Nonlocality & measurement geometry",
    blurb: "SICs and MUBs, Bell correlations and locality thresholds, self-testing and contextuality." },
  { slug: "channels", code: "C", name: "Quantum channels & Shannon theory",
    blurb: "Capacities, strong converses, Gaussian and memory channels, computability of capacities." },
  { slug: "complexity", code: "A", name: "Quantum algorithms & complexity",
    blurb: "BQP separations, QMA, quantum PCP, state testing, fault tolerance and classical verification." },
  { slug: "undecidability", code: "U", name: "Computability & undecidability",
    blurb: "Where the spectral-gap, phase, thermalization and capacity problems become undecidable." },
  { slug: "open-systems", code: "O", name: "Open systems & quantum thermodynamics",
    blurb: "Lindblad generators, dynamics learning, memory, thermal operations and Gibbs preparation." },
  { slug: "foundations", code: "F", name: "Quantum foundations & operational frameworks",
    blurb: "Measurement, reconstruction, subsystem structure, causal order and quantum reference frames." },
  { slug: "semiclassical-gravity", code: "G", name: "Black holes & semiclassical gravity",
    blurb: "Hawking radiation, Cauchy horizons, back-reaction, quantum focusing, energy conditions and the generalized second law." },
  { slug: "holography", code: "H", name: "Holography & gravitational complexity",
    blurb: "Pure AdS₃ gravity, AdS instability, and the complexity of black-hole interiors and of decoding Hawking radiation." },
  { slug: "quantum-gravity", code: "QG", name: "Quantum gravity & cosmology",
    blurb: "UV finiteness, S-matrix bootstrap, weak-gravity and AdS-stability conjectures, asymptotic safety, tests of quantum gravity, the no-boundary state and de Sitter." },
  { slug: "renormalization", code: "R", name: "Renormalization group & critical phenomena",
    blurb: "Irreversibility of RG flows, scale versus conformal invariance, gradient flows and the 3D Ising scaling limit." },
  { slug: "lattice-spin-models", code: "LS", name: "Lattice spin models",
    blurb: "Ising, Potts and O(N) models on lattices: mass gaps, interfaces, the order of transitions, Lee–Yang zeros and correlation inequalities." },
];

export const REVIEW = {
  date: "2026-09-04",
  label: "4 September 2026",
  baseline: "e32e461",
  reviewed: 111,
  added: 12,
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-09-04-catalogue-review.md",
};

// A targeted literature update does not reset the full-review date of every entry.
export const LITERATURE_UPDATES = [{
  date: "2027-01-02",
  label: "2 January 2027",
  ids: ["A32", "M15", "E4", "A28", "B6", "F3", "E9", "A36", "A42", "A49", "B8", "B9", "B27", "E14", "E31", "M17", "A43", "N22", "E40", "G3", "G6", "G10", "H2", "A45", "M12", "M19", "E20", "E13", "B16", "E1", "E2", "E19", "F22", "A41", "C6", "N15", "M7", "LS4", "M2"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2027-01-02-literature-update.md",
}, {
  date: "2027-01-01",
  label: "1 January 2027",
  ids: ["A45", "M15", "F19", "B26", "G3", "G9", "G10", "G13", "G14", "H2", "G15", "G16", "G17", "G18", "LS1", "LS2", "LS3", "LS4", "LS5", "LS6", "LS7"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2027-01-01-literature-update.md",
}, {
  date: "2026-12-31",
  label: "31 December 2026",
  ids: ["B26", "G2", "H1", "E14", "E13", "N1", "N15", "N17", "N6", "N5", "C24", "C6", "C25", "M17", "M5", "M4", "U1", "F19", "A57", "B8", "B10"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-31-literature-update.md",
}, {
  date: "2026-12-30",
  label: "30 December 2026",
  ids: ["E39", "C18", "N6", "N5", "N8", "C11", "M20", "M15", "N4", "A36", "M1", "F19", "E19", "B29", "F22", "A60", "N7", "E9", "E23", "E27", "C1", "C16", "C25", "B21", "A57", "A11", "F3", "F16", "O10", "B28"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-30-literature-update.md",
}, {
  date: "2026-12-29",
  label: "29 December 2026",
  ids: ["E22", "M15", "B4", "C11", "N15", "E14", "F16", "N17", "B26", "A60", "E19", "E35", "C12", "C23", "A48", "B1", "B14", "B27", "C5", "C16", "E1", "M5", "M19", "N24", "O10", "M4", "M2", "N6", "N5", "N1", "O6", "A29", "E20", "E31", "G6"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-29-literature-update.md",
}, {
  date: "2026-12-27",
  label: "27 December 2026",
  ids: ["A60", "C11", "N15"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-27-literature-update.md",
}, {
  date: "2026-12-26",
  label: "26 December 2026",
  ids: ["N14", "N18", "G6", "N15", "M14", "E18", "E32", "E36", "N23", "C24", "F17", "O12", "A61", "A62", "E14", "N22", "N12", "B26", "A40", "N13", "N11", "N5", "E6", "E13", "E16", "E17", "E19", "E25", "E37", "C1", "M1", "M2", "M6", "M13", "M17", "B10", "B14", "B16", "QF1", "QF8", "A6", "A11", "A12", "A42", "A53", "U1", "F3", "F4", "QG6"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-26-literature-update.md",
}, {
  date: "2026-12-24",
  label: "24 December 2026",
  ids: ["N18", "N12", "B28", "C11", "QF5", "A36", "F18", "O10", "E6", "C3", "A42", "F3", "F14", "H3", "M20", "A26", "E13", "M2", "C6", "M19", "B1", "E14", "U1", "C5", "N2", "N4", "A53", "A40"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-24-literature-update.md",
}, {
  date: "2026-12-23",
  label: "23 December 2026",
  ids: ["N16", "N12", "A43", "A57", "G2", "B26", "B28", "E14", "A40", "A41", "A53", "C1", "C3", "C6", "C11", "C12", "E6", "E9", "E11", "E28", "B11", "B14", "M4", "M5", "M6", "M13", "M19", "N6", "O10", "QG2", "R2"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-23-literature-update.md",
}, {
  date: "2026-12-22",
  label: "22 December 2026",
  ids: ["N13", "C24", "E3", "C25", "E12", "N7", "A24", "A30", "M14", "O6", "O5", "O12", "C1", "C6", "A50", "E27", "A48", "A34", "N14", "A32", "E14", "N11", "E1", "E19", "N12", "E30", "A33", "E6", "M2", "U1", "B1", "O10", "B29", "B28", "A57", "C11", "N23", "F15", "C2", "C5", "C10", "C13", "C16", "C20", "E16", "E9", "A23", "A25", "A42", "A45", "B5", "B10", "B16", "F9", "F21", "QF5", "QG3", "F19", "A41", "A40"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-22-literature-update.md",
}, {
  date: "2026-12-21",
  label: "21 December 2026",
  ids: ["A41", "A50", "A57", "E14", "N18", "C11", "F12", "F19", "F16", "B28", "E38", "E39"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-21-literature-update.md",
}, {
  date: "2026-12-18",
  label: "18 December 2026",
  ids: ["A59", "A60", "N12", "C14", "A43", "A52", "A57", "U1", "C17", "U4", "A42", "N11", "A35", "A18", "A28", "C1", "C2", "C11", "C18", "E26", "E19", "E10", "QG6", "F9", "R1", "F22", "B27", "O10"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-18-literature-update.md",
}, {
  date: "2026-12-17",
  label: "17 December 2026",
  ids: ["A59", "A43", "A52", "A57", "A60", "N23", "E37", "E20", "N24", "R4", "C11", "C12", "C1", "C2", "C3", "C7", "C10", "C16", "C20", "A5", "A24", "E6", "E7", "E9", "E10", "E11", "F3", "B10", "N3", "N4", "N5", "N12", "N17"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-17-literature-update.md",
}, {
  date: "2026-12-16",
  label: "16 December 2026",
  ids: ["E28", "A36", "F12", "A50", "N22", "E7", "E35", "E9", "E3", "N12", "N3", "C22", "C13", "C2", "C1", "C10", "C15", "B19", "B10", "B15", "B26", "O5", "M15", "QG3"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-16-literature-update.md",
}, {
  date: "2026-12-15",
  label: "15 December 2026",
  ids: ["F12", "E28", "E35", "C1", "U4", "E9", "QF5", "C13", "B14", "B10", "C21", "C2", "C10", "F9", "M22", "M23", "R5", "C11", "C16", "C5", "E7", "A5", "A31", "F20", "A24", "C22", "A58", "C23", "A23", "A35", "E16", "N21", "N11", "M18", "G2", "QG3", "E14", "F16", "H4", "B8", "F21", "A59", "QF1", "A60", "B25"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-15-literature-update.md",
}, {
  date: "2026-12-14",
  label: "14 December 2026",
  ids: ["E35", "N22", "E9", "A24", "B19", "N15", "O13", "A37", "E36", "A41", "R3", "A54", "M6", "M18"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-14-literature-update.md",
}, {
  date: "2026-12-11",
  label: "11 December 2026",
  ids: ["C18", "F15", "B14"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-11-literature-update.md",
}, {
  date: "2026-12-10",
  label: "10 December 2026",
  ids: ["N21", "E9", "E17", "N22", "A32", "F12", "C6", "E31", "A6", "N10", "C12", "F9", "C15"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-10-literature-update.md",
}, {
  date: "2026-12-09",
  label: "9 December 2026",
  ids: ["A56", "A55", "A35", "A57", "M17", "N15", "A41", "A49", "E28", "F12", "M19", "E22", "E23", "E24", "A20", "E31", "A39", "E35", "C5", "A17", "A24", "E26", "A11", "A5"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-09-literature-update.md",
}, {
  date: "2026-12-08",
  label: "8 December 2026",
  ids: ["E34", "E35", "C19", "A50", "F12", "N19", "N13", "E1", "E2", "E14", "M20", "E27", "U1", "A43", "A15", "A22", "A1", "A11", "N4", "M6", "E23", "E24", "B8", "F9", "A39"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-08-literature-update.md",
}, {
  date: "2026-12-07",
  label: "7 December 2026",
  ids: ["N21", "E27", "E31", "E32", "QG4", "A38"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-07-literature-update.md",
}, {
  date: "2026-12-06",
  label: "6 December 2026",
  ids: ["N15", "E27", "A41", "E17", "N21", "E28", "N22", "C12", "O6"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-06-literature-update.md",
}, {
  date: "2026-12-04",
  label: "4 December 2026",
  ids: ["A38", "B8", "E13", "A11", "C1", "C10"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-04-literature-update.md",
}, {
  date: "2026-12-03",
  label: "3 December 2026",
  ids: ["A6", "A7", "A24", "A33", "A39", "A40", "E1", "E2", "E13", "E29", "E33", "N18", "N21", "C12", "QF5", "O10", "B16", "QG7"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-03-literature-update.md",
}, {
  date: "2026-12-02",
  label: "2 December 2026",
  ids: ["A52", "M7", "C18", "B21", "N22", "N10"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-02-literature-update.md",
}, {
  date: "2026-12-01",
  label: "1 December 2026",
  ids: ["A56", "C19", "A55", "E32", "E9", "C1", "R2", "QG6", "M5", "M15", "A39", "C20"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-12-01-literature-update.md",
}, {
  date: "2026-11-30",
  label: "30 November 2026",
  ids: ["E16", "E1", "N15", "E22", "N3", "A44", "O13", "A37", "A42", "F12", "G6", "E29", "E24", "E31", "O10", "F20", "A55", "E21", "C10", "M18", "B23", "E19", "H5", "N8", "A24", "E8", "C17", "C18", "A30", "B24", "E26", "C12", "A4", "A7", "A28", "A35", "A47", "F18", "M12", "M1"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-30-literature-update.md",
}, {
  date: "2026-11-27",
  label: "27 November 2026",
  ids: ["M18", "F18", "B8", "M21", "E26", "N22", "C16", "C11", "F19", "QF5"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-27-literature-update.md",
}, {
  date: "2026-11-26",
  label: "26 November 2026",
  ids: ["QF5", "N19", "QF11", "R3", "E22", "A39", "E26", "A54", "C13", "O10", "A20", "B16", "F4", "QF9", "O11", "A41", "F9", "A5", "E1", "C15", "F19", "F18", "E28", "F3", "F8"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-26-literature-update.md",
}, {
  date: "2026-11-25",
  label: "25 November 2026",
  ids: ["F18"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-25-literature-update.md",
}, {
  date: "2026-11-23",
  label: "23 November 2026",
  ids: ["E26", "A3", "C2", "O10", "N20", "O12", "F17"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-23-literature-update.md",
}, {
  date: "2026-11-21",
  label: "21 November 2026",
  ids: ["F4"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-21-literature-update.md",
}, {
  date: "2026-11-20",
  label: "20 November 2026",
  ids: ["A49", "A50", "B23", "A24", "C11", "E21", "C10", "R3", "H4", "B12", "QG4", "B16", "N2", "N3", "O2", "B15", "F8", "M19", "M20", "A51", "A52", "E30", "A53", "QF11", "QG8", "QG3", "G1", "H1", "QG7", "F14", "QG6", "G3", "QF5", "QF7"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-20-literature-update.md",
}, {
  date: "2026-11-16",
  label: "16 November 2026",
  ids: ["A23", "N13", "A26", "A28", "B3", "M6", "M7", "N5", "O2", "O3", "E23", "E24", "E25", "A35", "A36", "E26", "F16", "F17", "N20", "F18", "A37", "A38", "E27", "E28", "E29", "A39", "A40", "A41", "M17", "B20", "B21", "A42", "A43", "N21", "N22", "C14", "A44", "A45", "M18", "B22", "O11", "O12", "A46", "A47", "O13", "A48"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-16-literature-update.md",
  // The same day's carte v2 batch added 36 entries; see its own report.
  newEntriesReportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-16-new-problems-carte-v2.md",
}, {
  date: "2026-11-14",
  label: "14 November 2026",
  ids: ["A34"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-14-literature-update.md",
}, {
  date: "2026-11-12",
  label: "12 November 2026",
  ids: ["A11", "M5", "O6", "G6", "QG6", "F9", "B15", "QF5", "N15"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-12-literature-update.md",
}, {
  date: "2026-11-09",
  label: "9 November 2026",
  ids: ["G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8", "G9", "G10", "H1", "H2", "H3", "H4", "H5", "H6", "QG1", "QG2", "QG3", "QG4", "QG5", "QG6", "QG7", "QG8", "R1", "R2", "R3", "R4", "F13", "F14", "F15"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-09-literature-update.md",
}, {
  date: "2026-11-08",
  label: "8 November 2026",
  ids: ["A7", "A9", "A11", "A12", "A13", "A19", "A20", "A21", "A22", "A23", "A24", "A25", "B15", "C1", "C2", "C4", "C11", "C12", "C13", "E1", "E6", "E9", "E11", "E14", "E17", "E18", "F3", "F9", "M5", "M6", "N1", "N2", "N12", "N13", "N14", "O10", "QF1", "QF5", "N4", "A26", "A27", "A28", "A29", "A30", "A31", "B16", "B17", "B18", "E19", "N15", "N16", "N17", "N18", "E20", "E21", "E22", "A32", "A33", "M14", "F12", "M1", "M15", "M16", "B19", "N19"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-08-literature-update.md",
}, {
  date: "2026-10-26",
  label: "26 October 2026",
  ids: ["A5", "A6", "A11", "A12", "A18", "B5", "C1", "C3", "C6", "E8", "E12", "F3", "F8", "M10", "N2", "O4", "O10", "QF5", "QF9"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-10-26-literature-update.md",
}, {
  date: "2026-10-17",
  label: "17 October 2026",
  ids: ["A3", "A5", "B1", "B2", "B13", "B14", "C1", "C3", "C10", "C12", "E16", "F3", "M1", "M2", "M5", "M12", "N2", "N4", "N6", "O10", "QF5"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-10-17-literature-update.md",
}, {
  date: "2026-10-05",
  label: "5 October 2026",
  ids: ["A3", "A5", "A7", "A11", "A19", "B5", "C5", "E3", "E5", "E8", "E10", "F3", "M2", "N3", "N7", "O10"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-10-05-literature-update.md",
}, {
  date: "2026-09-28",
  label: "28 September 2026",
  ids: ["A4", "A6", "A7", "A19", "C1", "C3", "C4", "C10", "E3", "E8", "E10", "F9", "M2", "N7", "O10", "QF8"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-09-28-literature-update.md",
}, {
  date: "2026-09-10",
  label: "10 September 2026",
  ids: ["C4", "C5", "E3", "A17", "N6", "N7", "B8", "F3", "E12", "QF7", "O10"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-09-10-literature-update.md",
}];

export const LITERATURE_UPDATE = LITERATURE_UPDATES[0];

// Latest published correction report; private reviews do not change this link.
// Source and consistency corrections do not change entry review dates.
export const CORRECTION_LOGS = [{
  date: "2026-11-20",
  label: "20 November 2026",
  ids: ["F13", "G2", "G3", "G5", "G6", "G7", "G8", "G9", "G10", "H1", "H2", "H3", "H4", "H5", "H6", "QG2", "QG4", "QG6", "QG7", "QG8", "R1", "R2", "R3", "R4"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-20-correction-log.md",
}, {
  date: "2026-11-16",
  label: "16 November 2026",
  ids: ["O13", "A37", "QG8"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-16-correction-log.md",
}, {
  date: "2026-11-10",
  label: "10 November 2026",
  ids: ["A11","A12","A13","A15","A17","A18","A19","A20","A21","A22","A23","A24","A25","A26","A27","A28","A29","A3","A30","A31","A33","A5","A7","A9","B1","B11","B13","B14","B15","B16","B17","B18","B19","B3","B5","B6","B9","C1","C10","C11","C12","C13","C2","C3","C4","C5","C6","C7","E1","E12","E14","E16","E17","E18","E19","E20","E21","E22","E5","E6","E7","E9","F1","F12","F13","F14","F15","F3","F4","F7","F8","F9","G1","G10","G2","G3","G4","G5","G6","G7","G8","G9","H1","H2","H3","H4","H5","H6","M1","M10","M12","M15","M2","M4","M5","M7","M8","N1","N10","N11","N12","N13","N14","N15","N16","N17","N18","N19","N2","N3","N4","N5","N6","N7","N9","O1","O10","O5","O8","O9","QF1","QF11","QF3","QF5","QF7","QF8","QF9","QG1","QG2","QG3","QG4","QG5","QG6","QG7","QG8","R1","R2","R3","R4","U1","U2","U3","U4"],
  reportUrl: "https://github.com/jpbruneton/open_quantum_problems/blob/main/docs/reviews/2026-11-10-correction-log.md",
}];

export const CORRECTION_LOG = CORRECTION_LOGS[0];

export const ALL_PROBLEMS = [
  ...SPECTRAL,
  ...MANYBODY,
  ...QFT,
  ...ENTANGLEMENT,
  ...NONLOCALITY,
  ...CHANNELS,
  ...COMPLEXITY,
  ...UNDECIDABILITY,
  ...OPENSYSTEMS,
  ...FOUNDATIONS,
  ...SEMICLASSICAL_GRAVITY,
  ...HOLOGRAPHY,
  ...QUANTUM_GRAVITY,
  ...RENORMALIZATION,
  ...LATTICE_SPIN_MODELS,
].map((p) => ({
  status: "open",
  submissions: [],
  evidence: [],
  provenance: [],
  relations: [],
  catalogues: [],
  reviewedAt: REVIEW.date,
  ...p,
  leanFormulations: LEAN_FORMULATIONS[p.id] || [],
  catalogues: [...(p.catalogues || []), ...(CROSSREFS[p.id] || [])],
}));

// Archived IDs remain addressable, but do not inflate open-problem counts.
export const PROBLEMS = ALL_PROBLEMS.filter((p) => !p.archive);
export const ARCHIVED_PROBLEMS = ALL_PROBLEMS.filter((p) => p.archive);

// Entries moved to the New problems page keep their old /p/ URLs as permanent redirects.
// Their identifiers stay reserved and are not reused.
export const MOVED_TO_PROPOSALS = [
  { id: "G11", key: "PG3", date: "2027-01-01" },
  { id: "G12", key: "PG4", date: "2027-01-01" },
];

export function problemsByCat(catSlug) {
  return PROBLEMS.filter((p) => p.cat === catSlug);
}
export function getProblem(id) {
  return ALL_PROBLEMS.find((p) => p.id === id);
}
export function consolidatedInto(id) {
  return ARCHIVED_PROBLEMS.filter((p) => p.archive.targets.includes(id));
}
export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const HORIZONS = {
  sharp: { label: "Sharp", desc: "Defined domain and resolution criterion; a proof or counterexample settles the stated target." },
  incremental: { label: "Incremental", desc: "Progress = a better bound or larger tractable class." },
  programme: { label: "Programme", desc: "A research programme with several distinct targets." },
  conceptual: { label: "Conceptual", desc: "The framework, admissible class or resolution criterion still needs to be fixed." },
};
export const STATUSES = {
  open: { label: "Open", desc: "The stated problem remains open." },
  improved: { label: "Improved", desc: "Partial progress is recorded; the full stated problem remains open." },
  "claimed-solved": { label: "Claimed solved", desc: "A full resolution of the stated problem has been claimed; independent assessment is pending." },
  solved: { label: "Solved", desc: "An established resolution of the stated problem." },
};

export const EVIDENCE_KINDS = {
  published: { label: "Published result", desc: "Published under the stated hypotheses; not independently proof-checked here." },
  preprint: { label: "Preprint claim", desc: "Attributed manuscript claim, not treated as an established resolution." },
  numerical: { label: "Numerical evidence", desc: "A computation or extrapolation with its stated error and model limitations." },
  conjecture: { label: "Conjecture", desc: "A proposed statement, not a proved result." },
  challenged: { label: "Challenged claim", desc: "A claimed proof with a published objection to a step; not evidence that the problem has been solved." },
};

// These are not counted as open problems: their precise status needs another check.
export const WATCHLIST = [
  { title: "OpenAI quantum-computation manuscripts without a catalogue entry", summary: "The 6 October 2026 OpenAI Math Release claims, among others, that parity is not in measured-output QAC0, exponential threshold parallel repetition for finite-dimensional entangled games, QMA-hardness of continuum Coulomb ground energies, total functions ruling out every exponent below four in the randomized-versus-quantum query bound, disproving the cubic conjecture, and exact factoring over a fixed finite gate set. OpenAI reports Lean formalizations for some, not all. Decide on precise entries only after independent assessment. Comparison points (October 2026): Jain (15 October 2026, v1) reproves Song's cubic parallel-repetition rate for finite two-player entangled games and adds a threshold bound via quantum conditional relative entropy; Gretta, Gupta and Joshi (FOCS 2026) show that Parity ∉ QAC0 is equivalent to Fourier concentration of QAC0, and Grier, Morris and Wu (FOCS 2026) show QAC0 contains TC0 given many input copies. These frame, but do not assess, the OpenAI QAC0 and parallel-repetition claims.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/CONTENTS.md" },
  { title: "OpenAI mathematical-physics manuscripts without a catalogue entry", summary: "The same release claims a non-Gaussian massive continuum limit of the 2D O(3) model and exact 2D O(4) mass asymptotics, a unique threshold bound state of the SU(N) BFSS model and sharp 1D matrix Lieb–Thirring constants for 1/2<γ<3/2. The last is related to M13 but is not a three-dimensional result. These are pending assessment.", url: "https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/overview.pdf" },
  { title: "Multipartite Bell activation and triangle networks", summary: "A 7 September 2026 preprint by Ulu, Weilenmann and Brunner claims multi-copy and catalytic activation of genuine multipartite nonlocality defined using biseparable nonsignaling models, including quantum-realizable examples. This highlights a composition issue for that definition; it does not settle the single-copy Werner threshold or binary-output triangle questions. Select a precise residual before promotion.", url: "https://arxiv.org/abs/2609.07380v1" },
  { title: "Unitary Fermi gas", summary: "Choose a quantitative target, such as certified Bertsch-parameter bounds, rather than listing the entire field as a single problem.", url: "https://comptes-rendus.academie-sciences.fr/physique/item/CRPHYS_2025__26_G1_393_0/" },
];
