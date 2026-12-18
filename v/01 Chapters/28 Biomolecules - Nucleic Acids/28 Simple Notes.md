---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 28
page: "simple"
tags: ["oc/ch28", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] **Simple** [[28 Mechanisms|Mechanisms]] [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] [[28 Equations|Eqns]] [[27 Simple Notes|◀ 27]] [[29 Simple Notes|29 ▶]]

# 28 · Biomolecules: Nucleic Acids (simple)

> [!lede]
> Notes for chapter 28: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 28, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 28, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 28})
```

> [!oneline] In one sentence
> DNA and RNA are long chains of nucleotides (sugar + phosphate + base) whose base sequence, copied by complementary A–T(U) and G–C hydrogen bonding, stores genetic information that is replicated, transcribed into mRNA and translated three bases at a time into proteins – and chemists can now read (Sanger sequencing), write (phosphoramidite synthesis) and multiply (PCR) that sequence.

## Nucleotides and nucleic acids (28.1)
- [[28 Definitions#Nucleic acid|Nucleic acids]] – [[28 Definitions#Deoxyribonucleic acid (DNA)|DNA]] and [[28 Definitions#RNA|RNA]] – are polymers of [[28 Definitions#Nucleotide|nucleotides]].
- Build-up: **base + sugar = [[28 Definitions#Nucleoside|nucleoside]]**; **nucleoside + phosphate = nucleotide**.
- Sugar: **ribose** in RNA, **2′-deoxyribose** in DNA (no OH on C2′). Primed numbers (1′, 2′…) are sugar atoms; plain numbers are base atoms.
- The base is joined through N (N9 of a purine, N1 of a pyrimidine) to the anomeric C1′ of the sugar (a β-N-glycoside).
- Bases: [[28 Definitions#Purine|purines]] **A** (adenine) and **G** (guanine); [[28 Definitions#Pyrimidine|pyrimidines]] **C** (cytosine) and **T** (thymine) in DNA, **U** (uracil) instead of T in RNA.
- Nucleotides are joined by [[28 Definitions#Phosphodiester bond|phosphodiester]] links from the 3′-OH of one sugar to the 5′-OH of the next. Each strand has a [[28 Definitions#5′ End|5′ end]] and a [[28 Definitions#3′ End|3′ end]]; sequences are always written 5′ → 3′ (e.g. TAGGCT).

![[mol-046a38fee9.svg|516]]
*2′-deoxyadenosine 5′-monophosphate (dAMP)*

<!-- oc-more -->
Nucleic acids (DNA and RNA) are polymers of nucleotides. Each nucleotide has a sugar (deoxyribose in DNA, ribose in RNA), a nitrogen base and a phosphate group. The base is joined to C1′ of the sugar by an N-glycosidic bond, and the phosphate is on C5′.

The nucleotides are linked by phosphodiester bonds between the 3′-OH of one sugar and the 5′-phosphate of the next, making a sugar–phosphate backbone. The bases stick out from the backbone, and their order is the genetic code.

> [!why] Why it matters
> The negatively charged sugar–phosphate backbone is the same all along the chain; only the sequence of bases carries information.

## Base pairing and the double helix (28.2)
- DNA is a [[28 Definitions#Double helix|double helix]]: two **antiparallel** strands (one 5′→3′, the other 3′→5′) wound round each other, sugar–phosphate backbone outside, bases stacked inside.
- [[28 Definitions#Complementary|Complementary]] base pairs are held by hydrogen bonds: **A=T (2 H-bonds)** and **G≡C (3 H-bonds)**. So in any DNA %A = %T and %G = %C (Chargaff's rule).
- Dimensions: 20 Å wide, 10 base pairs and 34 Å per turn; a 12 Å [[28 Definitions#Major groove|major groove]] and a 6 Å [[28 Definitions#Minor groove|minor groove]].
- Flat aromatic molecules can [[28 Definitions#Intercalation|intercalate]] (slide between stacked base pairs) – how many carcinogens and anticancer drugs act.
- To find a complementary strand: swap A↔T, G↔C, then reverse to write it 5′→3′.
- The [[28 Definitions#Central dogma|central dogma]]: DNA → (replication) DNA; DNA → (transcription) RNA → (translation) protein.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/b89f2bb0b4.sdf", "svg": "07 Molecules/_svg/b89f2bb0b4.svg", "name": "adenine", "role": "", "dashed": [], "note": "07 Molecules/adenine"}], "h": 230})
```


