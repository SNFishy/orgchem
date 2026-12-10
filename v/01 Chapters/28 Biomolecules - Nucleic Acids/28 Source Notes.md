---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 28
page: "source"
title: "28 Biomolecules: Nucleic Acids"
pdf_pages: [1041, 1064]
tags: ["oc/ch28", "oc/source"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> **Source** [[28 Simple Notes|Simple]] [[28 Mechanisms|Mechanisms]] [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] [[28 Equations|Eqns]] [[27 Source Notes|◀ 27]] [[29 Source Notes|29 ▶]]

# 28 · Biomolecules: Nucleic Acids

> [!lede]
> The book's own text for chapter 28, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 28, strip: true})
```

> [!hero] Chapter 28 · Source Notes
> Faithful notes of *Organic Chemistry* (OpenStax, McMurry, 10th ed.), PDF pages 1041–1064. Figures are crops of the book pages. Text © Rice University, CC BY-NC-SA 4.0.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 28, page: "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 28})
```

## Contents
[[#28.1 Nucleotides and Nucleic Acids|28.1]] · [[#28.2 Base Pairing in DNA|28.2]] · [[#28.3 Replication of DNA|28.3]] · [[#28.4 Transcription of DNA|28.4]] · [[#28.5 Translation of RNA: Protein Biosynthesis|28.5]] · [[#28.6 DNA Sequencing|28.6]] · [[#28.7 DNA Synthesis|28.7]] · [[#28.8 The Polymerase Chain Reaction|28.8]] · [[#Chemistry Matters|Chemistry Matters]] · [[#Key Terms|Key Terms]] · [[#Summary|Summary]]

> [!data] Data used in this chapter
> [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T6.5 Equilibrium constants for acids and bases]]

## Introduction

> [!sec]- Read the introduction
> > [!figure] FIGURE 28.1
> > ![[ch28-001.webp|720]]
> > If these Afghan hounds look similar, that’s because they’re identical—all cloned from somatic cells of the same donor. (credit: modification of work “Figure 1” in “Birth of clones of the world’s first cloned dog” by Kim, M.J., Oh, H.J., Kim, G.A. et al./Sci Rep 7, 15235 (2017), CC BY 4.0)
>
> #### CHAPTER CONTENTS
>
> ![[ch28-003.webp|257]]
>
> ![[ch28-002.webp|135]]
>
> much has been written and spoken about DNA in the media that the basics of DNA replication and transcription are probably known to you. Thus, we’ll move fairly quickly through the fundamentals and then look more closely at the chemical details of DNA sequencing, synthesis, and metabolism. This field is moving rapidly, and there’s a lot you may not be familiar with.
>
> The nucleic acids, **deoxyribonucleic acid (DNA)** and **ribonucleic acid (RNA)**, are the chemical carriers of a cell’s genetic information. Coded in a cell’s DNA is the information that determines the nature of the cell, controls its growth and division, and directs biosynthesis of the enzymes and other proteins required for cellular functions. In addition to nucleic acids themselves, nucleic acid derivatives such as ATP are involved as phosphorylating agents in many biochemical pathways, and several important coenzymes, including NAD<sup>+</sup>, FAD, and coenzyme A, have nucleic acid components. See **TABLE 26.3** for their structures.


## 28.1 Nucleotides and Nucleic Acids

> [!sec]- Read 28.1
> Just as proteins are biopolymers made of amino acids, the nucleic acids are biopolymers made of **nucleotides**, joined together to form a long chain. Each nucleotide is composed of a **nucleoside** bonded to a phosphate group, and each nucleoside is composed of an aldopentose sugar linked through its anomeric carbon to the nitrogen atom of a heterocyclic purine or pyrimidine base.
>
> ![[ch28-005.webp|568]]
>
> The sugar component in RNA is ribose, and the sugar in DNA is 2′-deoxyribose. (In naming and numbering nucleotides, numbers with a prime superscript refer to positions on the sugar and numbers without a prime superscript refer to positions on the heterocyclic base. Thus, the prefix 2′-deoxy indicates that oxygen is missing from C2′ of ribose.) DNA contains four different amine bases: two substituted purines (**A**, adenine, and **G**, guanine) and two substituted pyrimidines (**C**, cytosine, and **T**, thymine). Adenine, guanine, and cytosine also occur in RNA, but thymine is replaced in RNA by a closely related pyrimidine base called **U**, uracil.
>
> ![[ch28-004.webp|562]]
>
> The structures of the four deoxyribonucleotides and the four ribonucleotides are shown in **FIGURE 28.2**. Although similar chemically, DNA and RNA differ dramatically in size. Molecules of DNA are enormous, containing as many as 245 million nucleotides and having molecular weights as high as 75 billion. Molecules of RNA, by contrast, are much smaller, containing as few as 21 nucleotides and having molecular weights as low as 7000.
>
> > [!figure] FIGURE 28.2
> > ![[ch28-006.webp|573]]
> > Structures of the four deoxyribonucleotides and the four ribonucleotides.
>
> Nucleotides are linked together in DNA and RNA by phosphodiester bonds [RO–(PO<sub>2</sub><sup>–</sup>)–OR′] between phosphate, the 5′-hydroxyl group on one nucleoside, and the 3′-hydroxyl group on another nucleoside. One end of the nucleic acid polymer has a free hydroxyl at C3′ (the **3′ end**), and the other end has a phosphate at C5′ (the **5′** **end**). The sequence of nucleotides in a chain is described by starting at the 5′ end and identifying the bases in order of occurrence, using the abbreviations G, C, A, T (or U in RNA). Thus, a typical DNA sequence might be written as TAGGCT.
>
> ![[ch28-007.webp|363]]
>
> > [!question]- Problem 28-1
> > Draw the full structure of the DNA dinucleotide AG.
> >
> > > [!book]- Book answer
> > > ![[answers-290.webp|520]]
>
> > [!question]- Problem 28-2
> > Draw the full structure of the RNA dinucleotide UA.
> >
> > > [!book]- Book answer
> > > ![[answers-289.webp|520]]


## 28.2 Base Pairing in DNA

> [!sec]- Read 28.2
> Samples of DNA isolated from different tissues of the same species have the same proportions of heterocyclic bases, but samples from different species often have greatly differing proportions of bases. Human DNA, for example, contains about 30% each of adenine and thymine and about 20% each of guanine and cytosine. The bacterium Clostridium perfringens, however, contains about 37% each of adenine and thymine and only 13% each of guanine and cytosine. Note that in both examples the bases occur in pairs. Adenine and thymine are present in equal amounts, as are cytosine and guanine. Why?
>
> In 1953, Rosalind Franklin, Maurice Wilkins, James Watson, and Francis Crick published scientific reports describing the secondary structure of DNA. According to their model, DNA under physiological conditions consists of two polynucleotide strands, running in opposite directions and coiled around each other in a **double** **helix** like the handrails on a spiral staircase. The two strands are complementary rather than identical and are held together by hydrogen bonds between specific pairs of bases, A with T and C with G. That is, whenever an A base occurs in one strand, a T base occurs opposite it in the other strand; when a C base occurs in one, a G occurs in the other (**FIGURE 28.3**). This complementary base-pairing thus explains why A and T are always found in equal amounts, as are G and C.
>
> > [!figure] FIGURE 28.3
> > ![[ch28-009.webp|549]]
> > Hydrogen-bonding between base pairs in the DNA double helix. Electrostatic potential maps show that the faces of the bases are relatively neutral, while the edges have positive and negative regions. Pairing G with C and A with T brings together oppositely charged regions.
>
> A full turn of a DNA double helix is shown in **FIGURE 28.4**. The helix is 20 Å wide, there are 10 base pairs per turn, and each turn is 34 Å in length. Notice in **FIGURE 28.4** that the two strands of the double helix coil in such a way that two kinds of “grooves” result, a major groove 12 Å wide and a minor groove 6 Å wide. The major groove is slightly deeper than the minor groove, and both are lined by flat heterocyclic bases. As a result, a variety of other polycyclic aromatic molecules are able to slip sideways, or intercalate, between the stacked bases. Many cancer-causing and cancer-preventing agents function by interacting with DNA in this way.
>
> > [!figure] FIGURE 28.4
> > ![[ch28-008.webp|498]]
> > A turn of the DNA double helix in both space-filling and wire-frame formats. The sugar–phosphate backbone runs along the outside of the helix, and the amine bases hydrogen bond to one another on the inside. Both major and minor grooves are visible.
>
> An organism’s genetic information is stored as a sequence of deoxyribonucleotides strung together in the DNA chain. For the information to be preserved and passed on to future generations, a mechanism must exist for copying DNA. For the information to be used, a mechanism must exist for decoding the DNA message and implementing the instructions it contains.
>
> What Crick called the “central dogma of molecular genetics” says that the function of DNA is to store information and pass it on to RNA. The function of RNA, in turn, is to read, decode, and use the information received from DNA to make proteins. This view is greatly oversimplified but is nevertheless a good place to start. Three fundamental processes take place.
>
> • **Replication** is the process by which identical copies of DNA are made so that information can be preserved and handed down to offspring.
>
> • **Transcription** is the process by which genetic messages are read and carried out of the cell nucleus to ribosomes, where protein synthesis occurs.
>
> • **Translation** is the process by which the genetic messages are decoded and used to synthesize proteins.
>
> ![[ch28-010.webp|372]]
>
> ![[ch28-011.webp|39]]
>
> > [!worked] Worked Example 28.1: Predicting the Complementary Base Sequence in Double-Stranded DNA
> > What sequence of bases on one strand of DNA is complementary to the sequence TATGCAT on another strand?
> >
> > **Strategy**
> >
> > Remember that A and G form complementary pairs with T and C, respectively, and then go through the sequence replacing A by T, G by C, T by A, and C by G. Remember also that the 5′ end is on the left and the 3′ end is on the right in the original strand.
> >
> > **Solution**
> >
> > Original:              (5′) TATGCAT (3′)
> >
> > Complement:    (3′) ATACGTA (5′) or (5′) ATGCATA (3′)
> >
>
> > [!question]- Problem 28-3
> > What sequence of bases on one strand of DNA is complementary to the following sequence on another strand? (5′) GGCTAATCCGT (3′)
> >
> > > [!book]- Book answer
> > > (5′) ACGGATTAGCC (3′)


## 28.3 Replication of DNA

> [!sec]- Read 28.3
> DNA **replication** is an enzyme-catalyzed process that begins with a partial unwinding of the double helix at various points along the chain, brought about by enzymes called helicases. Hydrogen bonds are broken, the two strands separate to form a “bubble,” and bases are exposed. New nucleotides then line up on each strand in a complementary manner, A to T and G to C, and two new strands begin to grow from the ends of the bubble, called the **replication forks**. Each new strand is complementary to its old template strand, so two identical DNA double helices are produced (**FIGURE 28.5**). Because each of the new DNA molecules contains one old strand and one new strand, the process is described as semiconservative replication.
>
> > [!figure] FIGURE 28.5
> > ![[ch28-013.webp|502]]
> > A representation of semiconservative DNA replication. The original double-stranded DNA partially unwinds, bases are exposed, nucleotides line up on each strand in a complementary manner, and two new strands begin to grow. Both strands are synthesized in the same 5′ → 3′ direction, one continuously and one in fragments.
>
> Addition of nucleotides to the growing chain takes place in the 5′ → 3′ direction and is catalyzed by the DNA polymerase enzyme. The key step is the addition of a nucleoside 5′-triphosphate to the free 3′-hydroxyl group of the growing chain with the loss of a diphosphate leaving group.
>
> ![[ch28-012.webp|639]]
>
> Because both new DNA strands are synthesized in the 5′ → 3′ direction, they can’t be made in exactly the same way. One new strand must have its 3′ end nearer a replication fork, while the other new strand has its 5′ end nearer the replication fork. What happens is that the complement of the original 5′ → 3′ strand is synthesized continuously in a single piece to give a newly synthesized copy called the **leading strand**, while the complement of the original 3′ → 5′ strand is synthesized discontinuously in small pieces called Okazaki fragments (named for Tsuneko Okazaki, in recognition of her discovery of them) that are subsequently linked by DNA ligases to form the **lagging strand.**
>
> The magnitude of the replication process is staggering. The nucleus of every human cell contains 2 copies of 22 chromosomes plus an additional 2 sex chromosomes, for a total of 46. Each chromosome consists of one very large DNA molecule, and the sum of the DNA in each of the two sets of chromosomes is estimated to be 3.0 billion base pairs, or 6.0 billion nucleotides. Despite the size of these enormous molecules, their base sequence is faithfully copied during replication. The entire copying process takes only a few hours and, after proofreading and repair, an error gets through only about once per 10 to 100 billion bases. In fact, only about 60 of these random mutations are passed on from parent to child per human generation.


## 28.4 Transcription of DNA

> [!sec]- Read 28.4
> As noted previously, RNA is structurally similar to DNA but contains ribose rather than deoxyribose and uracil rather than thymine. RNA has three major types, each of which serves a specific purpose. In addition, there are a number of small RNAs that appear to control a wide variety of important cellular functions. All RNA molecules are much smaller than DNA, and all remain single-stranded rather than double-stranded.
>
> • **Messenger RNA (mRNA)** carries genetic messages from DNA to ribosomes, small granular particles in the cytoplasm of a cell where protein synthesis takes place.
>
> • **Ribosomal RNA (rRNA)** complexed with protein provides the physical makeup of the ribosomes.
>
> • **Transfer RNA (tRNA)** transports amino acids to the ribosomes, where they are joined together to make proteins.
>
> • **Small RNAs**, also called **functional RNAs**, have a variety of functions within the cell, including silencing transcription and catalyzing chemical modifications of other RNA molecules.
>
> The genetic information in DNA is contained in segments called **genes**, each of which consists of a specific nucleotide sequence that encodes a specific protein. The conversion of that information from DNA into proteins begins in the nucleus of cells with the synthesis of mRNA by **transcription** of DNA. In bacteria, the process begins when RNA polymerase recognizes and binds to a promoter sequence on DNA, typically consisting of around 40 base pairs located upstream (5′) of the transcription start site. Within the promoter are two hexameric consensus sequences, one located 10 base pairs upstream of the start and the second located 35 base pairs upstream.
>
> Following formation of the polymerase–promoter complex, several turns of the DNA double helix untwist, forming a bubble and exposing 14 or so base pairs of the two strands. Appropriate ribonucleotides then line up by hydrogen-bonding to their complementary bases on DNA, bond formation occurs in the 5′ → 3′ direction, the RNA polymerase moves along the DNA chain, and the growing RNA molecule unwinds from DNA (**FIGURE 28.6**). At any one time, about 12 base pairs of the growing RNA remain hydrogen-bonded to the DNA template.
>
> > [!figure] FIGURE 28.6
> > ![[ch28-014.webp|619]]
> > Biosynthesis of RNA using a DNA segment as a template.
>
> Unlike what happens in DNA replication, where both strands are copied, only one of the two DNA strands is transcribed into mRNA. The DNA strand that contains the gene is often called the **sense strand**, or coding strand, and the DNA strand that gets transcribed to give RNA is called the **antisense strand**, or noncoding strand. Because the sense strand and the antisense strand in DNA are complementary, and because the DNA antisense strand and the newly formed RNA strand are also complementary, the RNA molecule produced during transcription is a copy of the DNA sense strand. That is, the complement of the complement is the same as the original. The only difference is that the RNA molecule has a U everywhere that the DNA sense strand has a T.
>
> Another part of the picture in vertebrates and flowering plants is that genes are often not continuous segments of the DNA chain. Instead, a gene will begin in one small section of DNA called an exon, then be interrupted by a noncoding section called an intron, and then take up again farther down the chain in another exon. The final mRNA molecule results only after the noncoded sections are cut out of the transcribed mRNA and the remaining pieces are joined together by spliceosome enzymes. The gene for triose phosphate isomerase in maize, for instance, contains eight noncoding introns accounting for approximately 70% of the DNA base pairs and nine coding exons accounting for only 30% of the base pairs.
>
> > [!question]- Problem 28-4
> > Show how uracil can form strong hydrogen bonds to adenine.
> >
> > > [!book]- Book answer
> > > ![[answers-293.webp|520]]
>
> > [!question]- Problem 28-5
> > What RNA base sequence is complementary to the following DNA base sequence? (5′) GATTACCGTA (3′)
> >
> > > [!book]- Book answer
> > > (3′) CUAAUGGCAU (5′)
>
> > [!question]- Problem 28-6
> > From what DNA base sequence was the following RNA sequence transcribed? (5′) UUCGCAGAGU (3′) **TABLE 28.1 Codon Assignments of Base Triplets**
> > ![[ch28-015.webp|520]]
> > ![[ch28-016.webp|520]]
> > **U** **C** **A** **G**
> >
> > > [!book]- Book answer
> > > (5′) ACTCTGCGAA (3′)


## 28.5 Translation of RNA: Protein Biosynthesis

> [!sec]- Read 28.5
> The primary cellular function of mRNA is to direct the biosynthesis of the thousands of diverse peptides and proteins required by an organism—as many as 150,000 in a human. The mechanics of protein biosynthesis take place on ribosomes, small granular particles in the cytoplasm of a cell that consist of about 60% ribosomal RNA and 40% protein.
>
> The specific ribonucleotide sequence in mRNA forms a message that determines the order in which amino acid residues are to be joined. Each “word,” or **codon**, along the mRNA chain consists of a sequence of three ribonucleotides that is specific for a given amino acid. For example, the series UUC on mRNA is a codon directing incorporation of the amino acid phenylalanine into the growing protein. Of the 4<sup>3</sup> = 64 possible triplets of the four bases in RNA, 61 code for specific amino acids and 3 code for chain termination. **TABLE 28.1** shows the meaning of each codon.
>
> > [!figure] TABLE 28.1
> > Codon Assignments of Base Triplets
> > ![[ch28-017.webp|120]]
>
> ![[ch28-018.webp|372]]
>
> The message embedded in mRNA is read by transfer RNA (tRNA) in a process called **translation**. There are 61 different tRNAs, one for each of the 61 codons that specify an amino acid. A typical tRNA is single-stranded and has roughly the shape of a cloverleaf, as shown in **FIGURE 28.7**. It consists of about 70 to 100 ribonucleotides and is bonded to a specific amino acid by an ester linkage through the 3′ hydroxyl on ribose at the 3′ end of the tRNA. Each tRNA also contains on its middle leaf a segment called an **anticodon**, a sequence of three ribonucleotides complementary to the codon sequence. For example, the codon sequence UUC present on mRNA is read by a phenylalanine-bearing tRNA having the complementary anticodon base sequence GAA. [Remember that nucleotide sequences are written in the 5′ → 3′ direction, so the sequence in an anticodon must be reversed. That is, the complement to (5′)-UUC-(3′) is (3′)-AAG-(5′), which is written as (5′)-GAA-(3′).]
>
> > [!figure] FIGURE 28.7
> > ![[ch28-019.webp|565]]
> > Structure of a tRNA molecule. The tRNA is a roughly cloverleaf-shaped molecule containing an anticodon triplet on one “leaf” and an amino acid unit attached covalently at its 3′ end. The example shown is a yeast tRNA that codes for phenylalanine. The nucleotides not specifically identified are chemically modified analogs of the four common nucleotides.
>
> As each successive codon on mRNA is read, different tRNAs bring the correct amino acids into position for enzyme-mediated transfer to the growing peptide. When synthesis of the proper protein is completed, a “stop” codon signals the end, and the protein is released from the ribosome. This process is illustrated in **FIGURE 28.8**.
>
> > [!figure] FIGURE 28.8
> > ![[ch28-020.webp|498]]
> > A representation of protein biosynthesis. The codon base sequences on mRNA are read by tRNAs containing complementary anticodon base sequences. Transfer RNAs assemble the proper amino acids into position for incorporation into the growing peptide.
>
> ![[ch28-021.webp|39]]
>
> > [!worked] Worked Example 28.2: Predicting the Amino Acid Sequence Transcribed from DNA
> > What amino acid sequence is coded by the following segment of a DNA coding strand (sense strand)?
> >
> > (5′) CTA-ACT-AGC-GGG-TCG-CCG (3′)
> >
> > **Strategy**
> >
> > The mRNA produced during translation is a copy of the DNA coding strand, with each T replaced by U. Thus, the mRNA has the sequence
> >
> > (5′) CUA-ACU-AGC-GGG-UCG-CCG (3′)
> >
> > Each set of three bases forms a codon, whose meaning can be found in **TABLE 28.1**.
> >
> > **Solution**
> >
> > Leu-Thr-Ser-Gly-Ser-Pro.
> >
>
> > [!question]- Problem 28-7
> > List codon sequences for the following amino acids:
> > **(a)** Ala **(b)** Phe **(c)** Leu **(d)** Tyr
> >
> > > [!book]- Book answer
> > > **(a)** GCU, GCC, GCA, GCG **(b)** UUU, UUC **(c)** UUA, UUG, CUU, CUC, CUA, CUG **(d)** UAU, UAC
>
> > [!question]- Problem 28-8
> > List anticodon sequences on the tRNAs carrying the following amino acids.
> > **(a)** Ala **(b)** Phe **(c)** Leu **(d)** Tyr
> >
> > > [!book]- Book answer
> > > **(a)** AGC, GGC, UGC, CGC **(b)** AAA, GAA **(c)** UAA, CAA, GAA, GAG, UAG, CAG **(d)** AUA, GUA
>
> > [!question]- Problem 28-9
> > What amino acid sequence is coded by the following mRNA base sequence? CUU-AUG-GCU-UGG-CCC-UAA
> >
> > > [!book]- Book answer
> > > Leu-Met-Ala-Trp-Pro-Stop
>
> > [!question]- Problem 28-10
> > What is the base sequence in the original DNA strand on which the mRNA sequence in Problem 28-9 was made? restriction fragment labeled with a fluorescent dye of a different color (A 2′,3′-dideoxyribonucleoside triphosphate is one in which both 2′ and 3′ –OH groups are missing from ribose.)
> > ![[ch28-022.webp|520]]
> >
> > > [!book]- Book answer
> > > (5′) TTA-GGG-CCA-AGC-CAT-AAG (3′)


## 28.6 DNA Sequencing

> [!sec]- Read 28.6
> A scientific revolution is now under way in molecular biology, as scientists learn how to manipulate and harness the genetic machinery of organisms. None of the extraordinary advances of the past several decades would have been possible, however, were it not for the discovery in 1977 of methods for sequencing immense DNA chains.
>
> The first step in DNA sequencing is to cleave the enormous chain at known points to produce smaller, more manageable pieces, a task accomplished by the use of **restriction endonucleases**, or restriction enzymes. Each different restriction enzyme, of which more than 4000 are known and approximately 600 are commercially available, cleaves a DNA molecule at a point in the chain where a specific base sequence occurs. For example, the restriction enzyme AluI cleaves between G and C in the four-base sequence AG-CT. Note that the sequence is a palindrome, meaning that the sequence (5′)-AGCT-(3′) is the same as its complement (3′)-TCGA-(5′) when both are read in the same 5′ → 3′ direction. The same is true for other restriction endonucleases.
>
> If the original DNA molecule is cut with another restriction enzyme having a different specificity for cleavage, still other segments are produced whose sequences partially overlap those produced by the first enzyme. Sequencing all the segments, followed by identification of the overlapping regions, allows for complete DNA sequencing.
>
> A dozen or so different methods of DNA sequencing are now available, and many others are under development. The **Sanger dideoxy method** is among the most frequently used and was the method responsible for first sequencing the entire human genome of 3.0 billion base pairs. In commercial sequencing instruments, the dideoxy method begins with a mixture of the following:
>
> • The restriction fragment to be sequenced
>
> • A small piece of DNA called a primer, whose sequence is complementary to that on the 3′ end of the
>
> • The four 2′-deoxyribonucleoside triphosphates (dNTPs)
>
> • Very small amounts of the four 2′,3′-dideoxyribonucleoside triphosphates (ddNTPs), each of which is
>
> DNA polymerase is added to the mixture, and a strand of DNA complementary to the restriction fragment begins to grow from the end of the primer. Most of the time, only normal deoxyribonucleotides are incorporated into the growing chain because of their much higher concentration in the mixture, but every so often, a dideoxyribonucleotide is incorporated. When that happens, DNA synthesis stops because the chain end no longer has a 3′-hydroxyl group for adding further nucleotides.
>
> When reaction is complete, the product consists of a mixture of DNA fragments of all possible lengths, each terminated by one of the four dye-labeled dideoxyribonucleotides. This product mixture is then separated according to the size of the pieces by gel electrophoresis (**Section 26.2**), and the identity of the terminal dideoxyribonucleotide in each piece—and thus the sequence of the restriction fragment—is determined by noting the color with which the attached dye fluoresces. **FIGURE 28.9** shows a typical result.
>
> > [!figure] FIGURE 28.9
> > ![[ch28-023.webp|639]]
> > The sequence of a restriction fragment determined by the Sanger dideoxy method can be read simply by noting the colors of the dye attached to each of the various terminal nucleotides.
>
> So efficient is the automated dideoxy method that sequences up to 1100 nucleotides in length, with a throughput of up to 19,000 bases per hour, can be sequenced with 98% accuracy. After a decade of work and a cost of about $500 million, preliminary sequence information for the entire human genome of 3.0 billion base pairs was announced early in 2001 and complete information was released in 2003. More recently, the genome sequencing of individuals, including that of James Watson, one of the discoverers of the double helix, has been accomplished. The sequencing price per genome is dropping rapidly and is currently less than $1,000, meaning that the routine sequencing of individuals is within reach.
>
> Remarkably, our genome appears to contain only about 21,000 genes, less than one-fourth the previously predicted number and only about twice the number found in the common roundworm. It’s also interesting to note that the number of genes in a human (21,000) is much smaller than the number of kinds of proteins (perhaps 500,000). This discrepancy arises because most proteins are modified in various ways after translation (posttranslational modifications), so a single gene can ultimately give many different proteins.


## 28.7 DNA Synthesis

> [!sec]- Read 28.7
> The ongoing revolution in molecular biology has brought with it an increased demand for the efficient chemical synthesis of short DNA segments, called oligonucleotides, or simply oligos. The problems of DNA synthesis are similar to those of peptide synthesis (**Section 26.7**) but are more difficult because of the complexity of the nucleotide monomers. Each nucleotide has multiple reactive sites that must be selectively protected and deprotected at specific times, and coupling of the four nucleotides must be carried out in the proper sequence. Automated DNA synthesizers are available, however, that allow the fast and reliable synthesis of DNA segments up to 200 nucleotides in length.
>
> DNA synthesizers operate on a principle similar to that of the Merrifield solid-phase peptide synthesizer (**Section 26.8**). In essence, a protected nucleotide is covalently bonded to a solid support, and one nucleotide at a time is added to the growing chain by the use of a coupling reagent. After the final nucleotide has been added, all the protecting groups are removed and the synthetic DNA is cleaved from the solid support. Five steps are needed:
>
> #### STEP 1
>
> The first step in DNA synthesis is to attach a protected deoxynucleoside to a silica (SiO<sub>2</sub>) support by an ester linkage to the 3′ –OH group of the deoxynucleoside. Both the 5′ –OH group on the sugar and free –NH<sub>2</sub> groups on the heterocyclic bases must be protected. Adenine and cytosine bases are protected by benzoyl groups, guanine is protected by an isobutyryl group, and thymine requires no protection. The deoxyribose 5′ –OH is protected as its p-dimethoxytrityl (DMT) ether.
>
> ![[ch28-025.webp|629]]
>
> #### STEP 2
>
> The second step is removal of the DMT protecting group by treatment with dichloroacetic acid in CH<sub>2</sub>Cl<sub>2</sub>. The reaction occurs by an S<sub>N</sub>1 mechanism and proceeds rapidly because of the stability of the tertiary, benzylic dimethoxytrityl cation.
>
> ![[ch28-024.webp|340]]
>
> #### STEP 3
>
> The third step is the coupling of the polymer-bonded deoxynucleoside with a protected deoxynucleoside containing a phosphoramidite group [R<sub>2</sub>NP(OR)<sub>2</sub>] at its 3′ position. The coupling reaction takes place in the polar aprotic solvent acetonitrile, requires catalysis by the heterocyclic amine tetrazole, and yields a phosphite, P(OR)<sub>3</sub>, as product. Note that one of the phosphorus oxygen atoms is protected by a β-cyanoethyl group,
>
> . The coupling step takes place with better than 99% yield.
>
> ![[ch28-027.webp|602]]
>
> #### STEP 4
>
> With the coupling accomplished, the phosphite product is oxidized to a phosphate by treatment with iodine in aqueous tetrahydrofuran in the presence of 2,6-dimethylpyridine. The cycle of (**1**) deprotection, (**2**) coupling, and (**3**) oxidation is then repeated until an oligonucleotide chain of the desired sequence has been constructed.
>
> ![[ch28-026.webp|583]]
>
> #### STEP 5
>
> The final step is removal of all protecting groups and cleavage of the ester bond holding the DNA to the silica. All these reactions are done at the same time by treatment with aqueous NH<sub>3</sub>. Purification by electrophoresis then yields the synthetic DNA.
>
> ![[ch28-028.webp|359]]
>
> > [!question]- Problem 28-11
> > p-Dimethoxytrityl (DMT) ethers are easily cleaved by mild acid treatment. Show the mechanism of the cleavage reaction.
> >
> > > [!book]- Book answer
> > > The cleavage is an S<sub>N</sub>1 reaction that occurs by protonation of the oxygen atom followed by loss of the stable triarylmethyl carbocation.
>
> > [!question]- Problem 28-12
> > Propose a mechanism to account for cleavage of the β-cyanoethyl protecting group from the phosphate groups on treatment with aqueous ammonia. (Acrylonitrile, H<sub>2</sub>C CHCN, is a by-product.) What kind of reaction is occurring?
> >
> > > [!book]- Book answer
> > > ![[answers-292.webp|520]]


## 28.8 The Polymerase Chain Reaction

> [!sec]- Read 28.8
> It often happens that only a tiny amount of DNA can be obtained directly, as might occur at a crime scene, so methods for obtaining larger amounts are sometimes needed to carry out sequencing and characterization. The invention of the **polymerase chain reaction (PCR)** by Kary Mullis in 1986 has been described as being to genes what Gutenberg’s invention of the printing press was to the written word. Just as the printing press produces multiple copies of a book, PCR produces multiple copies of a given DNA sequence. Starting from less than 1 picogram (pg) of DNA with a chain length of 10,000 nucleotides (1 pg = 10<sup>–12</sup> g; about 10<sup>5</sup> molecules), PCR makes it possible to obtain several micrograms (1 μg = 10<sup>–6</sup> g; about 10<sup>11</sup> molecules) in just a few hours.
>
> The key to the polymerase chain reaction is Taq DNA polymerase, a heat-stable enzyme isolated from the thermophilic bacterium Thermus aquaticus found in a hot spring in Yellowstone National Park. Taq polymerase is able to take a single strand of DNA having a short, primer segment of complementary chain at one end and then finish constructing the entire complementary strand. The overall process takes three steps, as shown in **FIGURE 28.10**. More recently, improved heat-stable DNA polymerases have become available, including Vent polymerase and Pfu polymerase, both isolated from bacteria growing near geothermal vents in the ocean floor. The error rate of both enzymes is substantially less than that of Taq.
>
> > [!figure] FIGURE 28.10
> > ![[ch28-029.webp|475]]
> > The polymerase chain reaction. Details are explained in the text.
>
> #### STEP 1
>
> The double-stranded DNA to be amplified is heated in the presence of Taq polymerase, Mg<sup>2+</sup> ion, the four deoxynucleotide triphosphate monomers (dNTPs), and a large excess of two short oligonucleotide primers of about 20 bases each. Each primer is complementary to the sequence at the end of one of the target DNA segments. At a temperature of 95 °C, double-stranded DNA denatures, spontaneously breaking apart into two single strands.
>
> #### STEP 2
>
> The temperature is lowered to between 37 and 50 °C, allowing the primers, because of their relatively high concentration, to anneal by hydrogen-bonding to their complementary sequence at the end of each target strand.
>
> #### STEP 3
>
> The temperature is then raised to 72 °C, and Taq polymerase catalyzes the addition of further nucleotides to the two primed DNA strands. When replication of each strand is complete, two copies of the original DNA now exist. Repeating the denature–anneal–synthesize cycle a second time yields four DNA copies, repeating a third time yields eight copies, and so on, in an exponential series.
>
> PCR has been automated, and 30 or so cycles can be carried out in an hour, resulting in a theoretical amplification factor of 2<sup>30</sup> (∼10<sup>9</sup>). In practice, however, the efficiency of each cycle is less than 100%, and an experimental amplification of about 10<sup>6</sup> to 10<sup>8</sup> is routinely achieved for 30 cycles.
>
> ![[ch28-030.webp|56]]


## Chemistry Matters

> [!sec]- Read Chemistry Matters
> #### DNA Fingerprinting
>
> The invention of DNA sequencing has affected society in many ways, few more dramatic than those stemming from the development of DNA fingerprinting. DNA fingerprinting arose from the discovery in 1984 that human genes contain short, repeating sequences of noncoding DNA, called short tandem repeat (STR) loci. Furthermore, the STR loci are slightly different for everyone except identical twins. By sequencing these loci, a pattern unique to each person can be obtained.
>
> Perhaps the most common and well-publicized use of DNA fingerprinting is that carried out by crime laboratories to link suspects to biological evidence—blood, hair follicles, skin, or semen—found at a crime scene. Many thousands of court cases have been decided based on DNA evidence.
>
> For use in criminal cases, forensic laboratories in the United States have agreed on 13 core STR loci that are most accurate for the identification of an individual. Based on these 13 loci, a Combined DNA Index System (CODIS) has been established to serve as a registry of convicted offenders. When a DNA sample is obtained from a crime scene, the sample is subjected to cleavage with restriction endonucleases to cut out fragments containing the STR loci, the fragments are amplified using the polymerase chain reaction, and the sequences of the fragments are determined.
>
> If the profile of sequences from a known individual and the profile from DNA obtained at a crime scene match, the probability is approximately 82 billion to 1 that the DNA is from the same individual. In paternity cases, where the DNA of male parent and offspring are related but not fully identical, the identity of the male parent can be established with a probability of around 100,000 to 1. Even after several generations, paternity can still be inferred from DNA analysis of the Y chromosome of direct male-line descendants. The most well-known such case is that of Thomas Jefferson, one of the nation's founders, who likely impregnated enslaved person Sally Hemings. Although Jefferson himself has no male-line descendants, DNA analysis of the male-line descendants of Jefferson’s paternal uncle contained the same Y chromosome as a male-line descendant of Eston Hemings, the youngest son of Sally Hemings. Thus, a mixing of the two genomes is clear, although the male individual responsible for that mixing can’t be identified with 100% certainty.
>
> Among its many other applications, DNA fingerprinting is widely used for the diagnosis of genetic disorders, both prenatally and in newborns. Cystic fibrosis, hemophilia, Huntington’s disease, Tay–Sachs disease, sickle cell anemia, and thalassemia are among the many diseases that can be detected, enabling early treatment of an affected child. Furthermore, by studying the DNA fingerprints of relatives with a history of a particular disorder, it’s possible to identify DNA patterns associated with the disease and perhaps obtain clues for an eventual cure. In addition, the U.S. Department of Defense requires blood and saliva samples from all military personnel. The samples are stored, and DNA is extracted if the need for identification of a casualty arises.


## Key Terms

[[28 Definitions#3′ end|3′ end]], [[28 Definitions#5′ end|5′ end]], [[28 Definitions#anticodon|anticodon]], [[28 Definitions#antisense strand|antisense strand]], [[28 Definitions#codon|codon]], [[28 Definitions#deoxyribonucleic acid (DNA)|deoxyribonucleic acid (DNA)]], [[28 Definitions#double helix|double helix]], [[28 Definitions#messenger RNA (mRNA)|messenger RNA (mRNA)]], [[28 Definitions#nucleoside|nucleoside]], [[28 Definitions#nucleotides|nucleotides]], [[28 Definitions#polymerase chain reaction (PCR)|polymerase chain reaction (PCR)]], [[28 Definitions#replication|replication]], [[28 Definitions#ribonucleic acid (RNA)|ribonucleic acid (RNA)]], [[28 Definitions#ribosomal RNA (rRNA)|ribosomal RNA (rRNA)]], [[28 Definitions#Sanger dideoxy method|Sanger dideoxy method]], [[28 Definitions#sense strand|sense strand]], [[28 Definitions#small RNAs|small RNAs]], [[28 Definitions#transcription|transcription]], [[28 Definitions#transfer RNA (tRNA)|transfer RNA (tRNA)]], [[28 Definitions#translation|translation]]


## Summary

**DNA (deoxyribonucleic acid)** and **RNA (ribonucleic acid)** are biological polymers that act as chemical carriers of an organism’s genetic information. Enzyme-catalyzed hydrolysis of nucleic acids yields **nucleotides**, the monomer units from which RNA and DNA are constructed. Further enzyme-catalyzed hydrolysis of the nucleotides yields **nucleosides** plus phosphate. Nucleosides, in turn, consist of a purine or pyrimidine base linked to the C1 of an aldopentose sugar—ribose in RNA and 2-deoxyribose in DNA. The nucleotides are joined by phosphate links between the 5′ phosphate of one nucleotide and the 3′ hydroxyl on the sugar of another nucleotide.

Molecules of DNA consist of two complementary polynucleotide strands held together by hydrogen bonds between heterocyclic bases on the different strands and coiled into a **double helix**. Adenine and thymine form hydrogen bonds to each other, as do cytosine and guanine.

Three processes take place in deciphering the genetic information of DNA:

• **Replication** of DNA is the process by which identical DNA copies are made. The DNA double helix unwinds, complementary deoxyribonucleotides line up in order, and two new DNA molecules are produced.

• **Transcription** is the process by which RNA is produced to carry genetic information from the nucleus to the ribosomes. A short segment of the DNA double helix unwinds, and complementary ribonucleotides line up to produce **messenger RNA (mRNA)**.

• **Translation** is the process by which mRNA directs protein synthesis. Each mRNA is divided into **codons**, ribonucleotide triplets that are recognized by small amino acid–carrying molecules of **transfer RNA** **(tRNA)**, which deliver the appropriate amino acids needed for protein synthesis.

Sequencing of DNA is carried out by the **Sanger dideoxy method**, and small DNA segments can be synthesized in the laboratory by automated instruments. Small amounts of DNA can be amplified by factors of 10<sup>6</sup> using the **polymerase chain reaction (PCR)**.


---
End-of-chapter problems are in [[28 Practice Questions]].


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 28})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 28, page: "Source", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
