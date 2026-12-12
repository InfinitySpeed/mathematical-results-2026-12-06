# Metabelian Cayley graphs: proof supplement

The [version 3 manuscript](manuscript.pdf) includes the general reduction, the separated-ladder proof (Appendix A), and the integer-lattice soundness lemma (Appendix B). The finite marked quotient data are supplied in the [complete reproducibility archive](reproducibility.zip).

Download and extract the archive. From the extracted directory, check `sha256sum -c SHA256SUMS`, then run `bash replay/run-all.sh` (Python 3 and Node.js, no third-party packages). The argument is for arbitrary abelian kernels: the exact checks concern symbolic integer relations, not enumerations up to a group-order cutoff.

| Marked quotient input | Proof identifier in the archive | Replay files inside `replay/` |
| --- | --- | --- |
| Elementary abelian two-quotients | 54 | `54a*.js` |
| Cyclic order four | 27 | `27-*.js` |
| Cyclic order five | 51 | `51-*.js` |
| Cyclic order six (including the half-turn and independent order-three / order-two inputs) | 45, 50 | `45-*.js`, `50-*.js` |
| Independent prisms, orders four through six | 60 | `60a*.js` |
| Cyclic half-turns, orders eight through twelve | 63 | `63a*.js` |
| Separated ladder | Appendix A and 55 | `55-*.js` |
| Sharp examples in valences three and four | Section 5 | `new-replay.py` |

The GitHub index links the earlier manuscript versions; this page is not a DOI deposit.
