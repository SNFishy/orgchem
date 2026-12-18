---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 21
page: "simple"
tags: ["oc/ch21", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 21"]]})
```

> [!tabs]
> [[21 Source Notes|Source]] **Simple** [[21 Mechanisms|Mechanisms]] [[21 Flashcards|Flashcards]] [[21 Practice Questions|Questions]] [[21 Exam Paper|Paper]] [[21 Definitions|Defs]] [[21 Equations|Eqns]] [[20 Simple Notes|◀ 20]] [[22 Simple Notes|22 ▶]]

# 21 · Carboxylic Acid Derivatives: Nucleophilic Acyl Substitution Reactions (simple)

> [!lede]
> Notes for chapter 21: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 21, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 21, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 21})
```

> [!oneline] In one sentence
> Acid chlorides, anhydrides, thioesters, esters and amides all react by the same two-step addition–elimination mechanism (nucleophilic acyl substitution), and how fast they react – and so which can be turned into which – is set by how good a leaving group is attached to the C=O.

## The family and their names (21.1)
A [[21 Definitions#Carboxylic acid derivative|carboxylic acid derivative]] is RCO–Y: the [[21 Definitions#Acyl group|acyl group]] RCO– joined to an electronegative group Y.

- [[21 Definitions#Acid halide|Acid halide]] RCOCl: acyl name + halide → ethanoyl (acetyl) chloride, benzoyl chloride.
- [[21 Definitions#Acid anhydride|Acid anhydride]] (RCO)₂O: "acid" → "anhydride" → ethanoic anhydride; mixed ones list both acids alphabetically.
- [[21 Definitions#Ester|Ester]] RCO₂R′: alkyl group first, then -oate → ethyl ethanoate, propan-2-yl benzoate.
- [[21 Definitions#Amide|Amide]] RCONH₂: -amide (or -carboxamide); groups on N get the locant *N* → N,N-dimethylethanamide.
- [[21 Definitions#Thioester|Thioester]] RCOSR′ (-thioate) and [[21 Definitions#Acyl phosphate|acyl phosphate]] RCO–OPO₃²⁻ are the biological versions.

![[mol-2041dfdfdc.svg|229]]
*S-methyl ethanethioate, a thioester*

<!-- oc-more -->
Carboxylic acid derivatives all have an acyl group (R–C=O) attached to an electronegative atom: acid chlorides (–COCl), acid anhydrides (–COOCOR), esters (–COOR′), amides (–CONH₂), thioesters (–COSR′) and acyl phosphates. They can all be made from, and converted back to, carboxylic acids.

Names follow the parent acid: ethanoyl chloride, ethanoic anhydride, methyl ethanoate (alkyl group first, then the "-oate"), and ethanamide.

> [!why] Why it matters
> Naming backwards is how you spot the parts: the ester "propyl 2-bromobenzoate" tells you to use 2-bromobenzoic acid + propan-1-ol.

## Addition then elimination (21.2)
- A nucleophile adds to the δ+ carbonyl carbon → a [[21 Definitions#Tetrahedral intermediate|tetrahedral intermediate]] (sp³, O⁻).
- Unlike an aldehyde/ketone, this intermediate has a group that can leave: the C=O re-forms and Y⁻ is pushed out.
- Net: Nu replaces Y – a [[21 Definitions#Nucleophilic acyl substitution reaction|nucleophilic acyl substitution]]. It is *not* SN2 (two steps, planar → tetrahedral → planar).
- Addition is usually the slow step, so anything that makes C more δ+ speeds it up.
- [[21 Definitions#Reactivity order of acid derivatives|Reactivity]]: acid chloride > anhydride > thioester > ester > amide. Cl withdraws electrons; O and especially N donate their lone pair into C=O by resonance, making C less δ+.
- So you can go *down* the list (acid chloride → ester) but not *up* (amide ↛ ester).
- Key reaction types: [[21 Definitions#Hydrolysis|hydrolysis]] (→ acid), [[21 Definitions#Alcoholysis|alcoholysis]] (→ ester), [[21 Definitions#Aminolysis|aminolysis]] (→ amide), reduction and Grignard reactions.

![[mech-ch21-general-acyl-substitution-s1-c359b6d25c.svg]]
![[mech-ch21-general-acyl-substitution-s2-b74b7d4872.svg]]

<!-- oc-more -->
Acid derivatives react by nucleophilic acyl substitution, which has two steps. First the nucleophile adds to the C=O carbon, forming a tetrahedral intermediate (just like addition to a ketone). Then the C=O reforms and the leaving group (Cl⁻, RCOO⁻, RO⁻ or NH₂⁻) is pushed out.

The overall result is that one group on the acyl carbon is swapped for another. Aldehydes and ketones do not do this because H⁻ and R⁻ are terrible leaving groups.

> [!why] Why it matters
> One mechanism plus one reactivity order replaces memorising dozens of separate reactions.

## Reactions of carboxylic acids (21.3)
–OH is a poor leaving group, so acids must be activated first.
- **→ acid chloride**: [[21 Definitions#Thionyl chloride|SOCl₂]] (via an [[21 Definitions#Acyl chlorosulfite|acyl chlorosulfite]]; SO₂ and HCl escape). PBr₃ gives acid bromides.
- **→ ester**: [[21 Definitions#Fischer esterification reaction|Fischer esterification]] – alcohol + H₂SO₄/HCl catalyst, reflux. All steps reversible (K ≈ 1), so use the alcohol as solvent. Or SN2 of RCO₂⁻ with a 1° alkyl halide.
- [[21 Definitions#Isotopic labelling|¹⁸O labelling]] proves the acid loses its OH and the alcohol keeps its O.
- **→ amide**: amines simply deprotonate acids, so use [[21 Definitions#Dicyclohexylcarbodiimide (DCC)|DCC]] to activate the acid (peptide synthesis).
- **→ 1° alcohol**: LiAlH₄ (slow, via carboxylate and aldehyde) or BH₃/THF (fast, selective – leaves NO₂ alone).
- In cells, [[21 Definitions#Adenosine triphosphate (ATP)|ATP]] activates the acid as an [[21 Definitions#Acyl adenylate|acyl adenylate]], which [[21 Definitions#Coenzyme A (CoA)|coenzyme A]] converts into an acyl CoA.

<!-- oc-more -->
Carboxylic acids can be converted into all the other derivatives. Thionyl chloride (SOCl₂) turns them into acid chlorides. Heating with an alcohol and an acid catalyst gives esters (Fischer esterification), a reversible reaction pushed forward by using excess alcohol or removing water.

Direct reaction with amines is difficult, because the amine just takes the acid's proton to form a salt. Instead, the acid is first activated, for example as an acid chloride or with a coupling reagent such as DCC.

> [!why] Why it matters
> "Activate, then substitute" is the theme of the whole chapter – in the lab (SOCl₂, DCC) and in biology (ATP).

## Acid halides (21.4)
Made from acids with SOCl₂ (or PBr₃). Most reactive – they fume in moist air.
- + H₂O → acid + HCl; + RCO₂⁻ → anhydride; + ROH (pyridine) → ester; + NH₃/RNH₂/R₂NH (2 equiv) → amide.
- + LiAlH₄ → 1° alcohol (via aldehyde); + 2 RMgX → 3° alcohol with two identical R groups (via ketone).
- + [[21 Definitions#Lithium diorganocopper reagent|R′₂CuLi]] at −78 °C → **ketone** (stops there).
- Pyridine/NaOH or a second equivalent of amine is added to remove HCl.
- Hindered alcohols react slowly (1° > 2° > 3°) – useful for selective esterification.

<!-- oc-more -->
Acid chlorides are the most reactive derivatives, because Cl⁻ is an excellent leaving group and the chlorine makes the carbonyl carbon very δ+. They react rapidly with water to give carboxylic acids, with alcohols to give esters and with ammonia or amines to give amides, releasing HCl.

Because they are so reactive, acid chlorides are the best starting point for making other derivatives. A base such as pyridine is often added to remove the HCl formed. They also react with Grignard reagents (twice, giving tertiary alcohols) and with Gilman reagents (once, giving ketones).

> [!why] Why it matters
> Acid chloride + alcohol or amine is the standard lab route to esters and amides – it is fast, irreversible and goes to completion.

## Acid anhydrides (21.5)
Made from acid chloride + carboxylate. Same reactions as acid chlorides, just slower.
- Ethanoic anhydride + 2-hydroxybenzoic acid → **aspirin**; + 4-aminophenol → **paracetamol** (the more nucleophilic NH₂ reacts, not the OH).
- Only half the anhydride ends up in the product; the other half leaves as RCO₂⁻ (poor atom economy).
- Safer than ethanoyl chloride industrially: less violent, no HCl fumes, cheaper.

<!-- oc-more -->
Acid anhydrides are made from two acid molecules with loss of water. They react in the same ways as acid chlorides, but more slowly and more controllably, releasing a carboxylic acid instead of HCl.

Ethanoic anhydride is widely used in industry, for example to make aspirin from salicylic acid and to make paracetamol. It is preferred to ethanoyl chloride because it is cheaper, less violent and does not give off corrosive HCl.

> [!why] Why it matters
> Two of the world's biggest-selling drugs are made by this one reaction.

## Esters (21.6)
Fruit smells (pentyl ethanoate – banana), solvents (ethyl ethanoate), fats, phthalate [[21 Definitions#Plasticizer|plasticizers]]; cyclic esters are [[21 Definitions#Lactones|lactones]].
- **Hydrolysis**: acid (reflux H₃O⁺, reversible – reverse Fischer) or base = [[21 Definitions#Saponification|saponification]] (NaOH, goes to completion because the acid is deprotonated; acidify afterwards).
- + NH₃/amines → amides (rarely used).
- + LiAlH₄ → two alcohols; + 1 equiv [[21 Definitions#Diisobutylaluminium hydride (DIBAH)|DIBAH]] at −78 °C → aldehyde.
- + 2 RMgX → 3° alcohol.
- Lipases split fats via an [[21 Definitions#Acyl enzyme intermediate|acyl enzyme]] ([[21 Definitions#Transesterification|transesterification]] then hydrolysis).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/9c82a341e1.sdf", "svg": "07 Molecules/_svg/9c82a341e1.svg", "name": "ethyl ethanoate", "role": "", "dashed": [], "note": "07 Molecules/ethyl ethanoate"}], "h": 230})
```


<!-- oc-more -->
Esters are common in nature; many have sweet, fruity smells and are used in flavourings. Fats and oils are esters of glycerol. Esters are less reactive than acid chlorides and anhydrides.

They are hydrolysed by heating with acid (reversible) or with base (saponification, which goes to completion because the carboxylate formed cannot react back). LiAlH₄ reduces esters to two alcohols; DIBAH at −78 °C stops at the aldehyde. Grignard reagents add twice, giving tertiary alcohols.

> [!why] Why it matters
> Saponification of fats is soap-making; ester hydrolysis is how you digest fats and how biodegradable plastics break down.

## Amides (21.7)
The least reactive derivative – stable in water, which is why proteins are amides.
- Made from acid chloride + amine. Hydrolysed only by heating with strong acid or base (acid: NH₃ is protonated to NH₄⁺; base: NH₂⁻ is a terrible leaving group).
- **LiAlH₄ turns C=O into CH₂** → amine (via an [[21 Definitions#Iminium ion|iminium ion]]). Unique to amides; [[21 Definitions#Lactams|lactams]] give cyclic amines.
- Proteases digest proteins by the same acyl-enzyme route as lipases.
- [[21 Definitions#β-Lactam antibiotic|β-Lactam antibiotics]] (penicillins) have a strained 4-ring amide that acylates the bacterial cell-wall enzyme.

<!-- oc-more -->
Amides are the least reactive of the common derivatives. The nitrogen lone pair is shared with the C=O by resonance, making the carbonyl carbon less δ+ and giving the C–N bond partial double-bond character. That is why the peptide bond in proteins is so stable.

Amides need prolonged heating with strong acid or base to hydrolyse. LiAlH₄ reduces amides to amines (the C=O becomes CH₂), which is a useful way to make amines.

> [!why] Why it matters
> Amide stability holds proteins together; LiAlH₄ reduction of amides is a key amine synthesis.

## Thioesters and acyl phosphates in biology (21.8)
- Nature's acyl donors: reactive enough to transfer acyl groups, stable enough to survive in water.
- [[21 Definitions#Acetyl CoA|Acetyl CoA]] is formed from acetyl adenylate + CoA–SH, and acetylates amines (glucosamine → N-acetylglucosamine).
- NADPH delivers H⁻ to a thioester (HMG-CoA) → aldehyde (mevaldehyde): biological partial reduction.

<!-- oc-more -->
Cells cannot use acid chlorides, so they activate carboxylic acids in other ways. Thioesters, such as acetyl CoA, and acyl phosphates are more reactive than ordinary esters, but stable enough to exist in water.

These are nature's acylating agents. Acetyl CoA transfers its acetyl group in many reactions, such as making citrate in the citric acid cycle and acetylating choline to make the neurotransmitter acetylcholine.

> [!why] Why it matters
> Every acyl transfer in metabolism (fatty-acid synthesis, the citric acid cycle) uses these two derivatives.

## Step-growth polymers (21.9)
- [[21 Definitions#Chain-growth polymer|Chain-growth polymers]] grow by monomers adding to a reactive chain end (poly(ethene)).
- [[21 Definitions#Step-growth polymer|Step-growth polymers]] form each bond separately from two difunctional monomers, usually losing H₂O/HCl/CH₃OH.
- [[21 Definitions#Nylons|Nylons]] = polyamides: nylon 66 from hexanedioic acid + hexane-1,6-diamine; Kevlar (aromatic).
- [[21 Definitions#Polyester|Polyesters]]: PET (Dacron/Mylar) from dimethyl terephthalate + ethane-1,2-diol; [[21 Definitions#Polycarbonate|polycarbonate]] Lexan.
- [[21 Definitions#Biodegradable polymer|Biodegradable]] polyesters PGA, PLA, PHB are hydrolysed (dissolving sutures).

![[mol-a475b1bd69.svg|629]]
*one nylon 66 repeat unit (with end groups)*

<!-- oc-more -->
Polyesters and polyamides are made by condensation polymerisation (step-growth polymerisation). Monomers with two reactive groups join end to end, losing a small molecule such as water or HCl each time.

Nylon-6,6 is a polyamide made from hexane-1,6-diamine and hexanedioic acid (or its acid chloride). PET (Terylene), used in drinks bottles and polyester fabrics, is made from benzene-1,4-dicarboxylic acid and ethane-1,2-diol. Unlike poly(alkenes), these polymers can be hydrolysed back to their monomers.

> [!why] Why it matters
> Recognising the amide/ester link lets you work out monomers from a polymer – and explains why polyesters and polyamides (unlike poly(alkenes)) can be hydrolysed.

## Spectroscopy (21.10)
- **IR C=O** (all strong): acid chloride ≈ 1810; anhydride 1820 *and* 1760; ester 1735; aldehyde 1730; ketone 1715; acid 1710 (+ broad O–H 2500–3300); amide 1650–1690 (+ N–H ≈ 3300 if N–H present).
- Electron-withdrawing Y raises the wavenumber; N resonance lowers it.
- **¹H NMR**: H on C next to C=O ≈ 2.0–2.5 ppm; O–CH of an ester ≈ 3.7–4.2 ppm (ethyl acetate: 1.2 t, 2.0 s, 4.1 q).
- **¹³C NMR**: acid-derivative C=O 160–180 ppm (aldehydes/ketones ≈ 200).

<!-- oc-more -->
The C=O stretching frequency in IR tells you which derivative you have: acid chlorides about 1800 cm⁻¹, anhydrides two bands near 1820 and 1760, esters about 1735–1750, and amides about 1650–1690. The more the lone pair on the attached atom donates into the C=O, the lower the frequency.

In ¹H NMR, protons on carbons next to the C=O appear around δ 2–2.5, and in esters the O–CH protons appear around δ 3.5–4.5.

> [!why] Why it matters
> One IR number often tells you which derivative you have before you look at anything else.

## Common mistakes
> [!mistake] Treating it as SN2
> Writing a one-step backside attack at the acyl carbon. → Always show two steps: addition to C=O (π electrons to O⁻), then C=O re-forms and Y⁻ leaves.

> [!mistake] Losing the leaving group directly
> Drawing Cl⁻ leaving from the carbonyl compound before the nucleophile adds. → The nucleophile adds first; the leaving group goes from the tetrahedral intermediate.

> [!mistake] Using one equivalent of amine
> Expecting 100 % amide from 1 mol RCOCl + 1 mol RNH₂. → HCl protonates half the amine; use 2 equivalents (or add NaOH/pyridine).

> [!mistake] Forgetting saponification gives a salt
> Writing RCO₂H as the product of NaOH hydrolysis. → It is RCO₂⁻ Na⁺; you must acidify in a separate step.

> [!mistake] Grignard stops at the ketone
> Writing a ketone from an ester or acid chloride + RMgX. → The ketone reacts faster than it forms: you get a 3° alcohol with two identical R groups. Use R₂CuLi with an acid chloride to stop at the ketone.

> [!mistake] LiAlH4 on an amide gives an alcohol
> → No: amides lose the oxygen, giving an amine (C=O → CH₂). Every other derivative gives an alcohol.

> [!mistake] Wrong ester name order
> Calling CH₃CO₂CH₂CH₃ "ethanoyl ethyl" or "ethyl ethanoate" for CH₃CH₂CO₂CH₃. → Alkyl on the O first, acid part last: CH₃CH₂CO₂CH₃ is *methyl propanoate*.

> [!mistake] Going up the reactivity ladder
> Proposing amide + ROH → ester. → You can only convert a more reactive derivative into a less reactive one (hydrolyse to the acid and re-activate first).

> [!mistake] Fischer esterification of hindered or valuable alcohols
> → Fischer needs the alcohol in large excess and is slow with hindered partners; use acid chloride + alcohol + pyridine instead.

## Links to related chapters
- [[19 Simple Notes|19 · Aldehydes and Ketones]]: nucleophilic addition – the first half of every mechanism here.
- [[20 Simple Notes|20 · Carboxylic Acids and Nitriles]]: the parent acids, their acidity and nitrile hydrolysis via amides.
- [[17 Simple Notes|17 · Alcohols and Phenols]]: LiAlH₄/Grignard reductions and SOCl₂ chlorosulfites.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: the other face of acid-derivative reactivity (the α carbon).
- [[26 Simple Notes|26 · Amino Acids, Peptides and Proteins]]: DCC peptide synthesis and amide bonds in proteins.
- [[31 Simple Notes|31 · Synthetic Polymers]]: more on step-growth vs chain-growth polymers.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T5.4 Organic compounds - traditional and systematic names]] · [[T7.7 Properties of polymers]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 21})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 21, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
