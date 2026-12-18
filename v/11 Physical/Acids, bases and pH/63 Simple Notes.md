---
cssclasses: ["oc-page", "oc-site", "oc-simple", "oc-field-physical"]
chapter: 63
field: "physical"
topic: "Acids, bases and pH"
tags: ["oc/field/physical", "oc/ch63"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Physical", "Physical"], ["Acids, bases and pH", "Acids, bases and pH"], [null, "Simple"]]})
```

> [!tabs]
> [[Acids, bases and pH|Overview]] [[63 Source Notes|Textbook]] **Simple** [[63 Flashcards|Flashcards]] [[63 Practice Questions|Questions]] [[63 Exam Paper|Paper]] [[62 Simple Notes|◀]] [[64 Simple Notes|▶]]

# Acids, bases and pH: simple notes

> [!lede]
> The must-knows in plain words. Read this first, then the textbook notes for the full story.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 63, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 63})
```

## Brønsted–Lowry acids and bases
- An **acid** is a **proton (H⁺) donor**.
- A **base** is a **proton acceptor**.

When an acid gives away a proton, what is left can accept one back, so it is a base. These pairs are called **conjugate acid–base pairs**; they differ by one H⁺.

HA + H₂O ⇌ H₃O⁺ + A⁻
- HA (acid) and A⁻ (its **conjugate base**) are one pair.
- H₂O (base) and H₃O⁺ (its **conjugate acid**) are the other.

## pH
**pH = −log₁₀[H⁺]**   and   **[H⁺] = 10^(−pH)**

- pH 7 is neutral (at 25 °C), below 7 is acidic, above 7 is alkaline.
- The scale is **logarithmic**: each pH unit is a **ten-fold** change in [H⁺]. A solution of pH 2 has 10 times more H⁺ than one of pH 3.
- Give pH to **two decimal places**.

## Strong acids
A strong acid fully dissociates, so **[H⁺] = [acid]**.
- 0.0100 mol dm⁻³ HCl: [H⁺] = 0.0100, pH = **2.00**.
- For a diprotic strong acid like H₂SO₄, if told to assume both protons are released, [H⁺] = 2 × [acid].

## The ionic product of water, Kw
Water dissociates a tiny amount: H₂O ⇌ H⁺ + OH⁻.

**Kw = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ mol² dm⁻⁶** at 298 K.

In pure water [H⁺] = [OH⁻] = 1.00 × 10⁻⁷, so pH = 7.00.

## Strong bases
A strong base like NaOH fully dissociates, so [OH⁻] = [base]. Then:
1. **[H⁺] = Kw ÷ [OH⁻]**
2. **pH = −log[H⁺]**

**Worked example.** 0.0500 mol dm⁻³ NaOH.
- [H⁺] = 1.00 × 10⁻¹⁴ ÷ 0.0500 = 2.00 × 10⁻¹³.
- pH = **12.70**.

## Weak acids and Ka
A weak acid only partly dissociates: HA ⇌ H⁺ + A⁻.

**Ka = [H⁺][A⁻] ÷ [HA]**   (units mol dm⁻³)

- **Larger Ka = stronger acid.**
- **pKa = −log Ka**; **smaller pKa = stronger acid**.

**Calculating the pH of a weak acid.** Since [H⁺] = [A⁻], Ka = [H⁺]² ÷ [HA], so:

**[H⁺] = √(Ka × [HA])**

This makes two **approximations**:
1. So little of the acid dissociates that **[HA] at equilibrium ≈ the starting concentration**.
2. The **H⁺ from water** is so small it can be **ignored**.

**Worked example.** 0.100 mol dm⁻³ ethanoic acid, Ka = 1.75 × 10⁻⁵.
- [H⁺] = √(1.75 × 10⁻⁵ × 0.100) = 1.32 × 10⁻³.
- pH = **2.88**.

## Buffers
A **buffer** is a solution that **resists changes in pH** when **small** amounts of acid or alkali are added.

**Acidic buffer:** a **weak acid** plus its **salt** (which supplies lots of the conjugate base), for example CH₃COOH and CH₃COONa.

**How it works:**
- Add **acid** (H⁺): the large supply of **A⁻** reacts with it: H⁺ + A⁻ → HA.
- Add **alkali** (OH⁻): the large supply of **HA** reacts with it: OH⁻ + HA → A⁻ + H₂O.

Either way, the ratio [HA] : [A⁻] barely changes, so the pH barely changes.

**pH of a buffer:**  **[H⁺] = Ka × [HA] ÷ [A⁻]**, then pH = −log[H⁺].

**Worked example.** 0.10 mol dm⁻³ CH₃COOH and 0.15 mol dm⁻³ CH₃COONa (Ka = 1.75 × 10⁻⁵).
- [H⁺] = 1.75 × 10⁻⁵ × 0.10 ÷ 0.15 = 1.17 × 10⁻⁵.
- pH = **4.93**.

**Blood** is buffered at about **pH 7.4** by carbonic acid and hydrogencarbonate: H₂CO₃ ⇌ H⁺ + HCO₃⁻.

## pH titration curves
A pH curve shows how pH changes as one solution is added to another.
- The **equivalence point** is where the acid and base have exactly reacted (in the middle of the steep vertical section).
- **Strong acid–strong base**: vertical section from about pH 3 to 11.
- **Weak acid–strong base**: starts higher, vertical section from about pH 7 to 11; equivalence point above 7.
- **Strong acid–weak base**: vertical section from about pH 3 to 7; equivalence point below 7.
- **Weak acid–weak base**: no clear vertical section, so no indicator works.

At **half-neutralisation** of a weak acid, [HA] = [A⁻], so **pH = pKa**. This is a neat way to find pKa from a pH curve.

**Choosing an indicator:** pick one whose colour-change range lies **within the vertical part** of the curve. Methyl orange changes at about pH 3–4.5; phenolphthalein at about pH 8–10.

## Exam traps
- Give pH to **two decimal places**.
- For bases, use **Kw** to get [H⁺] first.
- State the **two approximations** for weak acid pH when asked.
- Remember to **recalculate concentrations** after mixing or diluting.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 63, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Acids, bases and pH|← Acids, bases and pH overview]] · [[Physical|Physical topics]] · [[Physical Exams|Physical papers]]
