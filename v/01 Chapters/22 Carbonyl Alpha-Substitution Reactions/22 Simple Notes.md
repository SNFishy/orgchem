---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 22
page: "simple"
tags: ["oc/ch22", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> [[22 Source Notes|Source]] **Simple** [[22 Mechanisms|Mechanisms]] [[22 Flashcards|Flashcards]] [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] [[22 Equations|Eqns]] [[21 Simple Notes|◀ 21]] [[23 Simple Notes|23 ▶]]

# 22 · Carbonyl Alpha-Substitution Reactions (simple)

> [!lede]
> Notes for chapter 22: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 22, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 22, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 22})
```

> [!oneline] In one sentence
> A hydrogen on the carbon next to a C=O (the α carbon) is weakly acidic, so carbonyl compounds can turn into nucleophilic enols or enolate ions, which react with electrophiles such as halogens and alkyl halides to replace that α hydrogen – one of the few general ways of making new C–C bonds.

## Keto–enol tautomerism (22.1)
- A carbonyl compound with an H on its α carbon is in equilibrium with an [[22 Definitions#Enol|enol]] (C=C–OH). This interconversion is [[22 Definitions#Tautomerism|tautomerism]]; the keto and enol forms are [[22 Definitions#Tautomer|tautomers]].
- Tautomers are **different compounds** (constitutional isomers – an H has moved). Resonance forms are just different drawings of **one** compound.
- The keto form usually wins hugely: cyclohexanone is only ~0.0001% enol. Pentane-2,4-dione is ~76% enol because its enol is conjugated and has an internal hydrogen bond.
- **Acid catalysis**: protonate the C=O oxygen, then a base removes H⁺ from the α carbon (like the last step of E1).
- **Base catalysis**: remove the α H to give an [[22 Definitions#Enolate ion|enolate ion]], then put H⁺ back on oxygen.
- Only **α** hydrogens are acidic – the anion formed can push its charge onto the carbonyl O. β, γ… hydrogens cannot.

![[mol-cb2b3d75da.svg|265]]
*pentane-2,4-dione – about 76% enol*

<!-- oc-more -->
A carbonyl compound with a hydrogen on the α-carbon (the carbon next to the C=O) can exist in two forms: the normal keto form and an enol form, with a C=C and an OH. These are tautomers: isomers that interconvert quickly by moving a hydrogen and a double bond.

For most simple carbonyl compounds, the keto form is much more stable, and only a tiny fraction is enol at any moment. But both acid and base speed up the interconversion, and that tiny amount of enol is enough to make α-substitution reactions happen.

> [!why] Why it matters
> Enols are scarce but very reactive, so a tiny equilibrium amount is enough to carry most α-substitution chemistry.

## Enols react with electrophiles (22.2)
- The enol C=C is extra electron-rich because the O lone pair donates into it, so enols are **better nucleophiles than alkenes**.
- Step pattern of an [[22 Definitions#α-Substitution reaction|α-substitution reaction]]: (1) form the enol; (2) C=C attacks E⁺, giving a cation stabilised by the O lone pair; (3) lose the O–H proton, so the C=O comes back.
- Contrast with an alkene: an alkene's cation is captured by a nucleophile (**addition**); the enol's cation simply loses H⁺ (**substitution**).

<!-- oc-more -->
Although an enol looks like an alkene, it is much more reactive, because the OH oxygen pushes electron density into the C=C. The α-carbon becomes a good nucleophile.

So in α-substitution reactions, the enol's α-carbon attacks an electrophile, and then the OH loses its proton, reforming the C=O. Overall, an H on the α-carbon is replaced by the electrophile.

> [!why] Why it matters
> The same three steps explain halogenation, deuterium exchange and many enzyme reactions.

## α-Halogenation of aldehydes and ketones (22.3)
- Ketone + Cl₂, Br₂ or I₂ in acid (often **Br₂ in ethanoic acid**) → α-halo ketone, e.g. propanone → 1-bromopropan-2-one.
- Kinetic evidence for an enol: **rate = k[ketone][H⁺]** – no [X₂] term. Cl₂, Br₂ and I₂ all react at the same rate, and D₃O⁺ exchanges α H at the same rate. So slow enol formation comes first, then fast reaction with whatever is waiting.
- Unsymmetrical ketones halogenate on the **more substituted** α carbon (the more substituted enol is more stable).
- An α-bromo ketone + **pyridine, heat** → E2 elimination → an **α,β-unsaturated ketone** (2-methylcyclohexanone → 2-methylcyclohex-2-enone).

<!-- oc-more -->
Aldehydes and ketones react with Cl₂, Br₂ or I₂ in acid to put one halogen on the α-carbon. The rate depends only on the ketone and acid, not on the halogen, which shows that forming the enol is the slow step.

The α-bromo ketones made this way can be treated with a base to eliminate HBr, giving α,β-unsaturated ketones. This is a useful way to introduce a C=C next to a C=O.

> [!why] Why it matters
> Bromination then elimination is a simple two-step way to put a C=C next to a C=O.

## α-Bromination of carboxylic acids: the HVZ reaction (22.4)
- Acids, esters and amides enolise too little for Br₂/CH₃CO₂H to work.
- [[22 Definitions#Hell–Volhard–Zelinskii (HVZ) reaction|Hell–Volhard–Zelinskii (HVZ) reaction]]: acid + **Br₂ + PBr₃**, then **H₂O**.
- What really happens: PBr₃ makes the **acid bromide**, which enolises easily (HBr catalyses this); the enol is brominated at α; water then hydrolyses the acyl bromide back to an acid. Use methanol at the end instead and you get the α-bromo **ester**.

![[mol-58f5debb32.svg|229]]
*2-bromopropanoic acid (HVZ product from propanoic acid)*

<!-- oc-more -->
Carboxylic acids do not enolise easily, so they need help to be halogenated. In the Hell–Volhard–Zelinskii (HVZ) reaction, Br₂ and PBr₃ first convert the acid into an acid bromide, which enolises readily. The enol is brominated at the α-carbon, and water then turns the acid bromide back into the acid.

The product, an α-bromo acid, is useful because the bromine can be replaced by other groups; for example, reaction with ammonia makes α-amino acids.

> [!why] Why it matters
> α-Bromo acids are springboards: NH₃ gives amino acids (SN2), base gives α,β-unsaturated acids (E2).

## Acidity of α hydrogens: enolate ions (22.5)
- Propanone pKa 19.3 vs ethane ~60: the C=O makes the α C–H about 10⁴⁰ times more acidic.
- Reason: the enolate is **resonance-stabilised** – negative charge shared by the α carbon and the electronegative O. The α C–H must line up parallel with the C=O p orbitals to be removed.
- Ethoxide (EtOH pKa 16) converts only ~0.1% of propanone into enolate. [[22 Definitions#LDA|LDA]] (lithium diisopropylamide; its conjugate acid pKa 36) does it **completely**, and it is too bulky to add to the C=O.
- Typical pKa: [[22 Definitions#β Diketone|β-diketone]] 9, [[22 Definitions#β-Keto ester|β-keto ester]] 11, malonic ester 13, acid chloride 16, aldehyde 17, ketone 19, thioester 21, ester 25, nitrile 25, N,N-dialkylamide 30.
- An H between **two** C=O groups is more acidic than water: the charge spreads over two O atoms (three resonance forms).

<!-- oc-more -->
Hydrogens on the α-carbon are unusually acidic for C–H bonds (pKa about 19–20 for ketones), because the anion formed, an enolate ion, is stabilised by resonance: its negative charge is shared between the α-carbon and the oxygen.

If the α-carbon sits between two C=O groups, as in a β-diketone or diethyl malonate, the H is much more acidic (pKa about 9–13), because the charge is spread over both carbonyls. A strong, bulky base such as LDA converts a ketone completely into its enolate.

> [!why] Why it matters
> Choosing the base by comparing pKa values tells you whether you get a trace of enolate (NaOH, NaOEt with ketones) or all of it (LDA).

## Reactivity of enolate ions (22.6)
- Enolates are better than enols: they can be made as stable solutions and, being negative, are **much more nucleophilic**.
- They are ambident (react at O or C); reaction at **C** is more common and gives an α-substituted carbonyl compound.
- **Base-promoted halogenation**: hard to stop at one halogen, because each halogen makes the remaining α H more acidic. Base is used up (→ H₂O), so it is "promoted", not catalysed.
- [[22 Definitions#Haloform reaction|Haloform reaction]]: a methyl ketone + excess X₂/NaOH → RCO₂⁻ + CHX₃. The ⁻CX₃ group acts as a leaving group. With I₂, yellow iodoform (CHI₃) precipitates – a test for CH₃CO–.

<!-- oc-more -->
Enolate ions are more reactive than enols, because they carry a full negative charge. They can react at either carbon or oxygen, but with most electrophiles they react at carbon, because that keeps the strong C=O bond.

One example is the haloform reaction: in base, all three α-hydrogens of a methyl ketone are replaced by halogens, and the CX₃ group is then pushed out, giving a carboxylate and a haloform (CHX₃). With iodine, the yellow precipitate of CHI₃ is a test for methyl ketones.

> [!why] Why it matters
> The iodoform test is the classic A-level test for a methyl ketone (or ethanal / a CH₃CH(OH)– alcohol).

## Alkylation of enolate ions (22.7)
- Enolate + alkyl halide → new C–C bond by **SN2**. R–X must be methyl, primary, allylic or benzylic; 2° poor, 3° gives E2, aryl/vinyl do not react.
- [[22 Definitions#Malonic ester synthesis|Malonic ester synthesis]]: diethyl malonate + NaOEt + RX → RCH(CO₂Et)₂ (repeat for a second R); then H₃O⁺, heat → hydrolysis and [[22 Definitions#Decarboxylation|decarboxylation]] → **RCH₂CO₂H** (2 carbons added). Dihalides give cycloalkanecarboxylic acids (3- to 6-membered rings).
- [[22 Definitions#Acetoacetic ester synthesis|Acetoacetic ester synthesis]]: ethyl acetoacetate + NaOEt + RX, then H₃O⁺, heat → **RCH₂COCH₃** (3 carbons added).
- Decarboxylation only happens when a second C=O is two atoms from the CO₂H (malonic acids, β-keto acids): a cyclic six-membered TS gives CO₂ + an enol.
- **Direct alkylation** of ketones, esters, nitriles and lactones: LDA in THF, then RX. Aldehydes fail (aldol instead). 2-Methylcyclohexanone alkylates mainly at the less hindered C6.
- Biology: an enzyme-made "enolate" of indolylpyruvate is methylated by SAM in indolmycin biosynthesis.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/5bd81e7e40.sdf", "svg": "07 Molecules/_svg/5bd81e7e40.svg", "name": "diethyl propanedioate (diethyl malonate)", "role": "", "dashed": [], "note": "07 Molecules/diethyl propanedioate (diethyl malonate)"}], "h": 230})
```


