---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 7
page: "eqns"
tags: ["oc/ch07", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] [[07 Simple Notes|Simple]] [[07 Mechanisms|Mechanisms]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] **Eqns** [[06 Equations|◀ 6]] [[08 Equations|8 ▶]]

# 7 · Equations

> [!lede]
> Chapter 7: Alkenes: Structure and Reactivity

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Degree of unsaturation
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of carbon, hydrogen, nitrogen and halogen atoms in the molecular formula (dimensionless); O and S are ignored.
Use it to find the number of rings + π bonds from a molecular formula. E.g. C₅H₉N: (10 + 2 + 1 − 9)/2 = 2.

### Equivalent hydrocarbon formula
$$ C_cH_hN_nO_oX_x \;\longrightarrow\; C_cH_{\,h + x - n} $$
where $h$ = H count, $x$ = halogen count, $n$ = N count (oxygens dropped).
Use it before comparing with $C_cH_{2c+2}$; e.g. C₄H₆Br₂ → C₄H₈ (DoU 1).

### Hydrogens from a known number of rings and π bonds
$$ H = 2C + 2 + N - X - 2(\text{rings} + \pi\ \text{bonds}) $$
where all quantities are atom counts.
Use it to "back-calculate" a formula (Problems 7-3, 7-35, 7-36). Diazepam, C₁₆H?ClN₂O with 3 rings + 8 π bonds: H = 32 + 2 + 2 − 1 − 22 = 13.

### Gibbs free energy
$$ \Delta G^\circ = \Delta H^\circ - T\Delta S^\circ $$
where $\Delta G^\circ$, $\Delta H^\circ$ in kJ mol⁻¹, $T$ in K, $\Delta S^\circ$ in kJ K⁻¹ mol⁻¹ (convert from J K⁻¹ mol⁻¹!).
Use it to see why endothermic cracking becomes feasible at high $T$: if $\Delta H^\circ$ = +90 kJ mol⁻¹ and $\Delta S^\circ$ = +0.140 kJ K⁻¹ mol⁻¹, feasible when $T > 90/0.140 \approx 640$ K.

### Equilibrium constant and free energy
$$ \Delta G^\circ = -RT\ln K \qquad K = e^{-\Delta G^\circ/RT} $$
where $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ in K, $\Delta G^\circ$ in J mol⁻¹, $K$ dimensionless.
Use it to turn an isomer equilibrium into an energy difference: trans/cis-but-2-ene = 76 : 24, $K$ = 3.17, $\Delta G^\circ = -(8.314)(298)\ln 3.17 = -2.86$ kJ mol⁻¹ (≈ 2.8 kJ mol⁻¹ in favour of trans).

### Relative stability from heats of hydrogenation
$$ \Delta(\text{stability}) = \Delta H^\circ_{hydrog}(\text{less stable}) - \Delta H^\circ_{hydrog}(\text{more stable}) $$
where both $\Delta H^\circ_{hydrog}$ in kJ mol⁻¹ (negative numbers) and the two alkenes must give the same alkane.
cis-but-2-ene (−119) vs trans (−115): trans is 4 kJ mol⁻¹ more stable.

### Enthalpy from mean bond enthalpies
$$ \Delta_r H = \sum E(\text{bonds broken}) - \sum E(\text{bonds formed}) $$
where $E$ = mean bond enthalpy in kJ mol⁻¹ (Data Book T4.6).
Ethene + H₂: break C=C (612) + H–H (436), make C–C (347) + 2 C–H (2 × 413) → ΔH ≈ 1048 − 1173 = −125 kJ mol⁻¹ (measured −137).

### π-bond strength (barrier to rotation)
$$ E_\pi \approx E(\text{C=C}) - E(\text{C–C}) $$
where energies in kJ mol⁻¹.
612 − 347 ≈ 265 kJ mol⁻¹ from mean values (the book's estimate of the rotation barrier is ~350 kJ mol⁻¹) – far above the 12 kJ mol⁻¹ barrier in ethane, so cis/trans isomers don't interconvert at room temperature.

### Activation energy and rate (Hammond comparison)
$$ \frac{k_1}{k_2} = e^{-(\Delta G^\ddagger_1 - \Delta G^\ddagger_2)/RT} $$
where $k$ = rate constants, $\Delta G^\ddagger$ in J mol⁻¹, $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ in K.
Use it to see how a small TS stabilisation matters: a 3° cation TS 10 kJ mol⁻¹ lower than a 2° one at 298 K gives $k_1/k_2 = e^{10000/2478} \approx 57$.

### Number of E,Z stereoisomers
$$ N_{\text{isomers}} = 2^{n} $$
where $n$ = number of stereogenic C=C bonds (each carbon carries two different groups; ring C=C in rings smaller than 8 do not count) in an unsymmetrical molecule.
Retinoic acid: 4 stereogenic C=C → 16 E,Z isomers.

### Carbocation stability order (qualitative rule)
$$ \mathrm{R_{3}C^{+}} > \mathrm{R_{2}CH^{+}} > \mathrm{RCH_{2}^{+}} > \mathrm{CH_{3}^{+}} $$
where R = alkyl group; 3° > 2° > 1° > methyl.
Use it with Markovnikov's rule: the major product comes from the more substituted cation.

### Alkene stability order (qualitative rule)
$$ \mathrm{R_{2}C{=}CR_{2}} > \mathrm{R_{2}C{=}CHR} > \mathrm{R_{2}C{=}CH_{2}} \approx \mathrm{RCH{=}CHR} > \mathrm{RCH{=}CH_{2}} > \mathrm{H_{2}C{=}CH_{2}} $$
where R = alkyl; trans-RCH=CHR is more stable than cis.
Use it to rank isomers or predict which alkene has the smallest heat of hydrogenation.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
