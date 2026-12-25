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

These are reproducible computational checks, not experimental validation. The fit uses four synthetic ensembles of 20,000 atoms at gradients 85, 110, 140, 165 T/m, equal geometry and fixed speed. The default apparatus exposure uses fewer atoms, so its regression results may differ. The tomography benchmark uses 30,000 independent atoms per axis. The statistical tolerances are fixed absolute sanity thresholds, not precision claims. No velocity distribution, hyperfine structure, systematic uncertainty or coherent recombination validation is claimed. The standalone TeX file has not been compiled. Live GitHub Pages smoke check completed on 25 December 2026. Verified the deployment workflow, desktop rendering, three recorded quantum exposures (85, 110, 140 T/m; 2,000 atoms each), magnetic moment fit 1.0045 ± 0.0024 µB (residual SE), classical comparison, zero gradient, sequential Z–X–Z filtering (1000 → 493 → 241 atoms; final + result 124/241 = 51.5%), individual trace, blind mode, 13-angle sweep, three-axis tomography (500 atoms/axis; reconstructed r = [−0.300, −0.288, 0.760]; revealed r = [−0.366, −0.316, 0.760]; vector error 0.072), six recorded measurements, ten rendered MathML expressions and CSV (7016 recorded rows) and Markdown report download events. No app-origin console errors were observed. Download contents and clipboard copy were not independently inspected. Responsive CSS was implemented, but mobile-device testing was not performed. A subsequent presentation-only patch separates the tomography legend from the plotted vectors, clarifies the classical projection span label, and increases hero caption contrast. The numerical model is unchanged.
