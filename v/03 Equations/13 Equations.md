---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 13
page: "eqns"
tags: ["oc/ch13", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Mechanisms|Mechanisms]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] **Eqns** [[12 Equations|◀ 12]] [[14 Equations|14 ▶]]

# 13 · Equations

> [!lede]
> Chapter 13: Structure Determination: Nuclear Magnetic Resonance Spectroscopy

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Energy of a photon (spin-flip energy)
$$ E = h\nu \qquad E_{\text{molar}} = N_A h \nu $$
where $E$ = energy per nucleus (J), $h$ = 6.626 × 10⁻³⁴ J s, $\nu$ = spectrometer frequency (Hz), $N_A$ = 6.022 × 10²³ mol⁻¹, $E_{\text{molar}}$ in J mol⁻¹ (÷1000 for kJ mol⁻¹).
Use it to find the energy needed for a spin-flip. At 200 MHz: $E = 6.022\times10^{23}\times6.626\times10^{-34}\times2.00\times10^{8} = 0.0798$ J mol⁻¹ $= 8.0\times10^{-5}$ kJ mol⁻¹ (Problems 13-1, 13-2).

### Resonance (Larmor) frequency
$$ \nu = \frac{\gamma B_0}{2\pi} \qquad \Delta E = \frac{\gamma h B_0}{2\pi} $$
where $\nu$ = resonance frequency (Hz), $\gamma$ = magnetogyric ratio (rad s⁻¹ T⁻¹; ¹H 2.675 × 10⁸, ¹³C 6.73 × 10⁷), $B_0$ = applied field (T), $\Delta E$ = energy gap between the spin states (J).
Use it to show that $\nu$ (and $\Delta E$) is proportional to field strength. ¹H at 4.7 T: $2.675\times10^{8}\times4.7/2\pi = 2.0\times10^{8}$ Hz = 200 MHz, and ¹³C in the same magnet is about ¼ of that (50 MHz).

### Chemical shift (δ)
$$ \delta = \frac{\text{observed shift downfield from TMS (Hz)}}{\text{spectrometer frequency (MHz)}} $$
where $\delta$ is in ppm (dimensionless), the shift is in Hz and the spectrometer frequency is in MHz.
Use it to convert between Hz and δ. 1454 Hz at 200 MHz → 7.27 δ (CHCl₃). The same proton on any instrument has the same δ.

### Shift in hertz from δ
$$ \Delta\nu\,(\text{Hz}) = \delta \times \nu_{\text{spectrometer}}\,(\text{MHz}) $$
where $\Delta\nu$ = separation from TMS (Hz).
Use it to find where a peak lies, or how far apart two peaks are, on a given instrument. 2.1 δ at 300 MHz = 630 Hz; two peaks 0.1 ppm apart are 20 Hz apart at 200 MHz and 50 Hz apart at 500 MHz.

### Coupling constant from line positions
$$ J\,(\text{Hz}) = \Delta\delta_{\text{lines}}\,(\text{ppm}) \times \nu_{\text{spectrometer}}\,(\text{MHz}) $$
where $J$ = coupling constant (Hz) and $\Delta\delta_{\text{lines}}$ = spacing between adjacent lines of a multiplet (ppm).
J does not depend on field strength, so it is quoted in Hz. Lines 0.0175 ppm apart at 400 MHz → J = 7.0 Hz (typical H–C–C–H coupling).

### The n + 1 rule
$$ \text{number of lines} = n + 1 $$
where $n$ = number of equivalent H atoms on the adjacent carbon(s).
Use it for first-order splitting. CH₃ next to CH₂ (n = 2) → triplet. CH next to two CH₃ (n = 6) → septet.

### Multiplet line intensities (Pascal's triangle)
$$ I_k = \binom{n}{k} = \frac{n!}{k!\,(n-k)!}, \qquad k = 0,1,\dots,n $$
where $I_k$ = relative intensity of line $k$ for $n$ equivalent neighbours.
n = 2 → 1 : 2 : 1, n = 3 → 1 : 3 : 3 : 1, n = 6 → 1 : 6 : 15 : 20 : 15 : 6 : 1. This is why the outer lines of a septet are easily missed.

### Coupling to two non-equivalent sets of neighbours
$$ \text{number of lines} = (n+1)(m+1) $$
where $n$, $m$ = numbers of equivalent H in each set, coupling with different constants $J_n \ne J_m$.
Use it with a tree diagram. The C2–H of trans-cinnamaldehyde (1 H with J = 12 Hz, 1 H with J = 6 Hz) gives (2)(2) = 4 lines, a doublet of doublets. If the two J values happen to be equal, the lines overlap and the pattern simplifies to n + m + 1 lines (e.g. 3-bromo-1-phenylprop-1-ene, Problem 13-15: 16 Hz ≈ 2 × 8 Hz gives 5 lines).

### Integration ratio
$$ \frac{\text{area}_i}{\sum \text{areas}} = \frac{n_{H,i}}{n_{H,\text{total}}} $$
where area$_i$ = integrated area of signal $i$ and $n_{H}$ = number of H atoms.
Use it to turn the relative areas into numbers of H. Areas 1.50 : 1.00 : 1.50 : 1.00 for C₅H₁₀O (10 H) → 3 : 2 : 3 : 2.

### Degree of unsaturation
$$ \text{DoU} = \frac{2C + 2 + N - H - X}{2} $$
where $C$, $H$, $N$, $X$ = numbers of C, H, N and halogen atoms (O and S ignored).
Always the first step of an NMR structure problem. C₅H₁₂O → 0 (saturated alcohol or ether), C₈H₉Br → 4 (benzene ring).

### Population difference (Boltzmann)
$$ \frac{N_{\text{upper}}}{N_{\text{lower}}} = e^{-\Delta E / k_B T} $$
where $N$ = numbers of nuclei in each spin state, $\Delta E$ = gap per nucleus (J), $k_B$ = 1.381 × 10⁻²³ J K⁻¹, $T$ in K.
It explains why NMR is insensitive. At 200 MHz and 298 K, $\Delta E/k_BT = 1.33\times10^{-25}/4.11\times10^{-21} = 3.2\times10^{-5}$, so the lower state holds only about 3 extra nuclei in every 100 000.

### Signal averaging
$$ \frac{S}{N} \propto \sqrt{n_{\text{scans}}} $$
where $S/N$ = signal-to-noise ratio and $n_{\text{scans}}$ = number of spectra added.
Use it to see why ¹³C needs many scans. 100 scans give 10 × better S/N; 200 scans (Figure 13.17) give about 14 ×.

### Probability of ¹³C–¹³C neighbours
$$ P(\text{two adjacent }^{13}\text{C}) \approx (0.011)^2 \approx 1.2\times10^{-4} $$
where 0.011 = natural abundance of ¹³C.
This explains why ¹³C–¹³C splitting is not seen in ordinary ¹³C spectra.

### NMR timescale (averaging condition)
$$ k_{\text{exchange}} \gg \Delta\nu \;\Rightarrow\; \text{one averaged signal} \qquad (\text{coalescence: } k_c \approx \pi\Delta\nu/\sqrt{2}) $$
where $k$ = rate of interconversion (s⁻¹) and $\Delta\nu$ = separation of the two signals (Hz).
Processes faster than about 10³ s⁻¹ (e.g. a cyclohexane ring-flip at 25 °C) give a single averaged peak. Cooling slows them until two peaks appear (−90 °C). The coalescence temperature gives the barrier (about 45 kJ mol⁻¹ for the ring-flip).

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
