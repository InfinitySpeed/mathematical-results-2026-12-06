# Mathematical Results

Computational proofs, constructions and benchmark improvements. Choose a folder by topic.

[Preprints](preprints/) · Manuscripts, sources, and reproducibility archives.

| Folder | Look here for |
| :--- | :--- |
| **Combinatorics** | Binary sequences · covering designs · codes · Ramsey numbers · Boolean complexity |
| **Geometry** | Circle packing · point placement · distances and geometric colouring |
| **Graph theory** | Cages · graph colouring · extremal graphs · treewidth |
| **Optimization** | Vehicle routing · scheduling · logic circuits |
| **Algebra and number theory** | Hadamard matrices · polynomial rank · Collatz · Goldbach |

<details>
<summary><strong>All results and comparisons with public references</strong></summary>

This catalogue records the strongest verified result for each scope examined. Public references are named in text. A new construction is a feasible bound, not an optimum; a submission is not acceptance. Historical gains and comparisons against earlier repository versions are labelled separately. Where no same-scope public comparator was located, no public record is claimed.

## Combinatorics

### Boolean complexity

- Exact computational proofs establish the weighted fractional block-sensitivity inequality for gates with at most five inputs and preservation under disjoint-variable composition. A separate six-input theorem covers only inputs with no sensitive single-coordinate flip. These are restricted theorems with reproducible certificates, not general or priority claims.

### Binary orientable sequences
An exact period below means both a verified connected construction and a matching integer upper certificate. Orders 17–20 were already settled in van den Berg’s consolidated preprint; the repository is not claiming priority for those orders.

| Order | Reference construction | Attained exact period | Change and comparison scope |
| --- | --- | --- | --- |
| 21 | 1,037,322 | 1,038,614 | +1,292 vs published Table 1 |
| 22 | 2,084,626 | 2,086,042 | +1,416 vs published Table 1 |
| 23 | 4,169,792 | 4,172,220 | +2,428 vs published Table 1 |
| 24 | 8,361,474 | 8,364,461 | +2,987 vs published Table 1 |
| 25 | 16,723,980 | 16,729,014 | +5,034 vs published Table 1 |
| 26 | 33,496,470 | 33,501,736 | +5,266 vs published Table 1 |
| 27 | 66,994,200 | 67,003,746 | +9,546 vs published Table 1 |
| 28 | 134,094,554 | 134,104,292 | +9,738 vs published Table 1 |
| 29 | 268,189,896 | 268,208,744 | +18,848 vs published Table 1 |
| 30 | 536,607,802 | 536,626,864 | +19,062 vs published Table 1 |
| 31 | 1,073,217,536 | 1,073,254,294 | +36,758 vs published Table 1 |
| 32 | No published same-order row used | 2,146,962,967 | Matching lower and upper proofs |
| 33 | 4,293,853,200 | 4,293,926,168 | +72,968 vs a checked extension of the published construction |
| 34 | 8,588,754,182 | 8,588,825,508 | +71,326 vs a checked extension of the published construction |
| 35 | 17,177,510,280 | 17,177,652,102 | +141,822 vs a checked extension of the published construction |
| 36 | 34,357,246,374 | 34,357,388,844 | +142,470 vs a checked extension of the published construction |
| 37 | 68,714,496,018 | 68,714,778,136 | +282,118 vs a checked extension of the published construction |
| 38 | 137,433,709,130 | 137,433,986,454 | +277,324 vs a checked extension of the published construction |
| 39 | No published same-order row used | 274,867,975,284 | Matching lower and upper proofs |
| 40 | 549,744,803,118 | 549,745,353,730 | +550,612 vs a checked extension of the published construction |

The order-40 gap was reduced from more than 550,000 to 42, then 24, then 20. The final improvement of 20 came from auditing four positive-slack matches and six unevenly used odd sets in a verified incumbent, generating tight alternative fragments at 20 terminals, and repairing their union. An independent checker confirmed the attaining witness.

