---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 62
field: "physical"
topic: "Equilibrium"
tags: ["oc/field/physical", "oc/ch62"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Equilibrium", "Equilibrium"], [null, "Simple"]]})
```

> [!tabs]
> [[Equilibrium|Overview]] [[62 Source Notes|Textbook]] **Simple** [[62 Flashcards|Flashcards]] [[62 Practice Questions|Questions]] [[62 Exam Paper|Paper]] [[61 Simple Notes|◀]] [[63 Simple Notes|▶]]

# Equilibrium: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 62, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 62})
```

## Reversible reactions and dynamic equilibrium
Many reactions are **reversible**: products can turn back into reactants. We use the ⇌ sign.

If a reversible reaction happens in a **closed system** (nothing can get in or out), it reaches **dynamic equilibrium**:
- The **forward and reverse reactions** carry on happening at the **same rate**.
- So the **concentrations** of reactants and products **stay constant**.

"Dynamic" means the reactions have **not stopped**; they are just balanced. The concentrations are constant, but they are **not usually equal**.

## Position of equilibrium
The **position** of equilibrium describes how much product there is compared with reactant.
- If it "lies to the **right**", there is mostly product.
- If it "lies to the **left**", there is mostly reactant.

## Le Chatelier's principle
**If a system at equilibrium is disturbed, the position of equilibrium shifts to oppose the change.**

| Change | Which way the equilibrium shifts | Why |
|---|---|---|
| Add more reactant | to the **right** | to use up the extra reactant |
| Remove product | to the **right** | to replace the product |
| **Increase pressure** (gases) | to the side with **fewer gas moles** | fewer molecules lowers the pressure |
| **Increase temperature** | in the **endothermic** direction | to absorb the extra heat |
| **Decrease temperature** | in the **exothermic** direction | to release heat |
| Add a **catalyst** | **no shift** | it speeds up both directions equally; equilibrium is just reached faster |

**Worked example.** N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ mol⁻¹.
- **Higher pressure**: 4 gas moles on the left, 2 on the right, so the equilibrium shifts **right**; more ammonia.
- **Higher temperature**: the forward reaction is exothermic, so the equilibrium shifts **left** (endothermic direction); less ammonia.

## The equilibrium constant Kc
For the general reaction **aA + bB ⇌ cC + dD**:

**Kc = [C]^c [D]^d ÷ ([A]^a [B]^b)**

- Square brackets mean concentration at equilibrium in mol dm⁻³.
- **Products on top, reactants on the bottom.**
- The big numbers in the equation become **powers**.
- **Solids are left out** of Kc (their concentration doesn't change).

**What Kc tells you:**
- **Kc much bigger than 1**: the equilibrium lies to the **right** (mostly products).
- **Kc much smaller than 1**: it lies to the **left** (mostly reactants).

**Working out units:** put units into the expression and cancel. For N₂ + 3H₂ ⇌ 2NH₃: (mol dm⁻³)² ÷ [(mol dm⁻³)(mol dm⁻³)³] = (mol dm⁻³)⁻² = **dm⁶ mol⁻²**.

## What changes Kc?
**Only temperature changes Kc.**
- Changing **concentration** or **pressure** moves the **position** of equilibrium, but Kc stays the same; the concentrations rearrange until the ratio equals Kc again.
- A **catalyst** changes nothing about Kc.
- For an **exothermic** forward reaction, **raising** the temperature **decreases** Kc. For an **endothermic** one, it **increases** Kc.

## Calculating Kc (ICE tables)
Write **I**nitial moles, **C**hange, and **E**quilibrium moles. Then divide by the volume to get concentrations and put them into the Kc expression.

**Worked example.** 1.00 mol H₂ and 1.00 mol I₂ are mixed in 1.00 dm³. At equilibrium, 1.56 mol HI has formed.

| | H₂ | I₂ | 2HI |
|---|---|---|---|
| Initial | 1.00 | 1.00 | 0 |
| Change | −0.78 | −0.78 | +1.56 |
| Equilibrium | 0.22 | 0.22 | 1.56 |

Kc = 1.56² ÷ (0.22 × 0.22) = **50** (no units, because the units cancel).

## Kp for gases (A-level year 2)
For gas reactions you can use partial pressures instead of concentrations.
- **Mole fraction** of a gas = moles of that gas ÷ total moles.
- **Partial pressure** = mole fraction × total pressure.
- **Kp** is written like Kc but with partial pressures: for N₂O₄ ⇌ 2NO₂, **Kp = p(NO₂)² ÷ p(N₂O₄)**.

## Exam traps
- Dynamic equilibrium: rates **equal**, concentrations **constant**, closed system.
- A catalyst does **not** move the equilibrium.
- Only **temperature** changes K.
- Leave **solids** out of Kc and Kp.
- Always work out the **units** of K (or say "no units").

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 62, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Equilibrium|← Equilibrium overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
