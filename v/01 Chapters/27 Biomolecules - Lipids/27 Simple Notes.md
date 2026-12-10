---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 27
page: "simple"
tags: ["oc/ch27", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 27"]]})
```

> [!tabs]
> [[27 Source Notes|Source]] **Simple** [[27 Mechanisms|Mechanisms]] [[27 Flashcards|Flashcards]] [[27 Practice Questions|Questions]] [[27 Exam Paper|Paper]] [[27 Definitions|Defs]] [[27 Equations|Eqns]] [[26 Simple Notes|◀ 26]] [[28 Simple Notes|28 ▶]]

# 27 · Biomolecules: Lipids (simple)

> [!lede]
> Short notes for chapter 27: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 27, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 27, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 27})
```

> [!oneline] In one sentence
> Lipids are the water-insoluble molecules of living things – ester lipids (waxes, fats, oils, phospholipids) that can be hydrolysed, and non-hydrolysable ones (eicosanoids, terpenoids, steroids) that are all built from simple units by carbocation and carbonyl chemistry: acetate → mevalonate → isopentenyl diphosphate → geranyl/farnesyl diphosphate → squalene → lanosterol → steroids.

## What counts as a lipid (introduction)
- A [[27 Definitions#Lipid|lipid]] is defined by a **physical property**: it dissolves poorly in water but can be extracted from cells with a nonpolar solvent (e.g. hexane, ether).
- So lipids are structurally very varied: fats, oils, waxes, many vitamins and hormones, and most of a cell membrane that is not protein.
- Two broad families:
  - **hydrolysable** lipids contain ester links (waxes, fats, oils, phospholipids) – boil with NaOH and they fall apart;
  - **non-hydrolysable** lipids have no esters (steroids such as cholesterol, terpenoids).

> [!why] Why it matters
> Lipids store energy, build membranes and act as hormones – and the same few reactions (ester hydrolysis, carbocation chemistry) explain them all.

## Waxes, fats and oils (27.1)
- [[27 Definitions#Waxes|Waxes]]: esters of a long-chain acid (C16–C36) with a long-chain alcohol (C24–C36), e.g. beeswax's triacontyl hexadecanoate. Waterproof coatings on leaves, fruit, fur.
- [[27 Definitions#Fats|Fats]] (solid, animal) and [[27 Definitions#Vegetable oils|vegetable oils]] (liquid, plant) are both [[27 Definitions#Triacylglycerols|triacylglycerols]]: triesters of glycerol (propane-1,2,3-triol) with three [[27 Definitions#Fatty acids|fatty acids]].
- Fatty acids: unbranched, even number of C (C12–C20), C=C bonds usually Z (*cis*). Most common: palmitic (C16:0), stearic (C18:0), oleic (C18:1, [[27 Definitions#Monounsaturated fatty acid|monounsaturated]]), linoleic (C18:2, [[27 Definitions#Polyunsaturated fatty acids|polyunsaturated]]).
- **Melting point**: saturated chains are straight and pack closely (strong London forces) → solid fats. Each *cis* C=C puts a kink in the chain, packing is poorer → lower melting point → oils. Stearic acid melts at 69 °C, oleic at 13 °C, linoleic at −12 °C.
- [[27 Definitions#Omega-3 fatty acid|Omega-3]] acids have a C=C three carbons from the CH₃ end (linolenic acid, fish oils).
- [[27 Definitions#Catalytic hydrogenation|Catalytic hydrogenation]] (H₂, Ni, heat) turns oils into spreadable fats, but partial hydrogenation also isomerises some *cis* C=C to *trans* → [[27 Definitions#Trans fat|trans fats]], which raise blood cholesterol.

![[mol-89f124f4c5.svg|628]]
*oleic acid, (Z)-octadec-9-enoic acid – note the kink*

> [!why] Why it matters
> Structure → intermolecular forces → melting point is a classic exam chain of reasoning, and it explains why butter is solid and olive oil is not.

## Soap (27.2)
- [[27 Definitions#Saponification|Saponification]]: heat a fat with NaOH(aq) → glycerol + 3 RCO₂⁻Na⁺. The mixture of sodium/potassium fatty-acid salts is [[27 Definitions#Soap|soap]]. Adding NaCl precipitates ("salts out") the soap.
- Mechanism: nucleophilic acyl substitution (HO⁻ adds to C=O, alkoxide leaves), then irreversible deprotonation of the acid.
- A soap anion has a [[27 Definitions#Hydrophilic|hydrophilic]] ionic head (–CO₂⁻) and a long [[27 Definitions#Hydrophobic|hydrophobic]] tail.
- In water, the tails cluster inside spherical [[27 Definitions#Micelle|micelles]] with the heads outside. Grease dissolves in the oily centre and is rinsed away.
- [[27 Definitions#Hard water|Hard water]] (Ca²⁺, Mg²⁺) forms insoluble calcium/magnesium carboxylates – scum. [[27 Definitions#Synthetic detergent|Synthetic detergents]] (sodium alkylbenzenesulfonates, RC₆H₄SO₃⁻Na⁺) work the same way but their Ca/Mg salts are soluble.

![[mol-5e49c24c22.svg|640]]
*sodium octadecanoate (sodium stearate), a soap*

> [!why] Why it matters
> Amphiphilic molecules (one polar end, one nonpolar end) self-assemble – the same idea explains micelles, cell membranes and how detergents work.

## Phospholipids and membranes (27.3)
- [[27 Definitions#Phospholipids|Phospholipids]] are esters of phosphoric acid.
- [[27 Definitions#Glycerophospholipids|Glycerophospholipids]] are built on [[27 Definitions#Phosphatidic acid|phosphatidic acid]]: glycerol with two fatty-acid esters (C1 usually saturated, C2 usually unsaturated) and a phosphate at C3. The phosphate is also linked to an amino alcohol: choline (→ phosphatidylcholine, "lecithin"), ethanolamine or serine. C2 is a chirality centre (R).
- [[27 Definitions#Sphingomyelins|Sphingomyelins]] use sphingosine (a long amino diol) instead of glycerol; common in nerve-fibre coatings.
- Phospholipids have a polar, ionic head and two nonpolar tails, so they form a [[27 Definitions#Lipid bilayer|lipid bilayer]] about 5 nm thick: heads facing water on each side, tails in the middle. This is the basic structure of every cell membrane – a barrier to ions and polar molecules.

> [!why] Why it matters
> The bilayer is why cells can keep their contents in and toxins out – and why small nonpolar drugs cross membranes more easily than ions.

## Prostaglandins and other eicosanoids (27.4)
- [[27 Definitions#Eicosanoid|Eicosanoids]] are C20 lipids made from [[27 Definitions#Arachidonic acid|arachidonic acid]] (a C20:4 fatty acid).
  - [[27 Definitions#Prostaglandins|Prostaglandins]] (PG): cyclopentane ring + two side chains;
  - [[27 Definitions#Thromboxane|thromboxanes]] (TX): six-membered ring containing O;
  - [[27 Definitions#Leukotriene|leukotrienes]] (LT): no ring.
- Names: PG + letter for the ring substituent pattern + subscript for the number of C=C. PGE₂ = "E" pattern (9-oxo, 11-hydroxy), two C=C. Numbering follows arachidonic acid: CO₂H carbon = C1, CH₃ = C20.
- Biosynthesis: [[27 Definitions#Cyclooxygenase (COX)|cyclooxygenase]] (COX-1/COX-2) adds two O₂ to arachidonic acid (radical chemistry, Chapter 8) to make PGG₂ and reduces it to the endoperoxide PGH₂. PGE synthase then opens the weak O–O bond: a Cys–S⁻ attacks one O (giving C–O–SR), and a base removes the neighbouring C–H to form C=O → PGE₂.
- Aspirin and ibuprofen block COX; selective COX-2 inhibitors (Vioxx) reduce inflammation but carry heart risks.

> [!why] Why it matters
> Prostaglandins control pain, fever, inflammation, blood clotting and childbirth – which is why so many drugs target their biosynthesis.

## Terpenoids and the mevalonate pathway (27.5)
- [[27 Definitions#Terpenoid|Terpenoids]] contain a multiple of 5 carbons: [[27 Definitions#Monoterpenoid|monoterpenoids]] C10, [[27 Definitions#Sesquiterpenoids|sesquiterpenoids]] C15, [[27 Definitions#Diterpenoid|diterpenoids]] C20, [[27 Definitions#Triterpenoid|triterpenoids]] C30, [[27 Definitions#Tetraterpenoid|tetraterpenoids]] C40.
- All come from [[27 Definitions#Isopentenyl diphosphate (IPP)|isopentenyl diphosphate (IPP)]], made by the [[27 Definitions#Mevalonate pathway|mevalonate pathway]]:
  1. Claisen condensation: 2 acetyl CoA → acetoacetyl CoA (enzyme Cys binds one acetyl first);
  2. aldol-like addition of a third acetyl CoA enolate to the ketone, then hydrolysis → (3S)-HMG-CoA;
  3. reduction by 2 NADPH (thioester → aldehyde → alcohol) → (R)-mevalonate;
  4. two ATP phosphorylations of the CH₂OH (→ diphosphate), a third on the tertiary OH, which then leaves (SN1-like) to give a tertiary carbocation that pulls out CO₂ → IPP.
- The decarboxylation works because the carbocation is an electron sink, just like the C=O in a β-keto acid.

![[mol-cf680c175d.svg|402]]
*isopentenyl diphosphate (IPP)*

> [!why] Why it matters
> Thousands of natural products – perfumes, flavours, rubber, vitamin A, cholesterol – start from three acetyl groups and one five-carbon unit.

## From IPP to terpenoids: carbocation chemistry (27.5)
- **IPP → DMAPP**: Cys–SH protonates the C=C (tertiary cation), Glu–CO₂⁻ removes a neighbouring H → [[27 Definitions#Dimethylallyl diphosphate (DMAPP)|DMAPP]].
- **Chain building (head-to-tail)**: DMAPP loses diphosphate (SN1-like, Mg²⁺-assisted) → allylic cation; the C=C of IPP attacks it → tertiary cation → loses H⁺ → [[27 Definitions#Geranyl diphosphate (GPP)|GPP]] (C10). Repeat → [[27 Definitions#Farnesyl diphosphate (FPP)|FPP]] (C15), GGPP (C20). Two FPP join tail-to-tail → [[27 Definitions#Squalene|squalene]] (C30).
- **Cyclisation** by [[27 Definitions#Terpene cyclase|terpene cyclases]]: GPP first isomerises to linalyl diphosphate (LPP) so the C2–C3 bond can rotate; LPP ionises and a C=C attacks the allylic cation to close a ring (α-terpinyl cation). Then the cation can lose H⁺ (limonene), be captured by water (α-terpineol), cyclise again or rearrange (pinene, borneol, camphor).
- **Strategy for "propose a biosynthesis"**: draw GPP/FPP coiled into the shape of the target, ionise C1–OPP, form rings with Markovnikov C=C additions, use hydride/alkyl shifts where needed, finish with –H⁺ (alkene) or +H₂O (alcohol).

> [!why] Why it matters
> These are ordinary SN1, electrophilic addition, E1 and carbocation-rearrangement steps (Chapters 7, 8, 11) – just held in place by an enzyme.

## Steroids (27.6)
- [[27 Definitions#Steroids|Steroids]]: four fused rings – A, B, C (six-membered chairs) and D (five-membered) – numbered from the lower left of ring A.
- Ring fusions are like [[27 Definitions#Decalin|decalin]]: *trans* (junction groups on opposite faces) or *cis* (same face). B/C and C/D are almost always *trans*; A/B can be *trans* (most steroids, e.g. cholesterol, 5α) or *cis* (bile acids such as lithocholic and cholic acid, 5β).
- The fused rings cannot ring-flip, so each substituent is locked axial or equatorial. Equatorial is more stable; cholesterol's 3β-OH is equatorial. The [[27 Definitions#Angular group|angular]] methyls C18 and C19 are axial.
- Most steroids are [[27 Definitions#Hormones|hormones]]: [[27 Definitions#Androgen|androgens]] (testosterone), [[27 Definitions#Estrogens|oestrogens]] (estradiol – aromatic A ring), [[27 Definitions#Progestin|progestins]] (progesterone), and [[27 Definitions#Adrenocortical hormones|adrenocortical hormones]]: [[27 Definitions#Mineralocorticoid|mineralocorticoids]] (aldosterone) and [[27 Definitions#Glucocorticoid|glucocorticoids]] (hydrocortisone).
- Synthetic steroids: contraceptives (ethynylestradiol + norethindrone) and [[27 Definitions#Anabolic steroids|anabolic steroids]] (methandrostenolone).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/587e01df5d.sdf", "svg": "07 Molecules/_svg/587e01df5d.svg", "name": "cholesterol", "role": "", "dashed": [], "note": "07 Molecules/cholesterol"}], "h": 230})
```


> [!why] Why it matters
> Small changes on the same rigid ring skeleton (an OH, a C=O, an aromatic A ring) completely change the biological message a steroid carries.

## Biosynthesis of steroids (27.7)
- FPP (C15) ×2 → squalene (C30) → (3S)-2,3-oxidosqualene → [[27 Definitions#Lanosterol|lanosterol]] → cholesterol → all other steroids.
- **Epoxidation**: squalene epoxidase uses O₂, NADPH and a flavin. A flavin hydroperoxide (FAD–OOH) transfers an O to the terminal C=C – the alkene attacks the electrophilic O, just like a peroxyacid epoxidation (Chapter 8).
- **Cyclisation cascade** (oxidosqualene–lanosterol cyclase):
  1. Asp–CO₂H protonates the epoxide; the 5,10 C=C opens it → ring A, cation at C10;
  2. C10⁺ adds to the 8,9 C=C → ring B, cation at C8;
  3. C8⁺ adds to the 13,14 C=C (anti-Markovnikov!) → ring C, secondary cation at C13;
  4. C13⁺ adds to the 17,20 C=C → ring D, the [[27 Definitions#Protosteryl cation|protosteryl cation]] (C20⁺);
  5–8. 1,2-hydride shifts (C17→C20, C13→C17) and 1,2-methyl shifts (C14→C13, C8→C14) move the charge to C8;
  9. His removes H⁺ from C9 → C8=C9 of lanosterol.
- One enzyme makes four rings, and seven chirality centres from an achiral chain, because the enzyme folds the chain into exactly the right shape.

> [!why] Why it matters
> It is the most dramatic example of carbocation chemistry in nature, and the target of cholesterol-lowering drugs (statins block HMG-CoA reductase upstream).

## Saturated fats, cholesterol and heart disease (Chemistry Matters)
- A diet high in saturated fat tends to raise serum cholesterol; > 240 mg/dL is linked to coronary artery disease (< 200 mg/dL desirable).
- [[27 Definitions#Lipoprotein|Lipoproteins]] carry lipids in the blood: VLDL (triacylglycerols), LDL (cholesterol to tissues – "bad" if high) and HDL (cholesterol back to the liver – "good" if high).
- Rule of thumb: risk falls about 25% for every 5 mg/dL rise in HDL. Exercise and omega-3-rich oily fish raise HDL.

> [!why] Why it matters
> It links molecular structure (saturated vs unsaturated, *cis* vs *trans*) to a real health outcome.

## Common mistakes

> [!mistake] "Lipids are defined by a functional group"
> Lipids are defined by **solubility** (insoluble in water, soluble in nonpolar solvents), not by structure – steroids and fats have nothing structural in common.

> [!mistake] Saying unsaturated fats melt lower because their bonds are weaker
> Melting does not break covalent bonds. *Cis* C=C bonds **kink** the chains, so they pack less closely and have weaker London forces between molecules.

> [!mistake] Thinking hydrogenation only removes C=C bonds
> Partial hydrogenation also **isomerises** some *cis* C=C to *trans* (trans fats). Full hydrogenation gives only saturated chains.

> [!mistake] Writing saponification products as carboxylic acids
> In NaOH(aq) the fatty acid is deprotonated: the products are **glycerol + 3 RCO₂⁻Na⁺**. You only get RCO₂H after acidifying.

> [!mistake] Putting the soap head groups inside the micelle
> In water the **tails point in** (hydrophobic core, where grease dissolves) and the ionic heads face the water.

> [!mistake] Counting terpenoid units wrongly
> Count carbons and divide by 5: C10 mono-, C15 sesqui-, C20 di-, C30 tri-, C40 tetraterpenoid. A "monoterpenoid" has **two** isoprene units, not one.

> [!mistake] Cyclising GPP directly
> The E C2=C3 bond of GPP holds C1 too far from C6. It must first isomerise to **linalyl diphosphate** (C2–C3 single, free to rotate) before ring closure.

> [!mistake] Forgetting that steroid rings cannot flip
> In fused (decalin-type) rings each substituent is **locked** axial or equatorial; decide using the ring-fusion stereochemistry (e.g. cis or trans A/B), not by flipping the ring.

> [!mistake] Assuming every cationic cyclisation is Markovnikov
> Ring C in lanosterol forms a **secondary** C13 cation (six-membered ring preferred, cation stabilised by the enzyme). Watch for the ring size the product needs.

## Links to related chapters
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: hydrogenation, epoxidation, ozonolysis and the radical COX chemistry used on fatty acids; terpenoids first met here.
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: carbocation stability, Markovnikov additions and hydride/alkyl shifts that drive terpenoid and steroid biosynthesis.
- [[04 Simple Notes|04 · Cycloalkanes and Their Stereochemistry]]: chair conformations, axial/equatorial and decalins – needed for steroid shapes.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: ester hydrolysis (saponification) and thioester reactivity.
- [[23 Simple Notes|23 · Carbonyl Condensation Reactions]]: the Claisen and aldol steps of the mevalonate pathway.
- [[29 Simple Notes|29 · The Organic Chemistry of Metabolic Pathways]]: fatty-acid β-oxidation and biosynthesis, ATP, NADPH and coenzyme A.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: ester hydrolysis (saponification), thioester chemistry and nucleophilic acyl substitution behind fats and acetyl CoA.
- [[29 Simple Notes|29 · The Organic Chemistry of Metabolic Pathways]]: how fats are broken down (β-oxidation) and built up (fatty-acid synthesis), continuing this chapter's biochemistry.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T5.4 Organic compounds - traditional and systematic names]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 27})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 27, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
