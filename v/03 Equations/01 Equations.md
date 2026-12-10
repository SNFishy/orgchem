---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 1
page: "eqns"
tags: ["oc/ch01", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] [[01 Simple Notes|Simple]] [[01 Mechanisms|Mechanisms]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] **Eqns** [[02 Equations|2 ▶]]

# 1 · Equations

> [!lede]
> Chapter 1: Structure and Bonding

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Mass number
$$ A = Z + N $$
where $A$ = mass number (no unit), $Z$ = atomic number = number of protons (no unit), $N$ = number of neutrons (no unit).
Use it to find neutrons in an isotope: $^{13}$C has $N = 13 - 6 = 7$ neutrons.

### Relative atomic mass from isotopic abundances
$$ A_r = \frac{\sum_i (m_i \times \%_i)}{100} $$
where $A_r$ = relative atomic mass (atomic weight, u or no unit), $m_i$ = mass of isotope $i$ (u), $\%_i$ = percentage abundance of isotope $i$ (%).
Use it for weighted averages: carbon, $(12.000 \times 98.89 + 13.003 \times 1.11)/100 = 12.01$.

### Shell capacity
$$ \text{maximum electrons in shell } n = 2n^2 $$
where $n$ = principal quantum number (shell number, no unit); each orbital holds 2 electrons (Pauli), and shell $n$ contains $n^2$ orbitals.
Use it to check configurations: $n = 2$ holds 8 (2s + 3 × 2p), $n = 3$ holds 18 (3s + 3 × 3p + 5 × 3d).

### Number of covalent bonds (octet rule)
$$ \text{bonds formed} = 8 - (\text{number of valence electrons}) \qquad (\text{H: } 2 - 1 = 1) $$
where the number of valence electrons = group number (groups 14–17, i.e. 4A–7A; no unit).
Use it to predict formulas: C 8 − 4 = 4 bonds (CH₄), N 3 (NH₃, PH₃), O 2 (H₂O), Cl 1. Lone pairs on the atom $= \tfrac{1}{2}(\text{valence electrons} - \text{bonds})$.

### Hydrogens on a carbon in a skeletal structure
$$ n_\text{H} = 4 - (\text{number of bonds drawn to that carbon, counting a double bond as 2 and a triple bond as 3}) $$
where $n_\text{H}$ = number of hidden H atoms (no unit).
Use it to read skeletal formulas: a line end has 4 − 1 = 3 H (CH₃); a carbon in C=C with one other single bond has 4 − 3 = 1 H.

### Maximum hydrogen count (is a formula possible?)
$$ n_\text{H} + n_\text{X} \le 2n_\text{C} + 2 + n_\text{N}, \qquad n_\text{H} + n_\text{X} + n_\text{N} \ \text{even} $$
where $n_\text{C}$, $n_\text{H}$, $n_\text{N}$, $n_\text{X}$ = numbers of C, H, N and halogen atoms in a neutral molecule (O and S do not affect the count; no units).
Use it to reject impossible formulas: C₂H₇ (7 > 6) and CH₅ (5 > 4) have too many H; C₂H₆N (6 + 1 = 7, odd) and C₃H₅Br₂ (5 + 2 = 7, odd) would need an unpaired electron.

### Hybridisation from the number of electron domains
$$ \text{steric number} = (\text{atoms bonded}) + (\text{lone pairs}) \;\Rightarrow\; 4 = \text{sp}^3\ (109.5^\circ),\ 3 = \text{sp}^2\ (120^\circ),\ 2 = \text{sp}\ (180^\circ) $$
where steric number = number of σ-bonded atoms plus lone pairs on the central atom (no unit); multiple bonds count once.
Use it to predict hybridisation and angle: N in CH₃NH₂ (3 atoms + 1 lone pair = 4) is sp³, about 107–110°; C in HC≡N (2) is sp, 180°.

### Conservation of orbitals
$$ \text{hybrid (or molecular) orbitals formed} = \text{atomic orbitals combined} $$
where counts are numbers of orbitals (no unit).
Use it to count: s + 3p → 4 sp³; s + 2p → 3 sp² (+ 1 p left); s + p → 2 sp (+ 2 p left); two 1s AOs in H₂ → σ + σ* MOs.

### Percentage s character
$$ \%\,s = \frac{1}{1+m} \times 100\% \quad (\text{sp}^m) $$
where $m$ = number of p orbitals mixed per s orbital (1, 2 or 3; no unit).
Use it to compare bonds: sp 50%, sp² 33%, sp³ 25%; more s character → shorter, stronger C–H (106, 108.7 and 109 pm; 558, 464 and 421 kJ mol⁻¹).

### π bond energy estimate
$$ E(\pi) \approx E(\text{C=C}) - E(\text{C–C}) $$
where $E$ = bond strength (kJ mol⁻¹).
Use it to show the π bond is weaker than the σ bond: $728 - 377 = 351$ kJ mol⁻¹ (book values) < 377 kJ mol⁻¹.

### Enthalpy change from bond energies
$$ \Delta H = \sum E(\text{bonds broken}) - \sum E(\text{bonds formed}) $$
where $\Delta H$ = enthalpy change (kJ mol⁻¹), $E$ = (mean) bond enthalpy (kJ mol⁻¹; Data Book 4.6).
Use it because making bonds releases energy and breaking bonds absorbs it: 2H• → H₂ has $\Delta H = 0 - 436 = -436$ kJ mol⁻¹.

### Energy unit conversion
$$ 1\ \text{kcal} = 4.184\ \text{kJ}, \qquad 1\ \text{kJ} = 0.2390\ \text{kcal} $$
where kcal = kilocalorie and kJ = kilojoule (energy).
Use it to convert older data: 104 kcal mol⁻¹ × 4.184 = 435 kJ mol⁻¹ (the H–H bond).

### Length units
$$ 1\ \text{pm} = 10^{-12}\ \text{m}, \qquad 1\ \text{Å} = 100\ \text{pm} = 10^{-10}\ \text{m} $$
where pm = picometre, Å = ångström, m = metre.
Use it for bond lengths: C–C in ethane 153 pm = 1.53 Å.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
