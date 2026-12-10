---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/study-tools"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Required Practicals"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Molecule Index|Molecules]] [[Formula and Data Sheet|Data Sheet]] [[Data Book Home|Data Book]] [[Reagents|Reagents]] [[Reaction Map|Reaction Map]] [[Named Reactions|Named]] **Required Practicals**

# OCR Required Practicals (PAG 1–12)

> [!lede]
> All twelve Practical Activity Groups: method, apparatus diagram, why each step is done, the mistakes that lose marks, and exam questions with folded model answers

> [!about]- How this page works
> Start with the uncertainty section, because every PAG uses it. The organic techniques have full walkthroughs on [[Practicals]].

OCR A-level Chemistry A (H432) has twelve **Practical Activity Groups (PAGs)**. You must do at least one activity from each group for the Practical Endorsement, and the written papers test the same skills: reading apparatus, explaining steps, working out uncertainties and spotting errors. Each PAG below has the method, a diagram where one helps, the reason for each step, the mistakes that lose marks, and exam-style questions with folded model answers.

The organic techniques (reflux, distillation, separating funnel, Büchner filtration, recrystallisation, melting point, TLC) have their own full walkthroughs on [[Practicals]]. PAG 5, 6 and 7 below summarise them and point you there.

> [!why] The twelve groups at a glance
> | PAG | Activity | Core skill | Topic |
> |---|---|---|---|
> | 1 | Moles determination | weighing, gas volumes, heating to constant mass | 2.1.3 |
> | 2 | Acid–base titration | making a standard solution, titration, concordant results | 2.1.4, 2.1.5 |
> | 3 | Enthalpy determination | calorimetry, extrapolating a cooling curve | 3.2.1 |
> | 4 | Qualitative analysis of ions | test-tube tests for anions and cations | 3.1.4 |
> | 5 | Synthesis of an organic liquid | reflux, distillation, separating funnel | 4.2.3 |
> | 6 | Synthesis of an organic solid | Büchner filtration, recrystallisation, melting point | 6.2.5 |
> | 7 | Qualitative analysis of organic functional groups | test-tube tests | 4.2.4, 6.3.1 |
> | 8 | Electrochemical cells | building cells, measuring E(cell) | 5.2.3 |
> | 9 | Rates of reaction: continuous monitoring | gas volume or mass against time | 3.2.2, 5.1.1 |
> | 10 | Rates of reaction: initial rates | clock reactions, 1/t as a rate | 5.1.1 |
> | 11 | pH measurement | pH meter, titration curves, buffers | 5.1.3 |
> | 12 | Research skills | planning from sources, referencing | all |

## Uncertainty: the maths in every PAG

| Apparatus | Typical uncertainty | Notes |
|---|---|---|
| 2 d.p. balance | ±0.005 g per reading | a mass by difference uses **two** readings, so ±0.01 g |
| 3 d.p. balance | ±0.0005 g per reading | ±0.001 g by difference |
| 25.0 cm³ pipette (class B) | ±0.06 cm³ | one reading |
| 250 cm³ volumetric flask | ±0.2 cm³ | one reading |
| Burette | ±0.05 cm³ per reading | a titre uses two readings, so ±0.10 cm³ |
| 100 cm³ gas syringe | ±0.5 cm³ | |
| 100 cm³ measuring cylinder | ±0.5 cm³ | |
| Thermometer marked every 1 °C | ±0.5 °C per reading | a temperature change uses two readings, so ±1 °C |

**Percentage uncertainty** = (uncertainty ÷ measured value) × 100. To lower it, measure a **larger quantity** (bigger mass, bigger titre, bigger temperature change) or use more precise apparatus.

> [!mistake] Uncertainty mistakes
> - Forgetting that a **difference** (titre, mass by difference, ΔT) uses two readings, so the uncertainty doubles.
> - Saying "repeat the experiment" to reduce **uncertainty**. Repeats improve reliability and let you spot anomalies; they do not change the uncertainty of the apparatus.
> - Quoting a final answer to more significant figures than the least precise measurement allows.

**Q1.** A titre is 23.40 cm³, measured with a burette read to ±0.05 cm³. Calculate the percentage uncertainty in the titre. [1]

> [!worked]- Model answer
> - (2 × 0.05 ÷ 23.40) × 100 = **0.43%** ✓
>
> **Guidance:** The ×2 is needed because the titre is the difference between an initial and a final reading.

## PAG 1: Moles determination

**Purpose.** Find the amount of a substance from a mass or a gas volume, and use it to work out a formula or a relative atomic mass. Three standard versions:

