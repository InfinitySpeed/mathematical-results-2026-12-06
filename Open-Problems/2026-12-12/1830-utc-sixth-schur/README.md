# Sixth Schur number: extending the explicit 538 witnesses

Baseline gate, 2026-12-12, 18:30 UTC occurrence. Here S(6) is the largest N for which [1,N] admits a six-colouring with no monochromatic x+y=z, including x=y. The precise target is a checked 539-colouring or a certified exclusion. Rechecking an existing witness and excluding a neighbourhood of a seed are not global advances.

- [Fredricksen–Sweet](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r32) supplied the longstanding lower bound 536.
- [Heule, Schur Number Five](https://arxiv.org/abs/1711.08076) settled S(5)=160 with a SAT proof. It does not settle S(6).
- [Chen–Zhu–Long](https://arxiv.org/abs/2610.31362), October 2026, give explicit lower bound 537 with 131 modular sum-free certificates; their structured construction is distinct from unrestricted interval colourings.
- The stronger reproducible baseline is [McKenna, November 2026](https://aixiv.online/pdf/2611.00368), DOI 10.5281/zenodo.23937655, with two explicit 538 words in the [author repository](https://github.com/mysticflounder/schur-538) and a Lean check for the first. No checked unrestricted 539 witness or exclusion was found in the dated search. The first public challenge page indicating 537 is stale.
- [Fortunto's December search](https://rustman.org/wiki/schur-number-6-search/) reports prefix-locked and fixed-frame failures, not checked proof certificates for those exclusions. Palindromic 539 with modulus 540 is already impossible (the residues 180 and 360). McKenna's witnesses are asymmetric. Retesting just a long fixed prefix or claiming the modular obstruction as new would not advance the problem.

We will instead test sparse repairs of the explicit 538 witnesses, starting with the disjoint reflection-pair constraints introduced by the new endpoint. No global upper-bound target is implied by this restricted search.

## Results: certified local repair distances

Any extension to 539 changes at least **48** of the first published 538 colours, and at least **50** of the second, even allowing colours of the original positions to change arbitrarily. This is a lower bound on distance to these two fixed labelled words, not an exclusion of 539 or a global bound. If a target is compared up to colour permutations, normalize it first: every relabelling is itself a target in the theorem.

| Seed | Colour of 539 | Complement-pair floor | One forced pair | Two forced pairs | Three forced pairs |
|---:|---:|---:|---:|---:|---:|
| 1 | 1 | 60 | 75 | 76 | 76 |
| 1 | 2 | 42 | 53 | 59 | 61 |
| 1 | 3 | 28 | 39 | 44 | 48 |
| 1 | 4 | 33 | 41 | 46 | 49 |
| 1 | 5 | 31 | 39 | 45 | 48 |
| 1 | 6 | 61 | 76 | 77 | 78 |
| 2 | 1 | 57 | 75 | 76 | 77 |
| 2 | 2 | 42 | 57 | 61 | 64 |
| 2 | 3 | 30 | 41 | 47 | 51 |
| 2 | 4 | 34 | 43 | 49 | 53 |
| 2 | 5 | 32 | 41 | 48 | 50 |
| 2 | 6 | 53 | 68 | 68 | 69 |

### Why the certificate is valid

Fix the colour of 539. Its initially monochromatic complementary pairs are disjoint, and at least one endpoint of each must be changed. Choose one changed endpoint in each of one, two, or three selected pairs and consider all possible new colours for those endpoints. For an endpoint recoloured to colour j, a pair of existing j-coloured positions completing a Schur triple blocks that recolouring unless at least one of the pair also changes; a repeated position is a forced singleton. These blocking positions all lie outside the original complementary pairs, because those original endpoints had the colour of 539. Therefore blocking-cover costs are additional, even if a repair changes both endpoints of some initial pair.

For one chosen endpoint, blocking edges are truncated difference chains modulo that endpoint joined at their first sites by sum edges. Removing the forced singleton sites leaves disjoint paths. For multiple choices we use disjoint blockers to obtain a lower bound and take the minimum over all assignments, so the resulting statement is independent of the choices made in the target. An independent verifier reconstructs the blockers by directly scanning all pairs and computes exact vertex covers via component splitting, leaf elimination and branching. It confirms every reported one-, two- and three-pair floor without using the generator's matching routine.

Four adaptive rounds: 12 endpoint cases in each of the initial complement layer, single forced-pair test, double test and triple test. **48 scoped hypotheses tested, 2 not tested** (existence of a repair at the reported minimum and unrestricted existence at 539). The old words were obtained from the author repository, credited in the baseline, and independently checked against all 72,361 Schur pairs per word before the tests. No 539 word was obtained. Run `node replay.js` to reproduce the report and independent checks.
