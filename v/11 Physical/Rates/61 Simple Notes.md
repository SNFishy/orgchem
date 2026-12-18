---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 61
field: "physical"
topic: "Rates"
tags: ["oc/field/physical", "oc/ch61"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Rates", "Rates"], [null, "Simple"]]})
```

> [!tabs]
> [[Rates|Overview]] [[61 Source Notes|Textbook]] **Simple** [[61 Flashcards|Flashcards]] [[61 Practice Questions|Questions]] [[61 Exam Paper|Paper]] [[60 Simple Notes|◀]] [[62 Simple Notes|▶]]

# Rates: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 61, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 61})
```

## What rate means
The **rate of reaction** is how fast a reactant is used up or a product is made: the **change in concentration per unit time** (mol dm⁻³ s⁻¹). On a graph of concentration against time, the rate at any moment is the **gradient** (slope) of the curve. Draw a tangent and work out rise over run.

## Collision theory
For particles to react, they must:
1. **Collide**.
2. With **energy at least equal to the activation energy (Ea)**.
3. In the **right orientation**.

Most collisions do **not** have enough energy and just bounce off. Anything that increases the number of **successful** collisions per second increases the rate.

## Factors that affect rate
| Change | What happens | Why |
|---|---|---|
| **Increase concentration** (or pressure for gases) | faster | more particles in the same volume, so **more frequent collisions** |
| **Increase surface area** (powder not lumps) | faster | more particles exposed, so more frequent collisions |
| **Increase temperature** | much faster | **more particles have energy ≥ Ea**, and they collide more often |
| **Add a catalyst** | faster | provides a **different route with a lower Ea** |

## The Boltzmann distribution
This graph shows how the energies of particles in a gas are spread out.
- The x-axis is **energy**; the y-axis is the **number of molecules** with that energy.
- The curve **starts at the origin** (no molecules have zero energy).
- It rises to a **peak** (the most likely energy), then falls.
- It **never touches the x-axis** at high energy (there is no maximum energy).
- The **area under the curve** is the total number of molecules.
- Only molecules to the **right of Ea** have enough energy to react.

**Higher temperature:** the curve **flattens** and the peak moves **to the right and down**. The total area stays the same (same number of molecules), but **much more area lies beyond Ea**. A small temperature rise gives a big increase in rate.

**Catalyst:** the curve stays the same, but **Ea moves to the left**, so more molecules have enough energy.

## Catalysts
A **catalyst** speeds up a reaction without being used up. It works by providing an **alternative route** with a **lower activation energy**.
- **Homogeneous** catalysts are in the **same phase** as the reactants (for example H⁺ ions in solution).
- **Heterogeneous** catalysts are in a **different phase** (for example solid iron with gases in the Haber process).

Catalysts save energy (lower temperatures can be used), which cuts costs and CO₂ emissions. A catalyst does **not** change ΔH or the equilibrium yield.

## Measuring rate in the lab
You can follow a reaction by measuring:
- **volume of gas** given off (gas syringe),
- **loss of mass** as gas escapes (balance),
- **colour change** (colorimeter),
- **pH** change, or
- by taking samples and **titrating** them.

## Rate equations (A-level year 2)
The **rate equation** links rate to concentrations: **rate = k[A]^m[B]^n**
- **k** is the **rate constant**. It changes only with **temperature** (it gets bigger when hotter).
- **m** and **n** are the **orders** with respect to A and B. They can only be found by **experiment**, not from the balanced equation.
- The **overall order** = m + n.

| Order | What doubling [A] does to the rate |
|---|---|
| 0 | no change |
| 1 | doubles |
| 2 | ×4 |

**Graphs:**
- **Concentration–time:** zero order is a **straight line** down; first order is a curve with a **constant half-life**.
- **Rate–concentration:** zero order is a **horizontal line**; first order is a **straight line through the origin**; second order is an **upward curve**.

**Half-life** (t½) is the time for the concentration to halve. For a **first-order** reaction it is constant, and **k = ln 2 ÷ t½** (0.693 ÷ t½).

**Rate-determining step:** the **slowest** step in a mechanism. Only the species involved in this step (or before it) appear in the rate equation.

## Worked example
Doubling [A] doubles the rate; doubling [B] makes it four times faster. Write the rate equation.
- First order in A, second order in B.
- **rate = k[A][B]²**, third order overall.

## Exam traps
- Temperature works mainly because **more molecules have E ≥ Ea**, not just because of more collisions.
- A catalyst lowers Ea but does **not** change ΔH or the yield.
- Boltzmann curves: start at **zero**, never touch the energy axis, and keep the **same area** when temperature changes.
- Orders come from **experiments**, not from the equation.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 61, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Rates|← Rates overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