1. **Water of crystallisation:** heat a hydrated salt such as MgSO₄·xH₂O to constant mass and find x.
2. **Molar volume of a gas:** react a known mass of magnesium with excess acid and collect the hydrogen.
3. **Relative atomic mass of a metal:** react a known mass of metal (or carbonate) with excess acid and measure the gas.

![[crucible.svg|520]]

**Method: water of crystallisation**
1. Weigh an empty, dry crucible (and lid).
2. Add about 2 g of the hydrated salt and weigh again.
3. Heat gently at first, then strongly, for a few minutes with the lid slightly open.
4. Let it cool (in a desiccator if available), then weigh.
5. Heat, cool and weigh again. Repeat until two masses agree (**constant mass**).
6. Mass of water lost = (mass before) − (mass after). Find mol of anhydrous salt and mol of water, then the ratio gives x.

| Step | Why |
|---|---|
| Heat gently at first | Strong heating straight away can make the solid **spit** out of the crucible, which loses mass that is not water. |
| Lid slightly open | Water vapour can escape, but solid does not spit out. |
| Cool before weighing | A hot crucible causes convection currents above the balance pan, so readings are inaccurate. |
| Cool in a desiccator | Anhydrous salts absorb water from the air as they cool. |
| Heat to constant mass | Shows that **all** the water has been driven off. |

![[gas-syringe.svg|520]]

**Method: molar volume of a gas**
1. Weigh about 0.05 g of magnesium ribbon (3 d.p. balance), cleaned with emery paper.
2. Put an excess of 1 mol dm⁻³ HCl in a conical flask, connect a gas syringe and check it reads zero.
3. Add the magnesium and replace the bung at once (or start with the magnesium in a small tube that you tip over).
4. When the plunger stops moving, record the volume of hydrogen.
5. Molar volume = volume ÷ mol of H₂ (mol H₂ = mol Mg). Expected value: about 24.0 dm³ mol⁻¹ at RTP.

| Step | Why |
|---|---|
| Clean the magnesium | The oxide coating reacts without making hydrogen, so the gas volume would be too low. |
| Acid in excess | All the magnesium reacts, so mol H₂ = mol Mg. |
| Small mass of Mg | The gas volume must fit in the syringe (0.05 g gives about 50 cm³). |
| Bung straight back on | Gas escapes before the bung is fitted otherwise. |

> [!mistake] PAG 1 errors examiners look for
> - Heating only once and assuming all the water has gone. The calculated x will be **too low**.
> - Saying the hydrated salt "decomposes" when it loses water. Some salts (e.g. CuSO₄ above about 650 °C, or carbonates) do decompose on strong heating, which makes x **too high**.
> - Gas volume too low because gas escaped before the bung went on, or because hydrogen is slightly soluble (minor), or the syringe plunger stuck.
> - Forgetting to convert cm³ to dm³ (÷ 1000) in the molar volume calculation.

**Q1.** 2.46 g of hydrated magnesium sulfate, MgSO₄·xH₂O, was heated to constant mass. The anhydrous MgSO₄ left had a mass of 1.20 g. Calculate x. [3]

> [!worked]- Model answer
> - Mass of water = 2.46 − 1.20 = 1.26 g ✓
> - mol MgSO₄ = 1.20 ÷ 120.4 = 0.00997; mol H₂O = 1.26 ÷ 18.0 = 0.0700 ✓
> - Ratio 0.0700 ÷ 0.00997 = 7.02, so **x = 7** ✓
>
> **Guidance:** ALLOW Mr values to one decimal place. The answer must be a whole number.

**Q2.** A student did not heat the hydrated salt to constant mass. State and explain the effect on the value of x. [2]

> [!worked]- Model answer
> - Some water stays in the solid, so the mass of water lost is too small ✓
> - so the calculated x is **too low** ✓

**Q3.** 0.048 g of magnesium reacted with excess acid and made 46.5 cm³ of hydrogen. Calculate the molar volume of hydrogen in dm³ mol⁻¹. [2]

> [!worked]- Model answer
> - mol Mg = mol H₂ = 0.048 ÷ 24.3 = 1.98 × 10⁻³ mol ✓
> - Molar volume = 0.0465 dm³ ÷ 1.98 × 10⁻³ = **23.5 dm³ mol⁻¹** ✓
>
> **Guidance:** ALLOW 23.5–23.6. ECF from a wrong number of moles.

## PAG 2: Acid–base titration

**Purpose.** Make a **standard solution** (one of exactly known concentration), then use titration to find an unknown concentration, a molar mass or a percentage purity.