| Order | Attained lower bound | Certified upper bound | Scope |
| --- | --- | --- | --- |
| 41 | 1,099,490,708,194 | 1,099,490,708,194 | Exact: independently checked witness adds 734 bits over the checked lift; capacity proof removes 122 bits from the unmarked matching upper bound |
| 42 | 2,199,001,272,144 | 2,199,001,272,144 | Exact: independently checked witness gains 1,087,330 bits over the earlier verified witness; the final dual closes the last bit |
| 43 | 4,398,002,549,166 | 4,398,002,549,166 | Exact; attainable witness independently checked, upper and lower bounds coincide. |
| 44 | 8,796,044,790,549 | 8,796,048,009,782 | Verified longer construction (+5,747 bits) and verified signed colors/Tutte upper bound; width 3,219,233 |
| 45 | 17,592,089,581,082 | 17,592,096,017,145 | Verified longer XOR-lift construction (+11,478 bits) and verified signed colors/Tutte upper bound; width 6,436,063 |
| 46 | 35,184,271,424,346 | 35,184,276,713,179 | Checked even necklace construction and verified signed matching upper bound (281,801 lower than earlier odd-overlap bound); width 5,288,833 |
| 47 | 70,368,542,848,692 | 70,368,553,447,902 | Constructive XOR lift of the checked order-46 sequence and verified signed Hall and Tutte upper bound (103,159 lower than earlier signed certificate); width 10,599,210 |
| 48 | 140,737,278,637,258 | 140,737,289,389,626 | Checked even-necklace construction and verified full signed upper bound; width 10,752,368 |
| 49 | 281,474,557,274,516 | 281,474,578,760,912 | Constructive XOR lift of the checked order-48 sequence and verified full signed overlap upper bound; width 21,486,396 |
| 50 | 562,949,517,209,514 | 562,949,538,693,678 | Checked even-necklace construction and verified full signed overlap upper bound; width 21,484,164 |

Across orders 39–100, exact palindrome-return counting improves van den Berg’s general upper in Remark 3.6 at all 62 orders. The reference lower in those symbolic intervals is the Dai–Martin–Robshaw–Wild construction, in the form given by Gabrić and Sawada. The symbolic intervals are not 62 solved orders. The table shows the named general comparison, not a claim that it beats every order-specific certificate.

