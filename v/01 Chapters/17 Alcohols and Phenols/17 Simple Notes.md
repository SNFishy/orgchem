---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "simple"
tags: ["oc/ch17", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] **Simple** [[17 Mechanisms|Mechanisms]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Simple Notes|◀ 16]] [[18 Simple Notes|18 ▶]]

# 17 · Alcohols and Phenols (simple)

> [!lede]
> Short notes for chapter 17: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 17, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 17, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 17})
```

> [!oneline] In one sentence
> Alcohols (R–OH) and phenols (Ar–OH) are "organic water": they hydrogen-bond, are weakly acidic and basic, are made mainly by reducing carbonyl compounds or adding Grignard reagents to them, and are turned into halides, alkenes and carbonyl compounds – while phenols are more acidic and are oxidised to quinones instead.

## Naming and classifying alcohols and phenols (17.1)
An [[17 Definitions#Alcohol|alcohol]] has OH on an sp³ carbon; OH on a C=C carbon is an [[17 Definitions#Enol|enol]], and OH on a benzene ring is a [[17 Definitions#Phenol|phenol]].

- Classify by counting carbons on the C–OH carbon: [[17 Definitions#Primary alcohol|primary]] (RCH₂OH), [[17 Definitions#Secondary alcohol|secondary]] (R₂CHOH), [[17 Definitions#Tertiary alcohol|tertiary]] (R₃COH).
- IUPAC: longest chain containing the C–OH; replace -e by **-ol**; number from the end nearer the OH; locant goes just before the suffix (butan-2-ol, 2-methylpropan-2-ol).
- Two OH groups → [[17 Definitions#Diol|diol]]; the "e" of the alkane is kept (ethane-1,2-diol).
- Phenols are named as substituted phenols, numbering from the C–OH (4-methylphenol, 2,4,6-trinitrophenol).
- Accepted trivial names: ethylene glycol (ethane-1,2-diol), glycerol (propane-1,2,3-triol), benzyl alcohol (phenylmethanol), allyl alcohol (prop-2-en-1-ol), tert-butyl alcohol (2-methylpropan-2-ol).

![[mol-7acb28aa81.svg|220]]
*2-methylpropan-2-ol, a tertiary alcohol*

> [!why] Why it matters
> Whether an alcohol is 1°, 2° or 3° decides almost every reaction later in the chapter – oxidation, SN1 vs SN2, and how easily it dehydrates.

## Physical properties: hydrogen bonding (17.2)
The O–H group is polar (Oδ−–Hδ+) and the oxygen is sp³ with two lone pairs (C–O–H ≈ 108.5°).

- Alcohols form [[17 Definitions#Hydrogen bonding|hydrogen bonds]] between the δ+ H of one molecule and a lone pair on the O of another.
- So boiling points are high: propan-1-ol (Mr 60) boils at 97 °C, butane (Mr 58) at −0.5 °C, chloroethane (Mr 65) at 12.5 °C.
- Small alcohols mix with water for the same reason; the longer the alkyl chain, the less soluble.
- More branching around the OH hinders hydrogen bonding, so 2-methylpropan-2-ol boils lower than butan-1-ol.

> [!why] Why it matters
> Boiling-point and solubility comparisons are standard exam questions: always name the intermolecular force and say which molecule has more/stronger hydrogen bonds.

## Alcohols and phenols as acids and bases (17.2)
Like water, ROH is both a weak base and a weak acid.

- As bases they are protonated by strong acids to give [[17 Definitions#Oxonium ion|oxonium ions]], ROH₂⁺ – the first step of SN1 and E1 reactions.
- As acids they lose H⁺ to give an [[17 Definitions#Alkoxide ion, RO−|alkoxide ion]]. pKa: methanol 15.5, ethanol 16, tert-butyl alcohol 18 (the bulky anion is poorly solvated).
- Electron-withdrawing groups increase acidity ([[17 Definitions#Inductive effect|inductive effect]]): CF₃CH₂OH pKa 12.4.
- Alcohols only react fully with very strong bases: Na metal, NaH, NaNH₂, Grignard reagents. They do not react with NaHCO₃ and barely with NaOH.
- Phenols (pKa ≈ 10) are about a million times more acidic: the [[17 Definitions#Phenoxide ion, ArO−|phenoxide ion]] spreads its charge onto the ortho and para carbons. They dissolve in NaOH(aq) – a way to separate them from alcohols.
- Ring substituents: electron-withdrawing (NO₂, CN, CHO) at o/p → more acidic (4-nitrophenol pKa 7.15); electron-donating (CH₃, OCH₃) → less acidic.

![[mol-4a7d25fff4.svg|301]]
*4-nitrophenoxide: charge delocalised onto the nitro group*

> [!why] Why it matters
> "Explain why phenol is more acidic than ethanol" is a classic: stability of the conjugate base, delocalisation into the ring.

## Making alcohols – a review (17.3)
Alcohols sit in the middle of organic chemistry: lots of things make them and they make lots of things.

- **From alkenes**: hydroboration–oxidation (non-Markovnikov, syn) or oxymercuration–demercuration (Markovnikov); direct acid hydration in industry (ethene + steam, H₃PO₄ catalyst).
- **1,2-Diols**: OsO₄ then NaHSO₃ (syn → cis diol) or epoxide + H₃O⁺ (anti → trans diol).
- **From haloalkanes**: SN2 with OH⁻ (Chapter 11).
- The two most general routes – reduction and Grignard addition – come next.

> [!why] Why it matters
> In synthesis questions you must choose the method that gives the right regiochemistry and stereochemistry.

## Alcohols by reduction of carbonyl compounds (17.4)
[[17 Definitions#Reduction|Reduction]] adds hydrogen across C=O, just as hydrogenation adds it across C=C.

- Aldehyde → 1° alcohol; ketone → 2° alcohol. A 3° alcohol can never be made this way.
- [[17 Definitions#Sodium borohydride|NaBH₄]] (in water or ethanol) is safe and selective: aldehydes and ketones only, leaves C=C, esters and acids alone.
- [[17 Definitions#Lithium aluminium hydride|LiAlH₄]] (dry ether, then H₃O⁺) is much stronger: also reduces esters and carboxylic acids to 1° alcohols (two H added).
- Mechanism: hydride (H⁻) adds to the δ+ carbonyl carbon → alkoxide → protonated in the work-up.
- In cells [[17 Definitions#NADH / NADPH|NADH or NADPH]] does the same job, delivering one specific hydrogen (pro-R) so only one enantiomer forms.

![[mol-457a96aa70.svg|338]]
*NaBH₄ reduces only the ketone of methyl 4-oxopentanoate*

> [!why] Why it matters
> Choosing between NaBH₄ and LiAlH₄ to reduce one group and not another is a favourite exam and synthesis decision.

## Alcohols from Grignard reagents (17.5)
A [[17 Definitions#Grignard reagent|Grignard reagent]] RMgX acts as a carbanion, R⁻, which adds to C=O like hydride does – but it makes a new C–C bond.

- Methanal → 1° alcohol; other aldehydes → 2°; ketones → 3°; esters → 3° with two identical groups (two R added).
- Carboxylic acids just destroy the reagent (acid–base: R–H + RCO₂⁻).
- To plan a [[17 Definitions#Grignard reaction|Grignard reaction]], look at the C–OH carbon: one of its groups came from RMgX, the rest came from the carbonyl compound. Different disconnections give alternative routes.
- Limitation: RMgX cannot be made from a halide that also contains OH, NH, SH, CO₂H, C=O, C≡N, NO₂ or SO₂R – they react with it.

> [!why] Why it matters
> It is the main way to build bigger carbon skeletons, and "suggest a Grignard route" is a common synthesis question.

## Reactions of alcohols: substitution and elimination (17.6)
OH⁻ is a poor leaving group, so it must be converted into something better first.

- **3° alcohols + HCl or HBr**, 0 °C: SN1 via protonated alcohol → carbocation.
- **1° and 2° alcohols**: SOCl₂ (→ RCl, via a [[17 Definitions#Chlorosulfite|chlorosulfite]]) or PBr₃ (→ RBr, via a [[17 Definitions#Dibromophosphite|dibromophosphite]]): SN2 with inversion.
- **TsCl, pyridine** → [[17 Definitions#Tosylate|tosylate]] with retention; then SN2 with inversion. Overall: via tosylate = one inversion; via halide then SN2 = two inversions (retention).
- **[[17 Definitions#Dehydration|Dehydration]]** with H₂SO₄: E1, 3° fastest, [[17 Definitions#Zaitsev's rule|Zaitsev]] product, rearrangements possible.
- **POCl₃ in pyridine**: E2 at 0 °C through a [[17 Definitions#Dichlorophosphate|dichlorophosphate]]; needs an anti-periplanar H; no carbocation.
- Biological dehydrations are often [[17 Definitions#E1cB reaction|E1cB]] (OH β to a C=O).
- Alcohol + carboxylic acid (acid catalyst) or acid chloride → ester.

![[mol-55cba0108b.svg|229]]
*1-methylcyclohexene, from 1-methylcyclohexanol + H₃O⁺*

> [!why] Why it matters
> Alcohols are the usual starting point for haloalkanes and alkenes; you need to pick the reagent that gives the right mechanism and stereochemistry.

## Oxidation of alcohols (17.7)
[[17 Definitions#Oxidation|Oxidation]] removes the H on oxygen and the H on the C–OH carbon to make C=O.

- 1° → aldehyde ([[17 Definitions#Dess–Martin periodinane|Dess–Martin periodinane]], CH₂Cl₂) or → carboxylic acid (KMnO₄/NaOH, or CrO₃/H₃O⁺, heat).
- 2° → ketone (DMP, CrO₃, Na₂Cr₂O₇).
- 3° → no reaction (no H on the C–OH carbon).
- Mechanism (all reagents): O bonds to the oxidant (I(V) or Cr(VI) → periodinane or [[17 Definitions#Chromate ester|chromate ester]]), then an E2-like loss of the C–H proton forms C=O.
- In water, an aldehyde forms a hydrate that is oxidised again – which is why Cr(VI)/KMnO₄ go on to the acid. A-level: distil the aldehyde out as it forms; reflux for the acid.
- Biology: NAD⁺ accepts hydride from the alkoxide – the reverse of NADH reduction.

> [!why] Why it matters
> Oxidation is the most useful alcohol reaction; the orange → green colour of dichromate is the A-level test that distinguishes 1°/2° from 3° alcohols.

## Protecting alcohols (17.8)
Sometimes an OH group would wreck a reaction elsewhere (e.g. it would destroy a Grignard reagent).

- Use a [[17 Definitions#Protecting group|protecting group]]: protect → do the reaction → deprotect.
- Common choice: a [[17 Definitions#Silyl ether|silyl ether]], made from Me₃SiCl ([[17 Definitions#TMS and TBS groups|TMS]]) or TBSCl and Et₃N (SN2-like attack on Si; Si is big, so three groups on it don't block attack).
- Silyl ethers survive Grignards, hydrides and oxidants.
- Remove with F⁻ (Bu₄N⁺F⁻) – the Si–F bond is very strong – or aqueous acid.
- Example: HOCH₂CH₂CH₂Br → TMS ether → Grignard → + ethanal → deprotect → pentane-1,4-diol.

> [!why] Why it matters
> Protection is a key idea in multi-step synthesis, from drugs to peptides.

## Phenols and their uses (17.9)
Phenol is made on a huge scale for resins (Bakelite), adhesives and preservatives.

- Old route: chlorobenzene + NaOH at high T and p (Dow process).
- Modern [[17 Definitions#Cumene process|cumene process]]: isopropylbenzene + O₂ → cumene hydroperoxide; acid → phenol + propanone. The phenyl group migrates from C to O, and a [[17 Definitions#Hemiacetal|hemiacetal]] breaks down.
- Phenol + excess Cl₂ → chlorinated phenols (pentachlorophenol, 2,4-D precursors).
- BHT and BHA (food antioxidants) are made by Friedel–Crafts alkylation of 4-methylphenol or 4-methoxyphenol with 2-methylpropene and acid.

![[mol-9bd2c00b8e.svg|307]]
*BHT, 2,6-di-tert-butyl-4-methylphenol*

> [!why] Why it matters
> The cumene process is a showcase of atom economy (two useful products) and of a cation rearrangement.

## Reactions of phenols: substitution and quinones (17.10)
- The OH group is a strongly activating ortho/para director, so phenols undergo halogenation, nitration, sulfonation and Friedel–Crafts reactions easily (phenol + bromine water → 2,4,6-tribromophenol, white precipitate).
- Phenols have no H on the C–OH carbon, so they cannot oxidise like alcohols. Instead oxidation (Na₂Cr₂O₇ or [[17 Definitions#Fremy's salt|Fremy's salt]]) gives a [[17 Definitions#Quinone|quinone]].
- Quinones are easily reduced (NaBH₄, SnCl₂) to [[17 Definitions#Hydroquinones|hydroquinones]], and re-oxidised – a reversible redox pair.
- [[17 Definitions#Ubiquinone|Ubiquinones]] (coenzyme Q) use this redox cycle to carry electrons from NADH to O₂ in mitochondria.

![[mol-205144f48e.svg|265]]
*1,4-benzoquinone*

> [!why] Why it matters
> The quinone/hydroquinone pair is the chemistry behind cell respiration, photographic developers and many natural pigments.

## Spectroscopy of alcohols and phenols (17.11)
- **IR**: broad O–H stretch 3300–3400 cm⁻¹ when hydrogen-bonded (sharp ≈ 3600 cm⁻¹ if free); C–O stretch ≈ 1050 cm⁻¹. Phenols: broad OH ≈ 3500 plus aromatic 1500/1600 cm⁻¹.
- **¹³C NMR**: C–O carbons at δ 50–80.
- **¹H NMR**: H–C–O at δ 3.4–4.5. The O–H signal is usually a broad singlet that does not split (fast exchange); it disappears on [[17 Definitions#D₂O exchange|D₂O shake]]. In DMSO the exchange is slow and OH couples to neighbouring CH.
- Phenol OH δ 3–8; aromatic H δ 7–8.
- **Mass spec**: [[17 Definitions#Alpha cleavage|alpha cleavage]] (butan-1-ol → m/z 31, CH₂=OH⁺) and dehydration (M − 18).

> [!why] Why it matters
> IR (broad 3300) plus NMR (δ 3.4–4.5 and a D₂O-exchangeable peak) is how you prove an OH is present in structure-determination questions.

## Common mistakes

> [!mistake] Oxidising tertiary alcohols
> Writing a ketone from a 3° alcohol with acidified dichromate → there is no H on the C–OH carbon, so no reaction (the solution stays orange).

> [!mistake] Using NaBH₄ on esters or acids
> Saying NaBH₄ reduces a carboxylic acid → only LiAlH₄ reduces esters and acids (to 1° alcohols). NaBH₄ is for aldehydes and ketones.

> [!mistake] Making a tertiary alcohol by reduction
> Reduction can only give 1° or 2° alcohols (it adds H, not C). A 3° alcohol needs a Grignard reagent plus a ketone or ester.

> [!mistake] Grignard reagent with an OH in the same molecule
> Trying to make BrMgCH₂CH₂CH₂OH → the OH protonates the C–Mg carbon at once. Protect the OH as a silyl ether first.

> [!mistake] Thinking phenol is a weak acid "because it has OH"
> Saying phenol and ethanol are equally acidic → phenoxide is resonance-stabilised (charge on o/p carbons), so phenol (pKa 10) is ~10⁶ times more acidic; ethoxide's charge is localised on O.

> [!mistake] Forgetting rearrangements in acid dehydration
> Drawing only the unrearranged alkene from a 2° alcohol next to a quaternary carbon → H₂SO₄ goes via a carbocation, which can undergo a 1,2-H or methyl shift first. POCl₃/pyridine (E2) avoids this.

> [!mistake] Wrong stereochemistry with tosylates
> Saying tosylation inverts the carbon → TsCl only breaks O–H, so ROTs has the same configuration; inversion comes in the following SN2 step.

> [!mistake] Splitting the OH proton
> Predicting a triplet for the OH of ethanol in CDCl₃ → OH protons exchange rapidly and usually appear as a broad singlet; their neighbours are not split by OH either.

> [!mistake] Primary alcohol to aldehyde with excess hot Cr(VI)
> Writing an aldehyde from refluxing ethanol with excess acidified dichromate → the aldehyde is oxidised further to the carboxylic acid. Distil the aldehyde out as it forms, or use Dess–Martin periodinane.

## Links to related chapters
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: hydration, hydroboration and diol formation that make alcohols; acid dehydration in reverse.
- [[10 Simple Notes|10 · Organohalides]]: Grignard reagents and converting alcohols into halides.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: SN1, SN2, E1, E2 and E1cB mechanisms used throughout this chapter.
- [[16 Simple Notes|16 · Chemistry of Benzene: Electrophilic Aromatic Substitution]]: why OH activates the ring and directs ortho/para; substituent effects on phenol acidity.
- [[18 Simple Notes|18 · Ethers and Epoxides; Thiols and Sulfides]]: alkoxides make ethers; epoxides react with Grignards; thiols are sulfur analogues of alcohols.
- [[19 Simple Notes|19 · Aldehydes and Ketones: Nucleophilic Addition Reactions]]: full mechanisms of hydride and Grignard addition to C=O.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T5.5 Organic compounds - physical and thermochemical data]] · [[T4.6 Bond lengths and bond energies]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 17})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 17, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
