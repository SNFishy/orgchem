---
cssclasses: ["oc-wide", "oc-site", "oc-tabbed", "oc-field-physical"]
tags: ["oc/field/physical"]
field: physical
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], [null, "Rates"]]})
```

> [!tabs]
> **Overview** [[61 Source Notes|Textbook]] [[61 Simple Notes|Simple]] [[61 Flashcards|Flashcards]] [[61 Practice Questions|Questions]] [[61 Exam Paper|Paper]] [[60 Simple Notes|◀ 10]] [[62 Simple Notes|12 ▶]]

# ⏱️ Rates

> [!lede]
> Collision theory, the Boltzmann distribution, catalysts, orders, rate equations, half-life and Arrhenius. <span class='oc-spec'>Spec 3.2.2 / 5.1.1</span>

## Notes
- **Collision theory**: particles must collide with energy ≥ Ea and the right orientation. Rate increases with concentration, pressure, surface area, temperature and catalysts.
- **Boltzmann distribution**: higher temperature moves the peak right and lower; many more particles exceed Ea. A catalyst lowers Ea, so more particles exceed it.
- **Catalysts** provide an alternative route with a lower Ea and are not used up. Homogeneous (same phase) or heterogeneous (different phase). They cut energy use and emissions.
- **Rate equation**: rate = k[A]ᵐ[B]ⁿ. Orders come from experiments, not the equation. Overall order = m + n.
- **Graphs**: concentration–time: zero order is a straight line; first order has a constant half-life. Rate–concentration: zero order is flat; first order is a straight line through the origin; second order is a curve.
- **First-order half-life**: t½ = ln 2 ÷ k, independent of concentration.
- **Rate-determining step**: the slowest step; species in the rate equation take part in it or before it.
- **Arrhenius**: k = Ae^(−Ea/RT); ln k = ln A − Ea/(RT). Plot ln k against 1/T: gradient = −Ea/R.

## Key equations
- `rate = k[A]ᵐ[B]ⁿ`
- `t½ = ln 2 ÷ k`
- `k = Ae^(−Ea/RT)`
- `ln k = −Ea/RT + ln A`

## Worked example
> [!example] Worked example
> Doubling [A] quadruples the rate, and doubling [B] has no effect: rate = k[A]². Units of k: dm³ mol⁻¹ s⁻¹.

## Exam tips
- Initial rate = gradient of the tangent at t = 0.
- Units of k: zero order mol dm⁻³ s⁻¹; first s⁻¹; second dm³ mol⁻¹ s⁻¹; third dm⁶ mol⁻² s⁻¹.

## Questions
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/qx", {"field": "physical", "topic": "Rates"})
```


> [!pagefoot]
> [[Enthalpy|← Enthalpy]] · [[Physical|Physical topics]] · [[Equilibrium|Equilibrium →]]
