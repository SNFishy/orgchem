---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-analytical"]
chapter: 75
field: "analytical"
topic: "Chromatography"
tags: ["oc/field/analytical", "oc/ch75"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Chromatography", "Chromatography"], [null, "Simple"]]})
```

> [!tabs]
> [[Chromatography|Overview]] [[75 Source Notes|Textbook]] **Simple** [[75 Flashcards|Flashcards]] [[75 Practice Questions|Questions]] [[75 Exam Paper|Paper]] [[74 Simple Notes|◀]] [[76 Simple Notes|▶]]

# Chromatography: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 75, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 75})
```

## What chromatography does
**Chromatography** separates the substances in a mixture so you can identify them or purify one of them. Every type has two phases:
- a **stationary phase**, which **does not move** (paper, a silica coating, a column packing or a liquid on a solid), and
- a **mobile phase**, which **moves** through or over the stationary phase (a solvent or a gas).

Substances separate because they spend different amounts of time in each phase. A substance that is **more attracted to the stationary phase** (more strongly adsorbed, or more soluble in it) moves **more slowly**. One that is **more soluble in the mobile phase** moves **faster**.

## Thin-layer chromatography (TLC)
- The stationary phase is a thin layer of **silica** (SiO₂) or **alumina** (Al₂O₃) on a glass, plastic or metal plate.
- The mobile phase is a **solvent**.

**Method:**
1. Draw a **pencil** line about 1 cm from the bottom (pencil doesn't dissolve, ink would).
2. Put small spots of the mixture (and any known reference substances) on the line.
3. Stand the plate in a beaker with a small amount of solvent, **below** the line, and put a **lid** on (so the air stays saturated with solvent vapour).
4. Let the solvent rise until it is near the top. **Mark the solvent front** in pencil straight away.
5. Dry the plate and see the spots. Colourless spots are shown with a **UV lamp** (on plates with a fluorescent coating) or **iodine** vapour.

## Rf values
**Rf = distance moved by the spot ÷ distance moved by the solvent front**

- Rf is always between 0 and 1.
- Under the same conditions (same solvent, same plate, same temperature), a substance always has the **same Rf**.
- So you can identify a substance by comparing its Rf with a known reference run on the same plate.

**Worked example.** The solvent front moved 8.0 cm and a spot moved 3.2 cm. Rf = 3.2 ÷ 8.0 = **0.40**.

## Why spots move different distances
With a polar silica plate:
- **Polar** substances are **strongly adsorbed** onto the silica, so they move **slowly** and have **low Rf**.
- **Non-polar** substances are weakly adsorbed and stay in the solvent, so they move **further** and have **high Rf**.

## Gas chromatography (GC)
- The stationary phase is a **liquid** (or solid) coating on the inside of a long, thin **coiled column**, inside an oven.
- The mobile phase is an **inert carrier gas** such as helium or nitrogen.

The sample is injected and vaporised, and the carrier gas carries it through the column. Each component comes out at a different time.

**Retention time** is the time from injection until a substance reaches the detector. Under the same conditions, a substance always has the same retention time. Substances that are **more soluble in the liquid stationary phase**, or have **higher boiling points**, have **longer** retention times.

The **area under each peak** shows the **amount** of that component. Comparing areas gives the **proportions** in the mixture. For accurate concentrations, you make a **calibration curve** by running known concentrations.

## GC-MS
**Gas chromatography–mass spectrometry** joins the two machines: the GC separates the mixture, then each component goes straight into the mass spectrometer to be identified from its spectrum (matched against a database).

**Uses:** forensic analysis (drugs, fire accelerants), testing athletes for banned drugs, airport security, detecting pollutants and food contaminants.

## Column chromatography
A glass column is packed with silica (stationary phase) and the solvent (mobile phase) runs down through it. Components come out of the bottom at different times and are collected in separate flasks. It is used to **purify** a product on a larger scale.

## Exam traps
- Draw the start line in **pencil**, and keep the solvent **below** it.
- Rf = spot distance ÷ **solvent front** distance, both measured **from the start line**.
- Similar compounds may have very similar Rf or retention times, so one test may not separate or identify them; use GC-MS to confirm.
- Retention time depends on conditions: column, temperature and gas flow.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 75, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chromatography|← Chromatography overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
