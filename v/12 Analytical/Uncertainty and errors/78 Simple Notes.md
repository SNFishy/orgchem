---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-analytical"]
chapter: 78
field: "analytical"
topic: "Uncertainty and errors"
tags: ["oc/field/analytical", "oc/ch78"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Analytical", "Analytical"], ["Uncertainty and errors", "Uncertainty and errors"], [null, "Simple"]]})
```

> [!tabs]
> [[Uncertainty and errors|Overview]] [[78 Source Notes|Textbook]] **Simple** [[78 Flashcards|Flashcards]] [[78 Practice Questions|Questions]] [[78 Exam Paper|Paper]] [[77 Simple Notes|◀]]

# Uncertainty and errors: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 78, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 78})
```

## Every measurement has an uncertainty
No measurement is perfect. The **uncertainty** tells you the range within which the true value probably lies. For a single reading on a scale, it is usually **half the smallest division**.

| Apparatus | Typical uncertainty |
|---|---|
| burette reading | ±0.05 cm³ |
| 25.0 cm³ pipette | ±0.06 cm³ |
| 250 cm³ volumetric flask | ±0.2 cm³ |
| 2-decimal-place balance | ±0.005 g |
| thermometer (1 °C divisions) | ±0.5 °C |

## Measurements made from two readings
When a value comes from the **difference between two readings**, both readings have an uncertainty, so you **double** it.
- A **titre** = final reading − initial reading. Uncertainty = 2 × 0.05 = **±0.10 cm³**.
- A **mass by difference** (weighing a container before and after) on a 2 d.p. balance = 2 × 0.005 = **±0.01 g**.
- A **temperature change** from a thermometer with ±0.5 °C = **±1 °C**.

## Percentage uncertainty
**Percentage uncertainty = (uncertainty ÷ measured value) × 100**

**Worked example.** A titre of 24.20 cm³.
- Uncertainty = ±0.10 cm³.
- % uncertainty = 0.10 ÷ 24.20 × 100 = **0.41%**.

**To reduce percentage uncertainty**, make the measured quantity **bigger** (use a larger mass, a more concentrated solution so the titre is bigger, or a larger temperature change) or use **more precise** apparatus (a 3 d.p. balance).

## Combining uncertainties
When a result is worked out from several measurements multiplied or divided together, **add the percentage uncertainties**.

**Example.** A concentration found from a mass (0.20%) and a volume (0.08%) has an overall uncertainty of about **0.28%**.

## Types of error
**Random errors**
- Cause readings to be **scattered** around the true value, sometimes too high, sometimes too low.
- Examples: judging a colour change, reading a scale.
- **Reduced** by repeating and taking a **mean**.

**Systematic errors**
- Make every reading wrong by the **same amount, in the same direction**.
- Examples: a balance that is not zeroed, heat lost from a calorimeter every time, reading the top of the meniscus instead of the bottom.
- **Not** reduced by repeating. You need to **change the method** or **correct** the apparatus.

## Accuracy and precision
- **Accurate**: close to the **true** value.
- **Precise**: repeat results are **close to each other** (little spread).
- **Repeatable**: the same person gets similar results with the same method.
- **Reproducible**: different people, or different methods, get similar results.

You can be precise without being accurate (all results close together but all wrong because of a systematic error).

## Percentage error
**Percentage error = (experimental value − true value) ÷ true value × 100**

Compare it with the **total percentage uncertainty**:
- If the percentage error is **smaller**, the difference can be explained by measurement uncertainty.
- If it is **larger**, there must be other errors, usually **systematic** ones such as heat loss.

## Significant figures
Give your final answer to the **same number of significant figures as the least precise measurement** in the data. Don't round in the middle of a calculation; only at the end.

## Anomalous results
An **anomalous** result doesn't fit the pattern. Leave it out of the mean (and say why), and check whether there is an obvious cause.

## Worked example
A student measured ΔH of neutralisation as −52.0 kJ mol⁻¹. The data-book value is −57.6 kJ mol⁻¹. The total uncertainty of the experiment was 4%. Comment.
- Percentage error = (57.6 − 52.0) ÷ 57.6 × 100 = **9.7%**.
- This is **bigger than** the 4% uncertainty, so the difference can't be explained by measurement uncertainty alone.
- There is probably a **systematic error**, most likely **heat loss** to the surroundings.

## Exam traps
- Double the uncertainty when two readings are used.
- Repeats reduce **random** errors only.
- Compare percentage error with **total percentage uncertainty** before blaming errors.
- Don't confuse **accurate** with **precise**.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 78, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Uncertainty and errors|← Uncertainty and errors overview]] · [[Analytical|Analytical topics]] · [[Analytical Exams|Analytical papers]]