![[titration.svg|520]]

**Method: making a standard solution**
1. Weigh the solid accurately in a weighing bottle. Tip it into a beaker and **reweigh the bottle** to get the mass transferred by difference.
2. Dissolve the solid in less distilled water than the final volume. Stir with a glass rod.
3. Pour into a volumetric flask through a funnel. **Rinse** the beaker, rod and funnel into the flask.
4. Add distilled water until the **bottom of the meniscus** sits on the line, adding the last drops with a pipette.
5. Stopper and **invert** the flask several times to mix.

**Method: titration**
1. Rinse the pipette with the solution it will deliver, then pipette 25.0 cm³ into a conical flask. Add 2–3 drops of indicator.
2. Rinse the burette with the solution it will hold, fill it, run some through the tap to fill the jet, and remove the funnel.
3. Do a rough titration first. Then do accurate titrations, adding **dropwise** near the end point and swirling.
4. Read the burette to the nearest 0.05 cm³ at eye level.
5. Repeat until you have **concordant** titres (within 0.10 cm³ of each other). Average only the concordant titres.

| Step | Why |
|---|---|
| Mass by difference | Any solid left in the weighing bottle is not counted, so the mass in the solution is exact. |
| Rinse beaker and funnel into the flask | All the solute ends up in the solution. |
| Invert to mix | Otherwise the solution is not uniform, and each pipetted portion has a different concentration. |
| Rinse pipette and burette with their own solution | Water left inside would **dilute** the solution. |
| Rinse the conical flask with **water** only | It does not matter if water is left in it: the number of moles pipetted in does not change. |
| Fill the jet below the tap | An air bubble in the jet would be counted as titre when it fills. |
| White tile | Makes the colour change easier to see. |
| Dropwise near the end point | One drop is about 0.05 cm³, so you do not overshoot. |

| Indicator | Colour in acid | Colour in alkali | Use for |
|---|---|---|---|
| Methyl orange | red | yellow | strong acid + strong or weak base |
| Phenolphthalein | colourless | pink | strong or weak acid + strong base |

> [!mistake] PAG 2 errors examiners look for
> - Rinsing the conical flask with the solution from the pipette. This adds **extra** moles, so the titre is too high.
> - Averaging all titres, including the rough one or one that is not concordant.
> - Leaving the funnel in the burette: drops from it change the reading.
> - Reading the **top** of the meniscus, or reading from above or below eye level (parallax).
> - Recording burette readings to 1 d.p. They must end in .00 or .05.

**Q1.** 25.0 cm³ of sodium hydroxide was neutralised by 22.50 cm³ of 0.100 mol dm⁻³ HCl. Calculate the concentration of the NaOH. [2]

> [!worked]- Model answer
> - mol HCl = 0.100 × 22.50 ÷ 1000 = 2.25 × 10⁻³ = mol NaOH ✓
> - [NaOH] = 2.25 × 10⁻³ ÷ 0.0250 = **0.0900 mol dm⁻³** ✓

**Q2.** A student rinsed the burette with distilled water before filling it with acid, but did not rinse it with the acid. Explain the effect on the titre. [2]

> [!worked]- Model answer
> - The water left in the burette dilutes the acid ✓
> - so more acid is needed to reach the end point and the titre is **too high** ✓

**Q3.** Titres: rough 24.60, then 24.10, 23.80, 23.85 cm³. Calculate the mean titre. [1]

> [!worked]- Model answer
> - Concordant titres are 23.80 and 23.85, so mean = **23.83 cm³** ✓
>
> **Guidance:** DO NOT ALLOW a mean that includes the rough titre or 24.10 cm³. ALLOW 23.825.

## PAG 3: Enthalpy determination

**Purpose.** Measure an enthalpy change using q = mcΔT. Common versions: neutralisation, displacement (zinc + copper(II) sulfate), dissolving a salt, combustion of an alcohol (spirit burner and copper can), and an **indirect** determination with Hess's law (e.g. ΔH for MgO from Mg + HCl and MgO + HCl).

![[calorimetry.svg|520]]

**Method: reaction in solution**
1. Measure a known volume of solution into a polystyrene cup standing in a beaker.
2. Record the temperature every 30 seconds for 3 minutes to get a steady starting value.
3. At the 3rd minute (or 3½), add the second reactant. Do **not** record a temperature at that moment.
4. Stir and keep recording every 30 seconds until the temperature has been falling steadily for several minutes.
5. Plot temperature against time. Draw a best-fit line through the cooling points and **extrapolate back** to the time of mixing to get the maximum temperature. ΔT = extrapolated maximum − starting temperature.
6. q = m × c × ΔT, with m = mass of solution (assume 1 cm³ = 1 g) and c = 4.18 J g⁻¹ K⁻¹. ΔH = −q ÷ mol of the limiting reactant (in kJ mol⁻¹).

