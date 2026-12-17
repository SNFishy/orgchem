---
cssclasses: ["oc-site", "oc-book", "oc-wide"]
tags: ["phys/lookup"]
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] [[Modules|Modules]] [[Specification|Spec]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "All Equations"]]})
```
# All Equations

> [!tip] Tap a lecture to open it
> Grouped by module, then lecture or week, and folded so the page stays short. Use **Search** to find one thing fast.

## 🪐 Planetary Science
> [!fold]- L01 Overview of the Solar System · 3
> [[PS L01 Equations|Open the L01 page ›]]
> 
> - **Distance of 1 AU**: $1\ \text{AU} \approx 1.496\times10^{8}\ \text{km}$
> - **Sidereal vs solar day (Earth)**: $t_{\text{solar}} - t_{\text{sid}} \approx \frac{24\ \text{h}}{365.25} \approx 4\ \text{min}$
> - **Synodic (solar) day from rotation and orbit**: $\frac{1}{P_{\text{solar}}} = \frac{1}{P_{\text{sid}}} - \frac{1}{P_{\text{orb}}}$

> [!fold]- L02 Orbital Dynamics and Tidal Effects · 13
> [[PS L02 Equations|Open the L02 page ›]]
> 
> - **Eccentricity of an ellipse**: $e = \sqrt{1 - \frac{b^2}{a^2}}$
> - **Periapsis and apoapsis distances**: $r_p = a(1-e), \qquad r_a = a(1+e)$
> - **Orbit equation (polar form)**: $r = \frac{a(1-e^2)}{1 + e\cos\theta}$
> - **Kepler's second law (rate of sweeping area)**: $\frac{dA}{dt} = \frac{1}{2}r^2\frac{d\theta}{dt} = \frac{L}{2m}$
> - **Kepler's third law**: $P^2 = \frac{4\pi^2}{GM}a^3$
> - **Kepler's third law in years and AU**: $P = a^{3/2}$
> - **Angular momentum of an elliptical orbit**: $L^2 = a(1-e^2)\,GMm^2$
> - **Angular velocity ratio, perihelion to aphelion**: $\frac{\omega_p}{\omega_a} = \frac{r_a^2}{r_p^2} = \frac{(1+e)^2}{(1-e)^2}$
> - **Differential (tidal) acceleration**: $\Delta a_g \approx \pm\frac{2GMd}{r^3}$
> - **Tidal plus centrifugal difference**: $\Delta a \approx \pm\frac{3GMd}{r^3}$
> - **Roche limit (rigid, rotating approximation)**: $r_{\text{Roche}} \approx d\left(\frac{3M}{m}\right)^{1/3} \approx 1.44\,R\left(\frac{\rho_P}{\rho}\right)^{1/3}$
> - **Stern–Levison parameter**: $\Lambda = \frac{k\,m^2}{a^{3/2}}$
> - **Tidal bulge period seen from Earth**: $P' = \frac{2\pi}{|\omega_M - \Omega_E|}$

> [!fold]- L03 Origin of the Solar System · 3
> [[PS L03 Equations|Open the L03 page ›]]
> 
> - **Proton–proton chain (net)**: $4\,{}^1\text{H} \rightarrow {}^4\text{He} + 2e^+ + 2\nu_e + \gamma$
> - **Triple-alpha process**: $3\,{}^4\text{He} \rightarrow {}^{12}\text{C} + \gamma$
> - **Mass–energy equivalence**: $E = \Delta m\,c^2$

> [!fold]- L04 Minor Bodies · 7
> [[PS L04 Equations|Open the L04 page ›]]
> 
> - **Hill sphere radius (no need to learn)**: $r_H \approx a(1-e)\sqrt[3]{\frac{m_2}{3(m_1+m_2)}}$
> - **Radiation pressure parameter**: $\beta = \frac{F_{\text{rad}}}{F_{\text{grav}}}$
> - **Radiation flux at distance R**: $f = \frac{L_\odot}{4\pi R^2}$
> - **Radiation pressure on an absorber**: $P_{\text{rad}} = \frac{f}{c}$
> - **Solar wind dynamic pressure**: $P_{\text{dyn}} = \rho V^2$
> - **Equilibrium temperature of a small body**: $T_e = \left(\frac{F(1-A)}{4\sigma R^2}\right)^{1/4}$
> - **Total orbital energy**: $E = -\frac{GMm}{2a}$

> [!fold]- L05 Planetary Rings · 4
> [[PS L05 Equations|Open the L05 page ›]]
> 
> - **Resonance condition**: $\frac{P_{\text{particle}}}{P_{\text{moon}}} = \frac{p}{q}\quad(p,q \text{ small integers})$
> - **Kepler's third law for ring particles**: $P = 2\pi\sqrt{\frac{r^3}{GM}}$
> - **Radius of a resonance**: $r_{\text{res}} = r_{\text{moon}}\left(\frac{p}{q}\right)^{2/3}$
> - **Synchronous orbit radius**: $r_{\text{sync}} = \left(\frac{GM T^2}{4\pi^2}\right)^{1/3}$

> [!fold]- L06 Planetary Interiors · 9
> [[PS L06 Equations|Open the L06 page ›]]
> 
> - **Exponential decay**: $N = N_0 e^{-t/\tau}$
> - **Half-life and time constant**: $t_{1/2} = \tau\ln 2$
> - **Radiometric age**: $t = \tau\ln\left(\frac{n}{N}+1\right)$
> - **Gravitational potential energy of a uniform sphere**: $U = -\frac{3GM^2}{5R}$
> - **Contraction luminosity**: $\frac{dU}{dt} = \frac{3GM^2}{5R^2}\frac{dR}{dt}$
> - **Hydrostatic equilibrium**: $\frac{dP}{dr} = -\frac{Gm(r)\rho(r)}{r^2}$
> - **Hydrostatic equilibrium in mass coordinate**: $\frac{dP}{dm} = -\frac{Gm}{4\pi r^4}$
> - **Central pressure lower limit**: $P_c > \frac{GM^2}{8\pi R^4}$
> - **Volume to surface area**: $\frac{V}{A} = \frac{\tfrac43\pi R^3}{4\pi R^2} = \frac{R}{3}$

> [!fold]- L07 Surface Processes (Part 1): Volcanism · 2
> [[PS L07 Equations|Open the L07 page ›]]
> 
> - **Volume to surface area (why small bodies cool fast)**: $\frac{V}{A} = \frac{R}{3}$
> - **Tidal heating dependence (qualitative)**: $\dot{E}_{\text{tide}} \propto \frac{e^2}{a^{15/2}}$

> [!fold]- L08 The Sun and Solar Wind · 8
> [[PS L08 Equations|Open the L08 page ›]]
> 
> - **Ideal gas pressure**: $P = N k_B T$
> - **Magnetic pressure**: $P_B = \frac{B^2}{2\mu_0}$
> - **Sunspot pressure balance**: $P_{\text{spot}} + \frac{B_{\text{spot}}^2}{2\mu_0} = P_{\text{phot}}$
> - **Sunspot temperature**: $T_{\text{spot}} \approx T_{\text{phot}}\left(1 - \frac{B_{\text{spot}}^2}{2\mu_0 P_{\text{phot}}}\right)$
> - **Hα wavelength**: $\lambda_{H\alpha} = 656.3\ \text{nm}\quad (n = 3 \to 2)$
> - **Fusion rate temperature dependence**: $\varepsilon_{pp} \propto T^4,\qquad \varepsilon_{CNO} \propto T^{17}$
> - **Solar wind travel time**: $t = \frac{d}{v}$
> - **Solar wind density falloff**: $n(r) = n_{1\,\text{AU}}\left(\frac{1\ \text{AU}}{r}\right)^2$

> [!fold]- L09 Planetary Magnetospheres · 8
> [[PS L09 Equations|Open the L09 page ›]]
> 
> - **Lorentz force**: $m\frac{d\mathbf{v}}{dt} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$
> - **Pitch angle**: $\alpha = \tan^{-1}\left(\frac{v_\perp}{v_\parallel}\right)$
> - **Gyroradius**: $r_g = \frac{m v_\perp}{qB}$
> - **Gyrofrequency**: $\omega_g = \frac{qB}{m}$
> - **Magnetic moment (first adiabatic invariant)**: $\mu = \frac{\tfrac12 m v_\perp^2}{B} = \text{constant}$
> - **Mirror condition**: $\frac{\sin^2\alpha}{B} = \text{const}\ \Rightarrow\ B_m = \frac{B_0}{\sin^2\alpha_0}$
> - **Magnetopause standoff (pressure balance)**: $\rho_{sw} v_{sw}^2 = \frac{B_{mp}^2}{2\mu_0}$
> - **Synodic period seen from a moon**: $\frac{1}{P_{\text{syn}}} = \frac{1}{P_{\text{rot}}} - \frac{1}{P_{\text{orb}}}$

> [!fold]- L10 Planetary Atmospheres · 13
> [[PS L10 Equations|Open the L10 page ›]]
> 
> - **Effective temperature of a planet**: $T_e = \left[\frac{F(1-A)}{4\sigma R^2}\right]^{1/4}$
> - **Radiative balance**: $4\pi a^2 \sigma T_e^4 = \pi a^2 \frac{F(1-A)}{R^2}$
> - **Stefan–Boltzmann law**: $\frac{P}{\text{area}} = \sigma T^4$
> - **Solar constant (flux at distance d)**: $F = \frac{L_\odot}{4\pi d^2}$
> - **Scale height**: $H = \frac{kT}{mg}$
> - **Pressure with altitude**: $p = p_0 e^{-z/H}$
> - **Hydrostatic equilibrium**: $\frac{dp}{dz} = -\rho g$
> - **Ideal gas density**: $\rho = \frac{pm}{kT}$
> - **Mass of an atmosphere**: $M_{atm} = \frac{4\pi R^2 p_0}{g}$
> - **Lapse rate**: $\Gamma = -\frac{dT}{dz},\qquad \Gamma_d = \frac{g}{c_p} \approx 10\ \text{K km}^{-1}$
> - **Plasma frequency**: $\omega_p = \sqrt{\frac{N_e e^2}{\varepsilon_0 m_e}}$
> - **Coriolis force**: $\mathbf{F}_c = -2m\,\boldsymbol{\Omega}\times\mathbf{v}$
> - **Coriolis frequency and inertial circle radius**: $f = 2\Omega\sin\phi,\qquad R = \frac{v}{f}$

> [!fold]- L11 Exoplanets · 6
> [[PS L11 Equations|Open the L11 page ›]]
> 
> - **Doppler shift**: $\frac{\Delta\lambda}{\lambda} = \frac{\Delta v}{c}$
> - **True velocity from radial velocity**: $v_{\text{true}} = \frac{v_{\text{obs}}}{\sin i}$
> - **Transit depth**: $\frac{\Delta F}{F_0} = \frac{F_0 - F_{\text{transit}}}{F_0} = \left(\frac{R_p}{R_*}\right)^2$
> - **Maximum angle for seeing transits**: $\tan\theta = \frac{R_*}{a}$
> - **Stellar flux at the planet**: $F = \frac{L_*}{4\pi d^2}$
> - **Planet's spectrum from a secondary eclipse**: $F_{\text{planet}} = F_{\text{star+planet}} - F_{\text{star alone}}$

## ⚡ Electricity and Magnetism
> [!fold]- W01 Charge, Coulomb's Law and Electric Field · 15
> [[EM W01 Equations|Open the W01 page ›]]
> 
> - **Coulomb's law**: $F = \frac{1}{4\pi\varepsilon_0}\frac{|q_1 q_2|}{r^2}$
> - **Coulomb constant**: $k = \frac{1}{4\pi\varepsilon_0} = 8.99\times10^9\ \text{N m}^2\text{C}^{-2}$
> - **Charge quantisation**: $q = ne$
> - **Current and charge**: $I = \frac{dq}{dt}$
> - **Electric field definition**: $\mathbf{E} = \frac{\mathbf{F}}{q_0}$
> - **Field of a point charge**: $E = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}$
> - **Dipole moment**: $p = qd$
> - **Dipole field on axis (far away)**: $E = \frac{1}{2\pi\varepsilon_0}\frac{p}{z^3}$
> - **Torque on a dipole**: $\boldsymbol{\tau} = \mathbf{p}\times\mathbf{E}$
> - **Potential energy of a dipole**: $U = -\mathbf{p}\cdot\mathbf{E} = -pE\cos\theta$
> - **Field on the axis of a charged ring**: $E = \frac{1}{4\pi\varepsilon_0}\frac{Qz}{(z^2+R^2)^{3/2}}$
> - **Field on the axis of a charged disk**: $E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)$
> - **Field of an infinite sheet**: $E = \frac{\sigma}{2\varepsilon_0}$
> - **Field of an infinite line of charge**: $E = \frac{\lambda}{2\pi\varepsilon_0 r}$
> - **Acceleration of a charge in a field**: $\mathbf{a} = \frac{q\mathbf{E}}{m}$

> [!fold]- W02 Electric Flux and Gauss's Law · 10
> [[EM W02 Equations|Open the W02 page ›]]
> 
> - **Flux through a flat surface**: $\Phi = \mathbf{E}\cdot\mathbf{A} = EA\cos\theta$
> - **General flux**: $\Phi = \int \mathbf{E}\cdot d\mathbf{a}$
> - **Gauss's law (integral form)**: $\oint \mathbf{E}\cdot d\mathbf{a} = \frac{Q_{\text{enc}}}{\varepsilon_0}$
> - **Gauss's law (differential form)**: $\nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0}$
> - **Field inside a uniformly charged sphere**: $E = \frac{\rho r}{3\varepsilon_0} = \frac{Qr}{4\pi\varepsilon_0 a^3}$
> - **Field outside a spherical distribution**: $E = \frac{Q}{4\pi\varepsilon_0 r^2}$
> - **Field of an infinite line (Gauss)**: $E = \frac{\lambda}{2\pi\varepsilon_0 r}$
> - **Field of an infinite sheet (Gauss)**: $E = \frac{\sigma}{2\varepsilon_0}$
> - **Field just outside a conductor**: $E = \frac{\sigma}{\varepsilon_0}$
> - **Total solid angle**: $\oint d\Omega = 4\pi$

> [!fold]- W03 Electric Potential and Potential Energy · 16
> [[EM W03 Equations|Open the W03 page ›]]
> 
> - **Potential energy of two point charges**: $U = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r}$
> - **Potential of a point charge**: $V = \frac{1}{4\pi\varepsilon_0}\frac{q}{r}$
> - **Energy and potential**: $U = qV,\qquad \Delta U = q\Delta V$
> - **Potential difference from field**: $V(b) - V(a) = -\int_a^b \mathbf{E}\cdot d\mathbf{s}$
> - **Work done by the field**: $W = q\int_a^b \mathbf{E}\cdot d\mathbf{s} = -\Delta U$
> - **Field from potential**: $\mathbf{E} = -\nabla V$
> - **Uniform field between plates**: $E = \frac{\Delta V}{d}$
> - **Potential of several charges**: $V = \frac{1}{4\pi\varepsilon_0}\sum_j \frac{q_j}{r_j}$
> - **Potential of a continuous distribution**: $V = \frac{1}{4\pi\varepsilon_0}\int \frac{\rho\,d\tau}{r}$
> - **Dipole potential**: $V = \frac{1}{4\pi\varepsilon_0}\frac{p\cos\theta}{r^2}$
> - **Energy of a system of point charges**: $U = \frac{1}{4\pi\varepsilon_0}\sum_{i<j}\frac{q_iq_j}{r_{ij}}$
> - **Self-energy of a uniform sphere**: $U = \frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0 a}$
> - **Potential on the axis of a ring**: $V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{\sqrt{x^2+a^2}}$
> - **Potential on the axis of a disk**: $V = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{x^2+a^2}-x\right)$
> - **Gradient in spherical coordinates**: $\nabla V = \frac{\partial V}{\partial r}\hat{r} + \frac{1}{r}\frac{\partial V}{\partial \theta}\hat{\theta} + \frac{1}{r\sin\theta}\frac{\partial V}{\partial \phi}\hat{\phi}$
> - **Gradient in cylindrical coordinates**: $\nabla V = \frac{\partial V}{\partial \rho}\hat{\rho} + \frac{1}{\rho}\frac{\partial V}{\partial \phi}\hat{\phi} + \frac{\partial V}{\partial z}\hat{z}$

> [!fold]- W04 Capacitors · 10
> [[EM W04 Equations|Open the W04 page ›]]
> 
> - **Capacitance definition**: $q = C\,\Delta V$
> - **Parallel-plate capacitance**: $C = \frac{\varepsilon_0 A}{d}$
> - **Field between parallel plates**: $E = \frac{\sigma}{\varepsilon_0} = \frac{q}{\varepsilon_0 A}$
> - **Spherical capacitance**: $C = 4\pi\varepsilon_0\frac{ab}{b-a}$
> - **Isolated sphere capacitance**: $C = 4\pi\varepsilon_0 R$
> - **Cylindrical capacitance**: $C = \frac{2\pi\varepsilon_0 L}{\ln(b/a)}$
> - **Capacitors in series**: $\frac{1}{C_{\text{eq}}} = \sum_i \frac{1}{C_i}$
> - **Capacitors in parallel**: $C_{\text{eq}} = \sum_i C_i$
> - **Energy stored in a capacitor**: $U = \tfrac12 CV^2 = \tfrac12 QV = \frac{Q^2}{2C}$
> - **Electric energy density**: $u = \tfrac12\varepsilon_0E^2$

> [!fold]- W05 Dielectrics, Current, Resistance and Circuits · 18
> [[EM W05 Equations|Open the W05 page ›]]
> 
> - **Polarisation (linear dielectric)**: $\mathbf{P} = \chi\varepsilon_0\mathbf{E}$
> - **Permittivity**: $\varepsilon = \varepsilon_r\varepsilon_0,\qquad \varepsilon_r = 1+\chi$
> - **Capacitance with a dielectric**: $C = \varepsilon_r C_0$
> - **Energy density in a dielectric**: $u = \tfrac12\varepsilon_r\varepsilon_0E^2$
> - **Current**: $I = \frac{dq}{dt}$
> - **Current from drift velocity**: $I = nAv_dq$
> - **Current density**: $\mathbf{J} = nq\mathbf{v}_d,\qquad I = \int\mathbf{J}\cdot d\mathbf{a}$
> - **Continuity equation**: $\nabla\cdot\mathbf{J} = -\frac{\partial\rho}{\partial t}$
> - **Ohm's law**: $V = IR$
> - **Resistance from resistivity**: $R = \rho\frac{L}{A}$
> - **Microscopic Ohm's law**: $\mathbf{J} = \sigma\mathbf{E}$
> - **Resistors in series and parallel**: $R_s = \sum R_i,\qquad \frac{1}{R_p} = \sum\frac{1}{R_i}$
> - **Power dissipated**: $P = IV = I^2R = \frac{V^2}{R}$
> - **Terminal voltage**: $V = \varepsilon - Ir$
> - **Kirchhoff's rules**: $\sum_{\text{loop}}\Delta V = 0,\qquad \sum I_{\text{in}} = \sum I_{\text{out}}$
> - **RC charging**: $q(t) = C\varepsilon\left(1 - e^{-t/RC}\right),\qquad I(t) = \frac{\varepsilon}{R}e^{-t/RC}$
> - **RC discharging**: $q(t) = Q_0 e^{-t/RC}$
> - **Torque and energy of a dipole**: $\boldsymbol\tau = \mathbf{p}\times\mathbf{E},\qquad U = -\mathbf{p}\cdot\mathbf{E}$

> [!fold]- W06 Magnetic Fields and Magnetic Forces · 19
> [[EM W06 Equations|Open the W06 page ›]]
> 
> - **Magnetic force on a charge**: $\mathbf{F}_B = q\mathbf{v}\times\mathbf{B}$
> - **Lorentz force**: $\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$
> - **Radius of circular motion**: $r = \frac{mv}{|q|B}$
> - **Cyclotron period and frequency**: $T = \frac{2\pi m}{|q|B},\qquad \omega = \frac{|q|B}{m}$
> - **Velocity selector**: $v = \frac{E}{B}$
> - **Mass spectrometer**: $\frac{q}{m} = \frac{E}{rBB_0}$
> - **Hall voltage**: $V_H = \frac{IB}{nqt}$
> - **Hall coefficient**: $R_H = \frac{1}{nq}$
> - **Force on a straight wire**: $\mathbf{F} = I\mathbf{L}\times\mathbf{B}$
> - **Force on a general wire**: $\mathbf{F} = I\int d\mathbf{s}\times\mathbf{B}$
> - **Torque on a current loop**: $\boldsymbol\tau = \mathbf{m}\times\mathbf{B},\qquad |\tau| = NIAB\sin\theta$
> - **Magnetic dipole moment**: $\mathbf{m} = NI\mathbf{A}$
> - **Energy of a magnetic dipole**: $U = -\mathbf{m}\cdot\mathbf{B}$
> - **Biot–Savart law**: $d\mathbf{B} = \frac{\mu_0}{4\pi}\frac{I\,d\mathbf{s}\times\hat{\mathbf{r}}}{r^2}$
> - **Finite straight wire**: $B = \frac{\mu_0 I}{4\pi a}(\cos\theta_1-\cos\theta_2)$
> - **Long straight wire**: $B = \frac{\mu_0 I}{2\pi a}$
> - **Field on the axis of a loop**: $B_x = \frac{\mu_0 IR^2}{2(x^2+R^2)^{3/2}}$
> - **Field at the centre of a loop**: $B = \frac{\mu_0 I}{2R}$
> - **Far field of a loop (dipole)**: $B \approx \frac{\mu_0}{4\pi}\frac{2m}{x^3}$

> [!fold]- W07 Magnetic Fields due to Currents and Magnetism in Matter · 11
> [[EM W07 Equations|Open the W07 page ›]]
> 
> - **Force per length between parallel wires**: $\frac{F}{L} = \frac{\mu_0 I_aI_b}{2\pi d}$
> - **Ampère's law**: $\oint\mathbf{B}\cdot d\mathbf{s} = \mu_0 I_{\text{enc}}$
> - **Field outside a long wire (Ampère)**: $B = \frac{\mu_0 I}{2\pi r}$
> - **Field inside a long wire (uniform current)**: $B = \frac{\mu_0 I r}{2\pi R^2}$
> - **Solenoid field**: $B = \mu_0 nI$
> - **Toroid field**: $B = \frac{\mu_0 NI}{2\pi r}$
> - **Infinite current sheet**: $B = \frac{\mu_0 K}{2}$
> - **Field in a magnetic material**: $\mathbf{B} = (1+\chi_m)\mathbf{B}_0 = \mu_r\mathbf{B}_0$
> - **Magnetisation**: $\mathbf{M} = \frac{\sum\boldsymbol\mu}{V}$
> - **Curie's law**: $M = C\frac{B_0}{T}$
> - **Saturation magnetisation**: $M_{\max} = n\mu$

> [!fold]- W08 Electromagnetic Induction · 14
> [[EM W08 Equations|Open the W08 page ›]]
> 
> - **Magnetic flux**: $\Phi_B = \int\mathbf{B}\cdot d\mathbf{a}$
> - **Gauss's law for magnetism**: $\oint\mathbf{B}\cdot d\mathbf{a} = 0,\qquad \nabla\cdot\mathbf{B} = 0$
> - **Stokes' theorem**: $\oint\mathbf{B}\cdot d\mathbf{s} = \int(\nabla\times\mathbf{B})\cdot d\mathbf{a}$
> - **Displacement current**: $I_d = \varepsilon_0\frac{d\Phi_E}{dt}$
> - **Ampère–Maxwell law**: $\oint\mathbf{B}\cdot d\mathbf{s} = \mu_0 I + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}$
> - **Ampère–Maxwell (differential)**: $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}$
> - **Faraday's law**: $\mathcal{E} = \oint\mathbf{E}\cdot d\mathbf{s} = -\frac{d\Phi_B}{dt}$
> - **Faraday's law (differential)**: $\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}$
> - **Flux through a loop near a long wire**: $\Phi_B = \frac{\mu_0 Ib}{2\pi}\ln\left(1+\frac{e}{c}\right)$
> - **Sliding bar EMF**: $\mathcal{E} = Blv$
> - **Rotating bar EMF**: $\mathcal{E} = \tfrac12 B\omega l^2$
> - **Self-induced EMF**: $\mathcal{E}_L = -L\frac{dI}{dt}$
> - **Solenoid inductance**: $L = \frac{\mu_0N^2A}{l}$
> - **Displacement current in a capacitor**: $I_d = C\frac{dV}{dt}$

> [!fold]- W09 RL, LC and AC Circuits · 13
> [[EM W09 Equations|Open the W09 page ›]]
> 
> - **RL rise**: $I(t) = \frac{\varepsilon}{R}\left(1 - e^{-tR/L}\right)$
> - **RL decay**: $I(t) = I_0e^{-tR/L}$
> - **Inductive time constant**: $\tau_L = \frac{L}{R}$
> - **Energy in an inductor**: $U_B = \tfrac12 LI^2$
> - **Magnetic energy density**: $u_B = \frac{B^2}{2\mu_0}$
> - **LC equation**: $L\frac{d^2q}{dt^2} + \frac{q}{C} = 0$
> - **LC angular frequency**: $\omega_0 = \frac{1}{\sqrt{LC}}$
> - **LC total energy**: $U = \frac{Q^2}{2C} = \tfrac12 LI_{\max}^2$
> - **Damped RLC charge**: $q(t) = Qe^{-Rt/2L}\cos(\omega't+\phi)$
> - **Damped frequency**: $\omega' = \sqrt{\omega_0^2 - \left(\frac{R}{2L}\right)^2}$
> - **Capacitive reactance**: $X_C = \frac{1}{\omega_dC}$
> - **Inductive reactance**: $X_L = \omega_dL$
> - **Transformer ratio**: $\frac{V_s}{V_p} = \frac{N_s}{N_p},\qquad \frac{I_s}{I_p} = \frac{N_p}{N_s}$

> [!fold]- W10 RLC Circuits and Maxwell's Equations · 12
> [[EM W10 Equations|Open the W10 page ›]]
> 
> - **Impedance of a series RLC circuit**: $Z = \sqrt{R^2 + (X_L - X_C)^2}$
> - **Current amplitude**: $I = \frac{\varepsilon_m}{Z}$
> - **Phase constant**: $\tan\phi = \frac{X_L - X_C}{R}$
> - **Resonant frequency**: $\omega_0 = \frac{1}{\sqrt{LC}}$
> - **Quality factor**: $Q = \frac{\omega_0L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$
> - **rms values**: $I_{\text{rms}} = \frac{I}{\sqrt2},\qquad V_{\text{rms}} = \frac{V}{\sqrt2}$
> - **Average power**: $P_{\text{avg}} = I_{\text{rms}}^2R = \varepsilon_{\text{rms}}I_{\text{rms}}\cos\phi$
> - **Average power vs frequency**: $P_{\text{avg}} = \frac{\varepsilon_{\text{rms}}^2R}{Z^2}$
> - **Wave equation for E**: $\nabla^2\mathbf{E} = \mu_0\varepsilon_0\frac{\partial^2\mathbf{E}}{\partial t^2}$
> - **Speed of light**: $c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}$
> - **Field ratio in an EM wave**: $E = cB$
> - **Impedance of a parallel RLC circuit**: $\frac{1}{|Z_P|} = \sqrt{\frac{1}{R^2} + \left(\frac{1}{\omega L} - \omega C\right)^2},\qquad |Z_P| = \frac{\omega R}{\sqrt{\omega^2 + (CR)^2(\omega^2 - \omega_0^2)^2}}$

## ⚛️ Quantum Physics
> [!fold]- S01 Recap of Key Concepts · 8
> [[QP S01 Equations|Open the S01 page ›]]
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
> [[QP S02 Equations|Open the S02 page ›]]
> 
> - **TDSE**: $i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi$
> - **TISE**: $-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\psi = E\psi$
> - **Time evolution of a stationary state**: $\Psi(x,t) = \psi(x)e^{-iEt/\hbar}$
> - **Wave number in constant potential**: $k = \frac{\sqrt{2m(E - V_0)}}{\hbar}$
> - **General solution, V = V₀ < E**: $\psi = Ae^{ikx} + Be^{-ikx} = C\cos kx + D\sin kx$
> - **Free particle dispersion**: $\hbar\omega = \frac{\hbar^2k^2}{2m}$

> [!fold]- S03 Postulates of QM (Part I) · 9
> [[QP S03 Equations|Open the S03 page ›]]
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
> [[QP S04 Equations|Open the S04 page ›]]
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
> [[QP S05 Equations|Open the S05 page ›]]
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
> [[QP S06 Equations|Open the S06 page ›]]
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
> [[QP S07 Equations|Open the S07 page ›]]
> 
> - **z angular momentum in polars**: $\hat L_z = -i\hbar\frac{\partial}{\partial\phi}$
> - **Component commutator**: $[\hat L_x, \hat L_y] = i\hbar\hat L_z$
> - **L² commutes with components**: $[\hat L^2, \hat L_i] = 0$
> - **L² eigenvalues**: $\hat L^2Y_l^m = l(l+1)\hbar^2Y_l^m$
> - **$L_{z}$ eigenvalues**: $\hat L_zY_l^m = m\hbar Y_l^m,\quad |m|\le l$
> - **Vector model angle**: $\cos\alpha = \frac{m}{\sqrt{l(l+1)}}$
> - **Transverse part**: $\langle L_x^2 + L_y^2\rangle = [l(l+1) - m^2]\hbar^2$

> [!fold]- S08 3D Potentials and the Hydrogen Atom · 10
> [[QP S08 Equations|Open the S08 page ›]]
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
> [[QP S09 Equations|Open the S09 page ›]]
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

## ∑ Mathematical Methods III
> [!fold]- W01 PDEs and Separation of Variables · 8
> [[MM3 W01 Equations|Open the W01 page ›]]
> 
> - **Cartesian Laplacian**: $\nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}$
> - **Wave equation (1D)**: $\frac{\partial^2u}{\partial x^2} = \frac{1}{c^2}\frac{\partial^2u}{\partial t^2}$
> - **Fixed string normal modes**: $u_n = \sin\frac{n\pi x}{L}\left(C_n\cos\frac{n\pi ct}{L} + D_n\sin\frac{n\pi ct}{L}\right)$
> - **Heat equation separated solution**: $T = (A\cos\lambda x + B\sin\lambda x)e^{-\lambda^2t}$
> - **Plane polar Laplace solution**: $F = \sum_n(A_nr^n + B_nr^{-n})(C_n\cos n\theta + D_n\sin n\theta)$
> - **Axisymmetric spherical Laplace solution**: $V = \sum_l\left(A_lr^l + \frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)$
> - **Parallel plate potential**: $V = \frac{V_0z}{L}$
> - **3D diffusion general solution**: $f(\mathbf r, t) = \sum_{\mathbf k}a(\mathbf k)e^{i\mathbf k\cdot\mathbf r - \kappa t},\quad \alpha\kappa = |\mathbf k|^2$

> [!fold]- W02 Series Solutions: Frobenius' Method · 5
> [[MM3 W02 Equations|Open the W02 page ›]]
> 
> - **Frobenius ansatz**: $y = \sum_{j=0}^{\infty}a_jx^{j+k}$
> - **Indicial equation (general)**: $k(k-1) + p_0k + q_0 = 0$
> - **Ratio test**: $S = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}x\right| < 1$
> - **Recurrence for y'' − y' − 2y = 0**: $a_{j+2} = \frac{a_{j+1}}{j+2} + \frac{2a_j}{(j+1)(j+2)}$
> - **Recurrence for y'' − xy' − y = 0**: $a_{n+2} = \frac{a_n}{n+2}$

> [!fold]- W03 Series Solutions: Singular Points, Fuchs and Hermite · 6
> [[MM3 W03 Equations|Open the W03 page ›]]
> 
> - **Regular singular test**: $(x - x_0)p(x),\ (x - x_0)^2q(x)\ \text{analytic at } x_0$
> - **Hermite equation**: $y'' - 2xy' + 2\nu y = 0$
> - **Hermite recurrence**: $a_{n+2} = \frac{2(n - \nu)}{(n+1)(n+2)}a_n$
> - **Hermite polynomials**: $H_0 = 1,\ H_1 = 2x,\ H_2 = 4x^2 - 2,\ H_3 = 8x^3 - 12x$
> - **Reduction of order**: $y_2 = y_1u(x)$
> - **Laguerre termination (hydrogen)**: $E_N = -\frac{1}{2(N+1)^2}\ \text{(atomic units)}$

> [!fold]- W04 Legendre Polynomials · 10
> [[MM3 W04 Equations|Open the W04 page ›]]
> 
> - **Legendre equation**: $(1 - x^2)y'' - 2xy' + l(l+1)y = 0$
> - **Legendre recurrence (series)**: $a_{n+2} = \frac{(n - l)(n + l + 1)}{(n+1)(n+2)}a_n$
> - **First Legendre polynomials**: $P_0 = 1,\ P_1 = x,\ P_2 = \tfrac12(3x^2 - 1),\ P_3 = \tfrac12(5x^3 - 3x)$
> - **Rodrigues' formula**: $P_l = \frac{1}{2^ll!}\frac{d^l}{dx^l}(x^2 - 1)^l$
> - **Generating function**: $(1 - 2xt + t^2)^{-1/2} = \sum_lP_l(x)t^l$
> - **Bonnet recurrence**: $(2l + 1)xP_l = (l + 1)P_{l+1} + lP_{l-1}$
> - **Derivative recurrence**: $(2l + 1)P_l = P'_{l+1} - P'_{l-1}$
> - **Orthonormality**: $\int_{-1}^{1}P_lP_m\,dx = \frac{2}{2l + 1}\delta_{lm}$
> - **Legendre coefficients**: $a_l = \frac{2l + 1}{2}\int_{-1}^{1}f(x)P_l(x)\,dx$
> - **Axisymmetric Laplace solution**: $V = \sum_l\left(C_lr^l + \frac{D_l}{r^{l+1}}\right)P_l(\cos\theta)$

> [!fold]- W05 Fourier Series · 7
> [[MM3 W05 Equations|Open the W05 page ›]]
> 
> - **Fourier series (period 2π)**: $f = \tfrac12a_0 + \sum_n(a_n\cos nx + b_n\sin nx)$
> - **Cosine coefficient**: $a_n = \frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx$
> - **Sine coefficient**: $b_n = \frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx$
> - **Period 2L series**: $f = \tfrac12a_0 + \sum_n\left(a_n\cos\frac{n\pi x}{L} + b_n\sin\frac{n\pi x}{L}\right)$
> - **Complex coefficients**: $c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}\,dx$
> - **Parseval (series)**: $\frac{1}{2\pi}\int_{-\pi}^{\pi}f^2\,dx = \frac{a_0^2}{4} + \frac12\sum(a_n^2 + b_n^2)$
> - **Orthogonality**: $\int_{-\pi}^{\pi}\cos mx\cos nx\,dx = \pi\delta_{mn}$

> [!fold]- W06 Fourier Transforms · 10
> [[MM3 W06 Equations|Open the W06 page ›]]
> 
> - **Fourier transform**: $g(k) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}f(x)e^{-ikx}\,dx$
> - **Inverse transform**: $f(x) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}g(k)e^{ikx}\,dk$
> - **Delta function representation**: $\delta(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty}e^{ikx}\,dk$
> - **Top hat transform**: $\tilde f(k) = \frac{a}{\sqrt{2\pi}}\,\text{sinc}\frac{ka}{2}$
> - **Exponential transform**: $\mathcal F[e^{-|t|}] = \sqrt{\frac2\pi}\frac{1}{1 + \omega^2}$
> - **Shift theorem**: $\mathcal F[f(x - a)] = e^{-ika}g(k)$
> - **Derivative rule**: $\mathcal F[f'] = ik\,g(k)$
> - **Parseval (transforms)**: $\int|f|^2\,dx = \int|g|^2\,dk$
> - **Convolution**: $(f*h)(x) = \int f(u)h(x - u)\,du$
> - **Convolution theorem**: $\mathcal F[f * h] = \sqrt{2\pi}\,\tilde f\,\tilde h$

> [!fold]- W07 Calculus of Variations and Lagrangian Mechanics · 9
> [[MM3 W07 Equations|Open the W07 page ›]]
> 
> - **Functional**: $J[y] = \int_a^b f(y, y', x)\,dx$
> - **Euler–Lagrange equation**: $\frac{\partial f}{\partial y} - \frac{d}{dx}\frac{\partial f}{\partial y'} = 0$
> - **Beltrami identity**: $f - y'\frac{\partial f}{\partial y'} = C$
> - **Arc length element**: $ds = \sqrt{1 + y'^2}\,dx$
> - **Catenary**: $y = c\cosh\frac{x - x_0}{c}$
> - **Action**: $S = \int_{t_1}^{t_2}L\,dt$
> - **Lagrangian**: $L = T - V$
> - **Lagrange's equations**: $\frac{d}{dt}\frac{\partial L}{\partial\dot q_i} = \frac{\partial L}{\partial q_i}$
> - **Pendulum equation**: $\ddot\theta = -\frac{g}{l}\sin\theta$

> [!fold]- W08 Lagrangian and Hamiltonian Mechanics · 9
> [[MM3 W08 Equations|Open the W08 page ›]]
> 
> - **Canonical momentum**: $p_i = \frac{\partial L}{\partial\dot q_i}$
> - **Hamiltonian**: $H = \sum_i p_i\dot q_i - L$
> - **Hamiltonian = energy**: $H = T + V$
> - **Hamilton's equations**: $\dot q_i = \frac{\partial H}{\partial p_i},\qquad \dot p_i = -\frac{\partial H}{\partial q_i}$
> - **Time dependence**: $\frac{\partial H}{\partial t} = -\frac{\partial L}{\partial t}$
> - **Rate of change of G**: $\frac{dG}{dt} = \frac{\partial G}{\partial t} + \{G, H\}$
> - **Poisson bracket**: $\{F, G\} = \sum_i\left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)$
> - **SHO Hamiltonian**: $H = \frac{p^2}{2m} + \tfrac12kx^2$
> - **Pendulum Hamiltonian**: $H = \frac{p_\theta^2}{2ml^2} + mgl(1 - \cos\theta)$

> [!fold]- W09 Special Relativity I: Lorentz Transformation · 20
> [[MM3 W09 Equations|Open the W09 page ›]]
> 
> - **Galilean transformation**: $t' = t,\quad x' = x,\quad y' = y,\quad z' = z - vt$
> - **Lorentz factor**: $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} = \frac{1}{\sqrt{1 - \beta^2}}$
> - **Lorentz transformation (boost along z)**: $ct' = \gamma(ct - \beta z),\qquad z' = \gamma(z - \beta ct),\qquad x' = x,\qquad y' = y$
> - **Lorentz transformation of time**: $t' = \gamma\left(t - \frac{vz}{c^2}\right)$
> - **Inverse Lorentz transformation**: $ct = \gamma(ct' + \beta z'),\qquad z = \gamma(z' + \beta ct')$
> - **Lorentz matrix (boost along z)**: $\Lambda = \begin{pmatrix} \gamma & 0 & 0 & -\gamma\beta \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -\gamma\beta & 0 & 0 & \gamma \end{pmatrix}$
> - **Metric**: $G = \mathrm{diag}(1, -1, -1, -1)$
> - **Four-vector scalar product**: $V\cdot W = V^{T}GW = V_0W_0 - V_1W_1 - V_2W_2 - V_3W_3$
> - **Length contraction**: $L = \frac{L_0}{\gamma} = L_0\sqrt{1 - v^2/c^2}$
> - **Tilted moving stick**: $L = L_0\left[1 - \frac{v^2}{c^2}\cos^2\theta_0\right]^{1/2},\qquad \tan\theta = \gamma\tan\theta_0$
> - **Time dilation**: $\Delta t = \gamma\,\Delta t_0$
> - **Spacetime interval**: $q^2 = (c\Delta t)^2 - \Delta x^2 - \Delta y^2 - \Delta z^2$
> - **Simultaneity**: $\Delta t' = -\frac{\gamma v\,\Delta z}{c^2}\quad(\Delta t = 0)$
> - **Velocity addition (along the boost)**: $u_z = \frac{u'_z + v}{1 + u'_zv/c^2}$
> - **Velocity transformation (along the boost)**: $u'_z = \frac{u_z - v}{1 - u_zv/c^2}$
> - **Velocity transformation (perpendicular)**: $u'_x = \frac{u_x}{\gamma(1 - u_zv/c^2)}$
> - **Doppler shift of frequency (receding)**: $f = f_0\sqrt{\frac{1 - v/c}{1 + v/c}}$
> - **Doppler shift of wavelength (receding)**: $\lambda = \lambda_0\sqrt{\frac{1 + v/c}{1 - v/c}}$
> - **Transverse Doppler shift**: $f = \frac{f_0}{\gamma}$
> - **Decay law with time dilation**: $N = N_0\,e^{-t/(\gamma\tau_0)}$

> [!fold]- W10 Special Relativity II: Energy and Momentum · 17
> [[MM3 W10 Equations|Open the W10 page ›]]
> 
> - **Relativistic momentum**: $\mathbf p = \gamma m\mathbf u$
> - **Total energy**: $E = \gamma mc^2$
> - **Rest energy**: $E_0 = mc^2$
> - **Relativistic kinetic energy**: $K = (\gamma - 1)mc^2$
> - **Energy–momentum relation**: $E^2 = p^2c^2 + m^2c^4$
> - **Speed from energy and momentum**: $\beta = \frac vc = \frac{pc}{E}$
> - **Lorentz factor from energy**: $\gamma = \frac{E}{mc^2}$
> - **Derivative used for kinetic energy**: $\frac{d(\gamma v)}{dt} = \gamma^3\frac{dv}{dt}$
> - **Four-momentum**: $p = \left(\frac Ec,\ p_x,\ p_y,\ p_z\right)$
> - **Magnitude of four-momentum**: $p\cdot p = \frac{E^2}{c^2} - |\mathbf p|^2 = m^2c^2$
> - **Boost of four-momentum (along z)**: $\frac{E'}{c} = \gamma\left(\frac Ec - \beta p_z\right),\qquad p'_z = \gamma\left(p_z - \beta\frac Ec\right)$
> - **Invariant mass of a system**: $M^2c^2 = \left(\sum_i \frac{E_i}{c}\right)^2 - \left|\sum_i \mathbf p_i\right|^2$
> - **Massless particle**: $E = |\mathbf p|c$
> - **Photon energy and momentum**: $E = hf = \frac{hc}{\lambda},\qquad |\mathbf p| = \frac h\lambda$
> - **Energy released from a mass change**: $E = \Delta m\,c^2$
> - **Headlight effect**: $\tan\theta = \frac{1}{\gamma\beta} = \sqrt{\frac{c^2}{v^2} - 1}$
> - **Mass in GeV units**: $m^2 = E^2 - |\mathbf p|^2$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
