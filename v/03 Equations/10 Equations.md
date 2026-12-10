---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 10
page: "eqns"
tags: ["oc/ch10", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 10"]]})
```

> [!tabs]
> [[10 Source Notes|Source]] [[10 Simple Notes|Simple]] [[10 Mechanisms|Mechanisms]] [[10 Flashcards|Flashcards]] [[10 Practice Questions|Questions]] [[10 Exam Paper|Paper]] [[10 Definitions|Defs]] **Eqns** [[09 Equations|◀ 9]] [[11 Equations|11 ▶]]

# 10 · Equations

> [!lede]
> Chapter 10: Organohalides

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Relative reactivity per hydrogen (radical halogenation)
$$ \text{reactivity per H} = \frac{\%\ \text{of product from that H type}}{\text{number of H of that type}}, \qquad \text{relative reactivity} = \frac{(\%/n)_{2^\circ\text{ or }3^\circ}}{(\%/n)_{1^\circ}} $$
where % = percentage of the monohalogenated product mixture (no unit) and $n$ = number of equivalent hydrogens of that type (no unit).
Use it to turn an observed product ratio into a 1° : 2° : 3° selectivity. Example: butane + Cl$_2$ gives 30% 1-chlorobutane (6 × 1° H) and 70% 2-chlorobutane (4 × 2° H): 70/4 ÷ 30/6 = 17.5 ÷ 5 = 3.5, so a 2° H is 3.5 × as reactive as a 1° H. For chlorination 1° : 2° : 3° ≈ 1 : 3.5 : 5.

### Predicted product distribution
$$ \%\,P_i = \frac{n_i\, r_i}{\sum_j n_j\, r_j}\times 100 $$
where $n_i$ = number of equivalent H atoms that give product $P_i$ (no unit) and $r_i$ = relative reactivity of that H type (no unit; Cl$_2$: 1 : 3.5 : 5; Br$_2$: 1 : 82 : 1640 for 1° : 2° : 3°).
Use it to predict the monohalogenation mixture. Example: 2-methylbutane + Cl$_2$: 1-chloro-2-methylbutane 6 × 1 = 6, 2-chloro-2-methylbutane 1 × 5 = 5, 2-chloro-3-methylbutane 2 × 3.5 = 7, 1-chloro-3-methylbutane 3 × 1 = 3; total 21 → 29%, 24%, 33%, 14%.

### Enthalpy change of a radical step from bond dissociation energies
$$ \Delta H = \sum D(\text{bonds broken}) - \sum D(\text{bonds formed}) $$
where $\Delta H$ = enthalpy change (kJ mol$^{-1}$) and $D$ = bond dissociation energy (kJ mol$^{-1}$).
Use it for each propagation step. Example (book values): Cl· + CH$_4$ → HCl + ·CH$_3$: 439 − 432 = +7 kJ mol$^{-1}$; ·CH$_3$ + Cl$_2$ → CH$_3$Cl + Cl·: 243 − 351 = −108 kJ mol$^{-1}$; overall −101 kJ mol$^{-1}$ (Data Book T4.6 gives average values for exam use).

### Maximum wavelength that can initiate homolysis
$$ E = h\nu = \frac{hc}{\lambda}, \qquad \lambda_{\max} = \frac{h c N_A}{D} $$
where $E$ = energy of one photon (J), $h$ = 6.63 × 10$^{-34}$ J s, $\nu$ = frequency (Hz), $c$ = 3.00 × 10$^8$ m s$^{-1}$, $\lambda$ = wavelength (m), $N_A$ = 6.02 × 10$^{23}$ mol$^{-1}$, $D$ = bond energy (J mol$^{-1}$).
Use it to see why light starts halogenation. Example: Cl–Cl, $D$ = 243 000 J mol$^{-1}$: $\lambda_{\max}$ = (6.63 × 10$^{-34}$ × 3.00 × 10$^8$ × 6.02 × 10$^{23}$)/243 000 = 4.93 × 10$^{-7}$ m ≈ 493 nm, so visible/UV light can break it.

### Allylic stabilisation energy
$$ E_{\text{stab}} = D(\text{alkyl C–H}) - D(\text{allylic C–H}) $$
where $D$ = bond dissociation energy (kJ mol$^{-1}$).
Use it to compare radical stabilities. Example: 410 − 370 = 40 kJ mol$^{-1}$, so an allylic radical is ≈ 40 kJ mol$^{-1}$ more stable than a comparable secondary alkyl radical.

### Oxidation level of a carbon compound
$$ \text{oxidation level} = N(\text{C–O}) + N(\text{C–N}) + N(\text{C–X}) - N(\text{C–H}) $$
where $N$ = number of bonds of each kind (a C=O counts as two C–O bonds; no unit). Only compare compounds with the same number of carbons.
Use it to decide if a reaction is an oxidation (level rises), a reduction (level falls) or neither. Example: propane −8, propene −6, propan-2-ol −6, propanone −4.

### Acid strength and position of an acid–base equilibrium
$$ K_a = 10^{-\mathrm{p}K_a}, \qquad K_{\text{eq}} = 10^{\,\mathrm{p}K_a(\text{product acid}) - \mathrm{p}K_a(\text{reactant acid})} $$
where $K_a$ = acid dissociation constant (mol dm$^{-3}$), p$K_a$ = $-\log_{10}K_a$ (no unit), $K_{\text{eq}}$ = equilibrium constant (no unit).
Use it to predict whether a Grignard reagent is protonated. Example: CH$_3$MgBr + HC≡CH → CH$_4$ + HC≡CMgBr: $K$ ≈ 10$^{(\approx 60 - 25)}$ ≈ 10$^{35}$, so it goes to completion (the stronger acid reacts to form the weaker acid).

### Dipole moment of a C–X bond
$$ \mu = q\,d $$
where $\mu$ = dipole moment (C m; 1 D = 3.34 × 10$^{-30}$ C m), $q$ = magnitude of the partial charge (C), $d$ = bond length (m).
Use it to explain the halomethane dipoles (CH$_3$F 1.85 D, CH$_3$Cl 1.87 D, CH$_3$Br 1.81 D, CH$_3$I 1.62 D): F has the largest $q$ but the shortest bond, Cl has a smaller $q$ but a longer bond, so the two effects nearly cancel.

### Percentage yield
$$ \%\ \text{yield} = \frac{n(\text{product obtained})}{n(\text{product theoretical})}\times 100 $$
where $n$ = amount (mol).
Use it for preparations such as 3 butan-2-ol + PBr$_3$ → 3 2-bromobutane (86%). Remember the stoichiometry: 1 mol PBr$_3$ converts 3 mol of alcohol.

### Atom economy
$$ \text{atom economy} = \frac{M_r(\text{desired product})}{\sum M_r(\text{all products})}\times 100 $$
where $M_r$ = relative formula mass (no unit).
Use it to compare routes. Example: (CH$_3$)$_2$CuLi + C$_{10}$H$_{21}$I → C$_{11}$H$_{24}$ + CH$_3$Cu + LiI: 156.3/(156.3 + 78.6 + 133.8) × 100 = 42.4% (half of the cuprate's alkyl groups are wasted). The catalytic Suzuki–Miyaura reaction avoids wasting a whole equivalent of metal.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