| Order | Published general upper W | Exact-return-count upper | Reduction |
| --- | --- | --- | --- |
| 39 | 274,868,990,834 | 274,868,803,872 | 186,962 |
| 40 | 549,746,374,576 | 549,746,187,156 | 187,420 |
| 41 | 1,099,492,749,152 | 1,099,492,374,312 | 374,840 |
| 42 | 2,199,003,329,447 | 2,199,002,954,323 | 375,124 |
| 43 | 4,398,006,658,894 | 4,398,005,908,646 | 750,248 |
| 44 | 8,796,051,074,973 | 8,796,050,323,812 | 751,161 |
| 45 | 17,592,102,149,946 | 17,592,100,647,624 | 1,502,322 |
| 46 | 35,184,284,002,195 | 35,184,282,499,417 | 1,502,778 |
| 47 | 70,368,568,004,390 | 70,368,564,998,834 | 3,005,556 |
| 48 | 140,737,303,797,640 | 140,737,300,790,300 | 3,007,340 |
| 49 | 281,474,607,595,280 | 281,474,601,580,600 | 6,014,680 |
| 50 | 562,949,567,532,925 | 562,949,561,517,203 | 6,015,722 |
| 51 | 1,125,899,135,065,850 | 1,125,899,123,034,406 | 12,031,444 |
| 52 | 2,251,799,008,362,353 | 2,251,798,996,327,325 | 12,035,028 |
| 53 | 4,503,598,016,724,706 | 4,503,597,992,654,650 | 24,070,056 |
| 54 | 9,007,197,576,994,661 | 9,007,197,552,922,808 | 24,071,853 |
| 55 | 18,014,395,153,989,322 | 18,014,395,105,845,616 | 48,143,706 |
| 56 | 36,028,793,529,270,104 | 36,028,793,481,119,225 | 48,150,879 |
| 57 | 72,057,587,058,540,208 | 72,057,586,962,238,450 | 96,301,758 |
| 58 | 144,115,180,828,049,227 | 144,115,180,731,743,505 | 96,305,722 |
| 59 | 288,230,361,656,098,454 | 288,230,361,463,487,010 | 192,611,444 |
| 60 | 576,460,737,270,972,221 | 576,460,737,078,346,309 | 192,625,912 |
| 61 | 1,152,921,474,541,944,442 | 1,152,921,474,156,692,618 | 385,251,824 |
| 62 | 2,305,842,978,075,082,543 | 2,305,842,977,689,823,217 | 385,259,326 |
| 63 | 4,611,685,956,150,165,086 | 4,611,685,955,379,646,434 | 770,518,652 |
| 64 | 9,223,371,972,430,135,072 | 9,223,371,971,659,587,434 | 770,547,638 |
| 65 | 18,446,743,944,860,270,144 | 18,446,743,943,319,174,868 | 1,541,095,276 |
| 66 | 36,893,488,014,274,920,209 | 36,893,488,012,733,809,209 | 1,541,111,000 |
| 67 | 73,786,976,028,549,840,418 | 73,786,976,025,467,618,418 | 3,082,222,000 |
| 68 | 147,573,952,314,798,243,585 | 147,573,952,311,715,963,292 | 3,082,280,293 |
| 69 | 295,147,904,629,596,487,170 | 295,147,904,623,431,926,584 | 6,164,560,586 |
| 70 | 590,295,809,791,769,575,153 | 590,295,809,785,604,984,050 | 6,164,591,103 |
| 71 | 1,180,591,619,583,539,150,306 | 1,180,591,619,571,209,968,100 | 12,329,182,206 |
| 72 | 2,361,183,240,266,590,977,760 | 2,361,183,240,254,261,678,591 | 12,329,299,169 |
| 73 | 4,722,366,480,533,181,955,520 | 4,722,366,480,508,523,357,182 | 24,658,598,338 |
| 74 | 9,444,732,963,334,107,954,895 | 9,444,732,963,309,449,293,278 | 24,658,661,617 |
| 75 | 18,889,465,926,668,215,909,790 | 18,889,465,926,618,898,586,556 | 49,317,323,234 |
| 76 | 37,778,931,858,009,358,335,677 | 37,778,931,857,960,040,777,706 | 49,317,557,971 |
| 77 | 75,557,863,716,018,716,671,354 | 75,557,863,715,920,081,555,412 | 98,635,115,942 |
| 78 | 151,115,727,441,658,162,708,139 | 151,115,727,441,559,527,467,904 | 98,635,240,235 |
| 79 | 302,231,454,883,316,325,416,278 | 302,231,454,883,119,054,935,808 | 197,270,480,470 |
| 80 | 604,462,909,786,423,864,327,832 | 604,462,909,786,226,593,377,083 | 197,270,950,749 |
| 81 | 1,208,925,819,572,847,728,655,664 | 1,208,925,819,572,453,186,754,166 | 394,541,901,498 |
| 82 | 2,417,851,639,186,377,392,782,981 | 2,417,851,639,185,982,850,627,889 | 394,542,155,092 |
| 83 | 4,835,703,278,372,754,785,565,962 | 4,835,703,278,371,965,701,255,778 | 789,084,310,184 |
| 84 | 9,671,406,556,829,072,463,232,625 | 9,671,406,556,828,283,377,979,516 | 789,085,253,109 |
| 85 | 19,342,813,113,658,144,926,465,250 | 19,342,813,113,656,566,755,959,032 | 1,578,170,506,218 |
| 86 | 38,685,626,227,487,813,677,350,493 | 38,685,626,227,486,235,506,340,808 | 1,578,171,009,685 |
| 87 | 77,371,252,454,975,627,354,700,986 | 77,371,252,454,972,471,012,681,616 | 3,156,342,019,370 |
| 88 | 154,742,504,910,303,098,447,068,744 | 154,742,504,910,299,942,103,161,375 | 3,156,343,907,369 |
| 89 | 309,485,009,820,606,196,894,137,488 | 309,485,009,820,599,884,206,322,750 | 6,312,687,814,738 |
| 90 | 618,970,019,641,933,673,437,068,851 | 618,970,019,641,927,360,748,237,022 | 6,312,688,831,829 |
| 91 | 1,237,940,039,283,867,346,874,137,702 | 1,237,940,039,283,854,721,496,474,044 | 12,625,377,663,658 |
| 92 | 2,475,880,078,569,212,437,409,562,141 | 2,475,880,078,569,199,812,028,117,312 | 12,625,381,444,829 |
| 93 | 4,951,760,157,138,424,874,819,124,282 | 4,951,760,157,138,399,624,056,234,624 | 25,250,762,889,658 |
| 94 | 9,903,520,314,279,875,605,679,832,583 | 9,903,520,314,279,850,354,914,917,249 | 25,250,764,915,334 |
| 95 | 19,807,040,628,559,751,211,359,665,166 | 19,807,040,628,559,700,709,829,834,498 | 50,501,529,830,668 |
| 96 | 39,614,081,257,125,694,872,274,075,120 | 39,614,081,257,125,644,370,736,676,838 | 50,501,537,398,282 |
| 97 | 79,228,162,514,251,389,744,548,150,240 | 79,228,162,514,251,288,741,473,353,676 | 101,003,074,796,564 |
| 98 | 158,456,325,028,515,445,863,132,167,641 | 158,456,325,028,515,344,860,053,294,220 | 101,003,078,873,421 |
| 99 | 316,912,650,057,030,891,726,264,335,282 | 316,912,650,057,030,689,720,106,588,440 | 202,006,157,746,842 |
| 100 | 633,825,300,114,087,679,150,520,270,273 | 633,825,300,114,087,477,144,347,376,133 | 202,006,172,894,140 |