| Step | Why |
|---|---|
| Polystyrene cup and lid | Polystyrene is a good insulator, so less heat is lost to the surroundings. |
| Readings before mixing | Shows the starting temperature is steady. |
| Extrapolate the cooling line back | Heat is lost while the mixture is still reacting, so the highest recorded temperature is too low. The extrapolation corrects for this. |
| Stir | Gives a uniform temperature throughout the solution. |
| Use the limiting reactant for mol | Only that many moles actually react. |

**Combustion of an alcohol.** Weigh the spirit burner before and after, heat a known mass of water in a copper can, and use the mass of alcohol burned. Values come out much **less exothermic** than Data Book values because of heat loss to the air and the can, **incomplete combustion** (soot), and evaporation of the alcohol from the wick.

> [!mistake] PAG 3 errors examiners look for
> - Using the mass of the **solid** reactant as m in q = mcΔT. m is the mass of the **water/solution** being heated.
> - Forgetting the sign: an exothermic reaction has a **negative** ΔH.
> - Leaving q in J while ΔH is asked for in kJ mol⁻¹.
> - Using the highest recorded temperature instead of the extrapolated one.
> - Blaming "human error". Name the specific cause: heat loss, incomplete combustion, evaporation.

**Q1.** 50.0 cm³ of 1.00 mol dm⁻³ HCl was mixed with 50.0 cm³ of 1.10 mol dm⁻³ NaOH. ΔT was 6.6 K. Calculate the enthalpy change of neutralisation. [3]

> [!worked]- Model answer
> - q = 100.0 × 4.18 × 6.6 = 2759 J ✓
> - mol of water formed = mol HCl (limiting) = 0.0500 ✓
> - ΔH = −2.759 kJ ÷ 0.0500 = **−55.2 kJ mol⁻¹** ✓
>
> **Guidance:** The negative sign is needed for the third mark. ALLOW −55 to −55.2.

**Q2.** Explain why the temperature rise is found by extrapolating the cooling curve rather than using the highest temperature recorded. [2]

> [!worked]- Model answer
> - Heat is lost to the surroundings while the reaction is still taking place ✓
> - so the highest recorded temperature is lower than it would be with no heat loss; extrapolating back to the time of mixing estimates the true maximum ✓

**Q3.** A student found ΔcH of ethanol to be −870 kJ mol⁻¹. The Data Book value is −1367 kJ mol⁻¹. Give two reasons for the difference. [2]

> [!worked]- Model answer
> Any two:
> - heat lost to the surroundings (air, the can, the clamp) ✓
> - incomplete combustion of the ethanol ✓
> - ethanol evaporating from the wick, so the mass loss is not all burned ethanol ✓
> - Data Book values are for standard conditions, with water formed as a liquid ✓

## PAG 4: Qualitative analysis of ions

**Purpose.** Identify ions in an unknown solid or solution using test-tube tests. For anions, test **in this order**: carbonate, then sulfate, then halide, because carbonate gives a precipitate with Ba²⁺ and Ag⁺, and sulfate gives one with Ag⁺.

| Ion | Test | Positive result |
|---|---|---|
| CO₃²⁻ | add dilute HNO₃; bubble gas through limewater | effervescence; limewater turns **cloudy** |
| SO₄²⁻ | add Ba(NO₃)₂(aq) (or BaCl₂) | **white** precipitate of BaSO₄ |
| Cl⁻ | add dilute HNO₃ then AgNO₃(aq) | **white** precipitate, dissolves in **dilute** NH₃ |
| Br⁻ | as above | **cream** precipitate, dissolves in **concentrated** NH₃ |
| I⁻ | as above | **yellow** precipitate, does not dissolve in concentrated NH₃ |
| NH₄⁺ | warm with NaOH(aq); test the gas with damp red litmus | litmus turns **blue** (NH₃ given off) |
| Cu²⁺, Fe²⁺, Fe³⁺, Mn²⁺, Cr³⁺ | add NaOH(aq), then excess; for some also NH₃(aq) | coloured hydroxide precipitates (see module 5 transition elements) |

