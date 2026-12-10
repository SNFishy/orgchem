---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 25
page: "simple"
tags: ["oc/ch25", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 25"]]})
```

> [!tabs]
> [[25 Source Notes|Source]] **Simple** [[25 Mechanisms|Mechanisms]] [[25 Flashcards|Flashcards]] [[25 Practice Questions|Questions]] [[25 Exam Paper|Paper]] [[25 Definitions|Defs]] [[25 Equations|Eqns]] [[24 Simple Notes|◀ 24]] [[26 Simple Notes|26 ▶]]

# 25 · Biomolecules: Carbohydrates (simple)

> [!lede]
> Short notes for chapter 25: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 25, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 25, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 25})
```

> [!oneline] In one sentence
> Carbohydrates are polyhydroxy aldehydes and ketones that exist mainly as cyclic hemiacetals (pyranoses and furanoses with α and β anomers); their chemistry is just alcohol and carbonyl chemistry – esters, ethers, glycosides (acetals), reduction, oxidation and chain lengthening/shortening – and linking sugars through glycoside bonds gives disaccharides and polysaccharides such as sucrose, starch and cellulose.

## What carbohydrates are and how they are classified (25.1)
A [[25 Definitions#Carbohydrate|carbohydrate]] is a polyhydroxylated aldehyde or ketone – a "sugar". Glucose, C₆H₁₂O₆, was once thought to be C₆(H₂O)₆, a "hydrate of carbon", which is where the name comes from.

- [[25 Definitions#Simple sugars|Simple sugars]] ([[25 Definitions#Monosaccharides|monosaccharides]]) cannot be hydrolysed into smaller sugars: glucose, fructose, ribose.
- [[25 Definitions#Complex carbohydrates|Complex carbohydrates]] are two or more simple sugars joined by acetal (glycoside) bonds: sucrose, starch, cellulose.
- [[25 Definitions#Aldoses|Aldoses]] contain –CHO; [[25 Definitions#Ketoses|ketoses]] contain a ketone C=O (usually at C2).
- Name = aldo/keto + number of carbons + -ose: glucose is an **aldohexose**, fructose a **ketohexose**, ribose an **aldopentose**.
- Plants make glucose by photosynthesis (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂) and store it as starch or cellulose.

![[mol-4b086739ff.svg|229]]
*D-glucose (open chain), an aldohexose*

> [!why] Why it matters
> Over half of Earth's dry biomass is glucose polymers – carbohydrates are the main way energy from the Sun is stored and passed along food chains.

## Fischer projections (25.2)
Sugars have many chirality centres, so we need a quick drawing. In a [[25 Definitions#Fischer projections|Fischer projection]] each chirality centre is a cross:

- **horizontal** bonds point **towards** you; **vertical** bonds point **away**.
- The carbonyl group goes at (or near) the top; the chain runs down the page.
- Allowed moves: rotate 180° in the plane, or hold one group still and rotate the other three. A 90° rotation (or swapping two groups) gives the **enantiomer**.
- To assign R/S: rank the groups (CIP rules), get the lowest group (usually H) onto a vertical position, then read 1 → 2 → 3. If H is on a horizontal bond, read the direction and **reverse** it.

> [!why] Why it matters
> Fischer projections are the language of carbohydrate stereochemistry: every D/L, epimer and aldaric-acid argument in the chapter is done with them.

## D and L sugars (25.3)
- Natural glyceraldehyde is (R)-(+); it is called **D-glyceraldehyde**.
- [[25 Definitions#D Sugars|D sugars]] have the –OH on the chirality centre **farthest from the C=O** pointing **right** (R, like D-glyceraldehyde). Almost all natural sugars are D.
- An [[25 Definitions#L Sugar|L sugar]] has that –OH on the left, and is the mirror image of the D sugar – **every** centre is inverted, not just the bottom one.
- D/L says nothing about the sign of optical rotation: D-fructose is levorotatory (−).

> [!why] Why it matters
> One label (D or L) fixes the configuration at the reference carbon, so you only need to remember the D series of structures.

## Configurations of the aldoses (25.4)
- An aldose with *n* chirality centres has 2ⁿ stereoisomers: aldotetroses 4, aldopentoses 8, aldohexoses 16 (8 D + 8 L).
- **D aldopentoses**: ribose, arabinose, xylose, lyxose – "**RIB**s **AR**e e**X**tra **L**ean".
- **D aldohexoses**: allose, altrose, glucose, mannose, gulose, idose, galactose, talose – "**All altruists gladly make gum in gallon tanks**".
- Fieser's trick for the hexoses: C5 –OH all right; C4 alternates 4R/4L; C3 2R/2L; C2 R/L/R/L.
- D-glucose: C2 right, C3 left, C4 right, C5 right. Mannose differs at C2, galactose at C4 – they are **[[25 Definitions#Epimers|epimers]]** of glucose.

> [!why] Why it matters
> If you can write the D-aldohexose family from the mnemonic, you can solve most "identify the sugar" problems.

## Cyclic forms: pyranoses, furanoses and anomers (25.5)
- A sugar's own –OH adds to its own C=O to give a **cyclic hemiacetal** (intramolecular nucleophilic addition).
- O on C5 → six-membered ring = [[25 Definitions#Pyranose|pyranose]]; O on C4 (aldoses) or C5 (2-ketoses) → five-membered ring = [[25 Definitions#Furanose|furanose]].
- The old C=O carbon becomes a new chirality centre, the [[25 Definitions#Anomeric center|anomeric centre]], so two [[25 Definitions#Anomers|anomers]] form.
- Drawing rule: Fischer **right** → ring **bottom**; Fischer left → ring top. For D sugars –CH₂OH is on top.
- [[25 Definitions#α Anomer|α anomer]]: anomeric –OH trans to –CH₂OH (down for D). [[25 Definitions#β Anomer|β anomer]]: cis (up). β-D-glucopyranose has **every** substituent equatorial – why it is the major form (63 : 37 β : α).
- [[25 Definitions#Mutarotation|Mutarotation]]: pure α (+112.2) or pure β (+18.7) glucose drifts to +52.6 in water as the ring opens and recloses. Acid and base catalyse it.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/9f2d06e160.sdf", "svg": "07 Molecules/_svg/9f2d06e160.svg", "name": "β-D-glucopyranose", "role": "", "dashed": [], "note": "07 Molecules/β-D-glucopyranose"}], "h": 230})
```


> [!why] Why it matters
> Whether the anomeric –OH is α or β decides whether a polymer is starch (digestible) or cellulose (not).

## Esters, ethers and glycosides (25.6)
- All –OH groups (including the anomeric one) can be **esterified**: (CH₃CO)₂O/pyridine gives a pentaacetate.
- **Ethers**: CH₃I with Ag₂O (a mild Williamson synthesis) gives the pentamethyl ether in high yield.
- Sugar + alcohol + acid catalyst → an acetal called a [[25 Definitions#Glycoside|glycoside]] (methyl β-D-glucopyranoside). It goes through an oxocarbenium ion, so both anomers form.
- Glycosides do not mutarotate, are stable to base and are non-reducing; aqueous acid hydrolyses them back.
- The [[25 Definitions#Koenigs–Knorr reaction|Koenigs–Knorr reaction]] (acetobromoglucose + ROH, Ag₂O) gives only β-glycosides because of a [[25 Definitions#Neighbouring-group effect|neighbouring-group effect]] from the C2 acetate.
- In cells, sugars activated as UDP-sugars link to lipids and proteins: [[25 Definitions#Glycolipid|glycolipids]], [[25 Definitions#Glycoprotein|glycoproteins]] ([[25 Definitions#Glycoconjugate|glycoconjugates]]).

> [!why] Why it matters
> The glycoside bond is the "glue" in every disaccharide, polysaccharide, nucleic acid and glycoprotein.

## Reduction and oxidation of sugars (25.6)
- NaBH₄ reduces the open-chain form to an [[25 Definitions#Alditol|alditol]] (D-glucose → D-glucitol, "sorbitol").
- Br₂(aq) oxidises –CHO to –CO₂H: an [[25 Definitions#Aldonic acids|aldonic acid]].
- [[25 Definitions#Tollens’ reagent|Tollens' reagent]] (Ag⁺/NH₃) and [[25 Definitions#Benedict's reagent|Benedict's reagent]] (Cu²⁺/citrate) detect [[25 Definitions#Reducing sugars|reducing sugars]]. All aldoses are reducing; fructose is too, because base turns it into glucose/mannose through an [[25 Definitions#Enediol|enediol]].
- Warm dilute HNO₃ oxidises **both ends** to an [[25 Definitions#Aldaric acid|aldaric acid]]. If the result has a mirror plane it is **meso** (optically inactive) – a classic way to work out structures.
- Oxidising only the –CH₂OH end gives a [[25 Definitions#Uronic acid|uronic acid]] (enzymes only).

> [!why] Why it matters
> These tests (reducing or not; meso aldaric acid or not) were how Fischer worked out the structure of glucose without spectroscopy.

## Chain lengthening and shortening (25.6)
- [[25 Definitions#Kiliani–Fischer synthesis|Kiliani–Fischer synthesis]]: HCN adds to C1 (cyanohydrin), H₂/Pd (poisoned) reduces C≡N to an imine, H₃O⁺ hydrolyses it to –CHO. One carbon longer; **two** C2 epimers form (D-arabinose → D-glucose + D-mannose).
- [[25 Definitions#Wohl degradation|Wohl degradation]]: NH₂OH gives an oxime, (CH₃CO)₂O dehydrates it to a nitrile, base removes HCN. One carbon shorter (D-galactose → D-lyxose). C2's configuration is lost.

> [!why] Why it matters
> These two reactions link the members of the D family together and prove which sugars share configurations.

## The eight essential monosaccharides (25.7)
- Humans use eight sugars for glycoconjugates: D-glucose, D-galactose, D-mannose, L-fucose, D-xylose, N-acetyl-D-glucosamine, N-acetyl-D-galactosamine and N-acetylneuraminic acid.
- L-Fucose is a [[25 Definitions#Deoxy sugar|deoxy sugar]] (6-deoxy-L-galactose).
- The N-acetyl compounds are derived from [[25 Definitions#Amino sugar|amino sugars]] (–NH₂ at C2).
- N-Acetylneuraminic acid, parent of the [[25 Definitions#Sialic acid|sialic acids]], is made by an aldol reaction of N-acetylmannosamine with pyruvate.
- All eight are made in the body from glucose, but eating them is energetically cheaper – they are [[25 Definitions#Essential monosaccharide|essential monosaccharides]].

> [!why] Why it matters
> Cell-surface sugars act as "ID tags" – blood groups, cell recognition and influenza infection depend on them.

## Disaccharides (25.8)
A [[25 Definitions#Disaccharide|disaccharide]] is two sugars joined by a glycoside bond from the anomeric C of one to an –OH of the other – most often a **1→4 [[25 Definitions#Link|link]]**.

- **Maltose**: two glucoses, 1→4-α. **Cellobiose**: two glucoses, 1→4-β. Both are reducing and mutarotate (one hemiacetal left).
- **Lactose** (milk): galactose 1→4-β glucose; reducing.
- **Sucrose**: glucose C1 (α) to fructose C2 (β) – both anomeric carbons used, so **non-reducing**, no mutarotation. Hydrolysis gives [[25 Definitions#Invert sugar|invert sugar]] (+66.5 → −22.0).

![[mol-e5ee4e1e7a.svg|366]]
*sucrose*

> [!why] Why it matters
> One change – α or β at the link – makes maltose digestible and fermentable, and cellobiose neither.

## Polysaccharides and their synthesis (25.9)
- [[25 Definitions#Polysaccharides|Polysaccharides]] contain hundreds to thousands of sugar units; only one free anomeric end, so they are effectively non-reducing.
- [[25 Definitions#Cellulose|Cellulose]]: β-1→4 glucose, straight chains hydrogen-bonded into fibres (wood, cotton).
- [[25 Definitions#Starch|Starch]]: α-1→4 glucose. Amylose (~20%) is linear; amylopectin (~80%) has α-1→6 branches every ~25 units.
- [[25 Definitions#Glycogen|Glycogen]]: the animal store, like amylopectin but bigger (up to 100 000 units) and more branched.
- Human α-glycosidases cut α links only, so we digest starch but not cellulose.
- Lab synthesis: the [[25 Definitions#Glycal assembly method|glycal assembly method]] epoxidises a protected [[25 Definitions#Glycal|glycal]] and opens the epoxide (ZnCl₂, SN2) with a second glycal's –OH; repeat.

> [!why] Why it matters
> Synthetic oligosaccharides such as tumour-associated antigens are being tested as cancer vaccines.

## Other important carbohydrates (25.10) and sweetness
- 2-Deoxyribose (DNA) is a deoxy sugar; D-glucosamine is an amino sugar; its N-acetyl derivative builds **chitin** (insect and crab shells).
- Sweetness varies: fructose ≈ 1.7× sucrose, lactose ≈ 0.16×. Synthetic sweeteners (saccharin, aspartame, sucralose, acesulfame-K) are hundreds to thousands of times sweeter; only sucralose (a chlorinated sucrose) looks like a sugar.

> [!why] Why it matters
> Small structural changes (one –OH replaced by –H, –NH₂ or –Cl) give completely different biological roles.

## Common mistakes

> [!mistake] Rotating a Fischer projection by 90°
> A 90° turn (or swapping two groups) inverts every centre and gives the enantiomer. → Only rotate by 180°, or hold one group and rotate the other three.

> [!mistake] Thinking D means dextrorotatory
> D/L refers only to the configuration of the lowest chirality centre. → The sign of rotation (+/−) must be measured; D-fructose is (−).

> [!mistake] Changing only the bottom centre to make the L sugar
> That gives a diastereomer (a different sugar), not the enantiomer. → Invert **every** chirality centre.

> [!mistake] Putting Fischer-right groups on top of the ring
> → Right in the Fischer projection = **down** (bottom face) in a Haworth/chair drawing; for D sugars the –CH₂OH is up.

> [!mistake] Mixing up α and β
> → For D sugars in the standard orientation, α has the anomeric –OH **down** (trans to CH₂OH), β has it **up** (cis). β-D-Glucopyranose is all-equatorial.

> [!mistake] Assuming a glycoside mutarotates or is reducing
> An acetal does not open to a carbonyl in neutral or basic solution. → Only sugars with a free hemiacetal (anomeric –OH) are reducing and mutarotate; sucrose and methyl glycosides are not.

> [!mistake] Saying ketoses can never be reducing sugars
> → Fructose reduces Tollens' and Benedict's reagents because, in base, keto–enol tautomerism (via an enediol) converts it into aldoses.

> [!mistake] Expecting one product from Kiliani–Fischer synthesis
> CN⁻ attacks both faces of the C=O. → Two C2 epimers form (e.g. D-glucose + D-mannose).

> [!mistake] Calling every aldaric acid chiral
> → Check for a mirror plane: D-allose and D-galactose give **meso** (optically inactive) aldaric acids because both ends become –CO₂H.

## Links to related chapters
- [[05 Simple Notes|05 · Stereochemistry at Tetrahedral Centers]]: R/S rules, enantiomers, diastereomers and meso compounds used throughout.
- [[19 Simple Notes|19 · Aldehydes and Ketones]]: hemiacetal/acetal formation, cyanohydrins, NaBH₄ reduction and oximes – the reactions behind sugar chemistry.
- [[18 Simple Notes|18 · Ethers and Epoxides]]: Williamson ether synthesis and SN2 epoxide opening (Ag₂O methylation, glycal assembly).
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: ester formation from anhydrides/acid chlorides (sugar acetates) and lactones.
- [[28 Simple Notes|28 · Nucleic Acids]]: ribose and 2-deoxyribose are the sugars of RNA and DNA; UDP and GDP are nucleotides.
- [[29 Simple Notes|29 · Metabolic Pathways]]: how glucose is broken down (glycolysis) and made (gluconeogenesis).


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T1.6 Physical constants]] · [[T5.4 Organic compounds - traditional and systematic names]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 25})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 25, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