Engine comparisons are not mathematical period gains. Independent upper-certificate replay dropped from 3.03 to 0.84 seconds for order 38, 7.13 to 1.54 seconds for order 39, and 7.78 to 1.82 seconds for order 40. In a separate test the compact order-36 search used 18% less peak memory, with the same bound. The order-38 obligation-only pass was 3.75 seconds versus 50 seconds for enumerating all tight fragments; those passes return different outputs. Tiled verification made the order-43 witness check feasible under the machine’s memory limit.

### Covering designs, covering codes and testing

| Covering design v,k,t | Named earlier public comparison | Verified block count | Fewer blocks |
| --- | --- | --- | --- |
| 46,10,3 | 177 | 174 | 3 |
| 89,21,6 | 47,017 | 42,606 | 4,411 |
| 58,19,7 | 32,315 | 30,350 | 1,965 |
| 80,20,6 | 33,200 | 31,204 | 1,996 |
| 95,22,6 | 55,205 | 52,058 | 3,147 |
| 77,25,8 | 168,564 | 159,179 | 9,385 |
| 94,22,6 | 51,343 | 49,010 | 2,333 |
| 91,22,6 | 42,544 | 40,874 | 1,670 |
| 61,22,8 | 60,842 | 58,554 | 2,288 |
| 86,23,7 | 144,905 | 139,766 | 5,139 |
| 61,23,8 | 40,009 | 38,764 | 1,245 |
| 54,21,8 | 34,828 | 33,799 | 1,029 |

These are covering upper bounds, not exact minima or claims of registry approval. For 46,10,3 specifically, 174 also improves on the closer public construction of 175 in Cairn Commons claim C-102.

