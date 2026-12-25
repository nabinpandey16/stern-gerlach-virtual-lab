# Numerical validation

Executed on 25 December 2026 with Node.js 24.24.0:
```sh
node --check model.js
node --check app.js
node test-model.js
```
```text
Default d (mm): 0.337525481
Synthetic fit µ/µB: 0.999872 SE: 0.000554
Z-X-Z measured counts: [{"in":100000,"plus":50009,"minus":49991,"out":50009},{"in":50009,"plus":25150,"minus":24859,"out":25150},{"in":25150,"plus":12721,"minus":12429,"out":25150}]
Z-X-Z ideal probabilities:
A: in 1, +0.5, -0.5, out 0.5
B: in 0.5, +0.25, -0.25, out 0.25
C: in 0.25, +0.125, -0.125, out 0.25
Mystery source: 0.55595, -0.27487, -0.55134
Recovered: 0.55840, -0.27600, -0.54353
6091 assertions passed.
```
Benchmarks include normalization, complementary probabilities, arbitrary-axis dot products versus the half-angle formula, repeated, antiparallel and orthogonal measurements, zero-probability routes, nonselective projection versus bypass, count conservation, seeded determinism, zero-gradient/velocity/gradient scaling, analytical transit plus drift, classical uniform projection SD, normal spread, moment fit, tomography physicality and endpoint Wilson intervals.

These are reproducible computational checks, not experimental validation. The fit uses four synthetic ensembles of 20,000 atoms at gradients 85, 110, 140, 165 T/m, equal geometry and fixed speed. The default apparatus exposure uses fewer atoms, so its regression results may differ. The tomography benchmark uses 30,000 independent atoms per axis. The statistical tolerances are fixed absolute sanity thresholds, not precision claims. No velocity distribution, hyperfine structure, systematic uncertainty or coherent recombination validation is claimed. The standalone TeX file has not been compiled. Browser smoke testing pending.