<!-- oc-more -->
Enolate ions react with primary haloalkanes by SN2, forming a new C–C bond at the α-carbon. This is a powerful way to build carbon chains.

The malonic ester synthesis alkylates diethyl malonate and then hydrolyses and heats it, losing CO₂, to give a carboxylic acid. The acetoacetic ester synthesis does the same with ethyl acetoacetate to give a methyl ketone. Ketones themselves can be alkylated directly using LDA to form the enolate first.

> [!why] Why it matters
> These are the first general C–C bond-forming tools for building bigger molecules from small ones – drugs such as barbiturates are made exactly this way.

## Chemistry Matters: barbiturates
- Diethyl malonate is dialkylated (two SN2 steps), then heated with **urea** and NaOEt: two nucleophilic acyl substitutions close a six-membered ring (amobarbital, pentobarbital, secobarbital). Thiourea gives thiobarbiturates such as thiopental.

> [!why] Why it matters
> A real drug family built from two reactions in this chapter.

## Common mistakes
> [!mistake] Calling tautomers resonance forms
> Keto and enol forms are different compounds (an H atom moves). Resonance forms only move electrons. Never put ↔ between tautomers; use ⇌.

> [!mistake] Thinking β or γ hydrogens are acidic
> Only α hydrogens are made acidic by a C=O (unless a C=C carries the effect further along, as in a γ position of an α,β-unsaturated ketone – vinylogy).

