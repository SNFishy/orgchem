---
cssclasses: ["oc-site", "oc-book", "oc-wide"]
tags: ["phys/EM", "phys/lookup"]
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] [[Modules|Modules]] [[Specification|Spec]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["EM Home", "⚡ E&M"], [null, "Look Up"]]})
```
> [!subnav]
> [[EM Home|Overview]] [[EM Specification|Spec]] [[EM Trainers|Trainers]] [[EM Sheets|Sheets]] [[EM Past Papers|Past Papers]] [[EM 3D Models|3D]] **Look Up** [[EM Files|Files]]

# ⚡ Electricity and Magnetism: formula sheet

> [!lede]
> Every equation in the module (138), then every definition (145) and derivation (48), week by week.

> [!tip] Tap a row to open it
> Everything is folded so the page stays short. Use **Search** (top bar) to find one thing fast.

## 🧮 Equations
> [!fold]- W01 Charge, Coulomb's Law and Electric Field · 15
> [[EM W01 Equations|Open the W01 equations page ›]]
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
> [[EM W02 Equations|Open the W02 equations page ›]]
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
> [[EM W03 Equations|Open the W03 equations page ›]]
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
> [[EM W04 Equations|Open the W04 equations page ›]]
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
> [[EM W05 Equations|Open the W05 equations page ›]]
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
> [[EM W06 Equations|Open the W06 equations page ›]]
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
> [[EM W07 Equations|Open the W07 equations page ›]]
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
> [[EM W08 Equations|Open the W08 equations page ›]]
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
> [[EM W09 Equations|Open the W09 equations page ›]]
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
> [[EM W10 Equations|Open the W10 equations page ›]]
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

## 🔤 Definitions
> [!fold]- W01 Charge, Coulomb's Law and Electric Field · 17
> [[EM W01 Definitions|Open the W01 definitions page ›]]
> 
> - **Electric charge**: A property of matter that causes electric forces; it comes in positive and negative forms, is measured in coulombs, and is conserved.
> - **Charge quantisation**: Every observed free charge is a whole-number multiple of the elementary charge e = 1.602 × 10⁻¹⁹ C.
> - **Charge conservation**: The net charge of an isolated system stays constant; charge can be moved but not created or destroyed.
> - **Conductor**: A material in which charges (usually electrons) move freely.
> - **Insulator**: A material in which charges cannot move freely.
> - **Coulomb's law**: The force between two point charges is proportional to the product of the charges and inversely proportional to the square of their separation, acting along the line joining them.
> - **Superposition principle**: The net force (or field) from several charges is the vector sum of the forces (or fields) from each charge individually.
> - **Electric field**: The electric force per unit positive test charge at a point, E = F/q₀, measured in N C⁻¹ or V m⁻¹.
> - **Electric field lines**: Lines drawn tangent to the electric field, starting on positive and ending on negative charges, with spacing showing field strength.
> - **Electric dipole**: A pair of equal and opposite charges separated by a small distance.
> - **Electric dipole moment**: The vector p = qd pointing from the negative to the positive charge of a dipole.
> - **Linear charge density**: Charge per unit length, λ = dq/dl.
> - **Surface charge density**: Charge per unit area, σ = dq/dA.
> - **Volume charge density**: Charge per unit volume, ρ = dq/dV.
> - **Test charge**: A small positive charge used to probe a field without disturbing the charges producing it.
> - **Shell theorem (electrostatics)**: A uniformly charged spherical shell acts on outside charges as if all its charge were at the centre, and exerts no force on charges inside it.
> - **Permittivity of free space**: The constant ε₀ = 8.85 × 10⁻¹² F m⁻¹ that sets the strength of the electric force in vacuum, with k = 1/4πε₀.

> [!fold]- W02 Electric Flux and Gauss's Law · 11
> [[EM W02 Definitions|Open the W02 definitions page ›]]
> 
> - **Electric flux**: The amount of electric field passing through a surface, Φ = ∫E·da, proportional to the number of field lines crossing it.
> - **Area vector**: A vector da = n̂ da with magnitude equal to a small area and direction along the outward normal to the surface.
> - **Gauss's law**: The net electric flux through any closed surface equals the total charge enclosed divided by ε₀.
> - **Gaussian surface**: An imaginary closed surface chosen to exploit the symmetry of a charge distribution when applying Gauss's law.
> - **Enclosed charge**: The net charge inside a closed Gaussian surface; charges outside contribute no net flux.
> - **Solid angle**: The 3D analogue of angle, dΩ = dA/r²; a full sphere subtends 4π steradians.
> - **Divergence**: The net outward flux of a vector field per unit volume at a point, ∇·E; positive at sources and negative at sinks.
> - **Faraday cage**: A conducting enclosure inside which the electric field is zero, shielding its contents from external fields.
> - **Electrostatic equilibrium**: The state of a conductor when charges have stopped moving, so E = 0 inside and all net charge lies on the surface.
> - **Triboelectric effect**: Charging of materials by friction or contact, as used to charge the belt of a Van de Graaff generator.
> - **Pillbox**: A short cylindrical Gaussian surface straddling a charged surface, used to find fields from planes and conductor surfaces.

> [!fold]- W03 Electric Potential and Potential Energy · 13
> [[EM W03 Definitions|Open the W03 definitions page ›]]
> 
> - **Electric potential energy**: The energy a charge has because of its position relative to other charges; the work needed to assemble the configuration from infinity.
> - **Electric potential**: The electric potential energy per unit charge at a point, V = U/q, measured in volts (J C⁻¹).
> - **Potential difference**: The change in potential energy per coulomb between two points, ΔV = −∫E·ds.
> - **Volt**: The unit of potential: one joule per coulomb.
> - **Electron-volt**: The energy gained by one elementary charge moving through a potential difference of 1 V: 1.602 × 10⁻¹⁹ J.
> - **Conservative force**: A force whose work depends only on the start and end points, not the path, so a potential energy can be defined; the electrostatic force is conservative.
> - **Equipotential surface**: A surface on which the potential is the same everywhere; the electric field is perpendicular to it.
> - **Gradient**: The vector ∇V giving the direction and rate of fastest increase of a scalar field; E = −∇V.
> - **Permanent dipole**: A molecule with a dipole moment even with no applied field, because one atom pulls electrons more strongly (e.g. water).
> - **Induced dipole**: A dipole created in an atom or molecule by an external field pushing its electrons to one side.
> - **Polarisability**: A measure of how easily an applied field induces a dipole in an atom or molecule.
> - **Superposition of potentials**: The total potential from several charges is the algebraic (scalar) sum of their individual potentials.
> - **Binomial expansion**: (1 + x)ⁿ ≈ 1 + nx + … for |x| ≪ 1, used to simplify expressions at large distances.

> [!fold]- W04 Capacitors · 11
> [[EM W04 Definitions|Open the W04 definitions page ›]]
> 
> - **Capacitor**: A device of two conductors carrying equal and opposite charges, used to store charge and energy in an electric field.
> - **Capacitance**: The charge stored on one plate per unit potential difference, C = q/ΔV; it depends only on geometry and the material between the plates.
> - **Farad**: The unit of capacitance: one coulomb per volt.
> - **Parallel-plate capacitor**: Two flat conducting plates of area A separated by a small gap d, with capacitance ε₀A/d.
> - **Spherical capacitor**: Two concentric conducting spheres of radii a and b, with capacitance 4πε₀ab/(b − a).
> - **Cylindrical capacitor**: Two coaxial conducting cylinders of radii a and b and length L, with capacitance 2πε₀L/ln(b/a).
> - **Capacitors in series**: Capacitors connected end to end so they carry the same charge; reciprocals of capacitance add.
> - **Capacitors in parallel**: Capacitors connected across the same potential difference; capacitances add.
> - **Equivalent capacitance**: The single capacitance that would store the same charge at the same voltage as a combination.
> - **Energy density (electric)**: The energy stored per unit volume in an electric field, u = ½ε₀E².
> - **Fringing**: The bending of field lines at the edges of a finite capacitor, usually ignored.

> [!fold]- W05 Dielectrics, Current, Resistance and Circuits · 23
> [[EM W05 Definitions|Open the W05 definitions page ›]]
> 
> - **Polar molecule**: A molecule with a permanent electric dipole moment, because one atom pulls electrons more strongly.
> - **Non-polar molecule**: A molecule with no permanent dipole, such as a symmetric diatomic (H₂, O₂) or a single atom (He).
> - **Dielectric**: An insulating material placed in an electric field that becomes polarised but has no free charges.
> - **Polarisation**: The electric dipole moment per unit volume of a material.
> - **Electric susceptibility**: The constant χ in P = χε₀E, measuring how easily a material polarises.
> - **Relative permittivity**: $\varepsilon _{r}$ = ε/ε₀ = 1 + χ: the factor by which a material reduces fields and increases capacitance.
> - **Permittivity**: ε = $\varepsilon _{r}$ε₀: a measure of how a medium responds to and reduces an electric field.
> - **Electric current**: The rate of flow of charge, I = dq/dt, measured in amperes.
> - **Drift velocity**: The small average velocity of charge carriers along a conductor due to an applied field.
> - **Current density**: A vector J = $nqv_{d}$ equal to the current per unit area perpendicular to the flow.
> - **Continuity equation**: ∇·J = −∂ρ/∂t, expressing local conservation of charge.
> - **Resistance**: The ratio of potential difference to current, R = V/I, measured in ohms.
> - **Ohm's law**: For an ohmic conductor the current is proportional to the potential difference, V = IR (or J = σE).
> - **Resistivity**: A material property ρ such that R = ρL/A, measured in Ω m.
> - **Conductivity**: The reciprocal of resistivity, σ = 1/ρ.
> - **Conductance**: The reciprocal of resistance, G = 1/R.
> - **Electrical power**: The rate of energy transfer, P = IV = I²R = V²/R.
> - **EMF**: The work done per unit charge by a source in moving charge around a circuit against the electric field.
> - **Internal resistance**: The resistance inside a real source, causing the terminal voltage to differ from the emf when current flows.
> - **Kirchhoff's loop rule**: The sum of potential changes around any closed loop is zero; a statement of energy conservation.
> - **Kirchhoff's junction rule**: The total current entering a junction equals the total current leaving it; a statement of charge conservation.
> - **Time constant (RC)**: τ = RC, the time for a charging capacitor's current to fall to 1/e of its initial value.
> - **Alternating current**: Current that periodically reverses direction; used for power distribution because transformers step its voltage easily.

> [!fold]- W06 Magnetic Fields and Magnetic Forces · 17
> [[EM W06 Definitions|Open the W06 definitions page ›]]
> 
> - **Magnetic field**: A vector field B, produced by moving charges, that exerts a force qv × B on moving charges; measured in tesla.
> - **Tesla**: The unit of magnetic field: 1 T = 1 N A⁻¹ m⁻¹.
> - **Magnetic force on a charge**: The force F = qv × B, perpendicular to both v and B, which changes a charge's direction but not its speed.
> - **Lorentz force**: The total electromagnetic force on a charge, F = q(E + v × B).
> - **Cyclotron frequency**: The angular frequency ω = |q|B/m of a charged particle circling in a uniform magnetic field, independent of its speed.
> - **Gyroradius**: The radius r = mv⊥/|q|B of a charged particle's circular motion in a magnetic field.
> - **Helical motion**: The spiral path of a charged particle whose velocity has components both perpendicular and parallel to B.
> - **Velocity selector**: Crossed E and B fields that let through undeflected only particles with speed v = E/B.
> - **Mass spectrometer**: A device that uses a velocity selector followed by a magnetic field to measure a particle's charge-to-mass ratio from its radius of curvature.
> - **Hall effect**: The appearance of a transverse voltage across a current-carrying conductor in a magnetic field, as carriers are pushed to one side.
> - **Hall coefficient**: $R_{H}$ = 1/nq, which relates the Hall voltage to current, field and thickness; its sign shows the carriers' sign.
> - **Magnetic dipole moment**: For a current loop, m = NIA n̂, with n̂ given by the right-hand grip rule; it measures the loop's tendency to align with B.
> - **Biot–Savart law**: The magnetic field from a current element: dB = (μ₀/4π) I ds × r̂/r².
> - **Permeability of free space**: The constant μ₀ = 4π × 10⁻⁷ H m⁻¹ that sets the strength of magnetic fields produced by currents in vacuum.
> - **Magnetic monopole**: A hypothetical isolated north or south pole; none has ever been observed, so magnetic field lines form closed loops.
> - **Right-hand rule (force)**: With the first finger along v (or I), second finger along B, the thumb gives the force on a positive charge.
> - **Aurora**: Light emitted by atmospheric atoms excited by charged particles that have spiralled along a planet's magnetic field lines towards the poles.

> [!fold]- W07 Magnetic Fields due to Currents and Magnetism in Matter · 17
> [[EM W07 Definitions|Open the W07 definitions page ›]]
> 
> - **Ampère's law**: The line integral of B around any closed loop equals μ₀ times the net current passing through the loop: ∮B·ds = $\mu ₀I_{\text{enc}}$.
> - **Amperian loop**: An imaginary closed path chosen to exploit symmetry when applying Ampère's law.
> - **Solenoid**: A long, tightly wound helical coil that produces a strong, nearly uniform field μ₀nI inside and almost none outside.
> - **Toroid**: A solenoid bent into a ring, whose field μ₀NI/2πr is confined inside the windings.
> - **Surface current density**: The current per unit width K (A m⁻¹) flowing in a sheet.
> - **Magnetic susceptibility**: The dimensionless constant $\chi _{m}$ relating the induced field to the applied field, $B_{m}$ = $\chi _{m}$B₀.
> - **Relative permeability**: $\mu _{r}$ = 1 + $\chi _{m}$: the factor by which a material multiplies the applied magnetic field.
> - **Magnetisation**: The magnetic dipole moment per unit volume of a material, M = Σμ/V.
> - **Diamagnetism**: A weak response in which induced atomic dipoles oppose the applied field ($\chi _{m}$ < 0); present in all materials.
> - **Paramagnetism**: A weak response in which permanent atomic dipoles partly align with the applied field (0 < $\chi _{m}$ ≪ 1), opposed by thermal motion.
> - **Ferromagnetism**: A strong response in which atomic dipoles align together in domains, giving $\chi _{m}$ ≫ 1 and possible permanent magnetisation.
> - **Magnetic domain**: A region of a ferromagnet in which all the atomic dipoles point the same way.
> - **Curie's law**: For a paramagnet in a weak field, the magnetisation is M = CB₀/T: proportional to the field and inversely proportional to temperature.
> - **Curie temperature**: The temperature above which a ferromagnet loses its domains and becomes paramagnetic.
> - **Hard ferromagnet**: A ferromagnet that keeps its magnetisation when the applied field is removed; used for permanent magnets.
> - **Soft ferromagnet**: A ferromagnet that loses its magnetisation easily when the field is removed; used for transformer cores.
> - **Meissner effect**: The expulsion of magnetic field from a superconductor, which behaves as a perfect diamagnet ($\chi _{m}$ = −1).

> [!fold]- W08 Electromagnetic Induction · 14
> [[EM W08 Definitions|Open the W08 definitions page ›]]
> 
> - **Magnetic flux**: The amount of magnetic field passing through a surface, $\Phi _{B}$ = ∫B·da, measured in webers.
> - **Weber**: The unit of magnetic flux: 1 Wb = 1 T m².
> - **Gauss's law for magnetism**: The net magnetic flux through any closed surface is zero (∇·B = 0), so there are no magnetic monopoles.
> - **Stokes' theorem**: The line integral of a vector field round a closed path equals the flux of its curl through any surface bounded by the path.
> - **Displacement current**: The term ε₀ $d\Phi _{E}$/dt, which acts like a current in producing magnetic fields wherever the electric flux changes (e.g. between capacitor plates).
> - **Ampère–Maxwell law**: ∮B·ds = μ₀I + μ₀ε₀ $d\Phi _{E}$/dt: magnetic fields are produced by conduction currents and by changing electric fields.
> - **Faraday's law of induction**: The EMF induced around a closed loop equals minus the rate of change of magnetic flux through it: ε = −$d\Phi _{B}$/dt.
> - **Lenz's law**: An induced current flows in the direction whose magnetic field opposes the change in flux that caused it.
> - **Induced electric field**: A non-conservative electric field created by a changing magnetic field, with ∮E·ds ≠ 0.
> - **Motional EMF**: The EMF induced in a conductor moving through a magnetic field, e.g. ε = Blv for a bar sliding on rails.
> - **Self-inductance**: The property of a circuit by which a changing current induces a back EMF in the circuit itself, ε = −L dI/dt.
> - **Henry**: The unit of inductance: 1 H = 1 V s A⁻¹.
> - **Back EMF**: The EMF induced in a coil by its own changing current, opposing that change.
> - **Thomson's ring (ring launcher)**: An aluminium ring that jumps off a coil when the current is switched on, because the induced current's field opposes the coil's.

> [!fold]- W09 RL, LC and AC Circuits · 12
> [[EM W09 Definitions|Open the W09 definitions page ›]]
> 
> - **Inductor**: A circuit element (usually a coil) that opposes changes in current by producing a back EMF −L dI/dt.
> - **Inductive time constant**: $\tau _{L}$ = L/R: the time for the current in an RL circuit to reach 63 % of its final value (or fall to 37 %).
> - **Magnetic energy density**: The energy stored per unit volume in a magnetic field, $u_{B}$ = B²/2μ₀.
> - **LC oscillation**: The oscillation of charge and current in a circuit with only an inductor and capacitor, at ω₀ = 1/√(LC), as energy swaps between electric and magnetic forms.
> - **Natural (resonant) angular frequency**: ω₀ = 1/√(LC): the angular frequency at which an LC circuit oscillates freely.
> - **Damped oscillation**: An oscillation whose amplitude decays because energy is lost, e.g. as heat in the resistor of an RLC circuit.
> - **Reactance**: The effective opposition of a capacitor ($X_{C}$ = 1/ωC) or inductor ($X_{L}$ = ωL) to alternating current, measured in ohms.
> - **Capacitive reactance**: $X_{C}$ = 1/(ωC); in a capacitor the current leads the voltage by 90°.
> - **Inductive reactance**: $X_{L}$ = ωL; in an inductor the current lags the voltage by 90°.
> - **Phasor**: A rotating vector whose projection on an axis gives the instantaneous value of an oscillating quantity.
> - **Transformer**: Two coils linked by a common changing magnetic flux, which changes AC voltage in the ratio of their numbers of turns.
> - **Step-up transformer**: A transformer with more secondary than primary turns, raising the voltage and lowering the current.

> [!fold]- W10 RLC Circuits and Maxwell's Equations · 10
> [[EM W10 Definitions|Open the W10 definitions page ›]]
> 
> - **Impedance**: The total effective opposition of an AC circuit to current, Z = √(R² + ($X_{L}$ − $X_{C}$)²), measured in ohms.
> - **Phase constant**: The angle φ by which the current lags the driving EMF, with tan φ = ($X_{L}$ − $X_{C}$)/R.
> - **Resonance (RLC)**: The condition $X_{L}$ = $X_{C}$, at ω = 1/√(LC), where the impedance is a minimum (Z = R) and the current a maximum.
> - **Quality factor**: Q = ω₀L/R: a measure of how sharp a resonance is, equal to 2π times the stored energy divided by the energy lost per cycle.
> - **rms value**: The root-mean-square of an oscillating quantity; for a sinusoid it is the amplitude divided by √2.
> - **Power factor**: cos φ in $P_{\text{avg}}$ = $\varepsilon _{\text{rms}}$ $I_{\text{rms}}$ cos φ; equal to 1 at resonance.
> - **Maxwell's equations**: The four laws (Gauss for E, Gauss for B, Faraday, Ampère–Maxwell) that together describe all classical electric and magnetic fields.
> - **Electromagnetic wave**: A self-sustaining wave of perpendicular, in-phase E and B fields travelling at c = 1/√(μ₀ε₀) in vacuum.
> - **Inductive circuit**: An AC circuit with $X_{L}$ > $X_{C}$, in which the current lags the EMF.
> - **Capacitive circuit**: An AC circuit with $X_{C}$ > $X_{L}$, in which the current leads the EMF.

## 🧩 Derivations
> [!fold]- W01 Charge, Coulomb's Law and Electric Field · 4
> [[EM W01 Derivations|Open the W01 derivations page ›]]
> 
> - **Field on the axis of a charged disk**: $E_z = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)$
> - **Field on the axis of a ring**: $E = \frac{1}{4\pi\varepsilon_0}\frac{Qz}{(z^2+R^2)^{3/2}}$
> - **Dipole field on its axis**: $E \approx \frac{1}{2\pi\varepsilon_0}\frac{p}{z^3}$
> - **Torque and energy of a dipole in a uniform field**: $\tau = pE\sin\theta,\quad U = -pE\cos\theta$

> [!fold]- W02 Electric Flux and Gauss's Law · 5
> [[EM W02 Derivations|Open the W02 derivations page ›]]
> 
> - **Gauss's law from Coulomb's law (point charge)**: $\oint \mathbf{E}\cdot d\mathbf{a} = \frac{Q_{\text{enc}}}{\varepsilon_0}$
> - **Field inside and outside a uniform solid sphere**: $E = \frac{\rho r}{3\varepsilon_0}\ (r<a),\quad E = \frac{Q}{4\pi\varepsilon_0 r^2}\ (r\ge a)$
> - **Field of an infinite line**: $E = \frac{\lambda}{2\pi\varepsilon_0 r}$
> - **Field of an infinite plane**: $E = \frac{\sigma}{2\varepsilon_0}$
> - **Differential form of Gauss's law**: $\nabla\cdot\mathbf{E} = \frac{\rho}{\varepsilon_0}$

> [!fold]- W03 Electric Potential and Potential Energy · 4
> [[EM W03 Derivations|Open the W03 derivations page ›]]
> 
> - **Potential energy of two point charges**: $U = \frac{q_1q_2}{4\pi\varepsilon_0 r}$
> - **Dipole potential**: $V = \frac{p\cos\theta}{4\pi\varepsilon_0 r^2}$
> - **Potential and field on the axis of a disk**: $V = \frac{\sigma}{2\varepsilon_0}\left(\sqrt{x^2+a^2}-x\right)$
> - **Energy of a uniformly charged sphere**: $U = \frac{3}{5}\frac{Q^2}{4\pi\varepsilon_0 a}$

> [!fold]- W04 Capacitors · 5
> [[EM W04 Derivations|Open the W04 derivations page ›]]
> 
> - **Parallel-plate capacitance**: $C = \frac{\varepsilon_0 A}{d}$
> - **Spherical capacitance**: $C = 4\pi\varepsilon_0\frac{ab}{b-a}$
> - **Cylindrical capacitance**: $C = \frac{2\pi\varepsilon_0 L}{\ln(b/a)}$
> - **Series and parallel combinations**: $\frac{1}{C_s} = \sum\frac{1}{C_i},\quad C_p = \sum C_i$
> - **Energy stored and energy density**: $u = \tfrac12\varepsilon_0E^2$

> [!fold]- W05 Dielectrics, Current, Resistance and Circuits · 5
> [[EM W05 Derivations|Open the W05 derivations page ›]]
> 
> - **Current from drift velocity**: $I = nAv_dq$
> - **Microscopic Ohm's law**: $\mathbf{J} = \sigma\mathbf{E}$
> - **Torque and energy of a dipole in a field**: $U = -\mathbf{p}\cdot\mathbf{E}$
> - **Charging a capacitor through a resistor**: $q(t) = C\varepsilon(1 - e^{-t/RC})$
> - **Dielectric increases capacitance**: $C = \varepsilon_r C_0$

> [!fold]- W06 Magnetic Fields and Magnetic Forces · 6
> [[EM W06 Derivations|Open the W06 derivations page ›]]
> 
> - **Circular motion in a magnetic field**: $r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}$
> - **Hall voltage**: $V_H = \frac{IB}{nqt}$
> - **Force on a straight current-carrying wire**: $\mathbf{F} = I\mathbf{L}\times\mathbf{B}$
> - **Torque and energy of a current loop**: $U = -\mathbf{m}\cdot\mathbf{B}$
> - **Field of a long straight wire (Biot–Savart)**: $B = \frac{\mu_0 I}{2\pi a}$
> - **Field on the axis of a current loop**: $B_x = \frac{\mu_0 IR^2}{2(x^2+R^2)^{3/2}}$

> [!fold]- W07 Magnetic Fields due to Currents and Magnetism in Matter · 5
> [[EM W07 Derivations|Open the W07 derivations page ›]]
> 
> - **Force between two parallel wires**: $\frac{F}{L} = \frac{\mu_0 I_aI_b}{2\pi d}$
> - **Field inside and outside a long wire**: $B = \frac{\mu_0 Ir}{2\pi R^2}\ (r<R)$
> - **Solenoid field**: $B = \mu_0 nI$
> - **Toroid field**: $B = \frac{\mu_0 NI}{2\pi r}$
> - **Infinite current sheet**: $B = \frac{\mu_0 K}{2}$

> [!fold]- W08 Electromagnetic Induction · 7
> [[EM W08 Derivations|Open the W08 derivations page ›]]
> 
> - **Flux through a rectangular loop near a long wire**: $\Phi_B = \frac{\mu_0 Ib}{2\pi}\ln\left(1+\frac{e}{c}\right)$
> - **Displacement current equals conduction current**: $I_d = \frac{dQ}{dt} = I$
> - **Differential form of Faraday's law**: $\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}$
> - **EMF of a sliding bar**: $\mathcal{E} = Blv$
> - **EMF of a rotating bar**: $\mathcal{E} = \tfrac12 B\omega l^2$
> - **Inductance of a solenoid**: $L = \frac{\mu_0N^2A}{l}$
> - **No magnetic monopoles from Biot–Savart**: $\nabla\cdot\mathbf{B} = 0$

> [!fold]- W09 RL, LC and AC Circuits · 4
> [[EM W09 Derivations|Open the W09 derivations page ›]]
> 
> - **Current growth in an RL circuit**: $I = \frac{\varepsilon}{R}(1 - e^{-t/\tau_L})$
> - **Energy stored in an inductor**: $U = \tfrac12 LI^2$
> - **LC oscillations**: $\omega_0 = \frac{1}{\sqrt{LC}}$
> - **Capacitor and inductor reactance**: $X_C = \frac{1}{\omega C},\quad X_L = \omega L$

> [!fold]- W10 RLC Circuits and Maxwell's Equations · 3
> [[EM W10 Derivations|Open the W10 derivations page ›]]
> 
> - **Impedance from a phasor diagram**: $Z = \sqrt{R^2 + (X_L - X_C)^2}$
> - **Average power in an AC circuit**: $P_{\text{avg}} = I_{\text{rms}}^2R$
> - **Wave equation from Maxwell's equations**: $c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
