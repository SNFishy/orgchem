---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 29
page: "simple"
tags: ["oc/ch29", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 29"]]})
```

> [!tabs]
> [[29 Source Notes|Source]] **Simple** [[29 Mechanisms|Mechanisms]] [[29 Flashcards|Flashcards]] [[29 Practice Questions|Questions]] [[29 Exam Paper|Paper]] [[29 Definitions|Defs]] [[29 Equations|Eqns]] [[28 Simple Notes|◀ 28]] [[30 Simple Notes|30 ▶]]

# 29 · The Organic Chemistry of Metabolic Pathways (simple)

> [!lede]
> Notes for chapter 29: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 29, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 29, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 29})
```

> [!oneline] In one sentence
> The body breaks down fats, sugars and proteins (and builds them up again) using exactly the same reactions you already know – nucleophilic acyl substitutions, aldol and Claisen reactions, E1cB eliminations, conjugate additions, imine chemistry and hydride oxidations/reductions – carried out by enzymes with coenzymes such as ATP, NAD⁺, FAD, CoA, biotin, TPP and PLP.

## Metabolism and ATP (29.1)
[[29 Definitions#Metabolism|Metabolism]] is all the reactions in a cell. [[29 Definitions#Catabolism|Catabolism]] breaks big molecules down (releases energy); [[29 Definitions#Anabolism|anabolism]] builds them up (needs energy).

Catabolism has four stages:
1. [[29 Definitions#Digestion|Digestion]] – hydrolysis of esters, glycosides (acetals) and amides to fatty acids, sugars and amino acids.
2. Degradation to acetyl groups carried as a thioester, [[29 Definitions#Acetyl coenzyme A (acetyl CoA)|acetyl CoA]].
3. The [[29 Definitions#Citric acid cycle|citric acid cycle]] oxidises the acetyl groups to CO₂.
4. The [[29 Definitions#Electron-transport chain|electron-transport chain]] uses the energy released to make [[29 Definitions#Adenosine triphosphate (ATP)|ATP]].

ATP is a [[29 Definitions#Phosphoric acid anhydride|phosphoric acid anhydride]]. An alcohol attacks its end phosphorus and ADP leaves – a "nucleophilic acyl substitution at phosphorus" (Mg²⁺ helps). A reaction with ΔG > 0 can still happen if it is one of a pair of [[29 Definitions#Coupled reactions|coupled reactions]]: glucose + phosphate (+13.8 kJ mol⁻¹) coupled to ATP hydrolysis (−30.5) gives −16.7 kJ mol⁻¹ overall.

![[mol-18147baac5.svg|525]]
*ATP (adenosine triphosphate)*

<!-- oc-more -->
Metabolism is the sum of all the reactions in a living thing. Catabolism breaks food molecules down and releases energy; anabolism uses energy to build the molecules the cell needs. The two are linked by ATP.

ATP (adenosine triphosphate) is the cell's energy currency. Hydrolysing it to ADP and phosphate releases about 30 kJ mol⁻¹. Cells use this to drive reactions that would not otherwise happen, usually by transferring a phosphate group to a reactant to make it more reactive.

> [!why] Why it matters
> Phosphorylation turns a poor leaving group (–OH) into a good one (–OPO₃²⁻), which is why almost every pathway starts by spending ATP.

## Fats I: hydrolysis and the fate of glycerol (29.2)
- A [[29 Definitions#Lipase|lipase]] hydrolyses triacylglycerols. Its [[29 Definitions#Catalytic triad|catalytic triad]] (Asp, His, Ser) makes the serine oxygen a strong nucleophile.
- Two nucleophilic acyl substitutions: Ser–O attacks the ester → [[29 Definitions#Acyl enzyme|acyl enzyme]] + diacylglycerol; then water attacks the acyl enzyme → fatty acid + free enzyme.
- Glycerol goes to the liver: ATP phosphorylates it to [[29 Definitions#sn-Glycerol 3-phosphate|sn-glycerol 3-phosphate]], then [[29 Definitions#Nicotinamide adenine dinucleotide (NAD⁺)|NAD⁺]] oxidises the secondary alcohol to the ketone dihydroxyacetone phosphate (DHAP), which joins glycolysis.
- NAD⁺ works by taking a hydride ion (H⁻) from the carbon while a base takes the O–H proton – like a biological PCC.
- C2 of glycerol is prochiral; the enzyme phosphorylates only the pro-R arm.

<!-- oc-more -->
The first step in using fat for energy is to hydrolyse the triacylglycerol into glycerol and three fatty acids, using lipase enzymes. This is the same reaction as saponification, but catalysed by an enzyme at body temperature.

Glycerol is then phosphorylated and oxidised to dihydroxyacetone phosphate, which joins the glycolysis pathway. The fatty acids are broken down separately by β-oxidation.

> [!why] Why it matters
> The serine-ester mechanism is the same one used by serine proteases (Ch 26) – learn it once and you can read many enzyme mechanisms.

## Fats II: β-oxidation (29.3)
The fatty acid is made into a thioester with CoA, then the [[29 Definitions#β-Oxidation pathway|β-oxidation pathway]] repeats four steps:
1. **Dehydrogenation** by [[29 Definitions#Flavin adenine dinucleotide (FAD)|FAD]] (acyl-CoA dehydrogenase): a trans C2=C3 double bond is introduced (α,β-unsaturated thioester); FADH₂ formed.
2. **Hydration**: conjugate addition of water gives the (S)-3-hydroxyacyl CoA.
3. **Oxidation** by NAD⁺: the β-alcohol becomes a β-ketone.
4. **Thiolase**: a cysteine –SH adds to the ketone and a [[29 Definitions#Retro-Claisen reaction|retro-Claisen]] reaction expels acetyl CoA; CoA then releases the chain, now **two carbons shorter**.

A C₁₆ acid (palmitic) gives 8 acetyl CoA in 7 passages. Odd-chain acids leave propionyl (propanoyl) CoA at the end.

<!-- oc-more -->
Fatty acids are first activated by attaching them to coenzyme A as thioesters. Then a repeating sequence of four steps removes two carbons at a time: oxidation to form a C=C, addition of water, oxidation of the alcohol to a ketone, and a retro-Claisen reaction that splits off acetyl CoA.

Each turn shortens the chain by two carbons and produces NADH and FADH₂, which go on to make ATP. A C₁₆ fatty acid goes round seven times, giving eight acetyl CoA molecules.

> [!why] Why it matters
> Every step is a carbonyl reaction from Chapters 19–23, run in a loop; spotting this makes the pathway easy to rebuild from memory.

## Making fatty acids (29.4)
[[29 Definitions#Fatty acid synthase|Fatty acid synthase]] builds chains two carbons at a time, so natural fatty acids have even numbers of carbons. The route is related to β-oxidation, but not its reverse (different carrier, coenzyme and stereochemistry).
- Priming: acetyl CoA → acetyl [[29 Definitions#Acyl carrier protein (ACP)|ACP]] → acetyl on a cysteine of the synthase (thioester exchanges).
- Loading: [[29 Definitions#Biotin|biotin]] + HCO₃⁻ + ATP carboxylates acetyl CoA to [[29 Definitions#Malonyl CoA|malonyl CoA]], then malonyl ACP.
- Condensation: malonyl ACP loses CO₂ to give an enolate which attacks the acetyl thioester (a Claisen) → acetoacetyl ACP.
- Reduction (NADPH, hydride to the Si face → R alcohol), E1cB dehydration (→ trans-crotonyl ACP), conjugate reduction (NADPH) → butyryl ACP.
- Repeat until C₁₆ palmitoyl ACP.

<!-- oc-more -->
Fatty acid synthesis is roughly β-oxidation in reverse, but with different enzymes and some important differences. The two-carbon units are added from malonyl CoA (made from acetyl CoA and CO₂), and each addition is a Claisen condensation that releases CO₂, which helps drive the reaction.

After each addition, the ketone is reduced, water is eliminated and the C=C is reduced, using NADPH. This is why natural fatty acids almost always have even numbers of carbons.

> [!why] Why it matters
> Losing CO₂ is a clever trick: it makes the Claisen condensation irreversible and produces the enolate without a strong base.

## Sugars: glycolysis (29.5)
[[29 Definitions#Glycolysis|Glycolysis]] (the [[29 Definitions#Embden–Meyerhof pathway|Embden–Meyerhof pathway]]) turns one glucose into two pyruvate in ten steps:
- **1, 3** phosphorylation by ATP (hexokinase, phosphofructokinase).
- **2** isomerisation glucose 6-P → fructose 6-P through an [[29 Definitions#Enediol|enediol]] (keto–enol tautomerism).
- **4** retro-aldol cleavage by a class I [[29 Definitions#Aldolase|aldolase]] via a lysine iminium ion ([[29 Definitions#Schiff base|Schiff base]]) → DHAP + glyceraldehyde 3-phosphate (GAP).
- **5** DHAP → GAP (enediol again), so steps 6–10 happen twice.
- **6** Cys–SH adds to GAP (a [[29 Definitions#Hemithioacetal|hemithioacetal]]), NAD⁺ oxidises it to a thioester, phosphate displaces Cys → an [[29 Definitions#Acyl phosphate|acyl phosphate]], 1,3-bisphosphoglycerate.
- **7, 10** phosphate transfer to ADP makes ATP.
- **8** phosphate moves C3 → C2 (mutase); **9** E1cB dehydration → phosphoenolpyruvate (PEP); **10** gives enolpyruvate → pyruvate.

Net: 2 ATP and 2 NADH per glucose.

<!-- oc-more -->
Glycolysis breaks glucose (six carbons) into two pyruvate molecules (three carbons each) in ten steps. The early steps use two ATP to add phosphate groups and rearrange glucose into fructose-1,6-bisphosphate.

A retro-aldol reaction then splits this into two three-carbon pieces. The later steps oxidise them, producing NADH and four ATP. The net gain is two ATP and two NADH per glucose. Every step is a familiar organic reaction, such as an isomerisation, an aldol or an oxidation.

> [!why] Why it matters
> Steps 7 and 10 make ATP because acyl phosphates and enol phosphates are even higher-energy phosphate donors than ATP.

## Pyruvate → acetyl CoA (29.6)
Aerobically, pyruvate undergoes [[29 Definitions#Oxidative decarboxylation|oxidative decarboxylation]] in the [[29 Definitions#Pyruvate dehydrogenase complex|pyruvate dehydrogenase complex]]:
1. The [[29 Definitions#Thiamin diphosphate (TPP)|TPP]] thiazolium C2–H (p$K_a$ ≈ 18) is removed to give an [[29 Definitions#Ylide|ylide]], which adds to the ketone C=O of pyruvate.
2. The adduct loses CO₂ (the C=N⁺ acts like the C=O of a β-keto acid) → the enamine hydroxyethyl-TPP (HETPP).
3. The enamine attacks the S–S of [[29 Definitions#Lipoamide|lipoamide]] (SN2-like); the hemithioacetal then expels TPP ylide → acetyl dihydrolipoamide.
4. CoA–SH takes the acetyl group (transthioesterification). FAD reoxidises dihydrolipoamide; NAD⁺ reoxidises FADH₂.

Without O₂, pyruvate is instead reduced to lactate (or fermented to ethanol in yeast).

![[mol-780f0c6fd2.svg|222]]
*thiazolium ring of TPP (truncated model)*

<!-- oc-more -->
Pyruvate, the product of glycolysis, is converted into acetyl CoA by a large enzyme complex, losing a carbon as CO₂ in an oxidative decarboxylation. Several coenzymes take part, including thiamine (vitamin B1), lipoic acid, coenzyme A and NAD⁺.

Acetyl CoA is a central molecule: it is where the breakdown of carbohydrates, fats and some amino acids all meet, ready to enter the citric acid cycle.

> [!why] Why it matters
> TPP solves a problem a chemist would face: an acyl anion equivalent. The ylide is a biological version of cyanide/umpolung chemistry.

## The citric acid cycle (29.7)
The [[29 Definitions#Citric acid cycle|citric acid cycle]] (the [[29 Definitions#Krebs cycle|Krebs cycle]] or [[29 Definitions#Tricarboxylic acid cycle|TCA cycle]]) oxidises acetyl CoA to 2 CO₂ in 8 steps, regenerating oxaloacetate:
1. Aldol addition of acetyl CoA to oxaloacetate (Si face), then thioester hydrolysis → citrate.
2. Aconitase: E1cB dehydration → cis-aconitate, then conjugate addition of water → (2R,3S)-isocitrate.
3. NAD⁺ oxidation → oxalosuccinate (a β-keto acid) → loses CO₂ → α-ketoglutarate.
4. TPP/lipoamide/CoA (like pyruvate dehydrogenase) → succinyl CoA + CO₂.
5. Succinyl CoA → succinate, making GTP.
6. FAD dehydrogenation → fumarate.
7. Conjugate addition of water (anti) → (S)-malate.
8. NAD⁺ oxidation → oxaloacetate.

Citrate's central carbon is a [[29 Definitions#Prochirality centre|prochirality centre]]; aconitase acts only on the pro-R arm (from oxaloacetate).

<!-- oc-more -->
In the citric acid cycle, acetyl CoA joins oxaloacetate to form citrate. Then eight steps oxidise the two carbons of the acetyl group to two molecules of CO₂ and regenerate oxaloacetate, so the cycle can go round again.

Each turn produces three NADH, one FADH₂ and one GTP (equivalent to ATP). Most of the energy is captured in NADH and FADH₂, which are later used to make ATP by oxidative phosphorylation.

> [!why] Why it matters
> Each turn gives 3 NADH + 1 FADH₂ + 1 GTP; the cycle stops without O₂ because NAD⁺ and FAD must be regenerated.

## Making glucose: gluconeogenesis (29.8)
[[29 Definitions#Gluconeogenesis|Gluconeogenesis]] makes glucose from pyruvate (or lactate, glycerol, alanine) in 11 steps. It is **not** simply glycolysis backwards:
- Pyruvate → oxaloacetate (biotin, ATP, HCO₃⁻) → PEP (decarboxylation + phosphorylation by GTP). This bypasses the very favourable pyruvate kinase step.
- Middle steps reverse glycolysis (K ≈ 1): hydration, mutase, ATP → 1,3-bisphosphoglycerate, NADH reduction of the thioester to GAP, tautomerism, aldol (lysine enamine) → fructose 1,6-bisphosphate.
- The two ATP steps are bypassed by [[29 Definitions#Phosphatase|phosphatases]]: fructose 1,6-bisphosphatase (water attacks P) and glucose 6-phosphatase (a His attacks P first, then water).

<!-- oc-more -->
When the body needs glucose, for example during fasting, the liver makes it from smaller molecules such as pyruvate, lactate and some amino acids. This is gluconeogenesis.

It is mostly glycolysis in reverse, but three steps of glycolysis are too energetically favourable to reverse directly. Gluconeogenesis bypasses them with different reactions, using extra energy from ATP and GTP.

> [!why] Why it matters
> Using different, irreversible steps for the two directions lets both be downhill and lets the cell control each separately.

## Proteins: deamination and transamination (29.9)
Each amino acid has its own pathway, but most start with [[29 Definitions#Deamination|deamination]] by [[29 Definitions#Transamination|transamination]] with α-ketoglutarate, catalysed by aminotransferases and [[29 Definitions#Pyridoxal phosphate (PLP)|PLP]]:
1. [[29 Definitions#Transimination|Transimination]]: the amino acid's –NH₂ adds to the PLP–lysine imine and expels lysine → PLP–amino acid imine.
2. Lysine removes the α-H; the protonated pyridine ring is an "electron sink"; reprotonation on the other carbon tautomerises the C=N.
3. Hydrolysis of the new imine → α-keto acid + pyridoxamine phosphate (PMP).
4. PMP + α-ketoglutarate run the same steps backwards → glutamate + PLP–enzyme.

Example: alanine → pyruvate; leucine → (CH₃)₂CHCH₂COCO₂⁻.

<!-- oc-more -->
Amino acids from food proteins can be used for energy. First, the amino group is removed. In transamination, it is moved to α-ketoglutarate to make glutamate, leaving behind an α-keto acid. The coenzyme pyridoxal phosphate (from vitamin B6) carries the amino group, forming imines in the process.

The nitrogen is eventually turned into urea and excreted. The carbon skeletons are fed into glycolysis or the citric acid cycle.

> [!why] Why it matters
> To find the α-keto acid of any amino acid, simply replace –CH(NH₃⁺)– by –C(=O)–.

## Conclusions and statins (29.10)
- Biological reactions follow the same mechanisms as laboratory reactions; enzymes supply acid/base catalysis, metal ions and precise positioning.
- Knowing a pathway lets chemists design drugs. [[29 Definitions#Statin|Statins]] block HMG-CoA reductase, the rate-limiting step in cholesterol biosynthesis (HMG-CoA → mevalonate), lowering blood cholesterol.

<!-- oc-more -->
All these pathways use the same few reaction types you have met in earlier chapters: nucleophilic additions, substitutions, aldol and Claisen reactions, oxidations and reductions. Knowing the organic chemistry makes the biochemistry much easier to understand.

Drugs often work by blocking a single enzyme in a pathway. Statins, for example, inhibit HMG-CoA reductase in the pathway that makes cholesterol, lowering cholesterol levels in the blood.

> [!why] Why it matters
> Statins are among the most prescribed drugs in the world – a direct pay-off from understanding mechanism.

## Common mistakes
> [!mistake] "Anabolism is just catabolism in reverse"
> Wrong – the pathways share many steps but differ in at least a few irreversible ones (and in coenzymes: FAD vs NADPH, CoA vs ACP), so both directions are favourable.

> [!mistake] Thinking NAD⁺ removes "two hydrogen atoms"
> NAD⁺ accepts a **hydride ion** (H⁻) at C4 of the pyridinium ring; the O–H proton goes to a base (His). Draw the hydride arrow from the C–H bond to the ring carbon.

> [!mistake] Counting β-oxidation passages as n/2
> A C₁₆ acid gives 8 acetyl CoA but needs only **7** passages – the last passage splits a C₄ unit into two acetyl CoA.

> [!mistake] Forgetting why ATP is needed
> ATP does not "give energy" vaguely: it phosphorylates a substrate (P–O–P anhydride → phosphate ester), turning –OH into a good leaving group and coupling a +ΔG step to −30.5 kJ mol⁻¹.

> [!mistake] Drawing the aldolase cleavage on the free ketone
> Class I aldolases work on the **iminium ion** with a lysine; the C=N⁺ is the electron acceptor in the retro-aldol, and the enamine product is protonated then hydrolysed.

> [!mistake] Missing the β-keto acid decarboxylations
> Oxalosuccinate, oxaloacetate (PEP carboxykinase) and malonyl ACP all lose CO₂ because a C=O (or C=N⁺) two atoms away accepts the electrons – look for that 1,3-relationship.

> [!mistake] Mixing up transamination and deamination products
> Transamination does not release NH₃: the –NH₂ moves to α-ketoglutarate (→ glutamate). Free ammonia (then urea) appears only later.

> [!mistake] Writing glycolysis as making 4 ATP net
> 4 ATP are made (steps 7 and 10, twice each) but 2 are used (steps 1 and 3): **net 2 ATP** per glucose.

## Links to related chapters
- [[19 Simple Notes|19 · Aldehydes and Ketones]]: imines (Schiff bases), hemithioacetals, conjugate addition of water and hydride reductions.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: thioesters, anhydrides and nucleophilic acyl substitution – the lipase, CoA and ATP steps.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: enolates, keto–enol tautomerism and β-keto acid decarboxylation.
- [[23 Simple Notes|23 · Carbonyl Condensation Reactions]]: aldol, retro-aldol, Claisen and E1cB reactions used throughout.
- [[25 Simple Notes|25 · Biomolecules: Carbohydrates]]: glucose, fructose, hemiacetals and anomers in glycolysis.
- [[27 Simple Notes|27 · Biomolecules: Lipids]]: triacylglycerols, fatty acids and cholesterol biosynthesis (statins).


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T5.4 Organic compounds - traditional and systematic names]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 29})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 29, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
