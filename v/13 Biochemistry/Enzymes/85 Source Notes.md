---
cssclasses: ["oc-page", "oc-site", "oc-book", "oc-field-biochem"]
chapter: 85
field: "biochem"
topic: "Enzymes"
tags: ["oc/field/biochem", "oc/ch85"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Biochemistry", "Biochemistry"], ["Enzymes", "Enzymes"], [null, "Textbook"]]})
```

> [!tabs]
> [[Enzymes|Overview]] **Textbook** [[85 Simple Notes|Simple]] [[85 Flashcards|Flashcards]] [[85 Practice Questions|Questions]] [[85 Exam Paper|Paper]] [[84 Source Notes|◀]] [[86 Source Notes|▶]]

# Enzymes: textbook notes

> [!lede]
> The full story, from the specification up to first-year university. Sections marked **Beyond the spec** are stretch reading.


## 1. Michaelis–Menten kinetics
For E + S ⇌ ES → E + P, the steady-state approximation gives **v = Vmax[S]/(Km + [S])**. **Km** is the substrate concentration at which v = ½Vmax; a small Km means the enzyme reaches half its top speed at low [S] (high apparent affinity). At low [S] the rate is first order in S; at high [S] it is zero order, because the enzyme is saturated. The **turnover number**, kcat = Vmax/[E]total, is the number of substrate molecules each active site converts per second (about 10⁷ s⁻¹ for catalase).

## 2. Lineweaver–Burk plots
Taking reciprocals gives 1/v = (Km/Vmax)(1/[S]) + 1/Vmax, a straight line with y-intercept 1/Vmax and x-intercept −1/Km.
- **Competitive** inhibition: Vmax unchanged, apparent Km increased (lines meet on the y-axis).
- **Non-competitive** inhibition: Vmax decreased, Km unchanged (lines meet on the x-axis).

## 3. How enzymes catalyse
Enzymes bind the **transition state** more tightly than the substrate, lowering ΔG‡. Strategies include **acid–base catalysis** (e.g. histidine side chains), **covalent catalysis** (a serine –OH attacks a peptide C=O in chymotrypsin, forming an acyl-enzyme), **metal-ion catalysis** (Zn²⁺ in carbonic anhydrase polarises water) and **proximity and orientation** effects.

## 4. Cofactors
Many enzymes need **cofactors**: metal ions (Zn²⁺, Mg²⁺, Fe²⁺) or organic **coenzymes** such as NAD⁺ and FAD, which carry electrons. Vitamins are often coenzyme precursors (niacin → NAD⁺; riboflavin → FAD).

## 5. Allosteric regulation
Some enzymes have several subunits and show **sigmoidal** rate curves: binding at one site makes binding at others easier (cooperativity). End products of a pathway often inhibit the first enzyme of the pathway (**feedback inhibition**), so cells make only what they need.

## 6. Drug design
Rational drug design builds molecules that mimic the transition state (e.g. HIV protease inhibitors) or that bind irreversibly (aspirin acetylates a serine in cyclooxygenase). Computer modelling of active sites, combinatorial chemistry and high-throughput screening speed up discovery.

> [!pagefoot]
> [[Enzymes|← Enzymes overview]] · [[Biochemistry|Biochemistry topics]] · [[Biochemistry Exams|Biochemistry papers]]