- The ca-tools binary covering array at strength 8 on 16 columns went from 1,245 to 1,088 rows (157 fewer; 12.61%). The new array passed exhaustive coverage checks and was merged into the public table.
- Covering code K9(8,5): 117 to 113 codewords, with exhaustive verification. The comparator is the earlier repository certificate, not an independently established public benchmark.
- Nontrivial disjunct-matrix group testing: Zhao’s documented asymptotic coefficient is 0.9283. The new leading coefficient is 0.92873, with an explicit positive linear term 0.091d in the stated scope; 0.92865 to 0.92873 is an internal refinement.
- Social Golfer, Miller–Valkov–Abel timetable: 45 players in groups of five, 9 to 10 rounds; 66 players in groups of six, 11 to 12. The counting ceilings are 11 and 13, so neither optimum is asserted.
- Symmetric configuration 75 with block size 9: the cited eight unresolved profiles reduce to one; 38 candidate base designs remain. This is a necessary-condition reduction, not a resolution.

### Ramsey and additive combinatorics

- Van der Waerden W(7,4): the public lower bound attributed to Luca Amaru was 10,845; the verified value 10,866, up 21, is listed in Leaps in Bounds. W(9,4): historical 31,448 to 31,590, up 142; pinetail-a subsequently published 32,133. Both are lower bounds.
- Binary non-overlapping codes: at length 30, the listed upper 13,390,727 becomes 8,966,400 (33.04% lower), while the known lower 7,555,935 is unchanged. Not incorporated into the public catalogue. At lengths 31–39, the sharper integer-support upper bounds are 17,600,400; 33,953,700; 65,933,000; 127,520,000; 248,698,500; 484,804,000; 950,514,000; 1,860,230,000; and 3,654,180,000; the comparison in that series is internal.
- Ramsey R(3,10) and R(4,6): checked symmetry exclusions, not improved numerical Ramsey intervals. In R(4,6), for hypothetical order 36–39 witnesses, prime orders at least 7 are excluded and order-five automorphisms have at most 6, 7, 8 and 9 fixed vertices respectively.
- The density Hales–Jewett value 183 is an independent replay of a known result, not a gain.

## Graph theory

- For dimension d≥2, the maximum treewidth over graphs of vertex-truncated d-simplices is exactly floor(d²/4)+d−1. Truncating all the original vertices attains the bound. The proof credits Harvey–Wood for the complete-graph line-graph formula; the result concerns this construction only, not the general Hirsch conjecture.