| Step | Why |
|---|---|
| Carbonate test first | Carbonate would give a white precipitate with barium ions (BaCO₃) and with silver ions, giving false positives. |
| Use Ba(NO₃)₂ before AgNO₃ when sulfate is present | Ag₂SO₄ can precipitate; removing sulfate first avoids confusion. |
| Acidify with HNO₃, not HCl or H₂SO₄ | HCl would add Cl⁻ and H₂SO₄ would add SO₄²⁻, giving false positives. |

> [!mistake] PAG 4 errors examiners look for
> - Acidifying with HCl before a silver nitrate test.
> - Writing "precipitate" without a colour, or "clear" when you mean "colourless".
> - Confusing cream (bromide) and yellow (iodide) without the ammonia follow-up.

**Q1.** Explain why dilute nitric acid is added before silver nitrate when testing for halide ions. [2]

> [!worked]- Model answer
> - To remove (react with) any carbonate ions ✓
> - which would otherwise form a precipitate (Ag₂CO₃) with silver ions and give a false positive ✓

**Q2.** Write an ionic equation, with state symbols, for the reaction that gives a cream precipitate with silver nitrate. [1]

> [!worked]- Model answer
> - Ag⁺(aq) + Br⁻(aq) → AgBr(s) ✓

## PAG 5: Synthesis of an organic liquid

**Purpose.** Make, separate and purify an organic liquid, such as **1-bromobutane** from butan-1-ol or **cyclohexene** from cyclohexanol, or ethanal/ethanoic acid by oxidising ethanol.

**Sequence.** Heat under **reflux** → **distil** off the crude product → wash in a **separating funnel** (with NaHCO₃(aq) to remove acid, then water) → **dry** with anhydrous MgSO₄ or CaCl₂ → **redistil**, collecting the fraction within a degree or two of the boiling point.

The full method, diagrams, step reasons and questions are on [[Practicals]] under *Heating under reflux*, *Simple distillation and fractional distillation*, *Separating funnel: washing, extraction and drying* and *Preparing an organic liquid: 1-bromobutane (PAG 5)*.

> [!mistake] PAG 5 errors examiners look for
> - Sealed condenser in reflux, or water entering at the top.
> - Thermometer bulb in the liquid during distillation. It must sit level with the **side arm**, where the vapour leaves.
> - Not releasing the pressure in the separating funnel when washing with sodium hydrogencarbonate (CO₂ builds up).
> - Saying the drying agent is "dissolved". It is filtered or decanted off.

**Q1.** Cyclohexene is made by heating cyclohexanol with concentrated phosphoric acid. The crude distillate is shaken with saturated NaCl solution in a separating funnel. Explain how you would know which layer is the organic layer. [1]

> [!worked]- Model answer
> - Add a little water: the layer that gets bigger is the aqueous layer (or compare densities: cyclohexene, 0.81 g cm⁻³, is less dense than water, so it is the **top** layer) ✓

**Q2.** 10.0 g of butan-1-ol (Mr 74.0) gave 12.3 g of 1-bromobutane (Mr 136.9). Calculate the percentage yield. [2]

> [!worked]- Model answer
> - Theoretical: 10.0 ÷ 74.0 = 0.1351 mol, so 0.1351 × 136.9 = 18.5 g ✓
> - Yield = 12.3 ÷ 18.5 × 100 = **66.5%** ✓

## PAG 6: Synthesis of an organic solid

**Purpose.** Make an organic solid, such as **aspirin** from salicylic acid and ethanoic anhydride, purify it by **recrystallisation**, and check its purity with a **melting point**.

**Sequence.** React → cool to crystallise → **Büchner filtration** under reduced pressure → recrystallise from the **minimum volume of hot solvent** → cool slowly, filter, wash with a little **cold** solvent → dry → measure the melting point (pure aspirin melts sharply at about 136 °C).

The full method, diagrams and questions are on [[Practicals]] under *Filtration under reduced pressure (Büchner)*, *Recrystallisation*, *Melting point determination* and *Preparing an organic solid: aspirin (PAG 6)*.

> [!mistake] PAG 6 errors examiners look for
> - Using lots of hot solvent. Product stays dissolved on cooling, so the yield drops.
> - Washing crystals with **warm** solvent, which redissolves them.
> - Saying an impure solid has a "higher" melting point. Impurities **lower** the melting point and make it melt over a **wider range**.

**Q1.** Explain why the minimum volume of hot solvent is used in recrystallisation. [2]

> [!worked]- Model answer
> - So the solution is saturated with the product when hot ✓
> - and as much product as possible crystallises on cooling, giving a higher yield (soluble impurities stay in solution) ✓

**Q2.** A sample of aspirin melts between 128 and 133 °C. What does this show? [2]

