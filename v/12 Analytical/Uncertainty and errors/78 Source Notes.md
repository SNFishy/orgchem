---
cssclasses: ["oc-page", "oc-site", "oc-book", "oc-field-analytical"]
chapter: 78
field: "analytical"
topic: "Uncertainty and errors"
tags: ["oc/field/analytical", "oc/ch78"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Uncertainty and errors", "Uncertainty and errors"], [null, "Textbook"]]})
```

> [!tabs]
> [[Uncertainty and errors|Overview]] **Textbook** [[78 Simple Notes|Simple]] [[78 Flashcards|Flashcards]] [[78 Practice Questions|Questions]] [[78 Exam Paper|Paper]] [[77 Source Notes|◀]]

# Uncertainty and errors: textbook notes

> [!lede]
> The full story, from the specification up to first-year university. Sections marked **Beyond the spec** are stretch reading.


## 1. Absolute and relative uncertainty
Absolute uncertainty has the same units as the measurement; relative (fractional or percentage) uncertainty is dimensionless. For sums and differences, absolute uncertainties add; for products and quotients, percentage uncertainties add; for a power, multiply the percentage uncertainty by the power (a cube root divides it by three).

## 2. Uncertainty in a titration result
For c(unknown) = c(known) × V(titre) × ratio / V(pipette): add the percentage uncertainties of the standard solution, the titre and the pipette. A typical well-designed titration gives about 0.5% overall.

## 3. Graphs and uncertainty
Plot error bars and draw a line of best fit and a worst acceptable line; the difference in gradients estimates the uncertainty in the gradient. Extrapolation (for example in cooling curves) introduces further uncertainty.

## 4. Beyond the spec: statistics
For n repeated readings, the **standard deviation** s measures scatter, and the **standard error of the mean** is s/√n, so quadrupling repeats only halves the uncertainty. Independent uncertainties are combined properly in **quadrature**: δ = √(δ₁² + δ₂²), giving a smaller total than simple addition. A **Q-test** or **Grubbs' test** decides objectively whether a suspected outlier can be rejected. Confidence intervals (for example 95%) use Student's t-values.

> [!pagefoot]
> [[Uncertainty and errors|← Uncertainty and errors overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