- Zarankiewicz 21 by 24, no all-ones 3-by-3 submatrix: explicit construction 210 to 212 ones against Jason Davies’s public value, with upper 216 unchanged. Square upper bounds for sizes 25–29 are 258, 277, 298, 319 and 340; at size 25 the correct comparison for the new step is Davies averaging 259 to 258, not the older table value 283. At size 26 the comparison is 278 to 277. At 25 by 30, 31 and 32 the stated earlier bounds 306, 315, 325 become 305, 314, 324. Catalogue incorporation is not claimed.
- Erdős–Gyárfás: for all counterexamples the published half-order maximum-degree cap improves to 5(n−1)/13 rounded down (20 to 15 at order 41). For a minimum-order, minimum-size counterexample only, the cap improves further to 3(n−1)/8 rounded down (14 at order 41). Its edge upper bound becomes 2n−10, versus 2n−2 in the cited preprint and 2n−5 in a public proposal without attached proof.
- Girth-five cages: the k²+3 cases are excluded in the stated degree range 12–465. Examples are lower bounds 228 to 230 at degree 15 and 364 to 366 at degree 19. These are exclusions and lower bounds, not exact cage orders.
- Euclidean graph colouring: certified upper values 45,619 to 21,609 in dimension 10, and 177,147 to 144,060 in dimension 11. The numerical seeds are credited to Ivanov and Glushkova; the certificate is the contribution. No optimum is claimed.
- Random-host weak C4 saturation: sufficient high-probability scale for the n-edge optimum improves from the earlier repository scale sqrt(log n)/sqrt(n) to 10(log n)^(1/4)/sqrt(n). Not a sharp threshold.
- Fractional zero forcing: explicit families resolve the stated Mojallal questions 6.1 and 6.2 in their stated scopes; 6.3 is not claimed. For 6.1 the example degree was reduced from 14 to 8, with gap at least 2b/3−1. For 6.2 a 3/5 ratio at degree 8 trades degree for the earlier 2/3 ratio at degree 6.
- Cubic domination: a 60k-vertex family has induced-cycle vertex count 36k and domination number 37k, proving a linear separation for that family. The 92-vertex, 314-arc dichromatic witness certifies dichromatic number 3 in the specified class, not a minimum order.
- Bilu–Linial signings: explicit order bounds in all degrees at least three, with the cubic construction about 16.7% smaller than the cited explicit construction; this sharpens an existing refutation. Szeged–Wiener equality: two families in the clique-number-at-least-n−3 regime, not an unrestricted classification.
- Integer domination on grid strips: six initial all-length profiles and six cylinder progressions, plus seven exact height/demand profiles: 3/4, 4/4, 5/4, 3/5, 4/5, 3/6 and 4/6. The height-three, demand-four cylinder value for n≥3 is ceiling(26n/9), plus one exactly in residues 1 or 2 modulo 9.
- Square grids with two faults at radius one: public Das et al. lower density 40% to 43.3%; the 5/11 upper remains. Additional strip refinements are comparisons to prior documented stripe constructions, not global density optima.
| Stripe radius | Earlier checked stripe density | Improved construction |
| --- | --- | --- |
| 3 | 1/3 | 3/10 |
| 4 | 1/3 | 1/4 |
| 5 | 1/4 | 2/9 |
| 7 | 1/5 | 3/17 |
| 8 | 1/3 | 3/19 |
| 9 | 1/3 | 1/7 |
| 10 | 1/3 | 2/13 |
| 11 | 1/3 | 1/7 |
| 12 | 1/3 | 4/27 |
| 13 | 1/3 | 3/20 |
| 14 | 1/3 | 4/27 |
| 15 | 1/3 | 2/13 |
| 16 | 1/3 | 1/7 |
| 17 | 1/3 | 1/5 |
| 18 | 1/3 | 1/7 |
| 20 | 1/3 | 1/6 |


## Geometry

- Planar unit distances at 27, 28, 29 and 30 points: public finite upper bounds 85, 91, 97, 103 become 84, 89, 95, 101. The reductions are one, two, two and two pairs, using the cited exact computer-assisted 24-point input.
- At 40, 50, 100, 200 and 500 points, Ágoston–Pálvölgyi’s older values 172, 239, 672, 1,908, 7,624 become 168, 230, 603, 1,607, 5,841. The newer crossing inputs alone give 168, 230, 603, 1,613, 5,859; improvements specific to exact sampling are 1,613 to 1,607, 2,859 to 2,849 at 300, and 5,859 to 5,841.
- At one million points, the earlier finite sampling upper 185,239,756 improves to 183,933,053 using published inputs, or 183,361,365 with Uyar’s preprint inputs. Nine integer minorant refinements save one pair each at n = 134, 138, 193, 239, 243, 246, 251, 286, 291. The uniform coefficient on n^(4/3) tightens from about 1.9354383 to below 1.896806 with published inputs, or below 1.876245 with preprint inputs. The exponent is unchanged.
| Planar points | Earlier checked finite bound | Affine bound with published inputs | With Uyar preprint inputs |
| --- | --- | --- | --- |
| 1,000 | 15,391 | 15,371 | 15,353 |
| 2,000 | 40,288 | 40,167 | 40,114 |
| 5,000 | 142,442 | 141,751 | 141,546 |
| 10,000 | 368,017 | 365,862 | 365,303 |
| 30,000 | 1,641,933 | 1,630,477 | 1,627,814 |
| 100,000 | 8,372,424 | 8,307,857 | 8,293,473 |
| 1,000,000 | 185,239,756 | 183,933,053 | 183,361,365 |

