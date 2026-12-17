---
cssclasses: ["oc-site", "oc-book", "oc-wide"]
tags: ["phys/PS", "phys/lookup"]
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] [[Modules|Modules]] [[Specification|Spec]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "Look Up"]]})
```
> [!subnav]
> [[PS Home|Overview]] [[PS Specification|Spec]] [[PS Trainers|Trainers]] [[PS Sheets|Sheets]] [[PS Past Papers|Past Papers]] [[PS 3D Models|3D]] **Look Up** [[PS Files|Files]]

# 🪐 Planetary Science: formula sheet

> [!lede]
> Every equation in the module (76), then every definition (313) and derivation (28), lecture by lecture.

> [!tip] Tap a row to open it
> Everything is folded so the page stays short. Use **Search** (top bar) to find one thing fast.

## 🧮 Equations
> [!fold]- L01 Overview of the Solar System · 3
> [[PS L01 Equations|Open the L01 equations page ›]]
> 
> - **Distance of 1 AU**: $1\ \text{AU} \approx 1.496\times10^{8}\ \text{km}$
> - **Sidereal vs solar day (Earth)**: $t_{\text{solar}} - t_{\text{sid}} \approx \frac{24\ \text{h}}{365.25} \approx 4\ \text{min}$
> - **Synodic (solar) day from rotation and orbit**: $\frac{1}{P_{\text{solar}}} = \frac{1}{P_{\text{sid}}} - \frac{1}{P_{\text{orb}}}$

> [!fold]- L02 Orbital Dynamics and Tidal Effects · 13
> [[PS L02 Equations|Open the L02 equations page ›]]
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
> [[PS L03 Equations|Open the L03 equations page ›]]
> 
> - **Proton–proton chain (net)**: $4\,{}^1\text{H} \rightarrow {}^4\text{He} + 2e^+ + 2\nu_e + \gamma$
> - **Triple-alpha process**: $3\,{}^4\text{He} \rightarrow {}^{12}\text{C} + \gamma$
> - **Mass–energy equivalence**: $E = \Delta m\,c^2$

> [!fold]- L04 Minor Bodies · 7
> [[PS L04 Equations|Open the L04 equations page ›]]
> 
> - **Hill sphere radius (no need to learn)**: $r_H \approx a(1-e)\sqrt[3]{\frac{m_2}{3(m_1+m_2)}}$
> - **Radiation pressure parameter**: $\beta = \frac{F_{\text{rad}}}{F_{\text{grav}}}$
> - **Radiation flux at distance R**: $f = \frac{L_\odot}{4\pi R^2}$
> - **Radiation pressure on an absorber**: $P_{\text{rad}} = \frac{f}{c}$
> - **Solar wind dynamic pressure**: $P_{\text{dyn}} = \rho V^2$
> - **Equilibrium temperature of a small body**: $T_e = \left(\frac{F(1-A)}{4\sigma R^2}\right)^{1/4}$
> - **Total orbital energy**: $E = -\frac{GMm}{2a}$

> [!fold]- L05 Planetary Rings · 4
> [[PS L05 Equations|Open the L05 equations page ›]]
> 
> - **Resonance condition**: $\frac{P_{\text{particle}}}{P_{\text{moon}}} = \frac{p}{q}\quad(p,q \text{ small integers})$
> - **Kepler's third law for ring particles**: $P = 2\pi\sqrt{\frac{r^3}{GM}}$
> - **Radius of a resonance**: $r_{\text{res}} = r_{\text{moon}}\left(\frac{p}{q}\right)^{2/3}$
> - **Synchronous orbit radius**: $r_{\text{sync}} = \left(\frac{GM T^2}{4\pi^2}\right)^{1/3}$

> [!fold]- L06 Planetary Interiors · 9
> [[PS L06 Equations|Open the L06 equations page ›]]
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
> [[PS L07 Equations|Open the L07 equations page ›]]
> 
> - **Volume to surface area (why small bodies cool fast)**: $\frac{V}{A} = \frac{R}{3}$
> - **Tidal heating dependence (qualitative)**: $\dot{E}_{\text{tide}} \propto \frac{e^2}{a^{15/2}}$

> [!fold]- L08 The Sun and Solar Wind · 8
> [[PS L08 Equations|Open the L08 equations page ›]]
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
> [[PS L09 Equations|Open the L09 equations page ›]]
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
> [[PS L10 Equations|Open the L10 equations page ›]]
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
> [[PS L11 Equations|Open the L11 equations page ›]]
> 
> - **Doppler shift**: $\frac{\Delta\lambda}{\lambda} = \frac{\Delta v}{c}$
> - **True velocity from radial velocity**: $v_{\text{true}} = \frac{v_{\text{obs}}}{\sin i}$
> - **Transit depth**: $\frac{\Delta F}{F_0} = \frac{F_0 - F_{\text{transit}}}{F_0} = \left(\frac{R_p}{R_*}\right)^2$
> - **Maximum angle for seeing transits**: $\tan\theta = \frac{R_*}{a}$
> - **Stellar flux at the planet**: $F = \frac{L_*}{4\pi d^2}$
> - **Planet's spectrum from a secondary eclipse**: $F_{\text{planet}} = F_{\text{star+planet}} - F_{\text{star alone}}$

## 🔤 Definitions
> [!fold]- L01 Overview of the Solar System · 29
> [[PS L01 Definitions|Open the L01 definitions page ›]]
> 
> - **Ecliptic**: The plane of Earth's orbit around the Sun. Other planets' orbital inclinations are measured relative to it.
> - **Astronomical unit (AU)**: The average distance between the Sun and Earth, about 1.496 × 10⁸ km (150 million km).
> - **Inclination**: The angle between a body's orbital plane and a reference plane (usually the ecliptic). Planets are all below 3.5°, except Mercury at 7°.
> - **Eccentricity**: How far an orbit is from a circle: 0 is a circle, between 0 and 1 is an ellipse. Planets have e < 0.1, except Mercury at about 0.2.
> - **Terrestrial planet**: A small, dense, rocky planet: Mercury, Venus, Earth and Mars.
> - **Gas giant**: A giant planet made mostly of hydrogen and helium: Jupiter and Saturn.
> - **Ice giant**: A giant planet with a large fraction of "ices" (water, ammonia, methane) under its hydrogen–helium envelope: Uranus and Neptune.
> - **Planet (IAU 2006)**: A body that orbits the Sun, is massive enough to be in hydrostatic equilibrium (nearly round), and has cleared its orbital neighbourhood.
> - **Dwarf planet**: A body that orbits the Sun and is nearly round, but has not cleared its orbit and is not a moon, e.g. Pluto, Eris, Ceres.
> - **Small solar system body**: Any other object orbiting the Sun that is not a planet, dwarf planet or moon: most asteroids, most TNOs and comets.
> - **Hydrostatic equilibrium**: The balance between a body's self-gravity pulling inwards and its internal pressure pushing outwards, which makes a large enough body nearly round.
> - **Asteroid belt**: The region between Mars and Jupiter (about 1.8–3.5 AU) containing many rocky minor bodies; the source of most meteorites.
> - **Kuiper Belt**: A disk of icy bodies beyond Neptune (> 30 AU), home of Pluto and the reservoir of short-period comets.
> - **Trans-Neptunian object (TNO)**: Any object orbiting the Sun beyond Neptune; used interchangeably with Kuiper Belt object (KBO).
> - **Oort cloud**: A roughly spherical cloud of icy bodies beyond about 1000 AU; the reservoir of long-period comets.
> - **Brown dwarf**: An object with a mass between the most massive gas giant planets and the lowest-mass stars.
> - **Sidereal day**: The time for one rotation of a planet relative to the distant stars; 23 h 56 min 4 s for Earth.
> - **Mean solar day**: The time for the Sun to return to its highest point in the local sky; 24 h for Earth.
> - **Tidal locking**: When tidal forces have slowed a body's spin until its rotation period equals its orbital period, so it always shows the same face to the body it orbits.
> - **Libration**: The apparent wobble of the Moon, caused by its elliptical orbit and parallax, which lets us see about 59 % of its surface from Earth.
> - **Obliquity**: The angle between a planet's spin axis and the perpendicular to its orbital plane (its axial tilt). Earth 23.5°, Uranus 98°, Venus about 177°.
> - **Sub-solar point**: The point on a planet's surface directly beneath the Sun. Its latitude changes through the year because the spin axis is fixed, giving seasons.
> - **Equinox**: When the Sun is directly over the equator, so every place has 12 hours of daylight and 12 of darkness (March and September on Earth).
> - **Solstice**: When a pole is tilted furthest towards or away from the Sun and the Sun is over a tropic, giving the longest or shortest day.
> - **Tropics**: The band around the equator where the Sun is directly overhead at least once a year (between 23.5° N and 23.5° S on Earth).
> - **Precession**: The slow circling of a planet's spin axis; for Earth one cycle takes about 26,000 years.
> - **Stellar occultation**: When a body passes in front of a background star. Timing the dip in starlight from several places gives the body's size and shape; a gradual fade shows an atmosphere.
> - **Radio occultation**: Measuring how a spacecraft's radio signal fades as it passes behind a planet or moon, to probe the atmosphere.
> - **Doppler tracking**: Using Doppler shifts in a spacecraft's radio signal as it flies past a body to map the body's gravity field and so its interior mass distribution.

> [!fold]- L02 Orbital Dynamics and Tidal Effects · 29
> [[PS L02 Definitions|Open the L02 definitions page ›]]
> 
> - **Kepler's first law**: Every planet moves on an ellipse with the Sun at one focus.
> - **Kepler's second law**: The line from the Sun to a planet sweeps out equal areas in equal times; equivalent to conservation of angular momentum.
> - **Kepler's third law**: The square of the orbital period is proportional to the cube of the semi-major axis; P = $a^{3/2}$ in years and AU for bodies orbiting the Sun.
> - **Semi-major axis**: Half the longest diameter of an elliptical orbit; it sets the orbit's size and period.
> - **Semi-minor axis**: Half the shortest diameter of an ellipse.
> - **Conic section**: A curve made by slicing a cone: circle, ellipse, parabola or hyperbola, the possible paths under inverse-square gravity.
> - **Periapsis**: The point of an orbit closest to the body being orbited (perihelion for the Sun), at distance a(1 − e).
> - **Apoapsis**: The point of an orbit furthest from the body being orbited (aphelion for the Sun), at distance a(1 + e).
> - **True anomaly**: The angle between the direction of periapsis and the body's current position, measured at the focus.
> - **Specific angular momentum**: Angular momentum per unit mass, L/m; twice the rate at which the orbit sweeps out area.
> - **Orbital elements**: The six numbers that fix an orbit: a, e, i, longitude of ascending node Ω, argument of periapsis ω, and the time of periapsis (or true anomaly at an epoch).
> - **Longitude of the ascending node**: The angle from the First Point of Aries to where the orbit crosses the ecliptic going from south to north.
> - **Argument of periapsis**: The angle, in the orbital plane, from the ascending node to the periapsis.
> - **Epoch**: The reference date for which orbital elements are given (e.g. J2000.0), needed because the reference directions slowly precess.
> - **First Point of Aries**: The direction from Earth of the Sun at the northern spring equinox; the zero point for longitudes on the sky.
> - **Restricted three-body problem**: A three-body problem where one body's mass is negligible (a test particle), so it doesn't affect the other two.
> - **Lagrange points**: The five points in the circular restricted three-body problem where a test particle can stay fixed relative to the two massive bodies, because their gravity balances the centripetal requirement of co-rotation.
> - **Trojan asteroids**: Asteroids sharing Jupiter's orbit around its stable L4 and L5 Lagrange points, 60° ahead and behind the planet.
> - **Tide**: A distortion of one body's shape caused by the difference in another body's gravitational pull across it.
> - **Differential gravitational field**: The difference between the gravitational pull at a point on a body and the pull at its centre; it is what causes tides.
> - **Tractive force**: The component of the tidal force parallel to the local surface; it moves ocean water towards the tidal bulges.
> - **Spring tide**: A tide with a large range, when the Sun, Earth and Moon are lined up (new or full moon) so the solar and lunar bulges add.
> - **Neap tide**: A tide with a small range, when the Sun and Moon are 90° apart as seen from Earth (quarter moon).
> - **Body tide**: The tidal deformation of a planet's solid interior (up to tens of cm on Earth).
> - **Tidal heating**: Heat released inside a body by repeated tidal flexing, e.g. driving Io's volcanoes and Europa's ocean.
> - **Orbital resonance**: When orbital periods are in a simple whole-number ratio, so bodies give each other regular repeated gravitational kicks (e.g. Io–Europa–Ganymede).
> - **Roche limit**: The distance from a planet inside which a body held together only by its own gravity is pulled apart by tidal forces.
> - **Tidal disruption**: The breaking up of a body by tidal forces when it passes inside the Roche limit, e.g. Comet Shoemaker–Levy 9 at Jupiter.
> - **Stern–Levison parameter**: Λ = k m²/$a^{3/2}$; a measure of how well a body can scatter small bodies out of its orbital zone. Λ > 1 means it can clear its orbit.

> [!fold]- L03 Origin of the Solar System · 29
> [[PS L03 Definitions|Open the L03 definitions page ›]]
> 
> - **Proton–proton chain**: The fusion process in Sun-like stars in which four hydrogen nuclei are converted into one helium nucleus, releasing energy as gamma rays, neutrinos and positrons.
> - **Red giant**: A late stage of a low-mass star, after core hydrogen runs out, when hydrogen burns in a shell around an inert helium core and the star swells to about 100 times its size.
> - **Triple-alpha process**: Fusion of three helium nuclei (alpha particles) into carbon at 100–200 million K; the source of most carbon in the Universe.
> - **White dwarf**: The dense remnant core left after a low-mass star sheds its outer layers; the fate of most stars.
> - **Supernova**: The explosion of a high-mass star after its iron core collapses, blowing off its outer layers and leaving a neutron star or black hole.
> - **r-process**: Rapid neutron capture onto iron nuclei during supernovae, which makes elements heavier than iron.
> - **Hertzsprung–Russell diagram**: A plot of stars' luminosity against spectral type (temperature); most stars lie on the main sequence.
> - **Main sequence**: The band on the HR diagram where stars fuse hydrogen in their cores; more massive main-sequence stars are hotter and brighter.
> - **Spectral class**: A temperature classification of stars, from hottest to coolest O, B, A, F, G, K, M, each split 0–9. The Sun is G2V.
> - **Interstellar medium (ISM)**: The gas and dust between the stars: about 98 % hydrogen and helium by mass and 2 % heavier elements, about half of which is in dust.
> - **Molecular cloud**: A dense, very cold (~10 K) interstellar cloud made mostly of molecular hydrogen, where stars form; traced using CO because H₂ has no dipole moment.
> - **Solar nebula theory**: The theory that the Sun and planets formed together from a collapsing, rotating cloud of gas and dust that flattened into a disk.
> - **Protoplanetary disk**: The rotating disk of gas and dust around a young star, in which planets form.
> - **T Tauri star**: A young low-mass pre-main-sequence star, still contracting and powered by gravitational energy, with a circumstellar disk and ongoing accretion.
> - **Herbig Ae/Be star**: A young intermediate-mass, hotter pre-main-sequence star with a circumstellar disk.
> - **Condensation**: The change of gas directly into solid grains as the nebula cools; which materials condense depends on temperature and pressure, and so on distance from the star.
> - **Refractory**: Describes materials that stay solid at high temperatures (e.g. Ca and Al oxides, tungsten), so they condense first.
> - **Volatile**: Describes materials that condense only at low temperatures (ices such as H₂O, CO₂, CH₄, NH₃).
> - **Snow line**: The distance from a young star beyond which water ice can condense (about 150–170 K); solid material is much more abundant beyond it.
> - **Soot line**: The distance from a star beyond which carbon in molecules stays solid; Earth formed inside it, so it is carbon-poor.
> - **Equilibrium condensation model**: Predicting which solids condense at each place in the disk from its temperature and pressure; it roughly matches the planets' bulk compositions.
> - **Planetesimal**: A kilometre-sized solid body built by accretion of dust grains in the disk; the building blocks of planets.
> - **Protoplanet**: A planetary embryo grown from planetesimals, which goes on to become a planet.
> - **Accretion**: The growth of a body by collecting smaller bodies or gas; the bigger it gets, the faster it sweeps up material.
> - **Core accretion**: The preferred model for giant planets: a rock and ice core grows to about 10 Earth masses, then rapidly captures gas from the nebula.
> - **Gravitational instability**: An alternative model in which a massive gas disk fragments directly into gravitationally bound clumps that contract into giant planets.
> - **Planetary migration**: The change in a planet's orbit after it forms, through interaction with the disk or other planets.
> - **Grand Tack hypothesis**: The idea that Jupiter migrated inwards to about 1.5 AU, then was pulled back out with Saturn once they locked into a 2:3 resonance, shaping the inner Solar System.
> - **Differentiation**: The separation of a planet's interior into layers of different density (e.g. iron core, rock mantle) after it heats up.

> [!fold]- L04 Minor Bodies · 38
> [[PS L04 Definitions|Open the L04 definitions page ›]]
> 
> - **Mean motion resonance**: When the orbital periods of two bodies are in a ratio of small whole numbers, so they repeatedly meet at the same points and their gravitational kicks add up, mostly changing the eccentricity of the lighter body.
> - **Nice model**: A model in which the giant planets migrate after the gas disk is gone; Jupiter and Saturn cross their 2:1 resonance, destabilising the system, scattering planetesimals into the Oort cloud and causing the Late Heavy Bombardment.
> - **Late Heavy Bombardment**: A sudden increase in impacts on the terrestrial planets, explained in the Nice model by planetesimals scattered inwards when the giant planets' orbits rearranged.
> - **Asteroid**: A minor planet orbiting the Sun that is neither a planet nor a comet; most are in the main belt between Mars and Jupiter.
> - **Hill sphere**: The region around a body (out to roughly the L1 point) inside which its own gravity dominates, so any satellite must orbit within it.
> - **Trojan asteroids**: Asteroids that share Jupiter's orbit, clustered around the stable L4 (leading) and L5 (trailing) Lagrange points.
> - **Hildas**: Asteroids in a 3:2 mean motion resonance with Jupiter.
> - **Kirkwood gaps**: Gaps in the distribution of asteroid semi-major axes where asteroids would be in resonance with Jupiter (e.g. 4:1, 3:1, 2:1) and have been removed.
> - **Albedo**: The fraction of incident sunlight a surface reflects, from 0 (absorbs all) to 1 (reflects all).
> - **C-type asteroid**: A dark (albedo < 0.03), carbon-rich asteroid with density about 1.5 g cm⁻³, like chondritic meteorites; about 75 % of asteroids, mostly in the outer belt.
> - **S-type asteroid**: A bright (albedo > 0.15), silicate-rich stony asteroid with density about 3.5 g cm⁻³; about 17 % of asteroids, dominant in the inner belt.
> - **M-type asteroid**: A metal-rich (Fe–Ni) asteroid with density above 4 g cm⁻³; the source of iron meteorites.
> - **Yarkovsky effect**: A change in an asteroid's orbit caused by the uneven thermal emission of infrared photons as warmed surfaces rotate into darkness.
> - **YORP effect**: A change in an asteroid's spin rate or spin-axis direction caused by the reaction force of reflected and emitted sunlight on an irregularly shaped body.
> - **Rubble pile**: An asteroid made of many loose pieces held together only by gravity; it flies apart if spun faster than about 2 hours.
> - **Meteorite**: A piece of extraterrestrial rock that survives its fall through the atmosphere and reaches the ground.
> - **Meteor**: The glowing streak of light seen when a body enters the atmosphere and heats up; a very bright one is a fireball, and one that explodes is a bolide.
> - **Chondrite**: A stony meteorite that has never melted and contains chondrules; it preserves the composition of the protosolar nebula.
> - **Chondrule**: A small once-melted spherical droplet found inside chondritic meteorites.
> - **Achondrite**: A stony meteorite without chondrules, from the crust or mantle of a differentiated body; depleted in siderophile and enhanced in lithophile elements.
> - **CAI**: Calcium–aluminium-rich inclusion: the oldest solids in chondrites, used to date the Solar System.
> - **HED meteorites**: Howardites, eucrites and diogenites: achondrites that come from the asteroid 4 Vesta.
> - **Comet**: An icy body, mostly water ice and dust, that releases gas and dust (forming a coma and tails) when it approaches the Sun.
> - **Nucleus (comet)**: The solid icy and dusty body of a comet, typically a few km across, very dark and highly porous.
> - **Coma**: The cloud of sublimated gas and dust surrounding a comet's nucleus, about 10⁵ km across.
> - **Dust tail**: A curved tail of dust grains pushed away from the Sun by radiation pressure and seen by reflected sunlight.
> - **Ion tail**: A straight tail of ionised gas carried directly away from the Sun by the solar wind, visible through fluorescence.
> - **Radiation pressure parameter β**: The ratio of the radiation pressure force to the Sun's gravitational force on a dust grain; independent of distance because both fall as 1/R².
> - **Short-period comet**: A comet with period under 200 years (a < 40 AU), usually prograde and near the ecliptic; it comes from the Kuiper belt.
> - **Long-period comet**: A comet with period over 200 years, arriving from any direction (isotropic orbits); it comes from the Oort cloud.
> - **Main-belt comet**: A body with an asteroid-like orbit in the main belt that shows comet-like activity, probably from buried water ice.
> - **Centaur**: A minor body orbiting between the giant planets (about 5–30 AU) on an unstable orbit, mostly from the Kuiper belt and on its way to becoming a short-period comet.
> - **Kuiper belt**: A disk of icy bodies beyond Neptune's orbit (from 30 AU), home to dwarf planets like Pluto and Eris and the source of short-period comets.
> - **Trans-Neptunian object**: Any body orbiting the Sun beyond Neptune; also called a Kuiper belt object.
> - **Scattered disk**: Kuiper belt objects scattered by Neptune onto unstable, highly eccentric orbits; a likely source of short-period comets.
> - **Sednoid**: A trans-Neptunian object with perihelion above 50 AU and semi-major axis above 150 AU, like Sedna; possibly inner Oort cloud.
> - **Oort cloud**: A hypothesised spherical cloud of icy bodies 10⁴–10⁵ AU from the Sun, inferred from the isotropic orbits of long-period comets.
> - **D/H ratio**: The ratio of deuterium to ordinary hydrogen in water, used to test whether water on two bodies has the same origin.

> [!fold]- L05 Planetary Rings · 20
> [[PS L05 Definitions|Open the L05 definitions page ›]]
> 
> - **Planetary ring**: A thin disk of many small particles orbiting a planet (or small body), each on its own orbit.
> - **Stellar occultation**: The dimming or disappearance of a star as an object or ring passes in front of it; used to discover rings and measure sizes.
> - **Optically thin**: Describes a ring through which light can pass; such rings are faint and made of fine dust.
> - **Phase angle**: The Sun–object–observer angle; fine dust looks brightest at high phase angles (forward scattering).
> - **Forward scattering**: Scattering of light through small angles, so back-lit fine dust appears bright when viewed towards the Sun.
> - **Cassini Division**: The wide gap between Saturn's B and A rings, whose inner edge is set by the 2:1 resonance with Mimas.
> - **Encke Gap**: A narrow gap in Saturn's A ring kept clear by the embedded moon Pan.
> - **Shepherd moon**: A small moon orbiting near a ring whose gravity keeps the ring's edges sharp or confines it.
> - **Lindblad resonance**: A resonance where a ring particle's orbital period is a whole-number ratio of a moon's period, driving radial (in-and-out) motion; it makes sharp ring edges and density waves.
> - **Density wave**: A spiral wave of compressed ring particles launched at a Lindblad resonance with a moon.
> - **Corotation resonance**: A resonance with a moon on an elliptical orbit that traps material in longitude, producing ring arcs.
> - **Vertical resonance**: A resonance with a moon on an inclined orbit that pulls ring particles up and down, producing bending waves (warps) that can cast shadows.
> - **Bending wave**: A vertical warp in a ring produced at a vertical resonance.
> - **Ring arc**: A clump of ring material confined in longitude, e.g. Neptune's arcs or Saturn's G-ring arc trapped by the 7:6 corotation resonance with Mimas.
> - **Spokes**: Transient radial features on Saturn's B ring made of micron-sized dust levitated above the ring plane, moving nearly with Saturn's rotation.
> - **Synchronous orbit**: The orbital distance where the orbital period equals the planet's rotation period; spokes are concentrated near it.
> - **Keplerian shear**: The difference in orbital speed with distance (inner particles move faster), which stretches any radial feature into a spiral.
> - **Ring rain**: Material from Saturn's rings falling into its atmosphere, measured by Cassini at about 9000 kg per second.
> - **E ring**: Saturn's broad outer ring of icy grains supplied by the geysers of Enceladus.
> - **Phoebe ring**: Saturn's largest, faint ring (128–207 Saturn radii), discovered in the infrared and supplied by the moon Phoebe.

> [!fold]- L06 Planetary Interiors · 32
> [[PS L06 Definitions|Open the L06 definitions page ›]]
> 
> - **Seismology**: The study of quakes and the waves they send through a planet, used to map interior layers.
> - **Gravity field**: A description of a body's gravitational potential, which reveals how mass is distributed inside it.
> - **Mascon**: A mass concentration beneath a planet's surface that shows up as a local gravity high.
> - **Doppler tracking**: Measuring a body's gravity by the Doppler shift of radio signals sent back coherently by a spacecraft as gravity alters its motion.
> - **Dynamo**: A process in which convection of an electrically conducting fluid in a rotating body generates and maintains a magnetic field.
> - **Induced magnetic field**: A magnetic field produced by currents driven in a conductor (such as a salty ocean) by a changing external field.
> - **Differentiation**: The separation of a molten body into layers, with dense iron-rich material sinking to form a core and light silicates rising to form a crust.
> - **Magma ocean**: A global layer of molten rock covering an early planet heated by impacts, contraction and radioactivity.
> - **Crust**: The thin outermost layer of a rocky planet, made of the lightest silicate rocks and defined by its chemistry.
> - **Mantle**: The layer between crust and core, made of heavier silicates, which may be solid or partly molten.
> - **Core**: The central region of a differentiated planet, made mostly of iron and nickel, liquid or solid.
> - **Lithosphere**: The rigid outer shell of a planet (crust plus uppermost mantle), defined by its mechanical behaviour.
> - **Asthenosphere**: The weak layer beneath the lithosphere that flows slowly like a very viscous fluid.
> - **Mafic**: Rich in magnesium and iron; describes dark basaltic rocks with about 40–50 % silica.
> - **Felsic**: Rich in feldspar and silica; describes light granitic rocks with about 70 % silica.
> - **Basalt**: A dark, fine-grained volcanic rock rich in olivine and pyroxene; it dominates the crusts of the terrestrial planets.
> - **Granite**: A light, coarse-grained plutonic rock rich in feldspar and quartz, common only on Earth.
> - **Igneous rock**: Rock formed by the cooling and solidification of magma or lava.
> - **Plutonic rock**: Igneous rock that solidified slowly deep underground, so it is coarse-grained.
> - **Remanent magnetisation**: Magnetism locked into rocks when they formed, preserving a record of a past magnetic field.
> - **P-wave**: A primary (pressure) seismic wave: longitudinal compression that can travel through solids and liquids.
> - **S-wave**: A secondary (shear) seismic wave: transverse motion that cannot travel through liquids.
> - **Hypocentre**: The point beneath the surface where a quake starts (also called the focus).
> - **Epicentre**: The point on the surface directly above a quake's hypocentre.
> - **Shadow zone**: A region on the surface where no direct P- or S-waves arrive because of refraction or absorption by the core.
> - **Half-life**: The time for half of a radioactive sample to decay; t½ = τ ln 2.
> - **Time constant (decay)**: τ = 1/λ: the time for a radioactive population to fall by a factor e.
> - **Radiometric dating**: Finding a sample's age from the amounts of a radioactive parent isotope and its stable daughter.
> - **Metallic hydrogen**: Hydrogen compressed above about 30 GPa so that it conducts electricity; it fills much of Jupiter's interior.
> - **Helium rain**: Helium separating out of metallic hydrogen and sinking, releasing gravitational energy; a possible heat source in Saturn.
> - **Hydrostatic equilibrium**: The balance between gravity pulling material inwards and the pressure gradient pushing outwards: dP/dr = −Gmρ/r².
> - **Excess energy**: The ratio of the power a giant planet emits to the solar power it absorbs; above 1 means an internal heat source.

> [!fold]- L07 Surface Processes (Part 1): Volcanism · 29
> [[PS L07 Definitions|Open the L07 definitions page ›]]
> 
> - **Endogenic process**: A surface-shaping process driven from inside the body, such as volcanism or tectonics.
> - **Exogenic process**: A surface-shaping process driven from outside the body, such as impacts or wind.
> - **Primary crust**: The first crust, formed from light material rising through the magma ocean; heavily cratered and the oldest surface.
> - **Secondary crust**: Crust made of recycled mantle material through convection and volcanism, mostly basaltic and smoother than primary crust (e.g. lunar maria).
> - **Tertiary crust**: Crust re-worked by plate tectonics; the youngest kind, found only on Earth.
> - **Plate tectonics**: The movement of rigid lithospheric plates over the ductile asthenosphere, driven by mantle convection.
> - **Spreading centre**: A mid-ocean ridge where two plates move apart and rising asthenosphere decompresses and melts to make basalt.
> - **Subduction zone**: A boundary where one plate sinks under another into the mantle, forming a trench and explosive arc volcanoes.
> - **Hotspot**: A site of intense volcanism within a plate, fed by a mantle plume (e.g. Hawaii).
> - **Mantle plume**: A column of unusually hot mantle rock rising slowly from deep in the mantle.
> - **Effusive eruption**: A quiet eruption with calm outpouring of runny lava flows.
> - **Explosive eruption**: A violent eruption that blasts out fragmented volcanic debris (tephra), driven by trapped gas in viscous magma.
> - **Tephra**: Fragmented volcanic material ejected in an explosive eruption.
> - **Viscosity**: A fluid's resistance to flow; high-silica magmas are more viscous and trap gas, making them explosive.
> - **Cinder cone**: A small, steep cone of cinders built around a vent by gas-rich lava fragments.
> - **Stratovolcano**: A large, steep composite volcano of alternating lava, ash and debris layers.
> - **Shield volcano**: A broad, gently sloping volcano built almost entirely of runny lava flows.
> - **Caldera**: A large bowl-shaped depression formed when a volcano collapses into its emptied magma chamber.
> - **Giant impact hypothesis**: The idea that the Moon formed from debris after a Mars-sized body (Theia) collided with the early Earth.
> - **Lunar maria**: Dark, smooth, lightly cratered basalt plains on the Moon formed when lava flooded large impact basins.
> - **Lunar highlands**: Bright, heavily cratered regions of the Moon's primary crust.
> - **Wrinkle ridge**: A ridge formed by compression, for example as basaltic lava cooled and contracted.
> - **Sinuous rille**: A winding channel on the Moon carved by flowing lava, sometimes a collapsed lava tube.
> - **Pyroclastic deposit**: A layer of fragmented material from an explosive eruption.
> - **Corona (Venus)**: An oval, nearly flat volcanic feature formed when a mantle plume domes the crust, which then collapses as magma drains.
> - **Pancake dome**: A broad, flat-topped dome of viscous lava on Venus, 10–100 times larger than similar domes on Earth.
> - **Cryovolcanism**: Volcanism in which the erupted "magma" is made of volatiles such as water, ammonia, methane or nitrogen.
> - **Tidal heating**: Internal heating caused by friction as tides repeatedly flex a body on an eccentric orbit.
> - **Solid-state greenhouse**: Heating beneath a transparent ice layer when sunlight passes through it and the heat can't escape, proposed to drive Triton's geysers.

> [!fold]- L08 The Sun and Solar Wind · 20
> [[PS L08 Definitions|Open the L08 definitions page ›]]
> 
> - **Fraunhofer lines**: Dark absorption lines in the solar spectrum: atoms in the Sun's upper atmosphere absorb specific wavelengths of the light coming from below.
> - **pp chain and CNO cycle**: The two routes by which stars fuse H into He. The pp chain dominates in lower-mass stars like the Sun (rate ∝ T⁴). The CNO cycle dominates above ~1.3 M☉ (rate ∝ T¹⁷).
> - **Core, radiative zone, convective zone**: The Sun's interior layers: the fusion core (0–0.2 R☉), the radiative zone where photons carry energy (0.2–0.7 R☉), and the convective zone (0.7–1.0 R☉).
> - **Photosphere**: The Sun's visible surface (optical depth τ ≈ 2/3) at the top of the convective zone. $T_{\text{eff}}$ = 5780 K, flux peak ~500 nm, absorption spectrum.
> - **Chromosphere**: The thin, hotter layer above the photosphere (ρ/ρ₀ ~ 10⁻⁴). It is red from Hα emission at 656.3 nm (H, n = 3 → 2), has an emission-line spectrum, and is seen from Earth for seconds around totality.
> - **Corona**: The tenuous (ρ/ρ₀ ~ 10⁻¹²), ~10⁶ K outer atmosphere. It emits in X-rays and EUV, is seen in white light by Thomson scattering off electrons, and traces the magnetic field. Its heating mechanism is unknown.
> - **Thomson scattering**: Scattering of light by free electrons. It makes the corona visible during eclipses and in coronagraphs.
> - **Sunspot**: A dark, cooler patch on the photosphere where strong magnetic field (~0.4 T) emerges and suppresses convective heat transport. Spots usually come in pairs of opposite polarity.
> - **Magnetic pressure**: B²/(2μ₀): the pressure a magnetic field exerts, representing the force of the field on currents.
> - **Active region**: A region where sunspot pairs are joined by magnetic loops into the corona. The field confines and heats the plasma there.
> - **Solar activity cycle**: The ~11-year variation in sunspots, flares, prominences and CMEs. The magnetic structure reverses every 11 years, so the full magnetic cycle is 22 years.
> - **Solar wind**: A continuous, supersonic, radial outflow of quasi-neutral plasma from the corona: ~95% protons, ~4% He²⁺, heavier ions and electrons. The slow wind (300–500 km/s) comes mainly from the equator and the fast wind (500–900 km/s) from the poles. At 1 AU, n ~ 5–10 cm⁻³ and B ~ 3–20 nT.
> - **Quasi-neutral**: Containing equal amounts of positive and negative charge overall, so the plasma has no net charge.
> - **Interplanetary (heliospheric) magnetic field, IMF**: The Sun's magnetic field, frozen into the solar wind and carried out into the Solar System.
> - **Alfvén radius**: The distance (a few R☉) beyond which the plasma flow dominates over magnetic forces, so the field lines are dragged out with the wind.
> - **Coronal mass ejection (CME, ICME)**: An explosive release of ~10¹² kg of plasma from closed-field regions of the corona. It is called an ICME in interplanetary space. Fast ones drive shocks.
> - **Heliosphere**: The cavity in the interstellar medium carved out by the solar wind.
> - **Termination shock**: Where the solar wind slows from supersonic to subsonic, at ~70 AU.
> - **Heliosheath**: The region between the termination shock and the heliopause.
> - **Heliopause**: The outer boundary of the solar wind, ~100 AU from the Sun in the upstream direction.

> [!fold]- L09 Planetary Magnetospheres · 23
> [[PS L09 Definitions|Open the L09 definitions page ›]]
> 
> - **Planetary dynamo**: Generation of a planet's global magnetic field by motions in its conducting core. Six planets have one: Mercury, Earth, Jupiter, Saturn, Uranus and Neptune.
> - **Magnetosphere**: The region around a magnetised body where its own magnetic field dominates. It is compressed on the dayside and stretched into a magnetotail on the nightside.
> - **Bow shock**: A shock upstream of a body, where the supersonic solar wind is slowed and deflected.
> - **Magnetosheath**: The layer of shocked solar wind between the bow shock and the magnetopause.
> - **Magnetopause**: The outer boundary of a planet's magnetosphere, where the planet's field pressure balances the solar wind's dynamic and magnetic pressure.
> - **Magnetotail**: The extended nightside part of a magnetosphere, stretched out by the solar wind.
> - **Lorentz force**: The force on a charge q: F = q(E + v × B).
> - **Gyromotion (gyration)**: Circular motion of a charged particle around a magnetic field line, caused by v⊥. Combined with v∥, it gives a helix.
> - **Pitch angle**: The angle α between a particle's velocity and the magnetic field: α = tan⁻¹(v⊥/v∥).
> - **Gyroradius (Larmor radius)**: The radius of gyration: $r_{g}$ = mv⊥/(qB).
> - **Gyrofrequency**: The angular frequency of gyration, $\omega _{g}$ = qB/m. It does not depend on speed.
> - **Magnetic moment (first adiabatic invariant)**: μ = ½mv⊥²/B, the perpendicular kinetic energy divided by B. It is conserved as a particle moves through a slowly varying field.
> - **Magnetic mirror / bounce**: As a particle moves into a stronger field, v⊥ rises and v∥ falls until the particle reverses (mirrors).
> - **Magnetic bottle**: A field configuration that is strong at both ends, so particles bounce back and forth between them and stay trapped.
> - **Radiation belts (Van Allen belts at Earth)**: Toroidal regions of trapped energetic particles that bounce between the poles and drift around the planet.
> - **Synchrotron radiation**: Radio emission from high-energy electrons gyrating in a magnetic field. It reveals Jupiter's radiation belts.
> - **Aurora**: Light from atmospheric atoms and molecules excited by particles accelerated into the upper atmosphere in the auroral ovals. At Earth it is mostly from oxygen.
> - **Auroral oval**: A ring around each magnetic pole where charged particles precipitate into the atmosphere.
> - **Ionopause**: The boundary between solar wind plasma and the ionospheric plasma of an unmagnetised body with an ionosphere (Venus, Mars, comets).
> - **Induced magnetotail**: A magnetotail formed when the solar wind's field drapes around an unmagnetised body with an ionosphere (Venus, Mars, comets).
> - **Plasma wake (cavity)**: The plasma-free region downstream of a non-conducting body with no ionosphere, such as the Moon, which gradually fills in.
> - **Neutral torus and plasma torus (Io)**: Material from Io's volcanoes forms a ring of neutral gas along Io's orbit, and a ring of ions that co-rotates with Jupiter every ~10 h.
> - **Induced magnetic field (Europa)**: A field produced by eddy currents in a conductor exposed to a changing external field. Europa's induced field (~250 nT) points to a salty subsurface ocean.

> [!fold]- L10 Planetary Atmospheres · 38
> [[PS L10 Definitions|Open the L10 definitions page ›]]
> 
> - **Atmosphere**: Gas gravitationally bound to a solid body. A comet's coma is not bound, so it doesn't count.
> - **Primary atmosphere**: An atmosphere captured directly from the solar nebula, mainly H₂ and He, as on the giant planets. It has changed little since.
> - **Secondary atmosphere**: An atmosphere made later by outgassing from the body's interior, mainly CO₂, N₂, O₂ or CH₄, as on Venus, Earth, Mars and Titan.
> - **Exosphere**: The outermost, extremely thin layer of an atmosphere, where particles rarely collide and can escape to space. Mercury, the Moon and many icy moons have only an exosphere.
> - **Thermal equilibrium (planet)**: The state where absorbed power equals emitted power, so the temperature doesn't change with time.
> - **Blackbody**: An ideal emitter and absorber with emissivity 1 at all wavelengths and angles. It emits σT⁴ per unit area.
> - **Solar constant**: The solar power per unit area arriving perpendicular to the beam at 1 AU, about 1370 W m⁻².
> - **Albedo**: The fraction of incoming sunlight a body reflects (0 to 1).
> - **Effective (equilibrium) temperature**: The temperature a body would have if it were a blackbody radiating away exactly the sunlight it absorbs: $T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$.
> - **Greenhouse effect**: Warming of a planet's lower atmosphere and surface because the atmosphere lets visible sunlight in but absorbs part of the outgoing infrared radiation.
> - **Atmospheric window**: A wavelength band where the atmosphere absorbs little infrared, so the surface can be seen (and can cool) directly to space, e.g. 8–9 μm and 11–13 μm on Earth.
> - **Hydrostatic equilibrium (atmosphere)**: The balance between gravity and the vertical pressure gradient: dp/dz = −ρg.
> - **Scale height**: The height over which pressure or density falls by a factor e (to 36.8 %): H = kT/(mg). About 8 km on Earth, 21 km on Titan and 60 km on Pluto.
> - **Atmospheric stability**: The tendency of an atmosphere to resist (stable) or enhance (unstable) vertical motion of air. It depends on the lapse rate.
> - **Adiabatic process**: A process with no heat exchanged with the surroundings. Rising air parcels are large enough to expand and cool adiabatically.
> - **Lapse rate**: The rate at which temperature falls with altitude, Γ = −dT/dz.
> - **Dry adiabatic lapse rate**: The cooling rate of a rising parcel of dry air with no condensation, about 10 °C per km on Earth (g/$c_{p}$).
> - **Troposphere**: The lowest layer, where temperature falls with height and weather and clouds occur. It ends at the tropopause (temperature minimum).
> - **Tropopause**: The temperature minimum at the top of the troposphere.
> - **Stratosphere**: The layer above the troposphere, where temperature rises with height (ozone absorbing UV on Earth). It ends at the stratopause (temperature maximum).
> - **Mesosphere**: The layer above the stratosphere where temperature falls again (or is nearly isothermal), giving a second minimum at the mesopause.
> - **Thermosphere**: The layer above the mesosphere where solar UV and X-ray absorption makes temperature rise strongly with height.
> - **Ionosphere**: The region of the upper atmosphere (alongside the thermosphere) with many free electrons and ions made by solar UV and X-rays.
> - **Plasma**: A gas of charged particles that is neutral overall.
> - **Plasma frequency**: The natural oscillation frequency of a plasma, $\omega _{p}$ = √($N_{e}$ e²/($\varepsilon ₀m_{e}$)). EM waves at or below it are reflected.
> - **Coriolis force**: The fictitious force −2mΩ × v felt by a moving object in a rotating frame. It deflects motion to the right in the northern hemisphere and to the left in the southern.
> - **Coriolis frequency**: f = 2Ω sin φ, the angular frequency of inertial circles at latitude φ.
> - **Inertial circle**: The circular path air would follow if only the Coriolis force acted on it (clockwise in the north, anticlockwise in the south), radius v/f.
> - **Cyclone**: A low-pressure system with rising air and surface convergence, turning anticlockwise in the northern hemisphere and clockwise in the southern.
> - **Anticyclone**: A high-pressure system with sinking air and surface divergence, turning clockwise in the northern hemisphere and anticlockwise in the southern.
> - **Geostrophic approximation**: Treating large-scale flow as a balance between the pressure-gradient force and the Coriolis force, so wind flows along isobars.
> - **Thermal wind**: The westerly wind in both hemispheres produced when the equator-to-pole pressure gradient drives air poleward and the Coriolis force deflects it.
> - **Jet stream**: The fast west-to-east flow at mid-latitudes formed by the thermal wind.
> - **Hadley cell**: A convection cell where warm air rises at the equator, moves poleward aloft, sinks and returns towards the equator near the surface.
> - **Zones and belts**: The light (zones) and dark (belts) cloud bands on Jupiter and Saturn, made by many convection cells per hemisphere on fast-rotating planets.
> - **Condensation flow**: A seasonal change in a thin atmosphere's pressure caused by the main gas freezing onto the winter pole and subliming from the summer pole, as on Mars (CO₂) and Pluto.
> - **Great Red Spot**: Jupiter's giant, long-lived (300+ years) anticyclone at 22° S, cooler than its surroundings and rotating anticlockwise every ~6 days.
> - **Gravity wave (atmospheric)**: A wave in a stably layered atmosphere where buoyancy is the restoring force, e.g. the stationary wave in Venus's clouds above Aphrodite Terra.

> [!fold]- L11 Exoplanets · 26
> [[PS L11 Definitions|Open the L11 definitions page ›]]
> 
> - **Exoplanet**: A planet orbiting a star other than the Sun.
> - **51 Pegasi b**: The first exoplanet found round a normal (Sun-like) star, in 1995 by radial velocity: a hot Jupiter with a 4.2-day orbit.
> - **Radial velocity method (Doppler spectroscopy)**: Detecting a planet from the periodic Doppler shift of its star's spectral lines as the star orbits the common centre of mass.
> - **Radial velocity**: The component of an object's velocity along our line of sight, towards or away from us.
> - **Doppler shift**: The change in observed wavelength due to motion along the line of sight: Δλ/λ = Δv/c.
> - **Semi-amplitude (RV)**: Half the peak-to-peak variation in a star's radial velocity, e.g. 55.65 m/s for 51 Peg.
> - **Centre of mass (barycentre)**: The point that a star and its planet both orbit.
> - **Orbital inclination (i)**: The tilt of an orbit to the plane of the sky; i = 90° is edge-on. Radial velocity only measures v sin i.
> - **Hot Jupiter**: A giant planet orbiting very close to its star (< 0.05 AU), heated to 1000–2000 K.
> - **Selection bias (detection bias)**: The tendency of a method to find certain kinds of planet more easily: RV favours massive, close-in planets in edge-on orbits.
> - **Transit**: A planet passing in front of its star as seen from Earth, blocking some of the starlight.
> - **Transit depth**: The fractional drop in the star's flux during a transit: ΔF/F₀ = ($R_{p}$/R*)².
> - **Ingress and egress**: Ingress: the planet moving onto the star's disk at the start of a transit. Egress: moving off it at the end.
> - **Impact parameter**: The perpendicular distance of the transit chord from the centre of the star's disk, in units of R* (0 ≤ b ≤ 1).
> - **Photometry**: Measuring the brightness (flux) of an astronomical object.
> - **Flux**: Energy per unit time per unit area (W m⁻²).
> - **Luminosity**: Total energy emitted per unit time (W).
> - **Transmission spectrum**: The spectrum of starlight that has passed through a transiting planet's atmosphere, showing its absorption features.
> - **Secondary eclipse**: The planet passing behind its star. Subtracting the star-only spectrum from the star + planet spectrum gives the planet's own emission or reflection spectrum.
> - **Direct imaging**: Photographing a planet separately from its star, easiest in the infrared for young, hot, distant planets (e.g. HR 8799).
> - **Transit timing variations (TTV)**: Changes in the timing of a planet's transits caused by the gravity of another (possibly unseen) planet.
> - **Gravitational microlensing**: A foreground star's and planet's gravity magnifying a background star's light; the planet adds a short extra brightening. Finds planets far from their star.
> - **Tidal locking (hot Jupiter)**: Rotation synchronised with the orbit, so one hemisphere always faces the star.
> - **Roche lobe**: The region round a planet where its gravity dominates over the star's; gas beyond it is lost.
> - **Jeans escape**: Thermal escape of the fastest gas particles from the top of an atmosphere. Too weak to explain HD 209458b's hydrogen cloud.
> - **Lyman-α**: The ultraviolet hydrogen line (121.6 nm) used to detect escaping hydrogen around transiting planets.

## 🧩 Derivations
> [!fold]- L01 Overview of the Solar System · 1
> [[PS L01 Derivations|Open the L01 derivations page ›]]
> 
> - **Why a sidereal day is about 4 minutes shorter than a solar day**: $t_{\text{solar}} - t_{\text{sid}} \approx 4\ \text{min}$

> [!fold]- L02 Orbital Dynamics and Tidal Effects · 4
> [[PS L02 Derivations|Open the L02 derivations page ›]]
> 
> - **Kepler's second law from angular momentum**: $\frac{dA}{dt} = \frac{L}{2m}$
> - **Kepler's third law for an ellipse**: $P^2 = \frac{4\pi^2}{GM}a^3$
> - **Angular momentum from the orbit equation (Sheet 1 Q6)**: $L^2 = a(1-e^2)GMm^2$
> - **Roche limit approximation**: $r_{\text{Roche}} \approx 1.44\,R\left(\rho_P/\rho\right)^{1/3}$

> [!fold]- L03 Origin of the Solar System · 1
> [[PS L03 Derivations|Open the L03 derivations page ›]]
> 
> - **Why a collapsing cloud forms a disk**

> [!fold]- L04 Minor Bodies · 2
> [[PS L04 Derivations|Open the L04 derivations page ›]]
> 
> - **Radiation vs solar wind pressure at Jupiter (Sheet 2 Q8)**: $P_{\text{rad}} \approx 1.8\times10^{-7}\,\text{Pa} \gg \rho V^2 \approx 1.3\times10^{-10}\,\text{Pa}$
> - **Equilibrium temperature**: $T_e = \left(\frac{F(1-A)}{4\sigma R^2}\right)^{1/4}$

> [!fold]- L05 Planetary Rings · 2
> [[PS L05 Derivations|Open the L05 derivations page ›]]
> 
> - **Where is a resonance with a moon?**: $r_{\text{res}} = r_{\text{moon}}(p/q)^{2/3}$
> - **Why a radial spoke shears**: $\omega \propto r^{-3/2}$

> [!fold]- L06 Planetary Interiors · 5
> [[PS L06 Derivations|Open the L06 derivations page ›]]
> 
> - **Radiometric age formula**: $t = \tau\ln\left(\frac{n}{N}+1\right)$
> - **Gravitational energy of a uniform sphere**: $U = -\frac{3GM^2}{5R}$
> - **Jupiter's contraction rate**: $\frac{dR}{dt} \approx 0.6\ \text{mm yr}^{-1}$
> - **Hydrostatic equilibrium**: $\frac{dP}{dr} = -\frac{Gm(r)\rho(r)}{r^2}$
> - **Lower limit on central pressure**: $P_c > \frac{GM^2}{8\pi R^4}$

> [!fold]- L08 The Sun and Solar Wind · 1
> [[PS L08 Derivations|Open the L08 derivations page ›]]
> 
> - **Sunspot temperature from pressure balance**: $T_{\text{spot}} \approx T_{\text{phot}}\left(1 - \frac{B_{\text{spot}}^2}{2\mu_0 P_{\text{phot}}}\right)$

> [!fold]- L09 Planetary Magnetospheres · 3
> [[PS L09 Derivations|Open the L09 derivations page ›]]
> 
> - **Gyroradius and gyrofrequency**: $r_g = \frac{m v_\perp}{qB},\quad \omega_g = \frac{qB}{m}$
> - **Mirror point**: $B_m = \frac{B_0}{\sin^2\alpha_0}$
> - **Moon orbital period from the field period (Exam 2023 Q9)**: $\frac{1}{P_{\text{orb}}} = \frac{1}{P_{\text{rot}}} - \frac{1}{P_{\text{syn}}}$

> [!fold]- L10 Planetary Atmospheres · 6
> [[PS L10 Derivations|Open the L10 derivations page ›]]
> 
> - **Effective temperature of a planet**: $T_e = \left[\frac{F(1-A)}{4\sigma R^2}\right]^{1/4}$
> - **The solar constant**: $F = \frac{\sigma T_\odot^4 R_\odot^2}{d^2} \approx 1370\ \text{W m}^{-2}$
> - **Pressure falls exponentially with height**: $p = p_0 e^{-z/H},\quad H = \frac{kT}{mg}$
> - **Mass of an atmosphere from its surface pressure**: $M_{atm} = \frac{4\pi R^2 p_0}{g}$
> - **Why rising air cools**: $\Gamma_d = -\frac{dT}{dz} = \frac{g}{c_p} \approx 10\ \text{K km}^{-1}$
> - **Westerly thermal wind in both hemispheres**: $\text{PGF poleward} + \text{Coriolis} \Rightarrow \text{westerly jets in both hemispheres}$

> [!fold]- L11 Exoplanets · 3
> [[PS L11 Derivations|Open the L11 derivations page ›]]
> 
> - **Transit depth**: $\frac{\Delta F}{F_0} = \left(\frac{R_p}{R_*}\right)^2$
> - **Radial velocity from a Doppler shift**: $\Delta v = c\,\frac{\Delta\lambda}{\lambda}$
> - **Exoplanet temperature from its star's luminosity**: $R = \sqrt{\frac{F(1-A)}{4\sigma T_e^4}}$


> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
