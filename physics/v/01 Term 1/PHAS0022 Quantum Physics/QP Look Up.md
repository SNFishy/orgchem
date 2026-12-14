---
cssclasses: ["oc-site", "oc-book", "oc-wide"]
tags: ["phys/QP", "phys/lookup"]
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] [[Modules|Modules]] [[Specification|Spec]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["QP Home", "⚛️ Quantum"], [null, "Look Up"]]})
```
> [!subnav]
> [[QP Home|Overview]] [[QP Specification|Spec]] [[QP Trainers|Trainers]] [[QP Sheets|Sheets]] [[QP Past Papers|Past Papers]] [[QP 3D Models|3D]] **Look Up** [[QP Files|Files]]

# ⚛️ Quantum Physics: formula sheet

> [!lede]
> Every equation in the module (81), then every definition (138) and derivation (37), section by section.

> [!tip] Tap a row to open it
> Everything is folded so the page stays short. Use **Search** (top bar) to find one thing fast.

## 🧮 Equations
> [!fold]- S01 Recap of Key Concepts · 8
> [[QP S01 Equations|Open the S01 equations page ›]]
> 
> - **Photon energy**: $E = hf = \hbar\omega$
> - **Photoelectric equation**: $E_{K,\max} = \hbar\omega - \varphi$
> - **Photon momentum**: $p = \frac{h}{\lambda} = \hbar k$
> - **Compton shift**: $\Delta\lambda = \frac{h}{m_ec}(1 - \cos\theta)$
> - **Relativistic energy**: $E = \sqrt{m^2c^4 + p^2c^2}$
> - **De Broglie wavelength (from kinetic energy)**: $\lambda = \frac{h}{p} = \frac{h}{\sqrt{2mE_K}}$
> - **Double slit fringe spacing**: $\Delta y \approx \frac{D\lambda}{d}$
> - **Heisenberg uncertainty**: $\Delta x\,\Delta p_x \ge \frac{\hbar}{2}$

> [!fold]- S02 Steps towards Wave Mechanics · 6
> [[QP S02 Equations|Open the S02 equations page ›]]
> 
> - **TDSE**: $i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi$
> - **TISE**: $-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\psi = E\psi$
> - **Time evolution of a stationary state**: $\Psi(x,t) = \psi(x)e^{-iEt/\hbar}$
> - **Wave number in constant potential**: $k = \frac{\sqrt{2m(E - V_0)}}{\hbar}$
> - **General solution, V = V₀ < E**: $\psi = Ae^{ikx} + Be^{-ikx} = C\cos kx + D\sin kx$
> - **Free particle dispersion**: $\hbar\omega = \frac{\hbar^2k^2}{2m}$

> [!fold]- S03 Postulates of QM (Part I) · 9
> [[QP S03 Equations|Open the S03 equations page ›]]
> 
> - **Born rule**: $P(a\le x\le b) = \int_a^b|\Psi(x,t)|^2\,dx$
> - **Normalisation**: $\int_{-\infty}^{\infty}|\Psi|^2\,dx = 1$
> - **Eigenvalue equation**: $\hat Q\phi_n = q_n\phi_n$
> - **Hermitian condition**: $\int f^*\hat Qg\,d\tau = \int g(\hat Qf)^*\,d\tau$
> - **Momentum operator**: $\hat P = -i\hbar\frac{d}{dx}$
> - **Kinetic energy operator**: $\hat T = \frac{\hat P^2}{2m} = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2}$
> - **Hamiltonian**: $\hat H = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2} + V(x)$
> - **Angular momentum operator (z)**: $\hat L_z = -i\hbar\left(x\frac{\partial}{\partial y} - y\frac{\partial}{\partial x}\right)$
> - **Delta function sifting**: $\int f(x)\delta(x - x_0)\,dx = f(x_0)$

> [!fold]- S04 One-Dimensional Time-Independent Problems · 11
> [[QP S04 Equations|Open the S04 equations page ›]]
> 
> - **Infinite well energies (width 2a)**: $E_n = \frac{\hbar^2\pi^2n^2}{8ma^2}$
> - **Infinite well wave functions (0 to L)**: $\psi_n = \sqrt{\frac2L}\sin\frac{n\pi x}{L}$
> - **Decay constant**: $\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}$
> - **Finite well conditions**: $k\tan ka = \kappa\ \ (\text{even}),\qquad -k\cot ka = \kappa\ \ (\text{odd})$
> - **Probability flux**: $\Gamma = -\frac{i\hbar}{2m}\left(\Psi^*\frac{\partial\Psi}{\partial x} - \Psi\frac{\partial\Psi^*}{\partial x}\right)$
> - **Step reflection (E > V₀)**: $R = \frac{(k - k_{II})^2}{(k + k_{II})^2}$
> - **Step transmission (E > V₀)**: $T = \frac{4kk_{II}}{(k + k_{II})^2}$
> - **Tunnelling probability (thick barrier)**: $T \approx \frac{16E(V_0 - E)}{V_0^2}e^{-2\kappa a}$
> - **Oscillator energies**: $E_n = \hbar\omega_0\left(n + \tfrac12\right)$
> - **Oscillator wave functions**: $\psi_n = A_nH_n(y)e^{-y^2/2},\quad y = \sqrt{\frac{m\omega_0}{\hbar}}x$
> - **Hermite equation**: $H'' - 2yH' + (\alpha - 1)H = 0,\quad \alpha = \frac{2E}{\hbar\omega_0}$

> [!fold]- S05 Periodic Potentials and Band Structure · 9
> [[QP S05 Equations|Open the S05 equations page ›]]
> 
> - **Free electron in a box**: $k = \frac{n\pi}{L},\quad E_n = \frac{\hbar^2\pi^2n^2}{2mL^2}$
> - **Fermi energy (1D)**: $E_F = \frac{\hbar^2\pi^2}{8m}\left(\frac NL\right)^2$
> - **Periodic boundary condition**: $\psi(x + Na) = \psi(x)$
> - **Bloch's theorem**: $\psi(x) = u(x)e^{ikx},\quad u(x+a) = u(x)$
> - **Bloch phase shift**: $\psi(x + a) = \psi(x)e^{ika}$
> - **Allowed crystal wave numbers**: $k = \frac{2\pi n}{Na}$
> - **Slope jump at a delta function**: $\psi'(0^+) - \psi'(0^-) = \frac{2mV_0}{\hbar^2}\psi(0)$
> - **Kronig–Penney (delta)**: $\frac{mV_0}{\alpha\hbar^2}\sin\alpha a + \cos\alpha a = \cos ka$
> - **Kronig–Penney (finite barriers)**: $\frac{\beta^2 - \alpha^2}{2\alpha\beta}\sinh\beta b\sin\alpha a + \cosh\beta b\cos\alpha a = \cos k(a + b)$

> [!fold]- S06 Postulates of QM (Part II) · 9
> [[QP S06 Equations|Open the S06 equations page ›]]
> 
> - **Orthonormality**: $\int\phi_n^*\phi_m\,d\tau = \delta_{nm}$
> - **Expansion in eigenfunctions**: $\psi = \sum_na_n\phi_n,\quad a_n = \int\phi_n^*\psi\,d\tau$
> - **Postulate 4 probability**: $P(q_n) = |a_n|^2,\quad \sum_n|a_n|^2 = 1$
> - **Expectation value**: $\langle Q\rangle = \int\psi^*\hat Q\psi\,d\tau = \sum_n|a_n|^2q_n$
> - **Canonical commutator**: $[\hat X, \hat P_x] = i\hbar$
> - **Time evolution of a superposition**: $\Psi(x,t) = \sum_na_n\phi_n(x)e^{-iE_nt/\hbar}$
> - **Rate of change of an expectation value**: $\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle$
> - **First-order perturbation shift**: $E_n^{(1)} = \int\phi_n^{(0)*}\hat H'\phi_n^{(0)}\,d\tau$
> - **Standard deviation**: $\sigma_Q = \sqrt{\langle Q^2\rangle - \langle Q\rangle^2}$

> [!fold]- S07 Angular Momentum · 7
> [[QP S07 Equations|Open the S07 equations page ›]]
> 
> - **z angular momentum in polars**: $\hat L_z = -i\hbar\frac{\partial}{\partial\phi}$
> - **Component commutator**: $[\hat L_x, \hat L_y] = i\hbar\hat L_z$
> - **L² commutes with components**: $[\hat L^2, \hat L_i] = 0$
> - **L² eigenvalues**: $\hat L^2Y_l^m = l(l+1)\hbar^2Y_l^m$
> - **$L_{z}$ eigenvalues**: $\hat L_zY_l^m = m\hbar Y_l^m,\quad |m|\le l$
> - **Vector model angle**: $\cos\alpha = \frac{m}{\sqrt{l(l+1)}}$
> - **Transverse part**: $\langle L_x^2 + L_y^2\rangle = [l(l+1) - m^2]\hbar^2$

> [!fold]- S08 3D Potentials and the Hydrogen Atom · 10
> [[QP S08 Equations|Open the S08 equations page ›]]
> 
> - **3D box energies**: $E = \frac{\hbar^2\pi^2}{2mL^2}(n_x^2 + n_y^2 + n_z^2)$
> - **Hydrogen-like Hamiltonian**: $\hat H = -\frac{\hbar^2}{2m}\nabla^2 - \frac{Ze^2}{4\pi\varepsilon_0r}$
> - **Laplacian with L²**: $\nabla^2 = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) - \frac{\hat L^2}{\hbar^2r^2}$
> - **Effective potential**: $V_{\rm eff} = -\frac{Ze^2}{4\pi\varepsilon_0r} + \frac{l(l+1)\hbar^2}{2mr^2}$
> - **Bohr radius**: $a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}$
> - **Hartree energy**: $E_H = \frac{e^2}{4\pi\varepsilon_0a_0} = 27.2\ \text{eV}$
> - **Hydrogen energy levels**: $E_n = -\frac{Z^2E_H}{2n^2} = -\frac{13.6\ \text{eV}\,Z^2}{n^2}$
> - **Hydrogenic ground state**: $R_{10} = 2\left(\frac{Z}{a_0}\right)^{3/2}e^{-Zr/a_0}$
> - **Radial expectation value**: $\langle f(r)\rangle = \int_0^\infty f(r)|R(r)|^2r^2\,dr$
> - **3D oscillator energies**: $E = \hbar\omega_0\left(n_x + n_y + n_z + \tfrac32\right)$

> [!fold]- S09 Electron Spin and Total Angular Momentum · 12
> [[QP S09 Equations|Open the S09 equations page ›]]
> 
> - **Bohr magneton**: $\mu_B = \frac{e\hbar}{2m_e}$
> - **Orbital magnetic moment**: $\vec\mu = -\frac{\mu_B}{\hbar}\vec L$
> - **Magnetic potential energy**: $V = -\vec\mu\cdot\vec B$
> - **Magnetic Hamiltonian (orbital)**: $\hat H_{\text{mag}} = \frac{\mu_B}{\hbar}B_z\hat L_z$
> - **Zeeman shift (orbital)**: $\Delta E = m_l\mu_B B_z$
> - **Stern–Gerlach force**: $F = \mu_z\frac{\partial B}{\partial z}$
> - **Spin eigenvalues**: $\hat S^2\chi = s(s+1)\hbar^2\chi,\qquad \hat S_z\chi = m_s\hbar\chi$
> - **Spin commutator**: $[\hat S_x, \hat S_y] = i\hbar\hat S_z$
> - **Spin magnetic moment**: $\hat{\vec\mu}_s = -g_s\frac{\mu_B}{\hbar}\hat{\vec S}$
> - **Hamiltonian in a field with spin**: $\hat H = \hat H^{(0)} + \frac{\mu_B B}{\hbar}\left(\hat L_z + 2\hat S_z\right)$
> - **Energy shift with spin**: $\Delta E = (m_l + 2m_s)\mu_B B$
> - **Total angular momentum quantum number**: $j = \left|l - \tfrac12\right|,\ l + \tfrac12;\qquad m_j = -j, \dots, +j$

## 🔤 Definitions
> [!fold]- S01 Recap of Key Concepts · 13
> [[QP S01 Definitions|Open the S01 definitions page ›]]
> 
> - **Photon**: A discrete packet of electromagnetic energy E = hf = ħω, with momentum p = ħk.
> - **Photoelectric effect**: The emission of electrons from a material when light above a threshold frequency shines on it; the electron energy depends on frequency, not intensity.
> - **Work function**: The minimum energy φ needed to free an electron from a material's surface.
> - **Threshold frequency**: The lowest light frequency that can eject photoelectrons, f₀ = φ/h.
> - **Reduced Planck constant**: ħ = h/2π = 1.055 × 10⁻³⁴ J s.
> - **Compton scattering**: Elastic scattering of an X-ray photon off a free electron, which lengthens the photon's wavelength by $\lambda _{C}$(1 − cos θ).
> - **Compton wavelength**: $\lambda _{C}$ = h/($m_{e}$ c) = 2.43 pm, the size of the Compton shift at 90°.
> - **Wave number**: k = 2π/λ, the number of radians of phase per metre; p = ħk.
> - **De Broglie wavelength**: The wavelength λ = h/p associated with any object of momentum p.
> - **Wave–particle duality**: Light and matter both show wave behaviour (interference) and particle behaviour (detected in whole lumps).
> - **Uncertainty principle**: Δx $\Delta p_{x}$ ≥ ħ/2: position and the matching momentum component can't both be known precisely at once, even in principle.
> - **Wave packet**: A localised wave built by adding many waves with a spread of wave numbers; tighter in x needs a wider spread in k.
> - **X-ray photoelectron spectroscopy**: XPS: measuring photoelectron energies from X-ray illumination to probe the chemical environment of surface atoms.

> [!fold]- S02 Steps towards Wave Mechanics · 11
> [[QP S02 Definitions|Open the S02 definitions page ›]]
> 
> - **Plane wave**: A wave $A₀e^{i(kx - \omega t)}$ with a single wave number and frequency, spread uniformly over all space.
> - **Euler's formula**: $e^{ix}$ = cos x + i sin x.
> - **Classical wave equation**: ∂²A/∂x² = (1/v²)∂²A/∂t², which gives ω = vk and so E = pv; it fails for matter waves.
> - **Dispersion relation**: The relation between ω and k; for a free non-relativistic particle ω = ħk²/2m.
> - **Time-dependent Schrödinger equation**: iħ ∂Ψ/∂t = −(ħ²/2m)∂²Ψ/∂x² + VΨ, the postulated equation that governs how wave functions evolve.
> - **Wave function**: Ψ(x, t), the generally complex solution of the Schrödinger equation that describes a quantum particle.
> - **Closed system**: A system whose potential doesn't depend on time, so energy is conserved and the TDSE separates.
> - **Separation of variables**: Writing Ψ(x, t) = ψ(x)T(t) so the PDE splits into an equation in x and one in t, linked by a separation constant (here E).
> - **Time-independent Schrödinger equation**: −(ħ²/2m)ψ'' + V(x)ψ = Eψ, the energy eigenvalue equation for ψ(x).
> - **Stationary state time factor**: T(t) = $e^{-iEt/\hbar }$, the time dependence of a solution with definite energy E.
> - **Degenerate states**: Different solutions with the same energy, e.g. $e^{ikx}$ and $e^{-ikx}$; any combination of them is also a solution.

> [!fold]- S03 Postulates of QM (Part I) · 20
> [[QP S03 Definitions|Open the S03 definitions page ›]]
> 
> - **Postulate 1**: A wave function exists from which all possible predictions about a system's physical properties can be obtained; it is continuous, square-integrable and single-valued.
> - **Postulate 2**: Every observable has a linear Hermitian operator; its eigenvalues are the possible results, and straight after a measurement the state is the matching eigenfunction.
> - **Postulate 3**: Position and momentum operators are X̂ = x and P̂ = −iħ d/dx (−iħ∇ in 3D); other operators follow from the classical formulas.
> - **Born rule**: |Ψ(x, t)|² dx is the probability of finding the particle between x and x + dx.
> - **Probability density**: |Ψ|² = Ψ*Ψ, the probability per unit length (or volume) of finding the particle.
> - **Normalised wave function**: One with ∫|Ψ|² dx = 1 over all space.
> - **Square-integrable**: A function whose ∫|f|² dx over all space is finite, so it can be normalised.
> - **Operator**: A rule that acts on a function to give a new function.
> - **Eigenvalue equation**: Q̂φ = qφ: the operator acting on the eigenfunction φ just multiplies it by the eigenvalue q.
> - **Eigenfunction**: A function that an operator only rescales, Q̂φ = qφ.
> - **Eigenvalue**: The number q in Q̂φ = qφ; for an observable, a possible measurement result.
> - **Hamiltonian**: The energy operator Ĥ = −(ħ²/2m)∇² + V; the TISE is Ĥφ = Eφ.
> - **Hermitian operator**: An operator with ∫f*Q̂g dτ = ∫g(Q̂f)* dτ for all well-behaved f, g; it has real eigenvalues.
> - **Linear operator**: An operator with Q̂(c₁f₁ + c₂f₂) = c₁Q̂f₁ + c₂Q̂f₂, so superpositions stay valid.
> - **Momentum operator**: P̂ = −iħ d/dx (−iħ∇ in 3D).
> - **Position operator**: X̂ = x; its eigenfunctions are Dirac deltas δ(x − x₀).
> - **Dirac delta function**: δ(x − x₀): zero except at x₀, with ∫δ dx = 1 and ∫f(x)δ(x − x₀)dx = f(x₀).
> - **Collapse on measurement**: After measuring Q and getting qₙ, the state becomes the eigenfunction φₙ; repeating the measurement at once gives qₙ again.
> - **Kinetic energy operator**: T̂ = P̂²/2m = −(ħ²/2m)d²/dx².
> - **Angular momentum operator**: L̂ = R̂ × P̂ = −iħ(r × ∇).

> [!fold]- S04 One-Dimensional Time-Independent Problems · 21
> [[QP S04 Definitions|Open the S04 definitions page ›]]
> 
> - **Bound state**: A state confined by the potential, with ψ → 0 as |x| → ∞; its energies are quantised.
> - **Infinite square well**: A potential that is zero inside a region and infinite outside, so ψ = 0 at the walls.
> - **Quantum number**: An integer label (like n) that picks out the allowed energies and wave functions.
> - **Ground state**: The lowest-energy state of a system.
> - **Even function**: f(−x) = f(x), e.g. cos x.
> - **Odd function**: f(−x) = −f(x), e.g. sin x.
> - **Finite square well**: A well of finite depth V₀; its wave functions leak into the walls and it has a finite number of bound states.
> - **Classically forbidden region**: A region where E < V, so classical kinetic energy would be negative; quantum ψ decays exponentially there but isn't zero.
> - **Decay constant κ**: κ = √(2m(V₀ − E))/ħ, the rate at which ψ falls off inside a forbidden region.
> - **Probability flux**: Γ(x) = −(iħ/2m)(Ψ*Ψ' − ΨΨ*'), the average number of particles passing x per unit time.
> - **Reflection probability**: R = reflected flux / incident flux.
> - **Transmission probability**: T = transmitted flux / incident flux; R + T = 1.
> - **Scattering boundary conditions**: For a beam from the left: incoming amplitude 1, and no left-moving wave in the far-right region.
> - **Potential step**: A sudden change in V at one point, effectively an infinitely thick barrier.
> - **Quantum tunnelling**: Passing through a barrier higher than the particle's energy, with probability ≈ $e^{-2\kappa a}$.
> - **Transmission resonance**: T = 1 for E > V₀ when the barrier width is a whole number of half-wavelengths.
> - **Scanning tunnelling microscope**: A microscope that images surfaces atom by atom using the tunnelling current between a sharp tip and the sample, which depends exponentially on the gap.
> - **Alpha decay**: Emission of an α particle from a nucleus by tunnelling through the Coulomb barrier.
> - **Quantum harmonic oscillator**: A particle in V = ½mω₀²x², with equally spaced levels (n + ½)ħω₀.
> - **Zero-point energy**: The minimum energy ħω₀/2 of a quantum oscillator; it can never be at rest.
> - **Hermite polynomials**: The polynomials Hₙ(y) (1, 2y, 4y² − 2, …) that, times $e^{-y²/2}$, give the oscillator wave functions.

> [!fold]- S05 Periodic Potentials and Band Structure · 18
> [[QP S05 Definitions|Open the S05 definitions page ›]]
> 
> - **Born–Oppenheimer approximation**: Treating the nuclei as fixed while solving for the electrons' motion.
> - **Independent electron approximation**: Ignoring electron–electron interactions, so each electron moves in the potential of the fixed ions.
> - **Dispersion relation**: E as a function of k; for free electrons E = ħ²k²/2m.
> - **Crystal momentum**: ħk, where k is the Bloch wave number labelling an electron state in a crystal.
> - **Pauli exclusion principle**: No two electrons can have all their quantum numbers the same, so each spatial level holds at most two (spin up and down).
> - **Fermi level**: The highest filled level when electrons fill the lowest states; its energy is the Fermi energy $E_{F}$.
> - **Fermi energy**: The energy of the highest occupied state at zero temperature; $E_{F}$ = (ħ²π²/8m)(N/L)² in 1D.
> - **Periodic potential**: A potential that repeats after a fixed distance a: V(x + a) = V(x).
> - **Periodic boundary conditions**: ψ(x + Na) = ψ(x): a chain of N cells treated as a ring.
> - **Bloch's theorem**: In a periodic potential, ψ(x) = u(x)$e^{ikx}$ with u(x + a) = u(x); equivalently ψ(x + a) = ψ(x)$e^{ika}$.
> - **Bloch function**: A wave function of the form u(x)$e^{ikx}$, a plane wave modulated by a lattice-periodic function.
> - **Kronig–Penney model**: A 1D crystal model with a periodic array of square barriers (or delta functions), which shows band formation.
> - **Allowed band**: A range of energies where the Kronig–Penney condition has solutions (|LHS| ≤ 1).
> - **Band gap**: A range of energies with no allowed states, opening at k = nπ/a.
> - **Zone edge**: The k values nπ/a where the band gaps open.
> - **Metal**: A solid with a partly filled band, so there are empty states just above the Fermi level and it conducts.
> - **Semiconductor**: A solid whose bands are filled up to a modest gap (≲ 3 eV), so it conducts only once electrons are given at least the gap energy.
> - **Insulator**: A solid whose bands are filled up to a large gap (≳ 3 eV), e.g. diamond.

> [!fold]- S06 Postulates of QM (Part II) · 15
> [[QP S06 Definitions|Open the S06 definitions page ›]]
> 
> - **Orthogonal eigenfunctions**: ∫φₙ*φₘ dτ = 0 for n ≠ m; true for a Hermitian operator's eigenfunctions with different eigenvalues.
> - **Orthonormal set**: Functions with ∫φₙ*φₘ dτ = δₙₘ.
> - **Kronecker delta**: δₙₘ = 1 if n = m and 0 otherwise.
> - **Complete set**: A set of functions such that any well-behaved function can be written as a sum of them.
> - **Expansion coefficient**: aₙ = ∫φₙ*ψ dτ, the amount of eigenfunction φₙ in the state ψ.
> - **Postulate 4**: If ψ = Σaₙφₙ (eigenfunctions of Q̂), a measurement of Q gives qₙ with probability |aₙ|².
> - **Postulate 5**: The wave function evolves in time according to the TDSE, iħ ∂Ψ/∂t = ĤΨ.
> - **Expectation value**: The average of many measurements on identically prepared systems: ⟨Q⟩ = ∫ψ*Q̂ψ dτ = Σ|aₙ|²qₙ.
> - **Commutator**: [Â, B̂] = ÂB̂ − B̂Â.
> - **Compatible observables**: Observables whose operators commute; they share eigenfunctions and can be known precisely at the same time.
> - **Canonical commutation relation**: [X̂, $\hat{P}_{x}$] = iħ (equivalently [$\hat{P}_{x}$, X̂] = −iħ).
> - **Degeneracy**: Two or more independent eigenfunctions sharing one eigenvalue.
> - **Stationary state**: An energy eigenstate, Ψ = φₙ$e^{-iEₙt/\hbar }$, whose probability density and expectation values don't change with time.
> - **Perturbation theory**: A method for approximating energies when Ĥ = Ĥ⁽⁰⁾ + Ĥ' and the small extra term Ĥ' spoils an exact solution.
> - **First-order energy correction**: Eₙ⁽¹⁾ = ∫φₙ⁽⁰⁾*Ĥ'φₙ⁽⁰⁾ dτ, the average of the perturbation in the unperturbed state.

> [!fold]- S07 Angular Momentum · 10
> [[QP S07 Definitions|Open the S07 definitions page ›]]
> 
> - **Orbital angular momentum operator**: L̂ = R̂ × P̂ = −iħ(r × ∇).
> - **Angular momentum commutation relations**: [$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$ and cyclic permutations; the components don't commute with each other.
> - **Magnitude operator L̂²**: L̂² = $\hat{L}_{x}$² + $\hat{L}_{y}$² + $\hat{L}_{z}$², which commutes with every component.
> - **Orbital quantum number l**: Labels the eigenvalue l(l + 1)ħ² of L̂², l = 0, 1, 2…
> - **Magnetic quantum number m**: Labels the eigenvalue mħ of $\hat{L}_{z}$, an integer with |m| ≤ l.
> - **Spherical harmonics**: $Y_{l}^{m}$(θ, φ) ∝ $P_{l}^{\vert m\vert }$(cos θ)$e^{im\varphi }$, the shared eigenfunctions of L̂² and $\hat{L}_{z}$.
> - **Associated Legendre functions**: $P_{l}^{m}$(cos θ), the θ part of the spherical harmonics.
> - **Vector model**: A picture of L as a vector of length √(l(l + 1))ħ with fixed z-component mħ, lying somewhere on a cone about z.
> - **Degeneracy of l**: For each l there are 2l + 1 values of m.
> - **Single-valuedness condition**: Requiring $e^{im\varphi }$ to repeat after 2π forces m to be an integer.

> [!fold]- S08 3D Potentials and the Hydrogen Atom · 16
> [[QP S08 Definitions|Open the S08 definitions page ›]]
> 
> - **3D separation of variables**: For V = V₁(x) + V₂(y) + V₃(z), ψ = X(x)Y(y)Z(z) and E = $E_{x}$ + $E_{y}$ + $E_{z}$.
> - **3D box degeneracy**: Different ($n_{x}$, $n_{y}$, $n_{z}$) giving the same $n_{x}$² + $n_{y}$² + $n_{z}$², and so the same energy, in a cubic box.
> - **Central potential**: A potential that depends only on r, V(r), so angular momentum is conserved and ψ = R(r)$Y_{l}^{m}$(θ, φ).
> - **Hydrogen-like atom**: A single electron bound to a nucleus of charge Ze (H, He⁺, Li²⁺…).
> - **Reduced mass**: μ = $m_{e}$ $m_{N}$/($m_{e}$ + $m_{N}$), used so the nucleus's motion is included.
> - **Radial equation**: The ODE for R(r) (or χ = rR) left after separating off $Y_{l}^{m}$; it contains l through the centrifugal term.
> - **Effective potential**: $V_{\text{eff}}$ = V(r) + l(l + 1)ħ²/(2mr²), the Coulomb attraction plus a centrifugal barrier.
> - **Centrifugal barrier**: The repulsive l(l + 1)ħ²/(2mr²) term that keeps l > 0 electrons away from the nucleus.
> - **Bohr radius**: a₀ = 4πε₀ħ²/($m_{e}$e²) = 5.29 × 10⁻¹¹ m, the atomic unit of length.
> - **Hartree energy**: $E_{H}$ = e²/(4πε₀a₀) = 27.2 eV, the atomic unit of energy.
> - **Atomic units**: Units with ħ = $m_{e}$ = e = 4πε₀ = 1, so lengths are in a₀ and energies in $E_{H}$.
> - **Principal quantum number**: n = 1, 2, 3…, which sets the hydrogen energy Eₙ = −13.6 eV × Z²/n²; l ranges from 0 to n − 1.
> - **Hydrogen degeneracy**: Each level n has n² states (ignoring spin) because E doesn't depend on l or m.
> - **Radial probability density**: P(r) = r²|R(r)|², the probability per unit radius of finding the electron at distance r.
> - **Radial nodes**: Zeros of R(r) between 0 and ∞; there are n − l − 1 of them.
> - **Spectroscopic notation**: s, p, d, f for l = 0, 1, 2, 3; e.g. 2p means n = 2, l = 1.

> [!fold]- S09 Electron Spin and Total Angular Momentum · 14
> [[QP S09 Definitions|Open the S09 definitions page ›]]
> 
> - **Bohr magneton**: $\mu _{B}$ = eħ/2mₑ ≈ 9.27 × 10⁻²⁴ J T⁻¹, the natural unit of an electron's magnetic moment.
> - **Orbital magnetic moment**: The magnetic moment from the electron's orbital motion: $\vec\mu = -(\mu_B/\hbar)\vec L$, opposite in direction to $\vec L$.
> - **Zeeman effect**: The splitting of atomic energy levels in a magnetic field, by $\Delta E = m\mu_B B$ for orbital motion alone (normal Zeeman effect).
> - **Magnetic quantum number**: $m_l$: sets $L_z = m_l\hbar$, and so the energy shift of a state in a magnetic field.
> - **Stern–Gerlach experiment**: A beam of s-state atoms sent through an inhomogeneous magnetic field splits into two, showing the electron has intrinsic angular momentum (spin).
> - **Inhomogeneous magnetic field**: A field whose strength changes with position, so a magnetic moment feels a net force $F = \mu_z\,\partial B/\partial z$.
> - **Spin (intrinsic angular momentum)**: An angular momentum $\vec S$ that the electron has as a built-in property, not from any motion through space.
> - **Spin quantum number**: $s = \tfrac12$ for the electron; $\hat S^2$ has eigenvalue $s(s+1)\hbar^2 = \tfrac34\hbar^2$.
> - **Magnetic spin quantum number**: $m_s = \pm\tfrac12$: sets $S_z = m_s\hbar$ (spin up or spin down).
> - **Spin function**: $\chi_{s m_s}$: the spin part of the state. It does not depend on $r, \theta, \phi$.
> - **g-factor (gyromagnetic factor)**: The number $g$ in $\mu = g(Q/2M)X$ linking a magnetic moment to an angular momentum; $g_l = 1$ for orbital motion.
> - **Spin g-factor**: $g_s = 2$ for the electron (predicted by Dirac's theory), so spin is twice as effective as orbital motion at making a magnetic moment.
> - **Total angular momentum**: $\vec J = \vec L + \vec S$, with quantum number $j = |l - \tfrac12|$ or $l + \tfrac12$ and $m_j = -j, \dots, +j$.
> - **Complete set of quantum numbers (hydrogen)**: $n, l, m_l, s, m_s$: everything needed to label the electron's state once spin is included.

## 🧩 Derivations
> [!fold]- S01 Recap of Key Concepts · 4
> [[QP S01 Derivations|Open the S01 derivations page ›]]
> 
> - **Compton shift**: $\Delta\lambda = \frac{h}{m_ec}(1-\cos\theta)$
> - **Photon momentum p = ħk**: $p = \hbar k$
> - **Double slit fringe spacing**: $\Delta y \approx \frac{D\lambda}{d}$
> - **Free electron can't absorb a photon**: $E_0 = 0\ \text{(impossible)}$

> [!fold]- S02 Steps towards Wave Mechanics · 3
> [[QP S02 Derivations|Open the S02 derivations page ›]]
> 
> - **Motivating the TDSE**: $i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi$
> - **TISE by separation of variables**: $\Psi(x,t) = \psi(x)e^{-iEt/\hbar}$
> - **Free particle in constant potential**: $k = \frac{\sqrt{2m(E-V_0)}}{\hbar}$

> [!fold]- S03 Postulates of QM (Part I) · 4
> [[QP S03 Derivations|Open the S03 derivations page ›]]
> 
> - **Hermitian operators have real eigenvalues**: $q_m\ \text{is real}$
> - **−iħ d/dx is Hermitian**: $\hat P = -i\hbar\,d/dx\ \text{is Hermitian}$
> - **Ô² is Hermitian if Ô is**: $\int f^*\hat O^2g\,d\tau = \int g(\hat O^2f)^*\,d\tau$
> - **Kinetic energy operator**: $\hat T = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2}$

> [!fold]- S04 One-Dimensional Time-Independent Problems · 6
> [[QP S04 Derivations|Open the S04 derivations page ›]]
> 
> - **Infinite square well**: $E_n = \frac{\hbar^2\pi^2n^2}{8ma^2}$
> - **Probability flux**: $\Gamma = -\frac{i\hbar}{2m}\left(\Psi^*\Psi' - \Psi\Psi^{*\prime}\right)$
> - **Potential step, E > V₀**: $T = \frac{4kk_{II}}{(k+k_{II})^2}$
> - **Potential step, E < V₀**: $R = 1,\ T = 0$
> - **Harmonic oscillator to Hermite's equation**: $H'' - 2yH' + (\alpha-1)H = 0$
> - **Oscillator energies**: $E_n = \hbar\omega_0(n + \tfrac12)$

> [!fold]- S05 Periodic Potentials and Band Structure · 4
> [[QP S05 Derivations|Open the S05 derivations page ›]]
> 
> - **Allowed k from periodic boundary conditions**: $k = \frac{2\pi n}{Na}$
> - **Alternative form of Bloch's theorem**: $\psi(x+a) = \psi(x)e^{ika}$
> - **Slope jump across a delta function**: $\Delta\psi' = \frac{2mV_0}{\hbar^2}\psi(0)$
> - **Kronig–Penney limits**: $\text{bands interpolate between free particle and box levels}$

> [!fold]- S06 Postulates of QM (Part II) · 5
> [[QP S06 Derivations|Open the S06 derivations page ›]]
> 
> - **Orthogonality of eigenfunctions**: $\int\phi_n^*\phi_m\,d\tau = 0\ (q_n\ne q_m)$
> - **Finding the expansion coefficients**: $a_m = \int\phi_m^*\psi\,d\tau$
> - **Expectation value from probabilities**: $\langle Q\rangle = \sum|a_n|^2q_n$
> - **Position–momentum commutator**: $[\hat X,\hat P_x] = i\hbar$
> - **Time evolution of a general state**: $\Psi(x,t) = \sum_na_n\phi_ne^{-iE_nt/\hbar}$

> [!fold]- S07 Angular Momentum · 3
> [[QP S07 Derivations|Open the S07 derivations page ›]]
> 
> - **[$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$**: $[\hat L_x,\hat L_y] = i\hbar\hat L_z$
> - **Eigenvalues of $\hat{L}_{z}$**: $L_z = m\hbar,\ \Phi = e^{im\phi}$
> - **Vector model angle**: $\cos\alpha = \frac{m}{\sqrt{l(l+1)}}$

> [!fold]- S08 3D Potentials and the Hydrogen Atom · 4
> [[QP S08 Derivations|Open the S08 derivations page ›]]
> 
> - **Separating the 3D TISE in Cartesians**: $E = E_x + E_y + E_z,\ \psi = XYZ$
> - **Effective potential**: $V_{\rm eff} = V(r) + \frac{l(l+1)\hbar^2}{2mr^2}$
> - **Most probable radius of hydrogenic 1s**: $r_{\rm mp} = \frac{a_0}{Z}$
> - **Expectation of 1/r and V in the 1s state**: $\langle V\rangle = -Z^2E_H = 2E_1$

> [!fold]- S09 Electron Spin and Total Angular Momentum · 4
> [[QP S09 Derivations|Open the S09 derivations page ›]]
> 
> - **Orbital magnetic moment of a current loop**: $\vec\mu = -\frac{\mu_B}{\hbar}\vec L$
> - **Zeeman splitting**: $\Delta E = m\mu_B B_z$
> - **Stern–Gerlach force**: $F = \mu_z\frac{\partial B}{\partial z}$
> - **Spin ½ and g = 2 from Stern–Gerlach**: $s = \tfrac12,\quad g_s = 2$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