- Hadwiger–Nelson finite six-colourability: O’Neill’s 245,510-edge guarantee extends to 245,592. The 10,689-vertex guarantee extends to 10,700 using published crossing inputs, or 10,706 with stronger preprint inputs. This does not resolve colouring of the plane.
- Heilbronn with 36 points in a square: cited upper bound 0.02 to 0.013737. Not an optimum.
| Heilbronn points in disk | Earlier catalogue value | Verified minimum triangle area at least | Status |
| --- | --- | --- | --- |
| 93 | 0.0006721550792 | 0.00068068765 | Merged; +1.269% |
| 94 | 0.0006759423998 | 0.00067885914 | Merged; +0.432% |
| 95 | 0.0006754237656 from deletion | 0.00067838803 | Merged; +0.439% vs stronger old comparator |
| 96 | 0.0006754237654 | 0.00067656520 | Merged; +0.169% |
| 97 | 0.0006754012054 | 0.00067601871 | Merged; +0.091% |

- No isosceles triples: cited 22-by-22 grid construction 36 to 38 points, with all 8,436 triples checked and the stated collinearity condition. Lattice-disk squares: reproduces OEIS A348469 through n=100 and extends through 200; counts are 905 at 101 and 3,587 at 200, under the lattice-disk definition only.

### Packomania: 30 same-instance feasible improvements

Public coordinate witnesses supply the reference radii. New coordinates have exact separation and containment checks. The percentages describe occupied area or volume, not number of objects. Sent to Packomania; acceptance has not been established here.

| Benchmark | Objects | Public largest radius | Certified largest radius | Relative occupied-area/volume gain |
| --- | --- | --- | --- | --- |
| ccin | 103 | 0.159938775645 | 0.160000998204165 | 0.077823108% |
| ccin | 114 | 0.152260266800 | 0.152355236078148 | 0.124784880% |
| sspn | 27 | 0.419163298512 | 0.419209548615234 | 0.033105384% |
| sspn | 38 | 0.384276654074 | 0.384528394185292 | 0.196659146% |
| sspn | 41 | 0.376657208183 | 0.376703954593591 | 0.037237210% |
| sspn | 51 | 0.353335836288 | 0.353676034631562 | 0.289123799% |
| sspn | 52 | 0.351293233829 | 0.351461283469764 | 0.143580942% |
| sspn | 53 | 0.349108498518 | 0.349638815344028 | 0.456410674% |
| sspn | 55 | 0.345615524404 | 0.345741089691415 | 0.109032352% |
| sspn | 56 | 0.343868227638 | 0.344103846632784 | 0.205701306% |
| sspn | 63 | 0.332639680367 | 0.332673472542474 | 0.030479474% |
| sspn | 71 | 0.321660995725 | 0.321889256235525 | 0.213040312% |
| sspn | 72 | 0.320058026626 | 0.320102012069568 | 0.041234544% |
| sspn | 74 | 0.317908199029 | 0.318148714809564 | 0.227138958% |
| sspn | 75 | 0.316394350951 | 0.316553613366600 | 0.151086070% |
| sspn | 76 | 0.315261489326 | 0.315352542843252 | 0.086670736% |
| sspn | 78 | 0.312982215293 | 0.313060317331554 | 0.074881120% |
| sspn | 79 | 0.311772375914 | 0.311871664005018 | 0.095569449% |
| sspn | 80 | 0.310498325346 | 0.310540557846640 | 0.040810119% |
| sspn | 82 | 0.308293361988 | 0.308338666012272 | 0.044091785% |
| sspn | 83 | 0.307155343322 | 0.307274616508548 | 0.116539898% |
| sspn | 86 | 0.303898554771 | 0.304087499359326 | 0.186636708% |
| sspn | 88 | 0.301719380103 | 0.301951127576824 | 0.230603870% |
| sspn | 90 | 0.299792061746 | 0.299863935948150 | 0.071941300% |
| sspn | 92 | 0.297812750126 | 0.297915011171732 | 0.103047465% |
| sspn | 94 | 0.296122786748 | 0.296414344011150 | 0.295665615% |
| sspn | 95 | 0.295169331732 | 0.295387295272800 | 0.221694305% |
| sspn | 96 | 0.294212776578 | 0.294288562997856 | 0.077297061% |
| sspn | 98 | 0.292236180175 | 0.292729709588218 | 0.507497076% |
| sspn | 99 | 0.291538825194 | 0.291832732882053 | 0.302742611% |


