---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 2
page: "eqns"
tags: ["oc/ch02", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] [[02 Simple Notes|Simple]] [[02 Mechanisms|Mechanisms]] [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] **Eqns** [[01 Equations|◀ 1]] [[03 Equations|3 ▶]]

# 2 · Equations

> [!lede]
> Chapter 2: Polar Covalent Bonds; Acids and Bases

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Electronegativity difference and bond type
$$ \Delta\text{EN} = |\text{EN}_A - \text{EN}_B| \quad \begin{cases} <0.5 & \text{non-polar covalent}\\ 0.5\text{–}2 & \text{polar covalent}\\ >2 & \text{largely ionic}\end{cases} $$
where $\text{EN}_A$, $\text{EN}_B$ = Pauling electronegativities of the two bonded atoms (dimensionless).
Use it to classify a bond and to rank bond polarity. Example: C–O, $|2.5-3.5| = 1.0$, so the bond is polar covalent with $\delta-$ on O.

### Dipole moment
$$ \mu = Q \times r $$
where $\mu$ = dipole moment (C m, or debyes D), $Q$ = magnitude of the separated charge (C), $r$ = distance between the charges (m).
Use it for a point-charge estimate of polarity. Example: $Q = 1.60\times10^{-19}$ C, $r = 100$ pm $= 1.00\times10^{-10}$ m gives $\mu = 1.60\times10^{-29}$ C m $= 4.80$ D.

### Debye conversion
$$ 1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m} $$
where D = debye. Divide a value in C m by $3.336\times10^{-30}$ to get debyes.
Example: $1.60\times10^{-29}/3.336\times10^{-30} = 4.80$ D.

### Percent ionic character
$$ \%\ \text{ionic character} = \frac{\mu_{\text{observed}}}{\mu_{100\%\ \text{ionic}}} \times 100 $$
where $\mu_{\text{observed}}$ = measured dipole moment (D), $\mu_{100\%\ \text{ionic}} = e \times r$ calculated for full unit charges at the bond length (D).
Example: HCl, $r = 136$ pm gives $\mu_{\text{ionic}} = 6.52$ D. Observed 1.08 D, so 16.6 % ionic.

### Formal charge
$$ \text{FC} = V - \tfrac{1}{2}B - N $$
where $V$ = valence electrons of the neutral free atom, $B$ = number of bonding (shared) electrons around the atom, $N$ = number of non-bonding (lone-pair) electrons. All quantities are numbers of electrons.
Example: O in dimethyl sulfoxide, $6 - \tfrac{2}{2} - 6 = -1$. The sum of all FCs equals the overall charge of the species.

### Acidity constant
$$ K_a = \frac{[\text{H}_3\text{O}^+][\text{A}^-]}{[\text{HA}]} $$
where $[\ ]$ = equilibrium concentrations (mol dm⁻³), so $K_a$ has units of mol dm⁻³. The solvent water is omitted.
Use it to quantify acid strength. Values range from about $10^{15}$ (strongest acids) to $10^{-60}$ (alkanes).

### pKa and Ka interconversion
$$ \text{p}K_a = -\log_{10} K_a \qquad K_a = 10^{-\text{p}K_a} $$
where $K_a$ is in mol dm⁻³ and p$K_a$ is dimensionless.
Example: ethanoic acid, p$K_a$ = 4.76, so $K_a = 10^{-4.76} = 1.74\times10^{-5}$ mol dm⁻³. HCN, p$K_a$ 9.31, gives $4.9\times10^{-10}$.

### Ionic product of water and the pKa of water
$$ K_w = [\text{H}_3\text{O}^+][\text{OH}^-] = 1.00\times10^{-14} \qquad K_a(\text{H}_2\text{O}) = \frac{K_w}{[\text{H}_2\text{O}]} = \frac{1.00\times10^{-14}}{55.4} $$
where $K_w$ in mol² dm⁻⁶ at 25 °C, and $[\text{H}_2\text{O}] = 55.4$ mol dm⁻³ (pure water).
This gives $K_a = 1.8\times10^{-16}$, so p$K_a$(H₂O) = 15.74. Use it to put water on the same scale as other weak acids.

### Equilibrium constant for an acid–base reaction
$$ \text{HA} + \text{B}^- \rightleftharpoons \text{A}^- + \text{HB} \qquad K_{eq} = \frac{K_a(\text{HA})}{K_a(\text{HB})} = 10^{\,\text{p}K_a(\text{HB}) - \text{p}K_a(\text{HA})} $$
where HA = reactant acid, HB = product conjugate acid; $K_{eq}$ is dimensionless.
If $K_{eq} > 1$ (the product acid has the higher p$K_a$), the reaction proceeds. Example: CH₃CO₂H + OH⁻ gives $K_{eq} = 10^{15.74-4.76} = 10^{11}$, so the reaction goes essentially to completion.

### pH of a weak acid solution
$$ \text{pH} = -\log_{10}[\text{H}_3\text{O}^+] \qquad [\text{H}_3\text{O}^+] \approx \sqrt{K_a\,[\text{HA}]_0} $$
where $[\text{HA}]_0$ = initial acid concentration (mol dm⁻³). This assumes that the dissociation is small and that $[\text{H}_3\text{O}^+] = [\text{A}^-]$.
Example: 0.050 mol dm⁻³ methanoic acid, p$K_a$ 3.75: $[\text{H}^+] = \sqrt{1.78\times10^{-4}\times0.050} = 2.98\times10^{-3}$, pH = 2.53.

### Henderson–Hasselbalch (fraction ionised)
$$ \text{pH} = \text{p}K_a + \log_{10}\frac{[\text{A}^-]}{[\text{HA}]} $$
where the concentrations are of the conjugate base and the acid (mol dm⁻³).
Use it to explain why carboxylic acids (p$K_a$ ≈ 4–5) are almost fully ionised at cell pH 7.3. For ethanoic acid at pH 7.3, $[\text{A}^-]/[\text{HA}] = 10^{2.54} \approx 350$.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
