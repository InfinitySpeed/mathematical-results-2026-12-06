# Sixth Schur number: extending the explicit 538 witnesses

Baseline gate, 2026-12-12, 18:30 UTC occurrence. Here S(6) is the largest N for which [1,N] admits a six-colouring with no monochromatic x+y=z, including x=y. The precise target is a checked 539-colouring or a certified exclusion. Rechecking an existing witness and excluding a neighbourhood of a seed are not global advances.

- [Fredricksen–Sweet](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r32) supplied the longstanding lower bound 536.
- [Heule, Schur Number Five](https://arxiv.org/abs/1711.08076) settled S(5)=160 with a SAT proof. It does not settle S(6).
- [Chen–Zhu–Long](https://arxiv.org/abs/2610.31362), October 2026, give explicit lower bound 537 with 131 modular sum-free certificates; their structured construction is distinct from unrestricted interval colourings.
- The stronger reproducible baseline is [McKenna, November 2026](https://aixiv.online/pdf/2611.00368), DOI 10.5281/zenodo.23937655, with two explicit 538 words in the [author repository](https://github.com/mysticflounder/schur-538) and a Lean check for the first. No checked unrestricted 539 witness or exclusion was found in the dated search. The first public challenge page indicating 537 is stale.
- [Fortunto's December search](https://rustman.org/wiki/schur-number-6-search/) reports prefix-locked and fixed-frame failures, not checked proof certificates for those exclusions. Palindromic 539 with modulus 540 is already impossible (the residues 180 and 360). McKenna's witnesses are asymmetric. Retesting just a long fixed prefix or claiming the modular obstruction as new would not advance the problem.

We will instead test sparse repairs of the explicit 538 witnesses, starting with the disjoint reflection-pair constraints introduced by the new endpoint. No global upper-bound target is implied by this restricted search.
