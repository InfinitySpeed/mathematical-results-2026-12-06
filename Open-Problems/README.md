# Open-problem research log

This branch records exploratory work on distinct open mathematical problems. The working goal for each problem is **50 distinct hypotheses tested across 3–5 adaptive iterations**; counts below reflect tests actually performed, not the target. An open problem stays open unless a complete proof or a counterexample is supplied and verified.

## Browse the runs

Each problem has a dated directory: `YYYY-MM-DD/HHMM-utc-problem-slug/`.

- `README.md`: precise question, public baseline, primary references, outcome, and remaining gaps.
- `hypotheses.csv` or `hypotheses.md`: ledger of actual tests, negative results, and proposals not yet tested.
- `iterations/`: what each round found and how it changed the next one.
- `proofs/` and `verification/`: proofs, certificates, and replay tools when available.

Status labels distinguish **verified proof**, **certified finite result**, **conditional result**, **experiment**, **refuted**, **timeout**, and **untested**. A finite experiment is not a proof of an unrestricted conjecture.

## Run index

| UTC start | Open problem | Iterations | Hypotheses tested | Outcome |
| --- | --- | ---: | ---: | --- |
| 2026-12-12 01:00 | [Seymour’s exact second neighborhood](2026-12-12/0100-utc-seymour-second-neighborhood/) | 4 | 47 computational + 3 analytic | Restricted alternative proof; pre-existing general proof found on audit |
| 2026-12-12 01:30 | [Graceful tree conjecture](2026-12-12/0130-utc-graceful-tree/) | 4 | 50 distinct, 47 refuted and 3 proved | Exact contiguous-gap criterion; counterexamples to fixed-label induction only |
| 2026-12-12 02:00 | [Turán tetrahedron](2026-12-12/0200-utc-turan-tetrahedron/) | 4 | 48 exact local + 2 analytic | 23 passed and 27 refuted; two-clone class cannot improve 5/9 |
| 2026-12-12 02:30 | [Erdős–Straus](2026-12-12/0230-utc-erdos-straus/) | 4 | 48 distinct CRT templates + 2 analytic | Exact conditional identities and an infinite obstruction to this finite menu; no frontier improvement |
| 2026-12-12 03:00 | [Erdős–Moser](2026-12-12/0300-utc-erdos-moser/) | 5 | 5 tested; 45 not tested | Prime-power survivor formula and infinite obstruction to a fixed modular menu with fixed additive tolerance; no bound improvement |
| 2026-12-12 03:30 | [Frankl: cyclic span-five generators](2026-12-12/0330-utc-frankl-cyclic-generators/) | 4 | 50 fiber inequalities, 45 pass and 5 fail | At least 3023/5137 frequency for each point in the fully translated class on n≥6; no general bound change |
| 2026-12-12 04:00 | [Eleven-element distinct subset sums](2026-12-12/0400-utc-distinct-subset-sums/) | 5 | 50 scoped ratio templates, all refuted | Exact height 595 at overlap seven; every improvement must replace six or more entries; no global bound change |
| 2026-12-12 04:30 | [Odd covering: joint CRT fiber lift](2026-12-12/0430-utc-odd-covering-systems/) | 5 | 50 scoped cases; 23 feasible, 27 infeasible | Arbitrarily large minimal obstructions with almost one-third extra local capacity, only for marked fixed projections |
| 2026-12-12 05:00 | [Convex heptagon: exact local saturation](2026-12-12/0500-utc-erdos-szekeres-seven/) | 5 | 9 tested; 41 untested | Compact 46-witness certificate for a known saturated construction; sharp insertion multiplicity one, no global bound change |
| 2026-12-12 05:30 | [Lonely Runner: two deletions and terminal replacements](2026-12-12/0530-utc-lonely-runner-two-deletions/) | 5 | 12 tested; 38 untested | Exact seven-term two-deletion formula, and strict clearance after replacing the fastest k for n>=3k |
| 2026-12-12 06:00 | [Four-vertex path inducibility](2026-12-12/0600-utc-induced-four-path/) | 5 | 50 scoped assertions | Optimality for all affine cube-square joins and strict local stability at the existing lower witness; global bounds unchanged |
| 2026-12-12 06:30 | [Erdős minimum overlap: common-cut refinements](2026-12-12/0630-utc-minimum-overlap/) | 5 | 12 tested, 38 untested | Unequal common cut never beats bisection in feasibility; sharp local quarter threshold, no global bound change |
| 2026-12-12 07:00 | [No-three-in-line: quadratic wavefront](2026-12-12/0700-utc-no-three-in-line-wavefront/) | 5 | 10 tested, 40 untested | Certified 1.510805 for Prellberg's original density and a 1.512021 ceiling on that rescaling; stronger public claims exist |
| 2026-12-12 07:30 | [Caccetta–Häggkvist: circulant extensions](2026-12-12/0730-utc-caccetta-haggkvist-circulant-extensions/) | 5 | 13 tested, 37 untested | Sharp weighted all-girth bound with unlimited independent exceptions; no unconditional improvement |
| 2026-12-12 08:00 | [Tuza: irregular spokes over forests and cycles](2026-12-12/0800-utc-tuza-irregular-spokes/) | 5 | 14 tested, 36 untested | Forest exact min-max for arbitrary selected triangle lists; sharp additive cycle-rank defect |
| 2026-12-12 08:30 | [Stanley: rooted markers and cut-depth transfer](2026-12-12/0830-utc-stanley-tree-cut-depth/) | 5 | 11 tested, 39 untested | Exact transfer depth and constructive rooted-prefix decoder; sparse-marking obstruction only on formal profiles |
| 2026-12-12 09:00 | [Perfect cuboid: prime-local obstructions](2026-12-12/0900-utc-perfect-cuboid-local-obstructions/) | 5 | 12 tested, 38 untested | Complete prime exception list for all-distinct unit squares; sharp local collisions at 23 and 31; no rational cuboid |
| 2026-12-12 10:00 | [Conway 99: triangle-boundary projections](2026-12-12/1000-utc-conway-99-triangle-boundary/) | 5 | 14 tested, 36 untested | Exact core spectral and small-cycle transfers; all 24 four-row catalog classes survive six-factor projection; no global elimination |
| 2026-12-12 12:30 | [Finite Zarankiewicz: quadratic pencils and norm-graph repair](2026-12-12/1230-utc-zarankiewicz-norm-pencils/) | 5 | 13 tested, 37 untested | Exact ceiling in an anisotropic pencil family; any insertion at the 2,400-edge norm witness needs nine deletions; general finite bound unchanged |
| 2026-12-12 13:00 | [Tree packing: localized star-completion cuts and cactus counting](2026-12-12/1300-utc-tree-packing-star-completion/) | 5 | 17 tested, 33 untested | Sharp fixed-cardinality quota band; exact cactus count; valid fixed-placement counterexamples; no unrestricted advance |
| 2026-12-12 13:30 | [Van der Waerden W(2,7): local boundary repairs](2026-12-12/1330-utc-van-der-waerden-boundary/) | 5 | 12 tested, 38 untested | Any extension of the exact 3703-point witness needs at least 30 prior flips across six residue classes; global bound unchanged |
| 2026-12-12 14:00 | [Ideal Prouhet–Tarry–Escott: residue tries and terminal units](2026-12-12/1400-utc-prouhet-residue-tries/) | 5 | 12 tested, 38 untested | Universal constant divisibility: 16 exponents improve the named Table 1 comparator; existence unchanged |
| 2026-12-12 14:30 | [Finite-field unit distances: integer spectral moments](2026-12-12/1430-utc-unit-distance-finite-field/) | 5 | 12 tested, 38 untested | U₁₉ independence upper bound 99→98; exact obstruction for two 17-point lines; Euclidean coloring unchanged |
| 2026-12-12 15:00 | [Rota's basis conjecture: completion around a common basis](2026-12-12/1500-utc-rota-common-basis/) | 5 | 12 tested, 38 untested | Exact one-edit completion; an acyclic preplacement handles arbitrary final bases in the stated regimes |
| 2026-12-12 15:30 | [Borsuk in four dimensions: anchored spherical partitions and critical joins](2026-12-12/1530-utc-borsuk-four-critical-joins/) | 5 | 13 tested, 37 untested | Four-part spherical anchor rule; every set of at most ten points needs at most five parts; unrestricted b(4) unchanged |
| 2026-12-12 16:00 | [Erdős–Turán: context-free and automatic additive representations](2026-12-12/1600-utc-erdos-turan-automatic-bases/) | 5 | 16 tested, 34 untested | Any context-free finite-order basis has power-law two-sum maxima; sharp automatic refinements; unrestricted conjecture open |
| 2026-12-12 18:30 | [Sixth Schur number: repair distances from 538](2026-12-12/1830-utc-sixth-schur/) | 4 | 48 tested, 2 untested | Exact local repair lower bounds 48 and 50; no global advance |

- **2026-12-12 19:00 UTC — [Ramsey R(5,5), cyclic multiplicity](2026-12-12/1900-utc-ramsey-55-cyclic-multiplicity/).** Four stages, 11 scoped tests. Catalogue of the first three defect levels up to affine maps and colour exchange; unique Exoo optimum and gap to 172. No unrestricted bound change.

- **2026-12-12 19:30 UTC — [Quantitative edge Folkman residue subfamily](2026-12-12/1930-utc-edge-folkman-residue-colourings/).** Four stages, 12 scoped tests. Exact census of 546 sectors; ten ordinary colourings rescue direction failures, eight triangular K4-free cases remain. No unrestricted bound change.

- **2026-12-12 20:00 UTC — [Carmichael totient unitary packets](2026-12-12/2000-utc-carmichael-totient-unitary-packets/).** Four stages, ten scoped tests; exact support-hitting criterion for unitary replacements, 1,104 scoped input packets, and an independently verified failure of singleton-only conditions. No overall bound change.
