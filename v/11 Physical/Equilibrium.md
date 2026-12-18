---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-physical"]
tags: ["oc/field/physical"]
field: physical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], [null, "Equilibrium"]]})
```

> [!tabs]
> **Overview** [[62 Source Notes|Textbook]] [[62 Simple Notes|Simple]] [[62 Flashcards|Flashcards]] [[62 Practice Questions|Questions]] [[62 Exam Paper|Paper]] [[61 Simple Notes|◀ 11]] [[63 Simple Notes|13 ▶]]

# ⚖️ Equilibrium

> [!lede]
> Dynamic equilibrium, le Chatelier's principle, Kc and Kp. <span class='oc-spec'>Spec 3.2.3 / 5.1.2</span>

## Notes
- **Dynamic equilibrium** (closed system): forward and reverse rates are equal; concentrations stay constant.
- **le Chatelier's principle**: if a system at equilibrium is disturbed, the equilibrium shifts to oppose the change.
  - Concentration: adding a reactant shifts right.
  - Pressure: increasing pressure shifts towards fewer gas moles.
  - Temperature: increasing it shifts in the endothermic direction.
  - Catalysts: no effect on position; equilibrium is reached faster.
- **Kc** = [products]^coefficients ÷ [reactants]^coefficients. Work out units each time.
- **Kp** uses partial pressures: p(A) = mole fraction × total pressure.
- **Only temperature changes K.** For an exothermic forward reaction, K falls as temperature rises.
- Industrial compromise (Haber): about 450 °C, 200 atm, iron catalyst: rate vs yield vs cost.

## Key equations
- `Kc = [C]ᶜ[D]ᵈ ÷ ([A]ᵃ[B]ᵇ)`
- `p(A) = x(A) × p(total)`
- `Kp = p(C)ᶜ p(D)ᵈ ÷ (p(A)ᵃ p(B)ᵇ)`

## Worked example
> [!example] Worked example
> 2SO₂ + O₂ ⇌ 2SO₃: Kc = [SO₃]² ÷ ([SO₂]²[O₂]), units dm³ mol⁻¹.

## Exam tips
- Leave out solids in heterogeneous Kp expressions.
- A large K means the equilibrium lies to the right.

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "physical", "topic": "Equilibrium"})
```


> [!pagefoot]
> [[Rates|← Rates]] · [[Physical|Physical topics]] · [[Acids, bases and pH|Acids, bases and pH →]]
