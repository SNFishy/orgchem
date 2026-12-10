---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 30
page: "eqns"
tags: ["oc/ch30", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] [[30 Simple Notes|Simple]] [[30 Mechanisms|Mechanisms]] [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] **Eqns** [[29 Equations|◀ 29]] [[31 Equations|31 ▶]]

# 30 · Equations

> [!lede]
> Chapter 30: Orbitals and Organic Chemistry: Pericyclic Reactions

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Number of π molecular orbitals in a conjugated system
$$ N_{\text{MO}} = n_p, \qquad N_{\text{bonding}} = \frac{n_p}{2}, \qquad \text{nodes in } \psi_k = k-1 $$
where $n_p$ = number of p orbitals (sp² carbons) in the conjugated system (no unit), $k$ = MO number counted from the lowest (no unit).
Use it to draw the MO ladder: hexa-1,3,5-triene has 6 p orbitals → 6 MOs, 3 bonding ($\psi_1$–$\psi_3$, all filled), with $\psi_3$ having 2 nodes.

### HOMO and LUMO of a neutral polyene
$$ \text{HOMO (ground state)} = \psi_{m}, \qquad \text{LUMO} = \psi_{m+1}^*, \qquad \text{HOMO (excited state)} = \psi_{m+1}^* $$
where $m$ = number of π bonds (electron pairs) in the polyene (no unit).
Use it before any frontier-orbital argument: buta-1,3-diene ($m = 2$) has HOMO $\psi_2$, LUMO $\psi_3^*$; on irradiation $\psi_3^*$ becomes the HOMO.

### Symmetry of the terminal lobes of $\psi_k$
$$ \frac{c_{\text{end}}}{c_{\text{start}}} = (-1)^{k+1} $$
where $c_{\text{start}}, c_{\text{end}}$ = coefficients (signs) of the two terminal p orbitals (no unit), $k$ = MO number.
$k$ odd → terminal lobes of like sign on the same side → **disrotatory** closure; $k$ even → like lobes on opposite sides → **conrotatory**. Ground-state triene HOMO $\psi_3$: $(-1)^4 = +1$ → disrotatory.

### Counting electron pairs in a pericyclic reaction
$$ \text{electrocyclic: } N = \text{number of π bonds in the polyene}; \quad [m+n] \text{ cycloaddition: } N = \frac{m+n}{2}; \quad [x,y] \text{ sigmatropic: } N = \frac{x+y}{2} $$
where $N$ = electron pairs (bonds) reorganised (no unit), $m, n$ = π electrons in each cycloaddition component, $x, y$ = positions in the sigmatropic order.
Example: Diels–Alder [4 + 2] → $N = 3$; [1,5] H shift → $N = 3$; [1,7] H shift → $N = 4$; Claisen/Cope [3,3] → $N = 3$.

### Selection rules (TECA)
$$ \text{outcome} = \begin{cases} \text{conrotatory / antarafacial} & \text{if } (N \text{ even, thermal}) \text{ or } (N \text{ odd, } h\nu) \\ \text{disrotatory / suprafacial} & \text{if } (N \text{ odd, thermal}) \text{ or } (N \text{ even, } h\nu) \end{cases} $$
where $N$ = electron pairs from the equation above; "thermal" = ground state, $h\nu$ = photochemical (excited state).
Use it for every stereochemistry prediction: thermal [2 + 2] ($N = 2$, even) must be antarafacial → not observed; photochemical [2 + 2] → suprafacial → observed.

### Energy of a photon (photochemical reactions)
$$ E = h\nu = \frac{hc}{\lambda}, \qquad E_{\text{molar}} = \frac{N_A h c}{\lambda} $$
where $E$ = energy of one photon (J), $h$ = 6.626 × 10⁻³⁴ J s, $\nu$ = frequency (s⁻¹ = Hz), $c$ = 3.00 × 10⁸ m s⁻¹, $\lambda$ = wavelength (m), $N_A$ = 6.022 × 10²³ mol⁻¹.
Use it to see why UV light can drive reactions heat cannot: UVB at 297 nm → $E_{\text{molar}} = (6.022\times10^{23})(6.626\times10^{-34})(3.00\times10^{8})/(2.97\times10^{-7}) = 4.03 \times 10^{5}$ J mol⁻¹ ≈ **403 kJ mol⁻¹**, more than a C–C bond enthalpy (≈ 347 kJ mol⁻¹).

### Hückel energies of a linear polyene's π MOs
$$ E_k = \alpha + 2\beta \cos\!\left(\frac{k\pi}{n_p + 1}\right), \qquad k = 1, 2, \dots, n_p $$
where $E_k$ = energy of $\psi_k$ (kJ mol⁻¹ or eV), $\alpha$ = energy of an isolated 2p orbital (Coulomb integral), $\beta$ = resonance integral (negative, ≈ −75 kJ mol⁻¹ for C=C), $n_p$ = number of p orbitals.
First-year level: for buta-1,3-diene, $E_2 = \alpha + 0.618\beta$ (HOMO) and $E_3 = \alpha - 0.618\beta$ (LUMO), so the HOMO–LUMO gap is $1.236|\beta|$, smaller than ethene's $2|\beta|$ – longer conjugation absorbs at longer wavelength.

### Enthalpy change of an electrocyclisation from bond enthalpies
$$ \Delta H \approx \sum E(\text{bonds broken}) - \sum E(\text{bonds made}) \approx E_\pi - E_\sigma = [E(\text{C=C}) - E(\text{C–C})] - E(\text{C–C}) $$
where $E$ = mean bond enthalpy (kJ mol⁻¹): C=C 612, C–C 347 (Data Book T4.6), so $E_\pi \approx 265$.
Hexatriene → cyclohexadiene: one π bond (≈ 265) becomes one σ bond (≈ 347): $\Delta H \approx -82$ kJ mol⁻¹ – the ring is favoured. For diene → cyclobutene the same gain is cancelled by ≈ 110 kJ mol⁻¹ of ring strain, so the open diene is favoured.

### Equilibrium position of a reversible pericyclic reaction
$$ \Delta G^\circ = -RT \ln K $$
where $\Delta G^\circ$ = standard Gibbs energy change (J mol⁻¹), $R$ = 8.314 J K⁻¹ mol⁻¹, $T$ = temperature (K), $K$ = [product]/[reactant] (no unit).
Use it for Cope rearrangements, where both sides are 1,5-dienes: if $\Delta G^\circ = -5.0$ kJ mol⁻¹ at 573 K, $K = e^{5000/(8.314 \times 573)} = 2.9$ – only a modest preference.

### Number of valence tautomers of bullvalene
$$ N = \frac{10!}{3} = 1\,209\,600 $$
where $10!$ = ways of arranging the 10 CH units, divided by 3 for the molecule's threefold symmetry.
Explains Problem 30-39: rapid degenerate Cope rearrangements interconvert all these structures, so at 100 °C every H is equivalent and the ¹H NMR spectrum is one peak.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