## Optimization and logic synthesis

The 13 ORTEC Monocost improvements were published by MAMUT as incumbent-verified and credited to InfinitySpeed. Instance 2e2ef021 is specifically the version with corrected windows. These are objective values, not road savings or exact optima.

| ORTEC instance | Public incumbent | Verified objective | Reduction |
| --- | --- | --- | --- |
| 86f2c4bf | 241,552 | 241,544 | 8 |
| c7de4e2f | 191,528 | 191,503 | 25 |
| 4154709c | 260,855 | 260,845 | 10 |
| 067d6ec2 | 174,405 | 174,384 | 21 |
| 9d100d94 | 238,064 | 238,052 | 12 |
| e260d9dc | 231,793 | 231,753 | 40 |
| effcce2f | 122,825 | 122,738 | 87 |
| 2e2ef021, corrected | 198,614 | 197,058 | 1556 |
| fd32ebe8 | 127,913 | 127,844 | 69 |
| c0f56186 | 263,488 | 263,410 | 78 |
| d86faab0 | 165,117 | 165,102 | 15 |
| d0d70aec | 152,289 | 151,831 | 458 |
| db776df3 | 227,668 | 227,654 | 14 |

- Poryos official: Lyon 256,769.316 to 256,760.567 metres with 35 routes; San Francisco 1,201,661.182 to 1,201,363.051 metres with 76 routes. These are straight-line benchmark objectives.
- CVRPLib XTW-n280: 42,967 to the official 42,839 at 17 routes. This repository preserves the earlier verified 42,966 route file, not the 42,839 route file.
- Preemptive job shop: SWV08 1,751 to 1,716; SWV09 1,655 to 1,639; SWV10 1,743 to 1,714. Feasible exact checks; sent to the corresponding author, acceptance not established.
- Quadratic assignment tai256c: certified lower 44,738,918 to 44,749,290, with feasible upper 44,759,294; gap 10,004. Not an optimum.
- EPFL exact integer square root candidate: 2,046 to 2,044 LUT-6 cells versus WentseChen’s public size candidate, with levels 1,974 to 1,971 and pins 12,069 to 12,037. Exact equivalence; unofficial size tracker, not a merged official table entry or a depth record. The official size entry is 2,958 LUT-6 at 1,440 levels.

## Algebra, analysis and number theory

- Autocorrelation: Sonny’s cited upper 0.410767175 becomes 0.410767156858. Rigorous tightening, not determination of the constant.
- Romanoff density: cited upper bound on the limit superior 0.489356157186869 becomes 0.489355130049283. This does not prove existence of a density limit.
- Truncated multiplication: fixed-input arity n, field-sensitive one-shot tensor-rank bounds, including the stated asymptotic finite-field and exact infinite-field regimes. The exact finite base case over GF(4), viewed bilinearly over GF(2), is rank 15 at five inputs. No same-scope competing published value was located for that case.
- Hadamard order 2676: rigidity and block-lift restrictions on specified constructions, not an existence decision. Grid arithmetic circuits: VNP-completeness under the stated polynomial projections, not Boolean P versus NP.
- Collatz: six specified cycle shapes excluded at 169 local minima, and one at 170, extending cases of the cited method. These are not global cycle exclusions. Goldbach: two scoped barriers for specified one-prime tests, not a resolution of Goldbach.

Excluded as public improvements: matches to already published values, superseded entries when reporting current status, restricted experiments without a changed global bound, unsupported claims, and constructions weaker than a known theorem. They are not added to a record count.

</details>
