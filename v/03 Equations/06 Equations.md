---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 6
page: "eqns"
tags: ["oc/ch06", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] [[06 Simple Notes|Simple]] [[06 Mechanisms|Mechanisms]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] **Eqns** [[05 Equations|◀ 5]] [[07 Equations|7 ▶]]

# 6 · Equations

> [!lede]
> Chapter 6: An Overview of Organic Reactions

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Equilibrium constant expression
$$ aA + bB \rightleftharpoons cC + dD \qquad K_\text{eq} = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b} $$
where $[\text{X}]$ = equilibrium concentration (mol dm$^{-3}$); $a,b,c,d$ = coefficients in the balanced equation (no unit); $K_\text{eq}$ has units that depend on the equation (often quoted without units).
Use it to judge which side of a reaction is favoured: $K_\text{eq} > 10^3$ means less than 0.1% reactant remains. E.g. ethene + HBr: $K_\text{eq} = [\text{CH}_3\text{CH}_2\text{Br}]/([\text{C}_2\text{H}_4][\text{HBr}]) \approx 7.1\times10^7$.

### Free-energy change from free energies
$$ \Delta G = G_\text{products} - G_\text{reactants} $$
where $G$ = Gibbs free energy (kJ mol$^{-1}$); $\Delta G$ (kJ mol$^{-1}$).
Use it to classify a reaction: $\Delta G < 0$ exergonic (favourable), $\Delta G > 0$ endergonic (unfavourable).

### Standard free-energy change and the equilibrium constant
$$ \Delta G^\circ = -RT\ln K_\text{eq} \qquad K_\text{eq} = e^{-\Delta G^\circ/RT} $$
where $\Delta G^\circ$ = standard free-energy change (J mol$^{-1}$); $R$ = 8.314 J K$^{-1}$ mol$^{-1}$; $T$ = temperature (K); $K_\text{eq}$ = equilibrium constant (dimensionless).
Use it to convert between $K_\text{eq}$ and $\Delta G^\circ$. E.g. $K_\text{eq} = 7.1\times10^7$ at 298 K: $\Delta G^\circ = -(8.314)(298)\ln(7.1\times10^7) = -44.8$ kJ mol$^{-1}$. Every factor of 10 in $K$ is worth about 5.7 kJ mol$^{-1}$ at 298 K. Watch the units: convert kJ to J before dividing by $RT$.

### Gibbs equation
$$ \Delta G^\circ = \Delta H^\circ - T\Delta S^\circ $$
where $\Delta H^\circ$ = enthalpy change (kJ mol$^{-1}$); $T$ = temperature (K); $\Delta S^\circ$ = entropy change (kJ K$^{-1}$ mol$^{-1}$ — convert from J K$^{-1}$ mol$^{-1}$ by dividing by 1000).
Use it to decide whether a reaction is feasible at a given temperature. E.g. ethene + HBr: $\Delta H^\circ = -84$ kJ mol$^{-1}$, $\Delta S^\circ = -0.132$ kJ K$^{-1}$ mol$^{-1}$; at 298 K $\Delta G^\circ = -84 + 39.3 = -44.7$ kJ mol$^{-1}$.

### Temperature at which feasibility changes
$$ T = \frac{\Delta H^\circ}{\Delta S^\circ} \quad (\text{when } \Delta G^\circ = 0) $$
where $T$ (K); $\Delta H^\circ$ (kJ mol$^{-1}$); $\Delta S^\circ$ (kJ K$^{-1}$ mol$^{-1}$).
Use it when $\Delta H$ and $\Delta S$ have the same sign. Additions ($\Delta H<0$, $\Delta S<0$) stop being feasible above this temperature; e.g. hydration of ethene ($-44$, $-0.12$): $T = 367$ K.

### Enthalpy change from bond energies
$$ \Delta H = \sum D(\text{bonds broken}) - \sum D(\text{bonds formed}) $$
where $D$ = bond dissociation energy or average bond enthalpy (kJ mol$^{-1}$).
Use it to estimate $\Delta H$ of a gas-phase reaction (Data Book T4.6). E.g. CH$_4$ + Cl$_2$ → CH$_3$Cl + HCl: $(413 + 243) - (346 + 432) = -122$ kJ mol$^{-1}$. The book's example: break 380, form 400 → $\Delta H = -20$ kJ mol$^{-1}$.

### Activation energy of a step and of a multistep reaction
$$ \Delta G^\ddagger = G_\text{TS} - G_\text{reactants} \qquad \Delta G^\ddagger_\text{overall} = G_\text{highest TS} - G_\text{initial reactants} $$
where $G$ (kJ mol$^{-1}$).
Use it to compare rates: lower $\Delta G^\ddagger$ = faster. Rule of thumb: $\Delta G^\ddagger < 80$ kJ mol$^{-1}$ → reacts at or below room temperature; larger values need heating. Ethene + HBr: $\Delta G^\ddagger \approx 140$ kJ mol$^{-1}$.

### Overall ΔG° of a multistep reaction
$$ \Delta G^\circ_\text{overall} = \sum_i \Delta G^\circ_i = G_\text{final products} - G_\text{initial reactants} $$
where $\Delta G^\circ_i$ = free-energy change of step $i$ (kJ mol$^{-1}$).
Use it to read energy diagrams: an endergonic first step (carbocation formation) can still be part of an exergonic overall reaction.

### Arrhenius equation (A-level link)
$$ k = A\,e^{-E_a/RT} $$
where $k$ = rate constant (units depend on order); $A$ = pre-exponential factor (same units as $k$); $E_a$ = activation energy (J mol$^{-1}$); $R$ = 8.314 J K$^{-1}$ mol$^{-1}$; $T$ (K).
Use it to see why a high barrier means a slow reaction and why heating speeds reactions up (Data Book T6.2 for kinetics data). A rise of 10 K near room temperature roughly doubles $k$ when $E_a \approx 50$ kJ mol$^{-1}$.

### Statistical product ratio in radical chlorination
$$ \text{relative amount of product} \propto (\text{number of equivalent H}) \times (\text{relative reactivity per H}) $$
where both factors are dimensionless.
Use it to predict or analyse mixtures from radical halogenation. E.g. 2-methylpropane gives 64% 1-chloro- and 36% 2-chloro-2-methylpropane: per H, $36/1 \div 64/9 \approx 5$, so a tertiary C–H is about 5× as reactive as a primary C–H towards Cl·.

### Conservation of charge in a curly-arrow step
$$ \sum q_\text{reactants} = \sum q_\text{products} $$
where $q$ = formal charge on each species (units of $e$).
Use it to check mechanisms: a negative nucleophile becomes neutral; a neutral nucleophile becomes positive; a positive electrophile becomes neutral; a neutral electrophile's leaving atom becomes negative.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
