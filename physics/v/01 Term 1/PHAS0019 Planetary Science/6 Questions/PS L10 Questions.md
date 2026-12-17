---
cssclasses: ["oc-page", "oc-site", "oc-exam"]
tags: ["phys/PS", "phys/PS/L10"]
module: "PS"
lecture: 10
---

> [!site]
> [[00 Home|⚛ Physics]] [[Search|Search notes, definitions, equations…]] **[[Modules|Modules]]** [[Specification|Spec]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[Exams|Exams]] [[3D Models|3D]] [[To-Do|To-Do]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Modules", "Modules"], ["PS Home", "🪐 Planetary Sci"], [null, "L10"]]})
```
> [!tabs]
> [[PS L10 - Planetary Atmospheres|Notes]] [[PS L10 Slides|Slides]] [[PS L10 Definitions|Defs]] [[PS L10 Equations|Eqns]] [[PS L10 Derivations|Derivs]] [[PS L10 Flashcards|Cards]] **Questions** [[PS L09 Questions|◀ L09]] [[PS L11 Questions|L11 ▶]]

# L10 · Questions

> [!lede]
> 31 exam-style questions and 29 true/false checks for Planetary Atmospheres. Practise them interactively in the [[PS Question Bank|❓ Question Bank]] (it tracks marks), or work through them here.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/lechead", {"mod": "PS", "lec": 10, "page": "qs"})
```
> [!question] Q1 · 3 marks
> What two properties of a body decide whether it can hold on to an atmosphere, and why?
>
> > [!success]- Mark scheme
> > Its surface temperature, which sets the thermal kinetic energy of the gas particles [1]. Its mass and size, which set the depth of its gravitational potential well [1]. If the particles' kinetic energy is comparable to the energy needed to escape, the gas is lost; cold, massive bodies keep their atmospheres [1].

> [!question] Q2 · 4 marks
> State the main constituent(s) of the atmospheres of (a) Jupiter and Saturn, (b) Uranus and Neptune, (c) Venus and Mars, (d) Earth, Titan and Pluto.
>
> > [!success]- Mark scheme
> > (a) Hydrogen, then helium [1]. (b) H₂ and He with methane, which makes them blue [1]. (c) CO₂ [1]. (d) N₂ [1].

> [!question] Q3 · 3 marks
> Distinguish primary and secondary atmospheres, with examples.
>
> > [!success]- Mark scheme
> > Primary atmospheres were captured from the solar nebula: H₂ and He, little changed, e.g. Jupiter, Saturn, Uranus, Neptune [1]. Secondary atmospheres were made later by outgassing from the interior (CO₂, N₂, H₂O…) [1] and changed by escape and chemistry, e.g. Venus, Earth, Mars, Titan [1].

> [!question] Q4 · 4 marks
> Derive the effective temperature of a planet of albedo A at R AU from the Sun, stating your assumptions and defining all terms.
>
> > [!success]- Mark scheme
> > Assume an isothermal blackbody sphere of radius a in equilibrium [1]. Absorbed: πa²F(1 − A)/R², F = solar constant at 1 AU [1]. Emitted: $4\pi a²\sigma T_{e}$⁴ [1]. Equate: $T_{e}$ = [F(1 − A)/(4σR²)]${}^{1/4}$; the radius cancels [1].

> [!question] Q5 · 3 marks
> Using F = 1370 W m⁻², find the effective temperature of Mars (R = 1.52 AU, A = 0.15).
>
> > [!success]- Mark scheme
> > $T_{e}$⁴ = 1370 × 0.85/(4 × 5.67 × 10⁻⁸ × 1.52²) [1] = 2.22 × 10⁹ K⁴ [1], $T_{e}$ ≈ 217 K (measured ≈ 220 K) [1].

> [!question] Q6 · 3 marks
> Jupiter (R = 5.20 AU, A = 0.58) has a measured effective temperature of about 130 K. Find the predicted $T_{e}$ and say what the difference implies.
>
> > [!success]- Mark scheme
> > $T_{e}$ = [1370 × 0.42/(4 × 5.67 × 10⁻⁸ × 5.20²)]${}^{1/4}$ ≈ 98 K [2]. The measured value is higher, so Jupiter radiates more than it absorbs: it has an internal heat source (left over from formation and contraction) [1].

> [!question] Q7 · 3 marks
> Treat the Sun as a 5780 K blackbody of radius 6.955 × 10⁸ m. Find its luminosity and the solar constant at 1 AU (1.496 × 10¹¹ m).
>
> > [!success]- Mark scheme
> > L = σT⁴ × 4πR² = 5.67 × 10⁻⁸ × 5780⁴ × 4π(6.955 × 10⁸)² ≈ 3.85 × 10²⁶ W [2]. F = L/(4π(1.496 × 10¹¹)²) ≈ 1370 W m⁻² [1].

> [!question] Q8 · 4 marks
> Explain the greenhouse effect with reference to the spectra of the Sun and the Earth.
>
> > [!success]- Mark scheme
> > The Sun (~5800 K) emits mostly visible/UV; Earth (~250–290 K) emits in the infrared; the two curves barely overlap [1]. The atmosphere absorbs little visible light, so sunlight reaches the surface [1]. Greenhouse gases (H₂O, CO₂, CH₄…) absorb strongly in the IR, except in a few windows, so part of Earth's outgoing radiation is absorbed and heats the atmosphere [1]. More greenhouse gas absorbs more IR, so the surface warms (climate change from fossil-fuel CO₂) [1].

> [!question] Q9 · 2 marks
> Define the scale height of an atmosphere and state what it depends on.
>
> > [!success]- Mark scheme
> > The height over which pressure (or density) falls by a factor e, to 36.8 % [1]. H = kT/(mg): larger for higher temperature, lighter molecules and weaker gravity [1].

> [!question] Q10 · 3 marks
> Estimate Titan's scale height: T = 94 K, g = 1.35 m s⁻², atmosphere of N₂ (m = 28 u, 1 u = 1.66 × 10⁻²⁷ kg).
>
> > [!success]- Mark scheme
> > m = 28 × 1.66 × 10⁻²⁷ = 4.65 × 10⁻²⁶ kg [1]. H = kT/(mg) = 1.38 × 10⁻²³ × 94/(4.65 × 10⁻²⁶ × 1.35) [1] ≈ 2.1 × 10⁴ m ≈ 21 km, much bigger than Earth's 8 km [1].

> [!question] Q11 · 3 marks
> Mars has radius 3390 km, g = 3.71 m s⁻² and surface pressure 610 Pa. Estimate the mass of its atmosphere.
>
> > [!success]- Mark scheme
> > Surface pressure = weight per area, so M = 4πR²p₀/g [1] = 4π(3.39 × 10⁶)² × 610/3.71 [1] ≈ 2.4 × 10¹⁶ kg [1].

> [!question] Q12 · 4 marks
> Explain why a rising parcel of air cools, and what is meant by the dry adiabatic lapse rate.
>
> > [!success]- Mark scheme
> > As it rises it moves into lower pressure and expands [1]. Expanding does work on the surrounding air, using its internal energy, so its temperature falls [1]. Parcels are large, so heat exchange with the surroundings is negligible: the process is adiabatic [1]. Without condensation the cooling rate is the dry adiabatic lapse rate, about 10 °C per km on Earth [1].

> [!question] Q13 · 3 marks
> How does the lapse rate decide whether an atmosphere is stable to convection?
>
> > [!success]- Mark scheme
> > Compare the real temperature profile with the adiabatic cooling of a rising parcel [1]. If the air cools faster with height than the parcel does, the parcel stays warmer and lighter than its surroundings and keeps rising: unstable, convection [1]. If the air cools more slowly (or warms, as in the stratosphere), the parcel becomes cooler and sinks back: stable [1].

> [!question] Q14 · 5 marks
> Sketch Earth's temperature–altitude profile. Name each layer and boundary and say what happens to the temperature in each.
>
> > [!success]- Mark scheme
> > Troposphere (0–~12 km): T falls with height, weather and clouds; tropopause minimum [1]. Stratosphere (to ~50 km): T rises (ozone absorbs UV); stratopause maximum [1]. Mesosphere (to ~85 km): T falls; mesopause minimum [1]. Thermosphere: T rises strongly from solar UV/X-ray absorption [1]. Exosphere: outermost layer, particles escape [1].

> [!question] Q15 · 3 marks
> What is the ionosphere, and how was it discovered?
>
> > [!success]- Mark scheme
> > A region of the upper atmosphere, alongside the thermosphere, with many free electrons and ions made by solar UV and X-rays (and meteors): a plasma [1]. Radio waves below the plasma frequency are reflected [1]. Radio signals were received far beyond the horizon, so they must have bounced off an ionised layer [1].

> [!question] Q16 · 4 marks
> Explain the Coriolis effect and its direction in each hemisphere. Is it a real force?
>
> > [!success]- Mark scheme
> > In a rotating frame a moving object appears to be deflected: $F_{c}$ = −2mΩ × v, perpendicular to its velocity [1]. Motion is deflected to the right in the northern hemisphere and to the left in the southern [1]. It is fictitious: it appears only in the rotating frame and vanishes in an inertial frame [1]. It is stronger on faster-rotating planets and zero at the equator for horizontal motion (f = 2Ω sin φ) [1].

> [!question] Q17 · 4 marks
> Compare cyclones and anticyclones: pressure, vertical motion and sense of rotation in each hemisphere.
>
> > [!success]- Mark scheme
> > Cyclone: low pressure, surface convergence, rising air [1]; anticlockwise in the north, clockwise in the south [1]. Anticyclone: high pressure, sinking air, surface divergence [1]; clockwise in the north, anticlockwise in the south [1].

> [!question] Q18 · 3 marks
> In the geostrophic approximation, why does wind flow round a low-pressure centre rather than straight into it?
>
> > [!success]- Mark scheme
> > Air starts moving towards the low under the pressure-gradient force [1]. Coriolis deflects it (right in the north) until the two forces balance [1]. The balanced flow runs along the isobars, circling the low (anticlockwise in the north) [1].

> [!question] Q19 · 4 marks
> Explain the origin of the thermal wind and the jet streams, and why they are westerly in both hemispheres.
>
> > [!success]- Mark scheme
> > The equator is heated more than the poles, so there is a pressure gradient with higher pressure near the equator aloft [1]. It drives air poleward [1]; Coriolis deflects it right in the north and left in the south [1]. Both forces reverse across the equator, so the flow turns eastward in both: westerly jets at mid-latitudes [1].

> [!question] Q20 · 4 marks
> Describe a Hadley cell. Why does Earth have three cells per hemisphere, Venus none, and Jupiter many?
>
> > [!success]- Mark scheme
> > Warm air rises at the equator (heavy rain as water condenses), moves poleward aloft, sinks and returns at the surface [1]. On Earth Coriolis deflects the flow before it reaches the pole, breaking each hemisphere into three cells [1]. Venus rotates so slowly that Coriolis is negligible: its winds flow E–W round the planet with no Hadley cells [1]. Jupiter rotates in under 10 h, so Coriolis is strong and gives many cells: belts and zones [1].

> [!question] Q21 · 3 marks
> Why are Jupiter's and Saturn's atmospheres banded, and why is Saturn's colouring more subdued?
>
> > [!success]- Mark scheme
> > Fast rotation (~10 h) organises the flow into many convection cells: light zones and dark belts [1]. Clouds of NH₃, NH₄SH and H₂O condense at different heights [1]. Saturn is twice as far from the Sun and colder, so its clouds form deeper where it is warmer, hidden beneath haze: more muted colours [1].

> [!question] Q22 · 3 marks
> Why are Uranus and Neptune blue, and why is Neptune's weather more active than Uranus's?
>
> > [!success]- Mark scheme
> > Methane gas absorbs red light and methane clouds reflect blue light back to space [2]. Neptune has an internal heat source, which drives a more active atmosphere (Great Dark Spots, fast winds) [1].

> [!question] Q23 · 4 marks
> Describe Jupiter's Great Red Spot. What does its long life imply?
>
> > [!success]- Mark scheme
> > A huge anticyclonic storm centred at 22° S covering ~10° of latitude, 15 000–26 000 km across [1], cooler than its surroundings and turning anticlockwise every ~6 days [1]. It is at least 300 years old [1]. It would fade within a few years without a continuous energy source (e.g. absorbing smaller eddies, internal heat) [1].

> [!question] Q24 · 3 marks
> Pluto's distance from the Sun varies between 29.7 and 49.3 AU. By what factor does the sunlight vary, and what will happen to its atmosphere?
>
> > [!success]- Mark scheme
> > Flux ∝ 1/d², so it varies by (49.3/29.7)² ≈ 2.8 [1]. Since perihelion (1989) Pluto has been cooling [1]; the N₂ atmosphere will condense onto the surface (condensation flow, as at Mars) and won't return to today's level until ~2237 [1].

> [!question] Q25 · 3 marks
> What did the impact of Comet Shoemaker–Levy 9 do to Jupiter?
>
> > [!success]- Mark scheme
> > The comet was captured by Jupiter and broke into ~21 fragments inside the Roche limit [1]. In July 1994 they hit at ~60 km/s, leaving dark scars in the clouds for months [1] and changing the local atmospheric composition and temperature [1].

> [!question] Q26 · 1 mark · PS Sheet 4 Q8
> A planet was imaged from orbit in May 2003 and again in July 2003. All features visible in the first image had disappeared in the second. Why might this be?
>
> > [!success]- Mark scheme
> > A regional or global dust storm temporarily hid the surface features, like those seen on Mars [1].

> [!question] Q27 · 6 marks · PS Exam 2022 Q1g
> Venus's surface pressure is 9300 kPa and Earth's 101 kPa. At what altitude on Venus does the pressure equal Earth's surface pressure? Assume constant T = 475 °C, g = 8.87 m s⁻², mean molecular mass 7.305 × 10⁻²⁶ kg. Is constant T reasonable, and how would the real altitude compare?
>
> > [!success]- Mark scheme
> > Scale height H = kT/(mg) = 1.38 × 10⁻²³ × 748 / (7.305 × 10⁻²⁶ × 8.87) ≈ 15.9 km [2]. p = $p₀e^{-z/H}$, so z = H ln(9300/101) = 15.9 × 4.52 ≈ 72 km [2]. No: temperature falls with height, so the real scale height shrinks with altitude and the pressure drops faster: the real altitude is lower [2].

> [!question] Q28 · 6 marks · PS Exam 2021 Q2d
> The ISS orbits Earth at 420 km. Scale heights are 8 km (Earth) and 21 km (Titan); surface pressures are 101 kPa and 147 kPa. Could the ISS orbit Titan at 420 km? Define your terms.
>
> > [!success]- Mark scheme
> > p = $p₀e^{-z/H}$, where p is pressure, p₀ surface pressure, z altitude, H scale height [3]. Earth: p = 1.6 × 10⁻²³ p₀,E [1]. Titan: p = 1.455 × $e^{-20}$ p₀,E = 3.0 × 10⁻⁹ p₀,E [1]. Titan's pressure at 420 km is ~10¹⁴ times higher, so the ISS could not orbit there [1].

> [!question] Q29 · 1 mark · PS Exam 2021 Q2e
> If an ISS-type spacecraft orbited Saturn or one of its moons, how would its power supply need to change?
>
> > [!success]- Mark scheme
> > Sunlight is ~1/90 as intense at 9.5 AU, so the solar panels would need to be far larger (or use a nuclear/RTG source) [1].

> [!question] Q30 · 5 marks · PS Exam 2023 Q6
> Two balloons released at the equator rise to the tropopause; one drifts south, the other north. Which direction will they end up moving after a few days, and why?
>
> > [!success]- Mark scheme
> > At the tropopause air flows poleward from the equator in the Hadley cell (rising warm air diverges) [2]. The Coriolis effect deflects moving air to the right in the north and the left in the south [2], so both balloons end up moving eastwards (westerly flow, subtropical jets) [1].

> [!question] Q31 · 6 marks · PS Exam 2023 Q3
> Mars's surface pressure has two maxima and two minima each Martian year. What causes this, and why are the two minima different depths?
>
> > [!success]- Mark scheme
> > CO₂ (the main gas) freezes out onto the winter polar cap, lowering the pressure, and sublimes back in spring [2]; this happens alternately at each pole, giving two cycles a year [1]. Mars's eccentric orbit makes the southern winter longer and colder (aphelion), so more CO₂ freezes out at the south pole and that minimum is deeper [3].

## True or false?
- A comet's coma counts as an atmosphere. → **False**. It isn't gravitationally bound to the nucleus.
- Hot, small bodies tend to lose their atmospheres. → **True**. Fast molecules and a shallow gravity well.
- The giant planets have primary atmospheres. → **True**. Captured H₂ and He from the nebula.
- Earth's atmosphere is primary. → **False**. It is secondary: outgassed and reworked.
- Venus and Mars both have CO₂-dominated atmospheres. → **True**. Earth, Titan and Pluto are N₂-dominated.
- A planet's effective temperature depends on its radius. → **False**. The radius cancels: absorbing area πa² and emitting area 4πa² both scale with a².
- A higher albedo gives a lower effective temperature. → **True**. Less sunlight is absorbed.
- Jupiter's measured temperature is higher than its predicted equilibrium temperature. → **True**. It has an internal heat source.
- The solar flux at 2 AU is half that at 1 AU. → **False**. It is a quarter: inverse square law.
- The atmosphere is nearly transparent to sunlight but absorbs much of Earth's infrared. → **True**. That is the greenhouse effect.
- Pressure falls by a factor e in one scale height. → **True**. To 36.8 %.
- A heavier gas has a larger scale height. → **False**. H = kT/(mg), so heavier molecules give a smaller H.
- Titan's scale height is larger than Earth's. → **True**. ~21 km vs ~8 km: weak gravity and cold N₂.
- Rising air cools because it expands and does work. → **True**. An adiabatic process.
- Temperature rises with height in the troposphere. → **False**. It falls; it rises in the stratosphere and thermosphere.
- The tropopause is a temperature minimum. → **True**. The stratopause is a maximum.
- The ionosphere reflects radio waves below the plasma frequency. → **True**. Which is how it was discovered.
- The Coriolis force is a real force. → **False**. It is fictitious and only appears in a rotating frame.
- In the northern hemisphere moving air is deflected to the right. → **True**. To the left in the southern hemisphere.
- Cyclones are high-pressure systems. → **False**. They are low-pressure systems with rising air.
- Anticyclones turn clockwise in the northern hemisphere. → **True**. And anticlockwise in the southern.
- The thermal wind is westerly in both hemispheres. → **True**. The pressure gradient and Coriolis both flip at the equator.
- Venus has strong Hadley cells. → **False**. Its very slow rotation gives almost no Coriolis effect; winds just flow round the planet.
- Earth has three circulation cells per hemisphere. → **True**. Coriolis breaks the single Hadley cell up.
- Jupiter's light bands are zones and dark bands are belts. → **True**. Many convection cells from fast rotation.
- The Great Red Spot is a cyclone. → **False**. It is an anticyclone, turning anticlockwise in the southern hemisphere.
- Methane makes Uranus and Neptune blue. → **True**. It absorbs red light.
- Mars's surface pressure changes with the seasons. → **True**. CO₂ freezes onto and sublimes off the polar caps.
- Pluto's atmosphere will keep thickening as it moves away from the Sun. → **False**. It is cooling and the atmosphere will freeze out.

> [!pagefoot]
> [[00 Home|⌂ Home]] · [[Modules|📚 Modules]] · [[To-Do|✅ To-Do]] · [[Progress|🏆 Progress]] · [[Help - Start Here|❓ Help]]
