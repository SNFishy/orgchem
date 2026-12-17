---
cssclasses: ["oc-site", "oc-book", "oc-wide"]
tags: ["phys/lookup"]
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] [[Modules|Modules]] [[Specification|Spec]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "All Derivations"]]})
```
# All Derivations

> [!tip] Tap a lecture to open it
> Grouped by module, then lecture or week, and folded so the page stays short. Use **Search** to find one thing fast.

## 🪐 Planetary Science
> [!fold]- L01 Overview of the Solar System · 1
> [[PS L01 Derivations|Open the L01 page ›]]
> 
> - **Why a sidereal day is about 4 minutes shorter than a solar day**: $t_{\text{solar}} - t_{\text{sid}} \approx 4\ \text{min}$

> [!fold]- L02 Orbital Dynamics and Tidal Effects · 4
> [[PS L02 Derivations|Open the L02 page ›]]
> 
> - **Kepler's second law from angular momentum**: $\frac{dA}{dt} = \frac{L}{2m}$
> - **Kepler's third law for an ellipse**: $P^2 = \frac{4\pi^2}{GM}a^3$
> - **Angular momentum from the orbit equation (Sheet 1 Q6)**: $L^2 = a(1-e^2)GMm^2$
> - **Roche limit approximation**: $r_{\text{Roche}} \approx 1.44\,R\left(\rho_P/\rho\right)^{1/3}$

> [!fold]- L03 Origin of the Solar System · 1
> [[PS L03 Derivations|Open the L03 page ›]]
> 
> - **Why a collapsing cloud forms a disk**

> [!fold]- L04 Minor Bodies · 2
> [[PS L04 Derivations|Open the L04 page ›]]
> 
> - **Radiation vs solar wind pressure at Jupiter (Sheet 2 Q8)**: $P_{\text{rad}} \approx 1.8\times10^{-7}\,\text{Pa} \gg \rho V^2 \approx 1.3\times10^{-10}\,\text{Pa}$
> - **Equilibrium temperature**: $T_e = \left(\frac{F(1-A)}{4\sigma R^2}\right)^{1/4}$

> [!fold]- L05 Planetary Rings · 2
> [[PS L05 Derivations|Open the L05 page ›]]
> 
> - **Where is a resonance with a moon?**: $r_{\text{res}} = r_{\text{moon}}(p/q)^{2/3}$
> - **Why a radial spoke shears**: $\omega \propto r^{-3/2}$

> [!fold]- L06 Planetary Interiors · 5
> [[PS L06 Derivations|Open the L06 page ›]]
> 
> - **Radiometric age formula**: $t = \tau\ln\left(\frac{n}{N}+1\right)$
> - **Gravitational energy of a uniform sphere**: $U = -\frac{3GM^2}{5R}$
> - **Jupiter's contraction rate**: $\frac{dR}{dt} \approx 0.6\ \text{mm yr}^{-1}$
> - **Hydrostatic equilibrium**: $\frac{dP}{dr} = -\frac{Gm(r)\rho(r)}{r^2}$
> - **Lower limit on central pressure**: $P_c > \frac{GM^2}{8\pi R^4}$

> [!fold]- L08 The Sun and Solar Wind · 1
> [[PS L08 Derivations|Open the L08 page ›]]
> 
> - **Sunspot temperature from pressure balance**: $T_{\text{spot}} \approx T_{\text{phot}}\left(1 - \frac{B_{\text{spot}}^2}{2\mu_0 P_{\text{phot}}}\right)$

> [!fold]- L09 Planetary Magnetospheres · 3
> [[PS L09 Derivations|Open the L09 page ›]]
> 
> - **Gyroradius and gyrofrequency**: $r_g = \frac{m v_\perp}{qB},\quad \omega_g = \frac{qB}{m}$
> - **Mirror point**: $B_m = \frac{B_0}{\sin^2\alpha_0}$
> - **Moon orbital period from the field period (Exam 2023 Q9)**: $\frac{1}{P_{\text{orb}}} = \frac{1}{P_{\text{rot}}} - \frac{1}{P_{\text{syn}}}$

> [!fold]- L10 Planetary Atmospheres · 6
> [[PS L10 Derivations|Open the L10 page ›]]
> 
> - **Effective temperature of a planet**: $T_e = \left[\frac{F(1-A)}{4\sigma R^2}\right]^{1/4}$
> - **The solar constant**: $F = \frac{\sigma T_\odot^4 R_\odot^2}{d^2} \approx 1370\ \text{W m}^{-2}$
> - **Pressure falls exponentially with height**: $p = p_0 e^{-z/H},\quad H = \frac{kT}{mg}$
> - **Mass of an atmosphere from its surface pressure**: $M_{atm} = \frac{4\pi R^2 p_0}{g}$
> - **Why rising air cools**: $\Gamma_d = -\frac{dT}{dz} = \frac{g}{c_p} \approx 10\ \text{K km}^{-1}$
> - **Westerly thermal wind in both hemispheres**: $\text{PGF poleward} + \text{Coriolis} \Rightarrow \text{westerly jets in both hemispheres}$

> [!fold]- L11 Exoplanets · 3
> [[PS L11 Derivations|Open the L11 page ›]]
> 
> - **Transit depth**: $\frac{\Delta F}{F_0} = \left(\frac{R_p}{R_*}\right)^2$
> - **Radial velocity from a Doppler shift**: $\Delta v = c\,\frac{\Delta\lambda}{\lambda}$
> - **Exoplanet temperature from its star's luminosity**: $R = \sqrt{\frac{F(1-A)}{4\sigma T_e^4}}$

## ⚡ Electricity and Magnetism
> [!fold]- W01 Charge, Coulomb's Law and Electric Field · 4
> [[EM W01 Derivations|Open the W01 page ›]]
> 
> - **Field on the axis of a charged disk**: $E_z = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)$
> - **Field on the axis of a ring**: $E = \frac{1}{4\pi\varepsilon_0}\frac{Qz}{(z^2+R^2)^{3/2}}$
> - **Dipole field on its axis**: $E \approx \frac{1}{2\pi\varepsilon_0}\frac{p}{z^3}$
> - **Torque and energy of a dipole in a uniform field**: $\tau = pE\sin\theta,\quad U = -pE\cos\theta$

> [!fold]- W02 Electric Flux and Gauss's Law · 5
> [[EM W02 Derivations|Open the W02 page ›]]
> 
> - **Gauss's law from Coulomb's law (point charge)**: $\oint \mathbf{E}\cdot d\mathbf{a} = \frac{Q_{\text{enc}}}{\varepsilon_0}$
> - **Field inside and outside a uniform solid sphere**: $E = \frac{\rho r}{3\varepsilon_0}\ (r<a),\quad E = \frac{Q}{4\pi\varepsilon_0 r^2}\ (r\ge a)$
> - **Field of an infinite line**: $E = \frac{\lambda}{2\pi\varepsilon_0 r}$
> - **Field of an infinite plane**: $E = \frac{\sigma}{2\varepsilon_0}$
> - **Differential form of Gauss's law**: $\nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0}$

> [!fold]- W03 Electric Potential and Potential Energy · 4
> [[EM W03 Derivations|Open the W03 page ›]]
> 
> - **Potential energy of two point charges**: $U = \frac{q_1q_2}{4\pi\varepsilon_0 r}$
> - **Dipole potential**: $V = \frac{p\cos\theta}{4\pi\varepsilon_0 r^2}$
> - **Potential and field on the axis of a disk**: $V = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{x^2+a^2}-x\right)$
> - **Energy of a uniformly charged sphere**: $U = \frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0 a}$

> [!fold]- W04 Capacitors · 5
> [[EM W04 Derivations|Open the W04 page ›]]
> 
> - **Parallel-plate capacitance**: $C = \frac{\varepsilon_0 A}{d}$
> - **Spherical capacitance**: $C = 4\pi\varepsilon_0\frac{ab}{b-a}$
> - **Cylindrical capacitance**: $C = \frac{2\pi\varepsilon_0 L}{\ln(b/a)}$
> - **Series and parallel combinations**: $\frac{1}{C_s} = \sum\frac{1}{C_i},\quad C_p = \sum C_i$
> - **Energy stored and energy density**: $u = \tfrac12\varepsilon_0E^2$

> [!fold]- W05 Dielectrics, Current, Resistance and Circuits · 5
> [[EM W05 Derivations|Open the W05 page ›]]
> 
> - **Current from drift velocity**: $I = nAv_dq$
> - **Microscopic Ohm's law**: $\mathbf{J} = \sigma\mathbf{E}$
> - **Torque and energy of a dipole in a field**: $U = -\mathbf{p}\cdot\mathbf{E}$
> - **Charging a capacitor through a resistor**: $q(t) = C\varepsilon(1 - e^{-t/RC})$
> - **Dielectric increases capacitance**: $C = \varepsilon_r C_0$

> [!fold]- W06 Magnetic Fields and Magnetic Forces · 6
> [[EM W06 Derivations|Open the W06 page ›]]
> 
> - **Circular motion in a magnetic field**: $r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}$
> - **Hall voltage**: $V_H = \frac{IB}{nqt}$
> - **Force on a straight current-carrying wire**: $\mathbf{F} = I\mathbf{L}\times\mathbf{B}$
> - **Torque and energy of a current loop**: $U = -\mathbf{m}\cdot\mathbf{B}$
> - **Field of a long straight wire (Biot–Savart)**: $B = \frac{\mu_0 I}{2\pi a}$
> - **Field on the axis of a current loop**: $B_x = \frac{\mu_0 IR^2}{2(x^2+R^2)^{3/2}}$

> [!fold]- W07 Magnetic Fields due to Currents and Magnetism in Matter · 5
> [[EM W07 Derivations|Open the W07 page ›]]
> 
> - **Force between two parallel wires**: $\frac{F}{L} = \frac{\mu_0 I_aI_b}{2\pi d}$
> - **Field inside and outside a long wire**: $B = \frac{\mu_0 Ir}{2\pi R^2}\ (r<R)$
> - **Solenoid field**: $B = \mu_0 nI$
> - **Toroid field**: $B = \frac{\mu_0 NI}{2\pi r}$
> - **Infinite current sheet**: $B = \frac{\mu_0 K}{2}$

> [!fold]- W08 Electromagnetic Induction · 7
> [[EM W08 Derivations|Open the W08 page ›]]
> 
> - **Flux through a rectangular loop near a long wire**: $\Phi_B = \frac{\mu_0 Ib}{2\pi}\ln\left(1+\frac{e}{c}\right)$
> - **Displacement current equals conduction current**: $I_d = \frac{dQ}{dt} = I$
> - **Differential form of Faraday's law**: $\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}$
> - **EMF of a sliding bar**: $\mathcal{E} = Blv$
> - **EMF of a rotating bar**: $\mathcal{E} = \tfrac12 B\omega l^2$
> - **Inductance of a solenoid**: $L = \frac{\mu_0N^2A}{l}$
> - **No magnetic monopoles from Biot–Savart**: $\nabla\cdot\mathbf{B} = 0$

> [!fold]- W09 RL, LC and AC Circuits · 4
> [[EM W09 Derivations|Open the W09 page ›]]
> 
> - **Current growth in an RL circuit**: $I = \frac{\varepsilon}{R}(1 - e^{-t/\tau_L})$
> - **Energy stored in an inductor**: $U = \tfrac12 LI^2$
> - **LC oscillations**: $\omega_0 = \frac{1}{\sqrt{LC}}$
> - **Capacitor and inductor reactance**: $X_C = \frac{1}{\omega C},\quad X_L = \omega L$

> [!fold]- W10 RLC Circuits and Maxwell's Equations · 3
> [[EM W10 Derivations|Open the W10 page ›]]
> 
> - **Impedance from a phasor diagram**: $Z = \sqrt{R^2 + (X_L - X_C)^2}$
> - **Average power in an AC circuit**: $P_{\text{avg}} = I_{\text{rms}}^2R$
> - **Wave equation from Maxwell's equations**: $c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}$

## ⚛️ Quantum Physics
> [!fold]- S01 Recap of Key Concepts · 4
> [[QP S01 Derivations|Open the S01 page ›]]
> 
> - **Compton shift**: $\Delta\lambda = \frac{h}{m_ec}(1-\cos\theta)$
> - **Photon momentum p = ħk**: $p = \hbar k$
> - **Double slit fringe spacing**: $\Delta y \approx \frac{D\lambda}{d}$
> - **Free electron can't absorb a photon**: $E_0 = 0\ \text{(impossible)}$

> [!fold]- S02 Steps towards Wave Mechanics · 3
> [[QP S02 Derivations|Open the S02 page ›]]
> 
> - **Motivating the TDSE**: $i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi$
> - **TISE by separation of variables**: $\Psi(x,t) = \psi(x)e^{-iEt/\hbar}$
> - **Free particle in constant potential**: $k = \frac{\sqrt{2m(E-V_0)}}{\hbar}$

> [!fold]- S03 Postulates of QM (Part I) · 4
> [[QP S03 Derivations|Open the S03 page ›]]
> 
> - **Hermitian operators have real eigenvalues**: $q_m\ \text{is real}$
> - **−iħ d/dx is Hermitian**: $\hat P = -i\hbar\,d/dx\ \text{is Hermitian}$
> - **Ô² is Hermitian if Ô is**: $\int f^*\hat O^2g\,d\tau = \int g(\hat O^2f)^*\,d\tau$
> - **Kinetic energy operator**: $\hat T = -\frac{\hbar^2}{2m}\frac{d^2}{dx^2}$

> [!fold]- S04 One-Dimensional Time-Independent Problems · 6
> [[QP S04 Derivations|Open the S04 page ›]]
> 
> - **Infinite square well**: $E_n = \frac{\hbar^2\pi^2n^2}{8ma^2}$
> - **Probability flux**: $\Gamma = -\frac{i\hbar}{2m}\left(\Psi^*\Psi' - \Psi\Psi^{*\prime}\right)$
> - **Potential step, E > V₀**: $T = \frac{4kk_{II}}{(k+k_{II})^2}$
> - **Potential step, E < V₀**: $R = 1,\ T = 0$
> - **Harmonic oscillator to Hermite's equation**: $H'' - 2yH' + (\alpha-1)H = 0$
> - **Oscillator energies**: $E_n = \hbar\omega_0(n + \tfrac12)$

> [!fold]- S05 Periodic Potentials and Band Structure · 4
> [[QP S05 Derivations|Open the S05 page ›]]
> 
> - **Allowed k from periodic boundary conditions**: $k = \frac{2\pi n}{Na}$
> - **Alternative form of Bloch's theorem**: $\psi(x+a) = \psi(x)e^{ika}$
> - **Slope jump across a delta function**: $\Delta\psi' = \frac{2mV_0}{\hbar^2}\psi(0)$
> - **Kronig–Penney limits**: $\text{bands interpolate between free particle and box levels}$

> [!fold]- S06 Postulates of QM (Part II) · 5
> [[QP S06 Derivations|Open the S06 page ›]]
> 
> - **Orthogonality of eigenfunctions**: $\int\phi_n^*\phi_m\,d\tau = 0\ (q_n\ne q_m)$
> - **Finding the expansion coefficients**: $a_m = \int\phi_m^*\psi\,d\tau$
> - **Expectation value from probabilities**: $\langle Q\rangle = \sum|a_n|^2q_n$
> - **Position–momentum commutator**: $[\hat X,\hat P_x] = i\hbar$
> - **Time evolution of a general state**: $\Psi(x,t) = \sum_na_n\phi_ne^{-iE_nt/\hbar}$

> [!fold]- S07 Angular Momentum · 3
> [[QP S07 Derivations|Open the S07 page ›]]
> 
> - **[$\hat{L}_{x}$, $\hat{L}_{y}$] = $i\hbar \hat{L}_{z}$**: $[\hat L_x,\hat L_y] = i\hbar\hat L_z$
> - **Eigenvalues of $\hat{L}_{z}$**: $L_z = m\hbar,\ \Phi = e^{im\phi}$
> - **Vector model angle**: $\cos\alpha = \frac{m}{\sqrt{l(l+1)}}$

> [!fold]- S08 3D Potentials and the Hydrogen Atom · 4
> [[QP S08 Derivations|Open the S08 page ›]]
> 
> - **Separating the 3D TISE in Cartesians**: $E = E_x + E_y + E_z,\ \psi = XYZ$
> - **Effective potential**: $V_{\rm eff} = V(r) + \frac{l(l+1)\hbar^2}{2mr^2}$
> - **Most probable radius of hydrogenic 1s**: $r_{\rm mp} = \frac{a_0}{Z}$
> - **Expectation of 1/r and V in the 1s state**: $\langle V\rangle = -Z^2E_H = 2E_1$

> [!fold]- S09 Electron Spin and Total Angular Momentum · 4
> [[QP S09 Derivations|Open the S09 page ›]]
> 
> - **Orbital magnetic moment of a current loop**: $\vec\mu = -\frac{\mu_B}{\hbar}\vec L$
> - **Zeeman splitting**: $\Delta E = m\mu_B B_z$
> - **Stern–Gerlach force**: $F = \mu_z\frac{\partial B}{\partial z}$
> - **Spin ½ and g = 2 from Stern–Gerlach**: $s = \tfrac12,\quad g_s = 2$

## ∑ Mathematical Methods III
> [!fold]- W01 PDEs and Separation of Variables · 4
> [[MM3 W01 Derivations|Open the W01 page ›]]
> 
> - **Separating the heat equation**: $T = (A\cos\lambda x + B\sin\lambda x)e^{-\lambda^2t}$
> - **Normal modes of a fixed string**: $u_n = \sin\frac{n\pi x}{L}(C_n\cos\omega_nt + D_n\sin\omega_nt),\ \omega_n = \frac{n\pi c}{L}$
> - **Plane polar Laplace**: $F = \sum_n(A_nr^n + B_nr^{-n})(C_n\cos n\theta + D_n\sin n\theta)$
> - **Radial part of spherical Laplace**: $R = Ar^l + \frac{B}{r^{l+1}}$

> [!fold]- W02 Series Solutions: Frobenius' Method · 3
> [[MM3 W02 Derivations|Open the W02 page ›]]
> 
> - **Indicial equation and recurrence for y'' − y' − 2y = 0**: $a_{j+2} = \frac{a_{j+1}}{j+2} + \frac{2a_j}{(j+1)(j+2)}$
> - **Power series for y'' − xy' − y = 0**: $y = \sum\frac{x^{2n}}{2^nn!} = e^{x^2/2}$
> - **Ratio test for a terminating-type recurrence**: $\text{converges for all } x;\ \text{terminates at } n = m \text{ if } b = m$

> [!fold]- W03 Series Solutions: Singular Points, Fuchs and Hermite · 2
> [[MM3 W03 Derivations|Open the W03 page ›]]
> 
> - **Hermite recurrence and quantisation**: $a_{n+2} = \frac{2(n-\nu)}{(n+1)(n+2)}a_n$
> - **Second solution of 4x²y'' + y = 0**: $y_2 = \sqrt x\ln x$

> [!fold]- W04 Legendre Polynomials · 4
> [[MM3 W04 Derivations|Open the W04 page ›]]
> 
> - **Orthogonality of Legendre polynomials**: $\int_{-1}^{1}P_lP_m\,dx = 0\ (l\ne m)$
> - **Normalisation from the generating function**: $\int_{-1}^{1}P_l^2\,dx = \frac{2}{2l+1}$
> - **Why l must be an integer**: $l = 0, 1, 2, \ldots$
> - **Potential outside a sphere at V₀ cos 2θ**: $V = -\frac{V_0a}{3r} + \frac{4V_0a^3}{3r^3}P_2(\cos\theta)$

> [!fold]- W05 Fourier Series · 4
> [[MM3 W05 Derivations|Open the W05 page ›]]
> 
> - **Fourier coefficients from orthogonality**: $a_m = \frac1\pi\int_{-\pi}^{\pi}f\cos mx\,dx$
> - **Fourier series of x**: $x = 2\sum\frac{(-1)^{n+1}}{n}\sin nx$
> - **Leibniz series π/4**: $\sum_{m=0}^{\infty}\frac{(-1)^m}{2m+1} = \frac\pi4$
> - **Basel-type sums from x²**: $\sum\frac{1}{n^4} = \frac{\pi^4}{90}$

> [!fold]- W06 Fourier Transforms · 4
> [[MM3 W06 Derivations|Open the W06 page ›]]
> 
> - **Transform of a top hat**: $g = \frac{a}{\sqrt{2\pi}}\,\text{sinc}\frac{ka}{2}$
> - **Transform of $e^{-\vert x\vert }$**: $g = \sqrt{\frac2\pi}\frac{1}{1+k^2}$
> - **Parseval's theorem**: $\int|f|^2dx = \int|g|^2dk$
> - **Convolution theorem**: $\mathcal F[f*h] = \sqrt{2\pi}\tilde f\tilde h$

> [!fold]- W07 Calculus of Variations and Lagrangian Mechanics · 5
> [[MM3 W07 Derivations|Open the W07 page ›]]
> 
> - **Euler–Lagrange equation**: $\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0$
> - **Beltrami identity**: $f - y'\frac{\partial f}{\partial y'} = C$
> - **Shortest path in a plane**: $y = mx + c$
> - **Soap film between two rings**: $y = c\cosh\frac{x - x_0}{c}$
> - **Simple pendulum from the Lagrangian**: $\ddot\theta = -\frac{g}{l}\sin\theta$

> [!fold]- W08 Lagrangian and Hamiltonian Mechanics · 3
> [[MM3 W08 Derivations|Open the W08 page ›]]
> 
> - **Hamilton's equations**: $\dot q_i = \frac{\partial H}{\partial p_i},\ \dot p_i = -\frac{\partial H}{\partial q_i}$
> - **SHO the Hamiltonian way**: $\ddot x = -\frac{k}{m}x$
> - **Conserved momentum from a cyclic coordinate**: $\dot p_i = 0$

> [!fold]- W09 Special Relativity I: Lorentz Transformation · 8
> [[MM3 W09 Derivations|Open the W09 page ›]]
> 
> - **Galilean transformation contradicts postulate 2**: $c' = c - v \neq c$
> - **The Lorentz transformation**: $t' = \gamma\left(t - \frac{vz}{c^2}\right),\quad z' = \gamma(z - vt)$
> - **Invariance of (ct)² − x² − y² − z²**: $(ct')^2 - x'^2 - y'^2 - z'^2 = (ct)^2 - x^2 - y^2 - z^2$
> - **Length contraction**: $L = \frac{L_0}{\gamma}$
> - **Time dilation**: $\Delta t = \gamma\,\Delta t_0$
> - **Addition of velocities**: $u'_z = \frac{u_z - v}{1 - u_zv/c^2}$
> - **Relativistic Doppler shift**: $f = f_0\sqrt{\frac{1 - v/c}{1 + v/c}}$
> - **Tilted stick: contracted and rotated**: $\tan\theta = \gamma\tan\theta_0$

> [!fold]- W10 Special Relativity II: Energy and Momentum · 7
> [[MM3 W10 Derivations|Open the W10 page ›]]
> 
> - **Relativistic momentum**: $\mathbf p = \gamma m\mathbf u$
> - **Relativistic kinetic energy**: $K = (\gamma - 1)mc^2$
> - **Low-speed limit of the kinetic energy**: $K \approx \tfrac12mv^2$
> - **Energy–momentum relation**: $E^2 = p^2c^2 + m^2c^4$
> - **Energy and momentum form a four-vector**: $p\cdot p = m^2c^2$
> - **Massless particles travel at c**: $E = |\mathbf p|c,\quad v = c$
> - **Headlight effect**: $\tan\theta = \frac{1}{\gamma\beta}$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
