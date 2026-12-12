# Two-row alignment with horizontal bond disorder and optional rungs

## Scope and baseline

Take a two-row ladder with independent vertex indicators and independent horizontal bond indicators, mutually independent. Each column has an unordered pair of site probabilities; each gap has an unordered pair of horizontal bond probabilities. Their ordering between the rows can be chosen independently. The rung availability process is arbitrary and independent of all those site and bond indicators. Crossing means undirected open connection between the two end columns, using only open sites and available bonds. The previous [site-only alignment](80-percolation-ladder-alignment.md) had all bonds and rungs available. [Szabó and Valesin](https://doi.org/10.1007/s10959-019-00896-y) study continuity of critical parameters for a different inhomogeneous bond model on ladder graphs. No priority claim is made here.

For the distinct infinite-plane site threshold question, the current verified source is [Seung's v3 source](https://github.com/dsnsgithub/percolation-lean/blob/1900c37f3b6624e97d83e071880b4c7b7b9f3800/assets/pdf-proofs/2612_00400v3.tex): its interval is [0.5642, 0.6198], superseding the v2 interval cited in older campaign notes. The ladder results below do not change either endpoint.

## 1. Exact maximum and equality

Put the larger probability in the same row for every site pair and every horizontal bond pair. This maximizes crossing. With all site and horizontal bond probabilities strictly between zero and one, equality requires that all the strictly unequal pairs be aligned, up to exchanging the two rows.

Proof. Subdivide each horizontal edge with one virtual site whose open state is the bond's open state. Each gap becomes a virtual column with no rung. Condition on all rung states and on the number of open sites (zero, one or two) in each actual or virtual column. This conditioning has a law invariant under each allowed swap. An empty column makes crossing impossible. An actual column with both sites open and an available rung permits resetting the row; call it a separator. Between consecutive separators, or a separator and an end, any crossing must use a single row since there is no usable rung. A path visiting blocks out of order cannot cross a block without providing a single-row traversal of it. Conversely, concatenating single-row traversals through the separators gives a crossing. Thus the singleton columns in each block must all choose the same row, and this condition suffices.

For a singleton column with probabilities p >= q, its conditional probability of choosing the high row is b = p(1-q)/(p(1-q)+q(1-p)) >= 1/2; columns remain conditionally independent. For a block, write X and x for the products of b and 1-b over columns favoring row 0, and Y and y over columns favoring row 1. When the block has at least one singleton, its probability is Xy+xY; alignment gives XY+xy. The difference is (X-x)(Y-y) >= 0. An empty singleton set gives probability one. Different blocks involve disjoint singleton sets, so multiplication and then averaging preserves the inequality. The same proof applies to boundary probabilities, discarding zero-probability conditioned events. For interior probabilities the event that **all** columns are singleton has positive probability; it puts every bias in one block without any separator. If there are opposite strict biases the comparison on that event is strict, proving the equality claim independently of the distribution of rungs.

## 2. Three-column minimization: alternation can fail

Return to ordinary site-only crossing on three columns, every bond available. Let f_i=p_i q_i, m_i=(p_i+q_i-2p_i q_i)/2 and d_i=(p_i-q_i)/2 for sorted probabilities p_i>=q_i. Let e_i in {-1,+1} encode which row gets p_i. The orientation-dependent part of the crossing probability is exactly

    2 [K12 e1 e2 + K23 e2 e3 + K13 e1 e3],
    K12 = d1 d2 (f3+m3), K23 = d2 d3 (f1+m1), K13 = d1 d3 m2.

To see this, condition on which columns are full or singleton (an empty one never crosses), using unconditional singleton masses m_i ± d_i e_i for the two rows. With three singleton columns, same-row mass expands into a constant and all three pair coefficients 2 d_i d_j m_k. When there are just two singletons, only consecutive ones must agree; a full middle column is a separator. This adds the indicated f terms. Zero or one singleton adds no orientation dependence.

For a nonconstant assignment exactly one pair has equal signs; it is minimizing precisely when that pair has minimum K, since its variable part is 4K minus twice the total. The all-equal case cannot be better because K>=0. In particular alternating is minimizing iff K13 <= min(K12,K23). This condition is not universal: use sorted ends (0.9,0.1) and middle (0.6,0.5). K12=K23=0.01 and K13=0.04. Alternation gives 0.413430 while a single flipped end gives the true minimum 0.293430. All eight orientations are independently replayed.

## Replay

Run `node 81a-percolation-site-bond-replay.js`. All arithmetic in comparisons uses exact integer numerators. The replay compares 4,608 orientations in all fixed rung patterns through three columns (4,224 strict against the aligned orientation), checks 288 of them by an independent undirected flood fill, and cross-checks the eight counterexample numerators by both implementations. These are configuration-level verification controls, not additional mathematical hypotheses. The two scoped assertions are the alignment theorem and the three-column minimum criterion with its counterexample. No infinite-plane threshold improvement is claimed.