> [!mistake] Using NaOH or NaOEt to make a simple ketone enolate completely
> These bases give only a small equilibrium amount. Use LDA (pKa 36) in THF when you need complete enolate formation – e.g. before adding an alkyl halide.

> [!mistake] Alkylating with a tertiary, aryl or vinyl halide
> Enolate alkylation is SN2: tertiary halides undergo E2, aryl and vinyl halides cannot be attacked from the back. Bromobenzene cannot put a phenyl on malonic ester.

> [!mistake] Miscounting carbons in malonic/acetoacetic syntheses
> Malonic ester: RX → RCH₂CO₂H (+2 C). Acetoacetic ester: RX → RCH₂COCH₃ (+3 C). Work backwards: the R groups on the α carbon of the target come from the halides.

> [!mistake] Expecting any carboxylic acid to lose CO₂ on heating
> Only 1,3-dicarbonyl acids (malonic acids, β-keto acids) decarboxylate easily, because they need the second C=O for the cyclic TS.

> [!mistake] Saying the halogen appears in the rate equation
> Acid-catalysed halogenation is first order in ketone and in H⁺, zero order in X₂ – the slow step is enol formation.

> [!mistake] Trying Br₂/CH₃CO₂H on an acid or ester
> They hardly enolise. Use HVZ (Br₂, PBr₃) for acids; for esters use LDA then a bromine source, or HVZ followed by esterification.

## Links to related chapters
- [[09 Simple Notes|09 · Alkynes]]: keto–enol tautomerism first met in alkyne hydration.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides]]: SN2 and E2 rules control enolate alkylation and dehydrobromination.
- [[19 Simple Notes|19 · Aldehydes and Ketones]]: the carbonyl group and nucleophilic addition – the other face of carbonyl reactivity.
- [[20 Simple Notes|20 · Carboxylic Acids and Nitriles]]: pKa, decarboxylation of β-keto acids, nitrile acidity.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: ester hydrolysis and acid bromide reactions used in HVZ and malonic ester synthesis.
- [[23 Simple Notes|23 · Carbonyl Condensation Reactions]]: enolates adding to another C=O (aldol, Claisen, Michael).


## Data you'll use
[[T6.5 Equilibrium constants for acids and bases]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T6.2 Reaction kinetics]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 22})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 22, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
