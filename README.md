# Stern–Gerlach Virtual Laboratory

An original, browser-based quantum measurement laboratory for undergraduate physics students, especially those who lack ready access to physical equipment. I created this project as part of my virtual physics lab collection with the aim of letting students make predictions, collect synthetic measurements, analyze uncertainty and explain what they observed.

**[Launch the lab](https://nabinpandey16.github.io/stern-gerlach-virtual-lab/)**

## Experiments

1. **Silver beam splitting:** vary the constant magnetic gradient (T/m), magnet length and drift distance (m), longitudinal speed (m/s), and Gaussian detector/beam spread (mm). Compare two quantum moment projections against an isotropic classical dipole ensemble. Collect detector positions, histogram the spots, and estimate the effective magnetic moment by regression.
2. **Sequential measurements:** prepare unpolarized, ±z, +x, +y or custom mixed states, set three arbitrary polar/azimuthal measurement axes, and select +, −, incoherent both, or bypass. Compare the number entering and leaving each analyzer. Presets support repeated measurements, incompatible observables and an intermediate nonselective measurement. A blind toggle removes predicted conditional probabilities and the theory line. Independently scan polar angles from 0° to 180° using +z preparation; inspect individual sampled paths.
3. **Mystery state tomography:** collect separate X, Y, Z ensembles from an unknown mixed state, reconstruct the Bloch vector, inspect binomial uncertainty, compare against the revealed state. Radially project an unphysical estimate, if necessary; this is a simple pedagogical approximation.

## Suggested student investigations

- Predict the zero-gradient detector pattern; compare with the quantum and classical models at nonzero gradient.
- Set quantum mode, keep speed and geometry fixed, record several sufficiently separated exposures with different gradients (try 85, 110, 140, 165 T/m). Fit the measured half-separation through the origin; compare the estimated magnetic moment with the Bohr magneton. Explore how a broadened detector biases the naive estimator.
- In the Z→Z preset compare initial counts and conditional counts in the second analyzer. Then insert an X measurement before the final Z analyzer. Explain why a 50% conditional probability is not a 50% fraction of the original beam.
- Select +z, vary the angle of an analyzer and compare your data against the half-angle law. Vary the number of atoms and consider why intervals get narrower with more trials.
- In tomography, measure all three components with 50, then 2000 atoms per axis, reconstruct each time, and compare the deviation from the revealed hidden state. A Bloch vector is not a classical orientation.

## Physics and numerical model

Silver electronic ground state is treated as effective spin-½ with moment magnitude μB and mass 107.8682 u. The longitudinal velocity is fixed and transverse motion is paraxial. For an ideal constant signed gradient G over length L followed by drift D:

```math
z = \frac{\mu_zG}{mv^2} L\left(\frac{L}{2}+D\right),
\qquad \mu_z\simeq -\frac{2\mu_B}{\hbar}S_z.
```

In particular the electronic spin + outcome has a negative displacement at positive G. The classical alternative samples isotropic fixed-magnitude dipoles, hence the continuous projected moment is uniform on [−μB, μB]. Both models add independent Gaussian position broadening. The detector displays all positions (no clipping); the apparatus drawing is schematic and not to scale. The fit accepts quantum runs with predicted center separation sufficiently large (d/σ ≥ 3) and at least 30 observations per detector half, estimating d from the difference of observed half-screen means divided by two. This is a predeclared validity criterion, not a fit adjusted to agreement. The through-origin fit uses different predicted displacements and residual SE; no hidden event labels are used for the fit. Overlap, field calibration and geometry uncertainties are not included.

For spin states and arbitrary axes, use Bloch vectors r and n:

```math
\rho=\frac{I+\mathbf r\cdot\boldsymbol\sigma}{2},\quad
P(+)=\frac{1+\mathbf r\cdot\mathbf n}{2}.
```

A selected outcome s yields r'=s n. Passing both outcomes incoherently produces r'=(r·n)n, while bypass preserves r. The ideal exact sequence tracks transmitted weights and conditioned Bloch vectors. The sampled sequence draws independent events using a seeded PRNG; finite-sample results vary. Wilson intervals are per-angle/per-axis 95% binomial intervals. Linear tomography uses r_i=2N_{i,+}/N_i−1; radial projection is not maximum-likelihood estimation.

All measurements are synthetic. Omitted effects include real magnet fringe fields and vector geometry, speed distribution, hyperfine and nuclear spin, precise electron g-factor, finite apertures, calibration and coherent path recombination. This verifies an idealized numerical teaching model, not a real instrument or independent measurement of atomic parameters.

## Run and reproduce

No dependencies or external runtime services. Open `index.html` in a modern browser, or serve this directory:

```sh
python -m http.server 8000
# Open http://localhost:8000
node test-model.js
node --check app.js
```

- `model.js`: ideal model, exact predictions, reproducible sampling and statistics.
- `app.js`, `index.html`, `style.css`: original fully client-side instrument interface.
- `equations.tex`: standalone LaTeX source (native MathML rendering in the lab).
- `test-model.js`, `VALIDATION.md`: reproducible scientific checks and limitations.

Record each run before exporting. CSV columns contain run ID, settings including effective seed, result summary, sample/angle/axis, quantity, value, and optional trials and pointwise interval limits. Beam records contain all measured positions; sequence records contain each sampled path, including blocked atoms; sweep and tomography records contain aggregated positive counts and Wilson intervals. Each recorded run retains its own settings. Data stay in the session, not on a server. Set the base seed then clear notebook and reset runs for exact reproducibility of a given action order. The report is Markdown with measurements and student conclusion.

## References (accessed 25 December 2026)

- [OpenStax University Physics, Electron Spin](https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin): beam quantization and classical contrast.
- [University of Wisconsin–Madison, Stern–Gerlach laboratory](https://www.physics.wisc.edu/courses/home/spring2018/407/experiments/stern-gerlach/stern_html.html): magnet transit and drift.
- [University of Tasmania, The experiment](https://qm.utasphys.cloud.edu.au/01-stern-gerlach/1-1-exp/): moment sign, field gradient and classical projections.
- [Oregon State University Paradigms, Sequential Stern–Gerlach Experiments](https://paradigms-new.physics.oregonstate.edu/act/handout/2453): sequential measurement, axis rotation and prediction-based pedagogy.
- [University of Vienna, Spin Features](https://homepage.univie.ac.at/reinhold.bertlmann/pdfs/EC_lectures_WS2014_net.pdf): half-angle probability.
- [NIST CODATA](https://physics.nist.gov/cgi-bin/cuu/Value?mub) and [NIST Atomic Data for Ag](https://physics.nist.gov/cgi-bin/Elements/elInfo.pl?context=text&element=47): Bohr magneton and atomic mass/ground state.

## Acknowledgement

Developed by Nabin Pandey as an AI-assisted educational project using OpenAI ChatGPT, Nabin's Physics Tutor and Nabin's Scientific Analysis workflows. I acknowledge the university and open textbook references above for physics and teaching inspiration. All software, diagrams and simulated data here are original; the project is not affiliated with these institutions. No experimental observations are claimed.
