---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 12
page: "eqns"
tags: ["oc/ch12", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] [[12 Simple Notes|Simple]] [[12 Mechanisms|Mechanisms]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] **Eqns** [[11 Equations|◀ 11]] [[13 Equations|13 ▶]]

# 12 · Equations

> [!lede]
> Chapter 12: Structure Determination: Mass Spectrometry and Infrared Spectroscopy

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Mass-to-charge ratio
$$ \frac{m}{z} = \frac{\text{mass of ion}}{\text{number of charges}} $$
where $m$ = mass of the ion (amu or Da), $z$ = number of charges (no unit).
Use: reading every mass spectrum; for EI ions $z = 1$ so $m/z$ = mass. For ESI ions [M + nH]ⁿ⁺, $m/z = (M + n)/n$ – e.g. a 14 305.8 Da protein with 10 protons appears at 1431.6.

### Exact (monoisotopic) mass
$$ M_{\text{exact}} = \sum_i n_i\, m_i $$
where $n_i$ = number of atoms of isotope $i$, $m_i$ = exact isotopic mass (amu): ¹H 1.007 83, ¹²C 12.000 00, ¹⁴N 14.003 07, ¹⁶O 15.994 91.
Use: matching a high-resolution M⁺ to one formula. C₄H₈O = 4(12.000 00) + 8(1.007 83) + 15.994 91 = 72.0575; C₅H₁₂ = 72.0939.

### Fragment mass (mass lost)
$$ m/z_{\text{fragment}} = M^{+} - M_{\text{neutral lost}} $$
where $M^+$ = mass of the molecular ion, $M_{\text{neutral lost}}$ = mass of the radical or molecule lost (amu): CH₃ 15, H₂O 18, C₂H₄ 28, C₂H₅ / CHO 29, C₃H₇ / CH₃CO 43.
Use: assigning peaks – hexane 86 − 29 = 57; butyrophenone 148 − 43 = 105 (α cleavage), 148 − 28 = 120 (McLafferty).

### Nitrogen rule
$$ M_r \text{ odd} \iff \text{odd number of N atoms} $$
where $M_r$ = nominal molecular mass (no unit).
Use: an odd M⁺ (e.g. pyridine, 79) means 1 or 3 N atoms; an even M⁺ means 0 or 2 N atoms.

### M + 1 peak (number of carbon atoms)
$$ \frac{I_{M+1}}{I_{M}} \approx \frac{n \times 1.10}{98.9} \times 100\% \approx 1.1\,n\ \% $$
where $I_{M+1}$, $I_M$ = peak heights (relative abundance, %), $n$ = number of carbon atoms, 1.10% = natural abundance of ¹³C.
Use: estimating the number of C atoms. Benzene (n = 6): M + 1 ≈ 6.7% of M.

### Halogen isotope patterns (M + 2)
$$ \frac{I_{M+2}}{I_M} = \frac{\text{abundance of heavy isotope}}{\text{abundance of light isotope}} $$
where abundances are percentages: ³⁵Cl 75.8 / ³⁷Cl 24.2 → ≈ 3 : 1; ⁷⁹Br 50.7 / ⁸¹Br 49.3 → ≈ 1 : 1. For two Cl atoms: M : M+2 : M+4 ≈ 9 : 6 : 1; for two Br: 1 : 2 : 1.
Use: spotting Cl or Br and counting them.

### Time of flight
$$ E_k = \tfrac12 m v^2 \quad\Rightarrow\quad v = \sqrt{\frac{2E_k}{m}}, \qquad t = \frac{L}{v} = L\sqrt{\frac{m}{2E_k}} $$
where $E_k$ = kinetic energy given by the accelerator (J), $m$ = mass of one ion (kg), $v$ = velocity (m s⁻¹), $L$ = length of the drift tube (m), $t$ = time of flight (s).
Use: TOF analysers – heavier ions arrive later; $t \propto \sqrt{m}$, so an ion 4× heavier takes 2× as long.

### Wave equation
$$ c = \lambda \nu $$
where $c$ = speed of light, 3.00 × 10⁸ m s⁻¹; $\lambda$ = wavelength (m); $\nu$ = frequency (s⁻¹ = Hz).
Use: converting wavelength to frequency. λ = 9.0 × 10⁻⁶ m → ν = 3.3 × 10¹³ Hz.

### Planck equation (one photon)
$$ \varepsilon = h\nu = \frac{hc}{\lambda} $$
where $\varepsilon$ = energy of one photon (J), $h$ = Planck constant, 6.63 × 10⁻³⁴ J s; $\nu$ (Hz); $\lambda$ (m).
Use: energy rises with frequency and falls with wavelength.

### Energy of a mole of photons
$$ E = N_A h\nu = \frac{N_A h c}{\lambda} = \frac{1.20\times10^{-4}\ \text{kJ mol}^{-1}\,\text{m}}{\lambda} $$
where $E$ = energy per mole of photons (kJ mol⁻¹ after ÷ 1000), $N_A$ = 6.02 × 10²³ mol⁻¹, $\lambda$ in metres.
Use: comparing radiation with bond energies. λ = 2.0 × 10⁻⁵ m (IR) → E = 6.0 kJ mol⁻¹; λ = 3.0 × 10⁻⁹ m (X ray) → 4.0 × 10⁴ kJ mol⁻¹.

### Wavenumber
$$ \tilde\nu = \frac{1}{\lambda\ (\text{in cm})} = \frac{\nu}{c} $$
where $\tilde\nu$ = wavenumber (cm⁻¹), $\lambda$ = wavelength (cm), $c$ in cm s⁻¹.
Use: IR spectra. λ = 2.5 μm = 2.5 × 10⁻⁴ cm → $\tilde\nu$ = 4000 cm⁻¹; λ = 25 μm → 400 cm⁻¹.

### Energy from wavenumber
$$ E = N_A h c\,\tilde\nu \approx 0.01196\ \text{kJ mol}^{-1} \times \tilde\nu\,(\text{cm}^{-1}) $$
where $E$ (kJ mol⁻¹), $\tilde\nu$ (cm⁻¹), $c$ = 3.00 × 10¹⁰ cm s⁻¹.
Use: 4000 cm⁻¹ → 48.0 kJ mol⁻¹; 400 cm⁻¹ → 4.80 kJ mol⁻¹; a C=O at 1715 cm⁻¹ → 20.5 kJ mol⁻¹.

### Hooke's-law vibration frequency (the spring model)
$$ \tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}, \qquad \mu = \frac{m_1 m_2}{m_1 + m_2} $$
where $k$ = force constant (bond stiffness, N m⁻¹), $\mu$ = reduced mass (kg), $m_1, m_2$ = atom masses (kg), $c$ = 3.00 × 10¹⁰ cm s⁻¹.
Use: explains the trends – stronger bonds (larger $k$: C≡C > C=C > C–C) and lighter atoms (smaller $\mu$: X–H) absorb at higher wavenumber. (Background relationship; the book uses it qualitatively.)

### Degree of unsaturation (from the MS formula)
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where C, H, N, X = numbers of carbon, hydrogen, nitrogen and halogen atoms (O ignored).
Use: after MS gives the formula. Camphor C₁₀H₁₆O: (22 − 16)/2 = 3 → one C=O + two rings.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
