---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "simple"
tags: ["oc/ch19", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] **Simple** [[19 Mechanisms|Mechanisms]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Simple Notes|◀ 18]] [[20 Simple Notes|20 ▶]]

# 19 · Aldehydes and Ketones: Nucleophilic Addition Reactions (simple)

> [!lede]
> Short notes for chapter 19: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 19, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 19, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 19})
```

> [!oneline] In one sentence
> Aldehydes and ketones have a polar C=O whose δ+ carbon is attacked by nucleophiles – hydride, carbanions, cyanide, water, alcohols, amines, hydrazine and phosphorus ylides – and the product depends on whether the tetrahedral intermediate is simply protonated (alcohols, cyanohydrins, hydrates) or loses water to form a new double bond (imines, enamines, acetal oxonium ions, alkenes).

## Naming aldehydes and ketones (19.1)
- An [[19 Definitions#Aldehyde|aldehyde]] (RCHO): replace the final *-e* of the alkane with *-al*. The –CHO carbon is C1 and must be in the parent chain (2-ethyl-4-methylpentanal, even though a longer chain exists elsewhere).
- –CHO on a ring: ring name + *[[19 Definitions#Carbaldehyde|carbaldehyde]]* (cyclohexanecarbaldehyde).
- A [[19 Definitions#Ketone|ketone]] (R₂CO): suffix *-one*, number from the end nearer the C=O: pentan-2-one (older style 2-pentanone).
- Kept common names: formaldehyde (methanal), acetaldehyde (ethanal), benzaldehyde, acetone (propanone), acetophenone (1-phenylethanone).
- As a substituent: [[19 Definitions#Acyl group|acyl]] groups end in *-yl*: [[19 Definitions#Acetyl group|acetyl]] CH₃CO–, [[19 Definitions#Formyl|formyl]] –CHO, [[19 Definitions#Benzoyl|benzoyl]] C₆H₅CO–. If a higher group takes the suffix, a C=O is called [[19 Definitions#Oxo|oxo]]: methyl 3-oxopentanoate.

![[mol-9e6d2d1cad.svg|265]]
*3-methylbutanal*

> [!why] Why it matters
> Names tell you the carbon skeleton and where the reactive C=O is – essential before you can predict any product.

## Making aldehydes and ketones (19.2)
- **Aldehydes**: oxidise a primary alcohol with [[19 Definitions#Dess–Martin periodinane|Dess–Martin periodinane]] (CH₂Cl₂, room temp) – stops at the aldehyde. Or partially reduce an ester with [[19 Definitions#DIBAH|DIBAH]] at −78 °C. Ozonolysis of a =CH– alkene carbon also gives an aldehyde.
- **Ketones**: oxidise a secondary alcohol (Dess–Martin, or older H₂CrO₄ / acidified dichromate); ozonolysis of a disubstituted alkene carbon; Friedel–Crafts acylation (RCOCl, AlCl₃) for aryl ketones; hydration of alkynes (HgSO₄, H₃O⁺); acid chloride + R₂CuLi.
- At A-level the classic oxidant is acidified K₂Cr₂O₇: distil out the aldehyde as it forms, or reflux to go on to the acid.

> [!why] Why it matters
> Every synthesis question involving C=O starts by asking "where did the carbonyl come from?" – usually an alcohol oxidation.

## Oxidising aldehydes (19.3)
- Aldehydes are oxidised easily to carboxylic acids (CrO₃/H₃O⁺, KMnO₄, hot HNO₃, Tollens' reagent, Fehling's solution); ketones are not, because they have no C–H on the carbonyl carbon.
- The aldehyde first adds water to give a small amount of a [[19 Definitions#Hydrate (gem diol)|hydrate]], which is oxidised like an alcohol.
- Ketones are cleaved only by hot alkaline KMnO₄ (C–C bond next to C=O breaks) – rarely useful.

> [!why] Why it matters
> This is the basis of the A-level tests that tell aldehydes from ketones (orange dichromate → green; silver mirror; brick-red Cu₂O).

## Nucleophilic addition: the big idea (19.4)
- C=O is polar: O is δ−, C is δ+ and trigonal planar (sp²).
- A nucleophile approaches at about 105° to the C=O, bonds to carbon, and the π electrons move onto O → [[19 Definitions#Tetrahedral intermediate|tetrahedral]] alkoxide (sp³). This is a [[19 Definitions#Nucleophilic addition reaction|nucleophilic addition reaction]].
- Then either (a) the alkoxide is **protonated** → alcohol-type product, or (b) for N or O nucleophiles carrying H, the OH is protonated and **water is lost** → a new C=Nu double bond.
- **Aldehydes are more reactive than ketones**: less steric hindrance (one R group, not two), and less electron donation from alkyl groups so the carbon is more δ+.
- Aromatic aldehydes are less reactive than aliphatic ones: the ring donates electrons by resonance.

> [!why] Why it matters
> One mechanism pattern explains almost every reaction in this chapter – learn it once, apply it ten times.

## Adding water: hydrates (19.5)
- Water adds reversibly to give a [[19 Definitions#Geminal|geminal]] diol (hydrate), R₂C(OH)₂.
- Equilibrium: methanal 99.9 % hydrate; propanone 0.1 % hydrate. Electron-withdrawing groups favour the hydrate (chloral hydrate, pyruvic acid ~60 %).
- **Base catalysis**: H₂O → OH⁻, a better nucleophile.
- **Acid catalysis**: C=O → C=OH⁺, a better electrophile.
- H–Y additions (HCl, HBr, ROH, H₂SO₄) are also reversible and generally favour the carbonyl compound.

![[mol-8985e02b33.svg|229]]
*chloral hydrate*

> [!why] Why it matters
> The acid- and base-catalysed patterns here are the templates for acetal and imine formation.

## Adding HCN: cyanohydrins (19.6)
- HCN + a little KCN (or base) adds to aldehydes and unhindered ketones → [[19 Definitions#Cyanohydrins|cyanohydrins]], R₂C(OH)CN.
- CN⁻ is the nucleophile; the alkoxide is then protonated by HCN, regenerating CN⁻.
- The equilibrium favours the adduct – unusual for an H–Y addition. Hindered ketones (2,2,6-trimethylcyclohexanone) don't react well.
- New C–C bond! The CN can then be reduced (LiAlH₄ → CH₂NH₂) or hydrolysed (H₃O⁺, heat → CO₂H).
- The planar C=O is attacked from either face, so a racemic mixture forms when a new chiral centre is created.

> [!why] Why it matters
> A favourite A-level mechanism and a way to lengthen a carbon chain by one carbon.

## Hydride and Grignard additions: alcohols (19.7)
- NaBH₄ (or LiAlH₄) acts as a [[19 Definitions#Hydride ion donor|hydride donor]]: aldehyde → 1° alcohol, ketone → 2° alcohol.
- [[19 Definitions#Grignard reagent|Grignard reagents]] RMgX add R⁻: methanal → 1° alcohol, other aldehydes → 2°, ketones → 3°. Mg²⁺ coordinates to O first, activating the C=O.
- Protonation (H₃O⁺ work-up) is a separate step.
- Both are effectively **irreversible**: H⁻ and R⁻ are far too basic to be expelled again.

![[mol-e03e9c3a16.svg|234]]
*1-methylcyclohexanol (cyclohexanone + CH3MgBr)*

> [!why] Why it matters
> These are the main C–C and C–H bond-forming routes to alcohols – the hub of most synthesis problems.

## Adding amines: imines and enamines (19.8)
- Primary amine RNH₂ → [[19 Definitions#Imines|imine]] R₂C=NR ([[19 Definitions#Schiff bases|Schiff base]]); secondary amine R₂NH → [[19 Definitions#Enamines|enamine]] R₂C=C–NR₂.
- Steps: amine adds → proton transfer gives a [[19 Definitions#Carbinolamine|carbinolamine]] → acid protonates OH → water leaves (rate-limiting) giving an [[19 Definitions#Iminium ion|iminium ion]] → lose H⁺ from N (imine) or, if N has no H, from the α carbon (enamine).
- Rate is fastest at pH ≈ 4.5: too much acid protonates the amine; too little can't protonate the OH.
- Useful crystalline derivatives: [[19 Definitions#Oximes|oximes]] (NH₂OH) and [[19 Definitions#2,4-Dinitrophenylhydrazone|2,4-DNPs]] (Brady's reagent – the A-level test for C=O).
- Biologically, pyridoxal phosphate (PLP) forms imines with amino acids.

> [!why] Why it matters
> Imine formation is how many enzymes grab their substrates, and 2,4-DNPH is the standard test for a carbonyl group.

## Hydrazine: the Wolff–Kishner reaction (19.9)
- Heating an aldehyde or ketone with H₂NNH₂ and KOH turns **C=O into CH₂** – the [[19 Definitions#Wolff–Kishner reaction|Wolff–Kishner reaction]].
- First a [[19 Definitions#Hydrazone|hydrazone]] forms (like an imine). Base removes N–H; reprotonation on carbon moves the double bond to N=N; a second deprotonation expels N₂ gas, leaving a carbanion that is protonated.
- The very stable N≡N is the driving force.
- Works for alkyl and aryl ketones (H₂/Pd only reduces aryl ketones).

> [!why] Why it matters
> It lets you use a C=O to build a skeleton (Friedel–Crafts acylation, Grignard...) and then remove it.

## Adding alcohols: acetals (19.10)
- Aldehyde/ketone + 2 ROH (or 1 diol) + acid catalyst ⇌ [[19 Definitions#Acetals, R2C(OR′)2|acetal]] R₂C(OR′)₂ + H₂O ([[19 Definitions#Ketals|ketal]] for ketones).
- Via a [[19 Definitions#Hemiacetal|hemiacetal]], then loss of water to an [[19 Definitions#Oxonium ion|oxonium ion]], then a second ROH adds.
- All steps reversible: remove water to make the acetal; add excess aqueous acid to remove it.
- Acetals are inert to base, NaBH₄/LiAlH₄, Grignards and H₂ – ideal [[19 Definitions#Protecting group|protecting groups]]. Example: protect the ketone of ethyl 4-oxopentanoate with ethane-1,2-diol, reduce the ester with LiAlH₄, then remove the acetal with H₃O⁺.
- Glucose exists mainly as a cyclic hemiacetal.

![[mol-ab81b9cc42.svg|223]]
*2,2-dimethyl-1,3-dioxolane (cyclic acetal)*

> [!why] Why it matters
> Protecting groups are how chemists do selective chemistry on molecules with several reactive sites – and sugar chemistry is acetal chemistry.

## Phosphorus ylides: the Wittig reaction (19.11)
- An [[19 Definitions#Ylide|ylide]] (or [[19 Definitions#Phosphorane|phosphorane]]) Ph₃P⁺–C⁻R₂ is made from Ph₃P + a 1° alkyl halide (SN2) then a strong base (BuLi).
- The [[19 Definitions#Wittig reaction|Wittig reaction]]: ylide + aldehyde/ketone → alkene + Ph₃P=O. The C=O oxygen is swapped for =CR₂.
- Goes through a four-membered [[19 Definitions#Oxaphosphetane|oxaphosphetane]] (directly or via a [[19 Definitions#Betaine|betaine]]); strong P=O bond drives the collapse.
- The C=C ends up **exactly** where the C=O was – no mixture of positional isomers (unlike dehydration of an alcohol). Can't make tetrasubstituted alkenes.

> [!why] Why it matters
> It is the most reliable way to put a C=C in a precise position – used industrially for vitamin A.

## Cannizzaro and biological reductions (19.12)
- Aldehydes/ketones usually can't expel a leaving group from the tetrahedral intermediate (only H⁻ or R⁻ are attached) – that is why they do additions, while acid derivatives do substitutions.
- Exception: the [[19 Definitions#Cannizzaro reaction|Cannizzaro reaction]]. OH⁻ adds to an aldehyde with no α-H; the alkoxide pushes out H⁻, which adds to a second aldehyde. 2 PhCHO + OH⁻ → PhCO₂⁻ + PhCH₂OH.
- Nature does the same with [[19 Definitions#NADH|NADH]]: the ring N lone pair pushes H⁻ onto a C=O. Pyruvate → (S)-lactate in exercising muscle (lactate dehydrogenase).

> [!why] Why it matters
> Hydride transfer from NADH is the reduction step in hundreds of metabolic reactions.

## Conjugate (1,4-) addition (19.13)
- In an [[19 Definitions#α,β-Unsaturated carbonyl compound|α,β-unsaturated aldehyde or ketone]] the β carbon is δ+ (resonance with C=O).
- [[19 Definitions#1,2-addition|1,2-addition]] = attack at the C=O; [[19 Definitions#Conjugate addition|conjugate addition]] ([[19 Definitions#1,4-addition|1,4-addition]]) = attack at Cβ → enolate → protonation at Cα → saturated ketone with Nu on the β carbon.
- Amines and water add 1,4 (reversible, thermodynamic control); aconitase adds water to cis-aconitate this way.
- [[19 Definitions#Lithium diorganocopper reagent|R₂CuLi]] adds R groups 1,4; RMgX and RLi add 1,2.

![[mol-dd3f0cbc29.svg|229]]
*3-methylcyclohexanone (cyclohexenone + (CH3)2CuLi)*

> [!why] Why it matters
> Conjugate addition builds C–C bonds at the β position – the basis of the Michael reaction (Chapter 23).

## Spectroscopy (19.14)
- **IR**: strong C=O 1660–1770 cm⁻¹. Saturated aldehyde ~1730, saturated ketone/cyclohexanone ~1715, conjugated ~1685–1705, cyclopentanone 1750, cyclobutanone 1785. Aldehyde C–H: two weak bands at 2700–2760 and 2800–2860 cm⁻¹.
- **¹H NMR**: CHO at ~9.5–10 δ (J ≈ 3 Hz to neighbouring H); H on α carbon 2.0–2.3 δ; methyl ketone = sharp 3H singlet ~2.1 δ.
- **¹³C NMR**: C=O at 190–215 δ (saturated 200–215; conjugated/aromatic 190–200).
- **Mass spec**: [[19 Definitions#McLafferty rearrangement|McLafferty rearrangement]] (needs a γ-H; loses an alkene) and [[19 Definitions#α Cleavage|α cleavage]] (gives acylium ions, e.g. CH₃CO⁺ m/z 43).

> [!why] Why it matters
> C=O is the easiest functional group to spot in IR and ¹³C NMR – and the CHO proton near 10 δ is unmistakable.

## Chemistry Matters: enantioselective synthesis
- Achiral reactants + achiral reagents → racemic products (e.g. mCPBA epoxidation of geraniol).
- Usually only one enantiomer of a drug is active, so [[19 Definitions#Enantioselective synthesis|enantioselective synthesis]] uses a chiral catalyst to hold the substrate in an unsymmetrical environment.
- [[19 Definitions#Sharpless epoxidation|Sharpless epoxidation]]: (CH₃)₃COOH, Ti(O-iPr)₄ and (R,R)-diethyl tartrate convert geraniol into the 2S,3S epoxide with 96 % ee.

> [!why] Why it matters
> It explains why a planar C=O attacked by an achiral nucleophile always gives a racemate, while enzymes (NADH + lactate dehydrogenase) give one enantiomer.

## Common mistakes

> [!mistake] Thinking ketones are more reactive than aldehydes
> Saying "ketones have two alkyl groups so react faster" → aldehydes are MORE reactive: less steric hindrance and a more δ+ carbonyl carbon (fewer electron-donating alkyl groups).

> [!mistake] Using HCN alone and expecting a fast reaction
> Writing HCN as the nucleophile → the nucleophile is CN⁻; a little base or KCN is needed. The alkoxide is then protonated by HCN (regenerating CN⁻).

> [!mistake] Claiming a single enantiomer from cyanohydrin formation
> Drawing one enantiomer of 2-hydroxy-2-methylbutanenitrile → the planar C=O is attacked equally from both faces, giving a racemic, optically inactive product.

> [!mistake] Mixing up imines and enamines
> Giving an imine from a secondary amine → R₂NH has no second N–H to lose, so the H comes off the α carbon: C=C–NR₂ (enamine). Primary amines give C=N–R.

> [!mistake] Running imine formation in strong acid
> Using concentrated acid "to speed it up" → at low pH the amine is protonated (RNH₃⁺) and is no longer a nucleophile; the optimum is about pH 4–5.

> [!mistake] Adding water during a Grignard reaction
> Writing RMgX/H₃O⁺ as one step → water destroys the Grignard reagent (RH forms). Use dry ether first, then add aqueous acid in a separate work-up step.

> [!mistake] Expecting LiAlH4 to remove a C=O completely
> Writing C=O → CH₂ with LiAlH₄ → hydride reagents stop at the alcohol. Use Wolff–Kishner (H₂NNH₂, KOH) to get CH₂.

> [!mistake] Using a Grignard for 1,4-addition
> CH₃MgBr + cyclohexenone → 3-methylcyclohexanone is wrong → Grignard reagents add 1,2 (tertiary allylic alcohol); use (CH₃)₂CuLi for conjugate addition.

> [!mistake] Forgetting acetals need acid, not base
> Trying to make (or remove) an acetal with NaOH → both formation and hydrolysis are acid-catalysed; acetals are stable to base, which is why they work as protecting groups.

> [!mistake] Wrong IR assignment for conjugated or ring ketones
> Calling a 1685 cm⁻¹ peak "not a carbonyl" or a 1750 cm⁻¹ peak "an ester" automatically → conjugation lowers ν(C=O) by ~30 cm⁻¹; five-membered-ring ketones absorb at 1750 cm⁻¹. Look for the aldehyde C–H pair at ~2720/2820 cm⁻¹ too.

## Links to related chapters
- [[17 Simple Notes|17 · Alcohols and Phenols]]: oxidation of alcohols makes aldehydes and ketones; NaBH₄/LiAlH₄/Grignard reductions give alcohols back.
- [[16 Simple Notes|16 · Chemistry of Benzene: Electrophilic Aromatic Substitution]]: Friedel–Crafts acylation makes aryl ketones.
- [[20 Simple Notes|20 · Carboxylic Acids and Nitriles]]: aldehyde oxidation and the chemistry of the cyanohydrin CN group.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives: Nucleophilic Acyl Substitution Reactions]]: why acid derivatives substitute while aldehydes and ketones add.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: enols, enolates and enamines as nucleophiles.
- [[25 Simple Notes|25 · Biomolecules: Carbohydrates]]: sugars as cyclic hemiacetals and acetals (glycosides).


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 19})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 19, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
