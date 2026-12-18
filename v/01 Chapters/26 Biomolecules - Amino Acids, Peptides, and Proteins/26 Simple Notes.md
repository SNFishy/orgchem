---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 26
page: "simple"
tags: ["oc/ch26", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 26"]]})
```

> [!tabs]
> [[26 Source Notes|Source]] **Simple** [[26 Mechanisms|Mechanisms]] [[26 Flashcards|Flashcards]] [[26 Practice Questions|Questions]] [[26 Exam Paper|Paper]] [[26 Definitions|Defs]] [[26 Equations|Eqns]] [[25 Simple Notes|◀ 25]] [[27 Simple Notes|27 ▶]]

# 26 · Biomolecules: Amino Acids, Peptides, and Proteins (simple)

> [!lede]
> Notes for chapter 26: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 26, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 26, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 26})
```

> [!oneline] In one sentence
> Proteins are long chains of α-amino acids joined by amide (peptide) bonds; this chapter covers how amino acids behave as acids and bases, how they are made, how a peptide's sequence is worked out (Edman degradation, enzyme cleavage) and built (protecting groups, DCC, solid-phase synthesis), how chains fold, and how enzymes use that folded structure to catalyse reactions.

## Amino acids: structure and stereochemistry (26.1)
- [[26 Definitions#Proteins|Proteins]] and [[26 Definitions#Peptides|peptides]] are polymers of [[26 Definitions#α-Amino acids|α-amino acids]]: an –NH₂ and a –CO₂H on the same carbon (Cα). Under ~50 residues = peptide; more = protein.
- In water (and in the solid) an amino acid is a [[26 Definitions#Zwitterion|zwitterion]], ⁺H₃N–CHR–CO₂⁻: an internal salt. So amino acids are high-melting, water-soluble solids that do not dissolve in hydrocarbons.
- They are [[26 Definitions#Amphiprotic|amphiprotic]]: in acid –CO₂⁻ picks up H⁺ (cation); in base –NH₃⁺ loses H⁺ (anion).
- The 20 protein amino acids differ only in the [[26 Definitions#Side chain|side chain]] R. Proline is the odd one: a secondary amine in a ring.
- Every one except glycine is chiral. Nature uses the [[26 Definitions#L amino acid|L]] form (–NH₃⁺ on the left of a Fischer projection with CO₂⁻ at the top). All L amino acids are (*S*) except cysteine, which is (*R*) because –CH₂SH outranks –CO₂H.
- Side chains are [[26 Definitions#Neutral, acidic and basic amino acids|neutral, acidic or basic]]: Asp and Glu are acidic; Lys, Arg and His are basic.
- Nine are [[26 Definitions#Essential amino acid|essential]]: we must eat them.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/e4bcdd7f08.sdf", "svg": "07 Molecules/_svg/e4bcdd7f08.svg", "name": "alanine zwitterion", "role": "", "dashed": [], "note": "07 Molecules/alanine zwitterion (e4bc)"}], "h": 230})
```


<!-- oc-more -->
The 20 amino acids in proteins are α-amino acids: an NH₂ and a COOH on the same carbon, plus a side chain R. In water, they exist as zwitterions, H₃N⁺–CHR–COO⁻, which is why they are high-melting solids that dissolve in water.

All except glycine are chiral, and nearly all natural ones are L. In the Cahn–Ingold–Prelog system, most L-amino acids are S (cysteine is the exception, because its sulfur changes the priorities).

> [!why] Why it matters
> The charges, the side chain and the stereochemistry explain almost everything else: solubility, pI, folding and enzyme activity.

## Isoelectric points and electrophoresis (26.2)
- The Henderson–Hasselbalch equation, pH = pKa + log([A⁻]/[HA]), tells you how much of each form is present. Alanine has pKa1 = 2.34 (–CO₂H) and pKa2 = 9.69 (–NH₃⁺). At pH 9.00 it is 83% zwitterion and 17% anion.
- The [[26 Definitions#Isoelectric point (pI)|isoelectric point]] (pI) is the pH where the net charge is zero. For a neutral side chain, pI = ½(pKa1 + pKa2): alanine 6.01.
- Acidic amino acids: average the two **lowest** pKa values (low pI, ~3). Basic amino acids: average the two **highest** (high pI, ~8–11).
- Below its pI a molecule is positive; above its pI it is negative. Proteins have a pI too. They are least soluble at their pI.
- In [[26 Definitions#Electrophoresis|electrophoresis]], molecules on a buffered gel move toward the electrode of opposite charge. Molecules at their pI do not move.

<!-- oc-more -->
The charge on an amino acid depends on pH. At low pH it is positive, at high pH negative, and at its isoelectric point (pI) the average charge is zero. For a neutral side chain, pI is roughly halfway between the pKa values of the COOH and NH₃⁺ groups, about 6.

In electrophoresis, a mixture is placed on a gel in a buffer between two electrodes. Amino acids with pI below the buffer pH are negative and move to the anode; those with pI above it move to the cathode. This separates amino acids and proteins.

> [!why] Why it matters
> pH controls charge, and charge controls separation, solubility and how proteins bind other molecules.

## Making amino acids (26.3)
- **From an α-bromo acid:** Hell–Volhard–Zelinskii bromination (Br₂, PBr₃), then excess NH₃ (SN2).
- **[[26 Definitions#Amidomalonate synthesis|Amidomalonate synthesis]]:** diethyl acetamidomalonate + NaOEt → enolate; SN2 with a primary RX; then hot H₃O⁺ hydrolyses the esters and the amide and decarboxylates.
- **[[26 Definitions#Reductive amination|Reductive amination]]:** α-keto acid + NH₃ + NaBH₄ (via the imine). Pyruvic acid gives alanine.
- All of these give **racemic** products because they start from achiral, planar precursors.
- **[[26 Definitions#Enantioselective synthesis|Enantioselective synthesis]]:** hydrogenate a *Z* enamido acid with H₂ and a chiral Rh–DiPAMP catalyst. This gives (*S*)-amino acids with >98% ee (Knowles, Nobel 2001).

![[mol-3c6b914ebb.svg|265]]
*diethyl acetamidomalonate*

<!-- oc-more -->
Amino acids can be made in the lab in several ways. An α-bromo acid (from the HVZ reaction) reacts with ammonia by SN2. The Strecker synthesis combines an aldehyde with ammonia and cyanide, then hydrolyses the nitrile. The amidomalonate synthesis is a version of the malonic ester synthesis.

All of these give racemic mixtures. To get a single enantiomer, chemists either resolve the racemate or use enantioselective methods such as asymmetric hydrogenation with a chiral catalyst.

> [!why] Why it matters
> These are classic carbonyl-chemistry reactions (α-substitution, malonic ester, imine reduction) applied to real targets. The racemate problem shows why chiral catalysts matter.

## Peptides and the peptide bond (26.4)
- Amino acids join by amide bonds ([[26 Definitions#Peptide bond|peptide bonds]]); each unit in the chain is a [[26 Definitions#Residues|residue]]. The repeating –N–Cα–C(=O)– chain is the [[26 Definitions#Backbone|backbone]].
- Sequences are written from the [[26 Definitions#N-terminal amino acid|N terminus]] (free –NH₃⁺, left) to the [[26 Definitions#C-terminal amino acid|C terminus]] (free –CO₂⁻, right). Ala-Ser (A-S) and Ser-Ala (S-A) are different compounds.
- The amide C–N bond has partial double-bond character because the N lone pair is delocalised into C=O. So the amide group is planar, rotation about C–N is restricted, and the N is not basic.
- Two Cys residues can be oxidised to a [[26 Definitions#Disulfide bridge|disulfide bridge]] (–S–S–). This links chains (insulin) or makes loops.

![[mol-157e9a9f7f.svg|338]]
*Ala-Ser*

<!-- oc-more -->
Amino acids join through amide bonds, called peptide bonds, between the COOH of one and the NH₂ of the next. A chain of amino acids is written from the N-terminus (free NH₃⁺) on the left to the C-terminus (free COO⁻) on the right.

The peptide bond is flat and does not rotate, because the nitrogen lone pair is delocalised into the C=O, giving the C–N bond partial double-bond character. This rigidity controls how protein chains can fold.

> [!why] Why it matters
> The planar amide and the disulfide links set the limits on how a protein can fold.

## What is in it? Amino acid analysis (26.5)
- First reduce the disulfides and cap the Cys –SH groups with iodoacetic acid (SN2). Then hydrolyse all the amide bonds (6 M HCl, 110 °C, 24 h).
- An [[26 Definitions#Amino acid analyzer|amino acid analyzer]] separates the mixture by [[26 Definitions#Chromatography|chromatography]] ([[26 Definitions#HPLC|HPLC]] or ion exchange). Each amino acid has a fixed [[26 Definitions#Elution|elution]] time.
- [[26 Definitions#Ninhydrin|Ninhydrin]] reacts with each amino acid to give a purple anion. The intensity of the colour measures the amount (Beer–Lambert).

<!-- oc-more -->
To find which amino acids a peptide contains, it is hydrolysed completely by heating with 6 mol dm⁻³ HCl. The mixture of free amino acids is then separated by chromatography and each is detected, often by reacting with ninhydrin to give a purple colour.

The result shows which amino acids are present and in what amounts, but not the order in which they were joined.

> [!why] Why it matters
> This tells you which residues are present and how many of each. You need that before you can work out the sequence.

## Sequencing: Edman degradation and enzymes (26.6)
- [[26 Definitions#Edman degradation|Edman degradation]]: [[26 Definitions#PITC|PITC]] (PhN=C=S) adds to the N-terminal –NH₂ to give a thiourea. Acid (TFA) then cuts off the first residue as an [[26 Definitions#ATZ derivative|ATZ]], and aqueous acid rearranges this to a [[26 Definitions#Phenylthiohydantoin (PTH)|PTH]], which is identified by HPLC. Repeat up to ~50 times.
- Long chains are first cut into fragments. [[26 Definitions#Trypsin|Trypsin]] cuts on the C side of Lys and Arg. [[26 Definitions#Chymotrypsin|Chymotrypsin]] cuts on the C side of Phe, Tyr and Trp. Partial acid hydrolysis gives random fragments.
- Fit the fragments together by their overlapping ends, like a jigsaw.
- Modern sequencing is mostly done by mass spectrometry (ESI or MALDI-TOF).

<!-- oc-more -->
To find the order of amino acids, the Edman degradation removes one amino acid at a time from the N-terminus. Phenyl isothiocyanate reacts with the free NH₂, and mild acid then cuts off that amino acid as a derivative that can be identified. Repeating this reads the sequence.

For long proteins, enzymes such as trypsin and chymotrypsin are used to cut the chain into smaller pieces at known places. Sequencing the overlapping pieces reveals the full order. Today, mass spectrometry is also widely used.

> [!why] Why it matters
> Overlapping fragments is a favourite exam puzzle. Edman chemistry is nucleophilic addition followed by acyl substitution.

## Peptide synthesis with protecting groups (26.7)
- Mixing two amino acids with a coupling agent gives a random mixture (A-A, A-B, B-A, B-B). The fix is to use [[26 Definitions#Protecting group|protecting groups]].
- **N-protection:** [[26 Definitions#Boc derivative|Boc]] (from Boc₂O; removed by CF₃CO₂H) or [[26 Definitions#Fmoc derivative|Fmoc]] (removed by piperidine, an E1cB elimination).
- **C-protection:** methyl or benzyl ester (removed by NaOH; benzyl also by H₂/Pd, [[26 Definitions#Hydrogenolysis|hydrogenolysis]]).
- **Coupling:** [[26 Definitions#DCC|DCC]] activates the free –CO₂H as an O-acylisourea. The amine attacks it and dicyclohexylurea is lost.
- Five steps for a dipeptide: protect N of residue 1, protect C of residue 2, couple, deprotect N, deprotect C.

<!-- oc-more -->
To join two amino acids in a specific order, the groups that should not react must be blocked. The N-terminus of one amino acid is protected (for example with a Boc or Fmoc group) and the C-terminus of the other is protected (for example as a methyl ester).

The free COOH is then activated with a coupling reagent such as DCC and reacts with the free NH₂ to form the peptide bond. Finally, the protecting groups are removed. Each step must work in high yield, or the overall yield of a long peptide becomes tiny.

> [!why] Why it matters
> This is the clearest example of protecting-group strategy in synthesis. The same logic makes drugs and hormones such as insulin.

## Solid-phase (Merrifield) synthesis (26.8)
- In [[26 Definitions#Solid-phase synthesis|solid-phase synthesis]] the C-terminal amino acid is attached as an ester to an insoluble polymer bead (chloromethylated polystyrene; now Wang or PAM resin).
- Repeat this cycle: deprotect the N terminus → wash → couple the next N-protected amino acid (DCC) → wash.
- Excess reagents and by-products are simply washed away, so there is no purification between steps. At the end, HF (Boc/Merrifield) or TFA (Fmoc/Wang) cleaves the peptide from the resin.
- Machines make 20-residue peptides in hours.

<!-- oc-more -->
Bruce Merrifield made peptide synthesis much faster by attaching the growing chain to a solid polymer bead. Each amino acid is added in turn: deprotect, couple, wash. Because the peptide is stuck to the bead, excess reagents and by-products are simply washed away, with no purification between steps.

At the end, the peptide is cut off the bead. The process can be automated, and machines now make peptides of up to about 100 amino acids routinely.

> [!why] Why it matters
> Attaching the product to a solid turns a slow, lossy multistep synthesis into a fast, automated one.

## Protein structure (26.9)
- **[[26 Definitions#Fibrous proteins|Fibrous]]** proteins (collagen, keratin) are tough, insoluble and structural. **[[26 Definitions#Globular proteins|Globular]]** proteins (enzymes, myoglobin) are compact and water-soluble.
- [[26 Definitions#Primary structure|Primary structure]] is the sequence. [[26 Definitions#Secondary structure|Secondary structure]] is the regular backbone pattern: the [[26 Definitions#α Helix|α helix]] (right-handed, 3.6 residues per turn, C=O···H–N hydrogen bonds four residues apart) or the [[26 Definitions#β-Pleated sheet|β-pleated sheet]] (extended chains hydrogen-bonded side by side).
- [[26 Definitions#Tertiary structure|Tertiary structure]] is the overall fold. Non-polar side chains go inside, charged ones go outside. The fold is held by disulfides, hydrogen bonds and [[26 Definitions#Salt bridge|salt bridges]]. [[26 Definitions#Quaternary structure|Quaternary structure]] is how several chains pack together.
- Heat or a change of pH can [[26 Definitions#Denatured|denature]] a protein. It unfolds but the primary structure stays intact (cooked egg white).

<!-- oc-more -->
Protein structure is described at four levels. Primary structure is the amino acid sequence. Secondary structure is local folding into α-helices and β-sheets, held by hydrogen bonds between backbone C=O and N–H groups. Tertiary structure is the overall 3D shape of one chain, held by interactions between side chains, including disulfide bridges, ionic bonds, hydrogen bonds and hydrophobic interactions.

Quaternary structure is how several chains fit together. Heat, pH changes and some chemicals can disrupt the weaker interactions, unfolding the protein (denaturation).

> [!why] Why it matters
> Function follows shape. A denatured enzyme has the same sequence but loses its activity.

## Enzymes and coenzymes (26.10)
- An [[26 Definitions#Enzyme|enzyme]] is a biological catalyst, usually a protein. It lowers the activation energy by binding and stabilising the **transition state**. It does not change K. Rate increases are often 10⁶ and can exceed 10¹⁷.
- It is usually specific for its [[26 Definitions#Substrate|substrate]]. Mechanism: E + S ⇌ E·S → E·P → E + P. The [[26 Definitions#Turnover number|turnover number]] is typically about 10³ s⁻¹.
- There are six classes: [[26 Definitions#Oxidoreductase, transferase, hydrolase, lyase, isomerase, ligase|oxidoreductases, transferases, hydrolases, lyases, isomerases and ligases]]. A name such as "alcohol dehydrogenase" gives the substrate plus the class.
- Many enzymes need a [[26 Definitions#Cofactor|cofactor]]: a metal ion or a [[26 Definitions#Coenzyme|coenzyme]] (NAD⁺, FAD, CoA, PLP...), often made from a [[26 Definitions#Vitamin|vitamin]].

<!-- oc-more -->
Enzymes are proteins that catalyse biological reactions, often speeding them up by factors of a million or more. They are usually very specific for their substrate and for one stereoisomer.

Many enzymes need a helper called a cofactor: either a metal ion or an organic molecule called a coenzyme. Many coenzymes, such as NAD⁺ and coenzyme A, are made from vitamins in our diet.

> [!why] Why it matters
> Every metabolic pathway in chapter 29 is a series of enzyme reactions. The enzyme class tells you the kind of chemistry.

## How an enzyme works: citrate synthase (26.11)
- Citrate synthase catalyses an aldol-like addition of acetyl CoA to oxaloacetate, giving citrate. This is the first step of the citric acid cycle.
- An Asp side chain (base) removes an α-H of acetyl CoA while His (acid) protonates the C=O, giving an **enol**.
- The enol adds to the ketone C=O of oxaloacetate, with a second His protonating that oxygen. This gives citryl CoA.
- Water then hydrolyses the thioester (nucleophilic acyl substitution), releasing citrate and HSCoA.
- The lesson: an enzyme places acidic and basic side chains exactly where ordinary acid/base catalysis needs them.

<!-- oc-more -->
Citrate synthase, from the citric acid cycle, shows the general idea. It binds oxaloacetate, changes shape, and then binds acetyl CoA. A basic group in the active site removes an α-hydrogen from acetyl CoA to form an enol, which attacks oxaloacetate's C=O in an aldol-like reaction.

The thioester is then hydrolysed to release citrate. Throughout, the enzyme holds the reactants in exactly the right positions and provides acid and base groups at just the right places, which is why it is so fast and selective.

> [!why] Why it matters
> Enzyme mechanisms are ordinary organic mechanisms (enols, aldol additions, acyl substitution) with very good positioning.

## Common mistakes

> [!mistake] Drawing amino acids as neutral H₂N–CHR–CO₂H
> The mistake: drawing the un-ionised form at pH 7. The fix: in water near pH 7 they are zwitterions, ⁺H₃N–CHR–CO₂⁻. Use the neutral form only for gas-phase or protected species.

> [!mistake] Assuming L always means S
> The mistake: L-cysteine is (*R*). The fix: D/L describes the Fischer projection, and CIP depends on priorities. –CH₂SH outranks –CO₂H, so the label flips.

> [!mistake] Getting the charge vs pI backwards
> The mistake: "pH above pI → positive". The fix: above the pI the molecule has lost protons, so it is **negative** and moves to the anode (+). Below the pI it is positive.

> [!mistake] Averaging the wrong pKa values
> The mistake: for Asp or Lys, using pKa1 and pKa2. The fix: average the two pKa values either side of the neutral species. That means the two lowest for acidic side chains and the two highest for basic ones.

> [!mistake] Writing peptides backwards
> The mistake: treating Ala-Ser as the same as Ser-Ala. The fix: always write from the N terminus (free NH₃⁺) to the C terminus (free CO₂⁻). They are different compounds.

> [!mistake] Cutting on the wrong side with trypsin/chymotrypsin
> The mistake: splitting before Lys or Phe. The fix: both enzymes cut the amide on the **carboxyl** side of the key residue, so that residue ends its fragment (…Lys | Tyr…).

> [!mistake] Forgetting to protect both partners
> The mistake: coupling Boc-Ala with free leucine using DCC. The fix: leucine's own CO₂H would also be activated, and Ala-Leu-Leu etc. would form. Protect the N of one partner and the C of the other.

> [!mistake] Thinking denaturation breaks peptide bonds
> The mistake: saying heat hydrolyses the protein. The fix: denaturation disrupts the non-covalent tertiary structure (and sometimes secondary structure). The sequence stays the same.

> [!mistake] Saying enzymes shift equilibrium
> The mistake: saying an enzyme makes a reaction "more favourable". The fix: it lowers ΔG‡ for the forward and reverse reactions equally. K and ΔG° are unchanged.

## Links to related chapters
- [[24 Simple Notes|24 · Amines and Heterocycles]]: amine basicity, reductive amination, and the imidazole and indole rings of His and Trp.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives: Nucleophilic Acyl Substitution Reactions]]: amides, esters, DCC coupling and Boc/Fmoc carbamates.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: HVZ bromination and the malonic ester synthesis behind the amidomalonate route.
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: CIP rules, Fischer projections, resolution and chirality at phosphorus.
- [[25 Simple Notes|25 · Biomolecules: Carbohydrates]]: D/L convention and Fischer projections, which are shared with sugars.
- [[29 Simple Notes|29 · The Organic Chemistry of Metabolic Pathways]]: enzymes and coenzymes at work, including the citric acid cycle and amino acid catabolism.


## Data you'll use
[[T6.5 Equilibrium constants for acids and bases]] · [[T6.7 Buffer solutions]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T1.6 Physical constants]] · [[T4.6 Bond lengths and bond energies]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 26})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 26, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
