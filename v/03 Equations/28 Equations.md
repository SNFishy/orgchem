---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 28
page: "eqns"
tags: ["oc/ch28", "oc/equations"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] [[28 Simple Notes|Simple]] [[28 Mechanisms|Mechanisms]] [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] **Eqns** [[27 Equations|◀ 27]] [[29 Equations|29 ▶]]

# 28 · Equations

> [!lede]
> Chapter 28: Biomolecules: Nucleic Acids

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {kind: "Equations", chapter: true})
```

### Chargaff's base-pairing rule
$$ \%\mathrm{A} = \%\mathrm{T}, \qquad \%\mathrm{G} = \%\mathrm{C}, \qquad \%\mathrm{A} + \%\mathrm{G} = 50\% $$
where %A, %T, %G, %C = mole percentages of each base in double-stranded DNA (dimensionless).
Use to find the composition of double-stranded DNA from one value. Example: sea-urchin DNA 32% A → 32% T, and (100 − 64)/2 = 18% each of G and C.

### Number of possible codons
$$ N = 4^{n} $$
where $N$ = number of different sequences, 4 = number of different bases, $n$ = number of bases per "word" (no unit).
Triplets: $4^3 = 64$ codons (61 amino acids + 3 stop). Doublets would give only $4^2 = 16$ – too few for 20 amino acids.

### Bases needed to code a protein
$$ N_{\text{bases (mRNA)}} = 3(n_{\text{aa}} + 1), \qquad N_{\text{bases (dsDNA)}} = 2 \times 3(n_{\text{aa}} + 1) $$
where $n_{\text{aa}}$ = number of amino acid residues; the "+1" is the stop codon (ignoring start-signal regions and introns).
Example: a 32-residue peptide needs 99 bases of mRNA; the gene in double-stranded DNA has 198 bases (99 base pairs).

### PCR amplification
$$ N = N_0 \, 2^{\,n} \quad\text{(ideal)}, \qquad N = N_0 (1+E)^{n} \quad\text{(real)} $$
where $N_0$ = starting number of target molecules, $N$ = number after $n$ cycles, $E$ = fractional efficiency of each cycle (0–1).
Ideal 30 cycles: $2^{30} = 1.07\times10^{9}$. With $E = 0.80$: $1.8^{30} = 4.6\times10^{7}$ – within the observed 10⁶–10⁸.

### Number of cycles needed
$$ n = \frac{\log_{10}(N/N_0)}{\log_{10} 2} $$
where symbols as above.
Example: 10⁵ → 10¹¹ molecules (×10⁶) needs $n = 6/0.301 = 20$ ideal cycles.

### Length of a DNA double helix
$$ L = \frac{N_{\text{bp}}}{10} \times 3.4\ \mathrm{nm} = N_{\text{bp}} \times 0.34\ \mathrm{nm} $$
where $N_{\text{bp}}$ = number of base pairs, 10 bp per turn, 3.4 nm (34 Å) per turn.
Example: one haploid human genome, 3.0 × 10⁹ bp → 1.0 × 10⁹ nm = 1.0 m of DNA.

### Molar mass of a DNA strand (estimate)
$$ M \approx N_{\text{nt}} \times 330\ \mathrm{g\,mol^{-1}} $$
where $N_{\text{nt}}$ = number of nucleotides; ~330 g mol⁻¹ is the average mass of a nucleotide residue (sodium salt ≈ 330, free acid ≈ 308).
Example: a 21-nucleotide RNA ≈ 7000 g mol⁻¹ (as quoted in Section 28.1).

### Error frequency
$$ \text{expected errors} = \text{number of bases copied} \times \text{error rate} $$
Example: 6.0 × 10⁹ nucleotides copied at 1 error per 10¹⁰ → about 0.6 errors per cell division.

### Melting temperature of a short duplex (Wallace rule)
$$ T_m \approx 2(\mathrm{A}+\mathrm{T}) + 4(\mathrm{G}+\mathrm{C})\ \ ^\circ\mathrm{C} $$
where A, T, G, C = number of each base in a primer of < ~20 nt.
A rough rule for choosing PCR annealing temperatures: each G≡C pair (3 H-bonds) contributes about twice as much as an A=T pair (2 H-bonds). Example: 20-mer with 10 G/C and 10 A/T → $T_m ≈ 60$ °C.

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