<!-- oc-more -->
DNA is a double helix of two antiparallel strands, with the backbones on the outside and the bases stacked inside. The bases pair by hydrogen bonds: adenine with thymine (two hydrogen bonds) and guanine with cytosine (three).

Because a large purine always pairs with a smaller pyrimidine, the helix has a constant width. Complementary pairing means each strand carries all the information needed to rebuild the other.

> [!why] Why it matters
> Complementarity means each strand is a template for the other – the chemical basis of heredity.

## Replication (28.3)
- Helicases unwind the helix; the two strands separate at [[28 Definitions#Replication forks|replication forks]].
- New nucleotides pair with exposed bases; DNA polymerase joins them. Each daughter helix has one old and one new strand: [[28 Definitions#Semiconservative replication|semiconservative replication]].
- Chemistry: the free **3′-OH** of the growing chain attacks the α-phosphorus of a deoxynucleoside **5′-triphosphate**, and diphosphate leaves. So chains always grow **5′ → 3′**.
- One copy (the [[28 Definitions#Leading strand|leading strand]]) is made continuously; the other (the [[28 Definitions#Lagging strand|lagging strand]]) is made in short [[28 Definitions#Okazaki fragments|Okazaki fragments]] joined by DNA ligase.
- Fidelity: about one error per 10¹⁰–10¹¹ bases after proofreading.

<!-- oc-more -->
Before a cell divides, its DNA is copied. The double helix unwinds, and each strand serves as a template. DNA polymerase adds nucleotides one by one, matching each new base to its partner on the template.

New strands can only grow in the 5′ to 3′ direction. One strand (the leading strand) is made continuously; the other (the lagging strand) is made in short pieces that are joined afterwards. The result is two identical double helices, each with one old and one new strand.

> [!why] Why it matters
> The 3′-OH nucleophile explains the 5′→3′ rule – and why chain-terminating dideoxynucleotides work (Sections 28.6 and antiviral drugs).

## Transcription (28.4)
- RNA: ribose instead of deoxyribose, U instead of T, single-stranded, much smaller.
- Types: [[28 Definitions#Messenger RNA (mRNA)|mRNA]] (carries the message), [[28 Definitions#Ribosomal RNA (rRNA)|rRNA]] (builds ribosomes), [[28 Definitions#Transfer RNA (tRNA)|tRNA]] (brings amino acids), [[28 Definitions#Small RNAs|small RNAs]] (regulation).
- [[28 Definitions#Transcription|Transcription]]: RNA polymerase binds a [[28 Definitions#Promoter sequence|promoter]] upstream of a [[28 Definitions#Gene|gene]], opens a bubble of ~14 bp and builds mRNA 5′→3′.
- Only one strand is read – the [[28 Definitions#Antisense strand|antisense (template) strand]]. The mRNA is therefore a copy of the [[28 Definitions#Sense strand|sense (coding) strand]] with U for T.
- In eukaryotes genes are split into [[28 Definitions#Exon|exons]] (coding) and [[28 Definitions#Intron|introns]] (non-coding); introns are cut out and exons spliced together.

<!-- oc-more -->
Transcription copies the information in a gene into messenger RNA (mRNA). Part of the DNA helix unwinds, and RNA polymerase builds an RNA strand complementary to one DNA strand (the template strand), using uracil in place of thymine.

The mRNA then carries the message out of the nucleus to the ribosomes, where proteins are made. Genes also contain non-coding sections (introns), which are cut out before the mRNA is used.

> [!why] Why it matters
> "mRNA = coding strand with T → U" is the fastest way to answer most sequence questions.

## Translation (28.5)
- [[28 Definitions#Translation|Translation]] happens on ribosomes. mRNA is read in three-base [[28 Definitions#Codon|codons]]: 4³ = 64 codons, 61 for amino acids, 3 "stop" (UAA, UAG, UGA). AUG (Met) is the usual start.
- The code is **degenerate**: most amino acids have several codons (Leu has 6), usually differing in the third base.
- Each tRNA carries its amino acid as an ester on the 3′-OH at its 3′ end and has an [[28 Definitions#Anticodon|anticodon]] complementary to the codon. For codon 5′-UUC-3′ (Phe) the anticodon is 3′-AAG-5′, written 5′-GAA-3′.
- The ribosome joins the amino acids by peptide (amide) bonds until a stop codon releases the protein.

<!-- oc-more -->
In translation, ribosomes read the mRNA three bases at a time. Each triplet (codon) codes for one amino acid. Transfer RNA (tRNA) molecules each carry a specific amino acid and have an anticodon that pairs with the matching codon.

The ribosome joins the amino acids together with peptide bonds as it moves along the mRNA, building the protein chain. Special codons mark where to start and stop.

> [!why] Why it matters
> Being able to go DNA → mRNA → codons → amino acids (and back) is the core skill tested on this chapter.

## DNA sequencing (28.6)
- [[28 Definitions#Restriction endonucleases|Restriction endonucleases]] cut DNA at specific short sequences, usually [[28 Definitions#Palindrome|palindromes]] (e.g. AluI: AG↓CT).
- [[28 Definitions#Sanger dideoxy method|Sanger dideoxy method]]: copy the fragment with DNA polymerase, a primer, the four dNTPs and a little of each fluorescently labelled [[28 Definitions#Dideoxyribonucleoside triphosphate (ddNTP)|ddNTP]].
- A ddNTP has no 3′-OH, so once it is added the chain **stops**. You get fragments of every length; electrophoresis sorts them by size and the dye colour on the end gives each base in turn.
- The human genome (3.0 × 10⁹ bp) has only about 21 000 genes; [[28 Definitions#Posttranslational modification|posttranslational modifications]] explain why there are far more proteins.

![[mol-460abb51c0.svg|382]]
*ddTTP – no 3′-OH*

<!-- oc-more -->
DNA sequencing finds the order of bases in a DNA strand. The Sanger method copies the DNA using DNA polymerase and a small amount of special "terminator" nucleotides that stop the chain. Each terminator is labelled with a different fluorescent dye.

The result is a set of fragments of every length, each ending in a known base. Separating them by size and reading the colours gives the sequence. Newer methods read millions of fragments at once, allowing a whole human genome to be sequenced in a day.

> [!why] Why it matters
> Chain termination by a missing 3′-OH is pure organic chemistry: no nucleophile, no next phosphodiester bond.

## DNA synthesis in the lab (28.7)
Automated, solid-phase synthesis of [[28 Definitions#Oligonucleotides|oligonucleotides]], built 3′ → 5′ (opposite to nature):
1. **Anchor**: the 3′-OH of a protected nucleoside is linked to silica through an ester; the 5′-OH is protected as a DMT ether; base NH₂ groups as benzoyl (A, C) or isobutyryl (G) amides.
2. **Deprotect**: Cl₂CHCO₂H in CH₂Cl₂ removes DMT by **SN1** (very stable trityl cation).
3. **Couple**: a 3′-[[28 Definitions#Phosphoramidite|phosphoramidite]] + tetrazole in CH₃CN gives a [[28 Definitions#Phosphite|phosphite]] (> 99% yield).
4. **Oxidise**: I₂/H₂O/THF with 2,6-dimethylpyridine converts P(III) phosphite to P(V) phosphate. Repeat 2–4.
5. **Release**: NH₃(aq) removes the cyanoethyl groups (E2), the N-acyl groups and cleaves the ester to silica.

<!-- oc-more -->
Short DNA strands (oligonucleotides) are made by machines, using a solid-phase method similar to peptide synthesis. The first nucleotide is attached to a bead, and each further nucleotide is added in a cycle of protecting, coupling, oxidising and deprotecting steps.

Synthetic DNA strands are used as primers for PCR, as probes for genetic testing, and in research and medicine.

> [!why] Why it matters
> A neat case study in protecting groups: each is removed by a different, selective mechanism (SN1, E2, acyl substitution).

## The polymerase chain reaction (28.8)
- [[28 Definitions#Polymerase chain reaction (PCR)|PCR]] copies a target DNA segment exponentially using heat-stable **Taq polymerase**, two primers, dNTPs and Mg²⁺.
- Each cycle: **denature** at 95 °C (strands separate) → **anneal** at 37–50 °C (primers bind) → **extend** at 72 °C (polymerase copies).
- Copies double each cycle: after n cycles, 2ⁿ × starting amount. 30 cycles → 2³⁰ ≈ 10⁹ in theory; 10⁶–10⁸ in practice.
- Used with STR analysis for [[28 Definitions#DNA fingerprinting|DNA fingerprinting]] in forensics and diagnosis.

<!-- oc-more -->
The polymerase chain reaction (PCR) makes millions of copies of a chosen section of DNA. The DNA is heated to separate the strands, cooled so that short primers can bind on either side of the target, and then warmed so that a heat-stable DNA polymerase copies each strand.

Each cycle doubles the number of copies, so 30 cycles give about a billion. PCR is used in forensic science, medical testing (including virus detection) and research.

> [!why] Why it matters
> PCR turns a single cell's worth of DNA into enough to sequence – the basis of forensic and diagnostic testing.

## Common mistakes

> [!mistake] Forgetting to reverse the complementary strand
> Writing the complement of 5′-GATC-3′ as 5′-CTAG-3′ without checking. Swap bases to get 3′-CTAG-5′, then reverse to write 5′→3′ (here it happens to be GATC – a palindrome).

> [!mistake] Using T in RNA
> RNA has U, not T. Transcribe A on the template as U in mRNA.

> [!mistake] Copying the template strand instead of the coding strand
> mRNA is complementary to the antisense (template) strand and **identical** to the sense (coding) strand, with T → U.

> [!mistake] Confusing nucleoside and nucleotide
> Nucleoside = base + sugar. Nucleotide = nucleoside + phosphate. ("-tide" has the phosphate.)

> [!mistake] Putting the phosphate on the wrong carbons
> Phosphodiester links join C3′ of one sugar to C5′ of the next, never C2′. The 2′ position is what distinguishes RNA (OH) from DNA (H).

> [!mistake] Thinking anticodons read in the same direction
> Base pairing is antiparallel: codon 5′-GCA-3′ pairs with anticodon 3′-CGU-5′, written 5′-UGC-3′.

> [!mistake] Counting codons for stop
> A protein of n amino acids needs 3n bases plus 3 for the stop codon; in double-stranded DNA double the base count.

> [!mistake] Saying G–C pairs are "two hydrogen bonds"
> G≡C has three H-bonds, A=T two; GC-rich DNA therefore needs a higher temperature to separate (denature).

## Links to related chapters
- [[25 Simple Notes|25 · Biomolecules: Carbohydrates]]: ribose and 2-deoxyribose, furanoses, anomeric carbon and N-glycosides.
- [[26 Simple Notes|26 · Biomolecules: Amino Acids, Peptides, and Proteins]]: the proteins that translation builds; solid-phase (Merrifield) synthesis compared with DNA synthesis.
- [[24 Simple Notes|24 · Amines and Heterocycles]]: purine and pyrimidine aromatic heterocycles and their basicity.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: SN1 removal of DMT, E2 removal of cyanoethyl, SN2 alkylation of bases.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives: Nucleophilic Acyl Substitution Reactions]]: ammonolysis of the amide and ester protecting groups.
- [[29 Simple Notes|29 · The Organic Chemistry of Metabolic Pathways]]: ATP, NAD⁺ and coenzyme A – nucleotide-derived coenzymes at work.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T6.5 Equilibrium constants for acids and bases]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 28})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 28, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