> [!worked]- Model answer
> - The sample is **impure** ✓
> - because it melts below the true melting point (about 136 °C) and over a range, not sharply ✓

## PAG 7: Qualitative analysis of organic functional groups

**Purpose.** Identify functional groups with test-tube tests. Full details, including the test for each group and the observations, are on [[Practicals]] under *Qualitative tests for functional groups (PAG 7)*, and you can practise unknowns in [[Chemical Tests]].

| Group | Test | Positive result |
|---|---|---|
| Alkene C=C | bromine water | orange → **colourless** |
| Haloalkane | warm with ethanolic AgNO₃ (or NaOH, then HNO₃ and AgNO₃) | white / cream / yellow precipitate |
| Carbonyl (aldehyde or ketone) | 2,4-DNP (Brady's reagent) | **orange** precipitate |
| Aldehyde | Tollens' reagent, warm | **silver mirror** |
| Primary/secondary alcohol, aldehyde | acidified K₂Cr₂O₇, warm | orange → **green** |
| Carboxylic acid | NaHCO₃ or Na₂CO₃ | effervescence; CO₂ turns limewater cloudy |
| Phenol | bromine water | decolourises, **white** precipitate |

> [!mistake] PAG 7 errors examiners look for
> - Saying bromine water turns "clear". The answer is **colourless** (clear can be coloured).
> - Heating Tollens' reagent with a flame. Use a hot water bath, because organic compounds are flammable.
> - Expecting a tertiary alcohol to turn dichromate green. It is not oxidised, so the solution stays orange.

**Q1.** Compound X gives an orange precipitate with 2,4-DNP but no change with Tollens' reagent. What can you deduce about X? [2]

> [!worked]- Model answer
> - X contains a carbonyl group (C=O) ✓
> - and is a **ketone**, not an aldehyde ✓

## PAG 8: Electrochemical cells

**Purpose.** Build cells from two half-cells and measure the cell potential, then compare with values worked out from standard electrode potentials.

![[electrochemical-cell.svg|520]]

**Method**
1. Clean metal electrodes with emery paper.
2. Put each metal in a solution of its ions, ideally at 1.00 mol dm⁻³. For ions with no solid metal (e.g. Fe³⁺/Fe²⁺), use a **platinum** electrode in a solution with both ions at equal concentrations.
3. Connect the solutions with a **salt bridge**: a strip of filter paper soaked in saturated KNO₃(aq).
4. Connect the electrodes to a high-resistance voltmeter and record the reading.
5. Replace the salt bridge for each new cell.

| Step | Why |
|---|---|
| Emery paper | Removes the oxide layer so the metal is in contact with its ions. |
| 1.00 mol dm⁻³ solutions at 298 K | These are standard conditions, so E(cell) can be compared with E° values. |
| Salt bridge with KNO₃ | It lets ions flow and completes the circuit without the two solutions mixing. KNO₃ is used because K⁺ and NO₃⁻ do not form precipitates with metal ions (KCl would precipitate Ag⁺). |
| High-resistance voltmeter | Almost no current flows, so you measure the maximum potential difference. |
| New salt bridge for each cell | Ions from the last cell would contaminate the next one. |

> [!mistake] PAG 8 errors examiners look for
> - Using a wire instead of a salt bridge. A wire would set up its own electrode reactions.
> - Getting the sign wrong: E(cell) = E(positive electrode) − E(negative electrode); the more positive E° value is the positive terminal.
> - Saying electrons flow through the salt bridge. **Ions** move through the salt bridge; electrons move through the wire.

**Q1.** A cell is made from Zn²⁺/Zn (E° = −0.76 V) and Cu²⁺/Cu (E° = +0.34 V). Calculate the standard cell potential and say which electrode is negative. [2]

> [!worked]- Model answer
> - E°(cell) = 0.34 − (−0.76) = **+1.10 V** ✓
> - The **zinc** electrode is negative ✓

**Q2.** Why is potassium chloride not used in the salt bridge of a cell containing Ag⁺(aq)? [1]

> [!worked]- Model answer
> - Cl⁻ ions would react with Ag⁺ ions to form a precipitate of AgCl, which changes the concentration of Ag⁺ (and blocks the bridge) ✓

**Q3.** The measured E(cell) for the zinc–copper cell was 1.04 V, not 1.10 V. Suggest two reasons. [2]

> [!worked]- Model answer
> Any two:
> - The solutions were not exactly 1.00 mol dm⁻³ ✓
> - The temperature was not 298 K ✓
> - Oxide on the electrode surfaces ✓
> - The voltmeter drew some current ✓

## PAG 9: Rates of reaction, continuous monitoring

**Purpose.** Follow one reaction over time and plot a **concentration–time** (or volume–time) graph. Use the **gradient** of a tangent to find a rate, and **half-lives** to find the order.

Methods:
- **Gas volume:** e.g. CaCO₃ or Mg with HCl, collected in a gas syringe (see the PAG 1 diagram). Record volume every 10 or 30 seconds.
- **Mass loss:** flask on a balance with a cotton wool plug; record the mass as CO₂ escapes.
- **Colorimetry:** follow a coloured reactant or product, e.g. iodine in the iodination of propanone. Calibrate with known concentrations first.

| Step | Why |
|---|---|
| Start the timer at the moment of mixing | Time zero must be when the reaction starts. |
| Excess of all but one reactant | Its concentration stays roughly constant, so the order with respect to the other reactant can be found. |
| Cotton wool plug (mass-loss method) | Lets CO₂ out but stops acid spray escaping, which would add to the mass loss. |
| Constant temperature (water bath) | Rate depends strongly on temperature. |
| Colorimeter: complementary filter, zero with a blank | The coloured species absorbs that colour most; the blank removes the absorbance of the solvent and cuvette. |

| Graph | What it shows |
|---|---|
| [A]–time: straight line going down | zero order in A |
| [A]–time: curve with **constant half-life** | first order in A |
| [A]–time: curve with half-life **increasing** | second order in A |

> [!mistake] PAG 9 errors examiners look for
> - Drawing the tangent at the wrong time, or not a true tangent (it must just touch the curve).
> - Forgetting units of the gradient (mol dm⁻³ s⁻¹ for a rate).
> - Saying a gas-volume graph shows the reaction "stops". It slows because the reactant is used up; it stops when the limiting reactant is gone.

**Q1.** In the reaction of magnesium with excess acid, the half-life measured from a concentration–time graph of the acid stays at 40 s. State the order with respect to the acid and calculate k. [3]

> [!worked]- Model answer
> - Constant half-life, so **first order** ✓
> - k = ln 2 ÷ t½ = 0.693 ÷ 40 ✓
> - = **0.0173 s⁻¹** ✓

**Q2.** Explain why the volume of gas is recorded more frequently at the start of the reaction. [1]

> [!worked]- Model answer
> - The rate is fastest at the start, so the volume changes most quickly then; more readings give a more accurate curve ✓

## PAG 10: Rates of reaction, initial rates

**Purpose.** Measure the **initial rate** at several starting concentrations, and find the order with respect to each reactant.

Methods:
- **Clock reactions:** time how long a fixed small amount of product takes to form. Examples: the **iodine clock** (H₂O₂ or S₂O₈²⁻ with I⁻, with a little thiosulfate and starch: blue-black appears suddenly when the thiosulfate is used up) and **sodium thiosulfate + acid** (time until a cross under the flask disappears behind the sulfur precipitate).
- Initial rate is proportional to **1/t**, because the same amount of product forms in time t.
- Change one concentration at a time, keeping the **total volume constant** by adding water.

| Step | Why |
|---|---|
| Keep total volume constant | Adding water changes the concentration of each reactant in proportion, and keeps the depth of solution the same (thiosulfate cross). |
| Only change one concentration | So any change in rate is due to that reactant. |
| Water bath at a set temperature | Rate depends on temperature. |
| Small amount of thiosulfate (iodine clock) | Only a small proportion of reactant is used before the colour appears, so the rate measured is close to the initial rate. |

> [!mistake] PAG 10 errors examiners look for
> - Plotting t instead of 1/t against concentration.
> - Changing two variables at once.
> - Judging the cross disappearing differently each time. Use the same cross and the same observer, or a light sensor.

**Q1.** In the thiosulfate–acid reaction, doubling [S₂O₃²⁻] halves the time for the cross to disappear. Deduce the order with respect to thiosulfate. [1]

> [!worked]- Model answer
> - Time halves, so 1/t (rate) doubles: **first order** ✓

**Q2.** Explain why 1/t can be used as a measure of the initial rate in a clock reaction. [2]

> [!worked]- Model answer
> - The same (small, fixed) amount of product forms before the colour change in every run ✓
> - so rate = amount ÷ t, which is proportional to 1/t; because only a little reactant is used, it approximates the initial rate ✓

## PAG 11: pH measurement

**Purpose.** Use a pH meter to measure pH, plot **titration curves**, find **pKa** of a weak acid, and make and test a **buffer**.

**Method: pH titration curve**
1. Calibrate the pH meter using buffer solutions of known pH (e.g. pH 4.00, 7.00 and 10.00).
2. Rinse the probe with distilled water between solutions. Never let it dry out.
3. Put 25.0 cm³ of acid in a beaker with a magnetic stirrer. Add base from a burette 1 cm³ at a time, and in 0.1–0.2 cm³ portions near the equivalence point, recording the pH after each addition.
4. Plot pH against volume. The equivalence point is the middle of the vertical section.
5. For a weak acid, the pH at **half** the equivalence volume equals **pKa**, because [HA] = [A⁻] there.

| Step | Why |
|---|---|
| Calibrate with buffers | pH meters drift, so readings are only accurate after calibration. |
| Rinse between solutions | Stops one solution contaminating the next. |
| Smaller additions near equivalence | pH changes rapidly there, so more points are needed to see the vertical section. |
| Stir | Gives a uniform solution so the reading is steady. |

> [!mistake] PAG 11 errors examiners look for
> - Reading pKa at the equivalence point, not at half-equivalence.
> - Choosing an indicator whose colour change range is not within the vertical section of the curve.
> - Not calibrating, then trusting the meter to 2 d.p.

**Q1.** A weak acid HA is titrated with NaOH. The equivalence point is at 24.0 cm³, and the pH at 12.0 cm³ is 4.76. State the pKa and Ka of HA. [2]

> [!worked]- Model answer
> - At half-equivalence, pH = pKa, so **pKa = 4.76** ✓
> - Ka = 10⁻⁴·⁷⁶ = **1.74 × 10⁻⁵ mol dm⁻³** ✓

**Q2.** Explain why phenolphthalein, but not methyl orange, is suitable for titrating ethanoic acid with sodium hydroxide. [2]

> [!worked]- Model answer
> - For a weak acid–strong base titration the vertical section is at roughly pH 7–11 ✓
> - Phenolphthalein changes colour in this range (about 8.3–10); methyl orange changes at about 3.1–4.4, below it ✓

## PAG 12: Research skills

**Purpose.** Plan and carry out an investigation using information from several sources, and reference them properly. It is often combined with another PAG (for example, researching a method for determining the vitamin C content of a juice, or comparing the enthalpies of combustion of alcohols).

What examiners and teachers look for:
- **Use more than one source**, and judge each one: is it recent, from a reliable publisher, peer-reviewed, consistent with others?
- **Reference** each source in a consistent format (e.g. author, title, publisher/site, date, URL and date accessed).
- **Adapt** a method from a source to the apparatus and chemicals you actually have, and explain the changes.
- Write a **risk assessment**: hazard, risk, and the precaution that reduces it, for each chemical and step.
- **Identify variables**: independent, dependent and control variables, and how each control variable is kept constant.

> [!mistake] PAG 12 errors examiners look for
> - A reference that is just a URL.
> - A risk assessment that lists hazards ("corrosive") with no precaution, or a precaution with no hazard.
> - "Keep it fair" instead of naming the control variables and how they are controlled.

**Q1.** A student plans to compare how quickly different alcohols burn. Name two control variables and say how each would be controlled. [2]

> [!worked]- Model answer
> Any two:
> - Mass/volume of water heated: measure the same volume with a measuring cylinder ✓
> - Distance from the wick to the can: clamp the can at a fixed height, measured with a ruler ✓
> - Starting temperature of the water: start with water from the same source and let it settle ✓
> - Wick length: trim each wick to the same length ✓

**Q2.** Give two features of a reliable source of information for a chemistry method. [2]

> [!worked]- Model answer
> Any two:
> - Peer-reviewed, or from a reputable organisation (e.g. the RSC, an exam board, a university) ✓
> - Has a named author and date ✓
> - Agrees with other independent sources ✓
> - Recent enough to reflect current safety guidance ✓

## Tips for the practical questions in the written papers

> [!tip] Six habits that pick up marks
> 1. Give a **reason** with every step: one idea, one mark.
> 2. Use precise words: *colourless*, not clear; *precipitate*, not cloudy (except limewater); *effervescence*, not "fizzing".
> 3. In error questions, say **which way** the result moves (too high or too low) and **why**.
> 4. To reduce percentage uncertainty, measure a **bigger quantity** or use more precise apparatus. Repeats do not reduce it.
> 5. Keep significant figures to the **least precise** measurement.
> 6. Draw apparatus that would work: no sealed heated systems, thermometers in the right place, water in at the bottom of condensers.

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
