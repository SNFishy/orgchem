---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "simple"
tags: ["oc/ch20", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] **Simple** [[20 Mechanisms|Mechanisms]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Simple Notes|◀ 19]] [[21 Simple Notes|21 ▶]]

# 20 · Carboxylic Acids and Nitriles (simple)

> [!lede]
> Notes for chapter 20: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 20, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 20, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 20})
```

> [!oneline] In one sentence
> Carboxylic acids (RCO₂H) are weak acids – yet about 10¹¹ times stronger than alcohols thanks to a resonance-stabilised carboxylate ion, their acidity is tuned by nearby electron-withdrawing or -donating groups, and they – along with their close relatives the nitriles (RC≡N) – are made and interconverted by a handful of reliable reactions (oxidation, Grignard + CO₂, CN⁻ then hydrolysis, amide dehydration, nitrile reduction and Grignard addition).

## Naming acids and nitriles (20.1)
A [[20 Definitions#Carboxylic acid, RCO2H|carboxylic acid]] contains the [[20 Definitions#Carboxyl group|carboxyl group]], –CO₂H.

- **Chains**: alkane name, drop the -e, add [[20 Definitions#-oic acid|-oic acid]]; the CO₂H carbon is **C1**. CH₃CH(CH₃)CH₂CO₂H = 3-methylbutanoic acid.
- **Rings**: use [[20 Definitions#-carboxylic acid|-carboxylic acid]]; the CO₂H carbon is not numbered (cyclohexanecarboxylic acid).
- Keep the trivial names methanoic (formic), ethanoic (acetic) and benzoic acid.
- Removing –OH gives an [[20 Definitions#Acyl group|acyl group]], RCO– (acetyl, benzoyl).
- A [[20 Definitions#Nitrile|nitrile]] is RC≡N: chain name + [[20 Definitions#-nitrile|-nitrile]], with the C≡N carbon as C1 (butanenitrile = CH₃CH₂CH₂CN). Ring/aryl versions: -carbonitrile, benzonitrile.
- When a higher-priority group is present, –CN is a [[20 Definitions#Cyano group|cyano]] substituent (3-cyanobenzoic acid).

<!-- oc-more -->
Carboxylic acids contain –COOH. Name them by changing "-e" to "-oic acid"; the COOH carbon is carbon 1: butanoic acid. When the COOH is attached to a ring, the name ends in "-carboxylic acid". Many acids have common names, such as formic (methanoic) and acetic (ethanoic) acid.

Nitriles contain –C≡N. They are named by adding "-nitrile" to the alkane name, counting the nitrile carbon: CH₃CH₂CN is propanenitrile.

> [!why] Why it matters
> Count carefully: in a nitrile or acid name the functional carbon is part of the chain, so butanenitrile has four carbons – the nitrile carbon included.

## Structure and physical properties (20.2)
- The carboxyl carbon is sp², planar, bond angles ≈ 120°.
- Acids hydrogen-bond strongly and most exist as [[20 Definitions#Carboxylic acid dimer|cyclic dimers]], so boiling points are high: ethanoic acid 118 °C vs ethanol 78 °C.
- Acids react with NaOH and NaHCO₃ to give [[20 Definitions#Carboxylate salt|carboxylate salts]]. These salts dissolve in water even when the acid (more than ~6 C) does not – so you can extract an acid into aqueous base, separate, then re-acidify.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic (acetic) acid", "role": "", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}], "h": 230})
```


<!-- oc-more -->
In a carboxylic acid, the carbonyl carbon is sp² and the group is flat. Carboxylic acids form strong hydrogen bonds, and in the liquid state and non-polar solvents they pair up as dimers, held by two hydrogen bonds. This gives them high boiling points: ethanoic acid boils at 118 °C.

Small carboxylic acids mix completely with water. As the carbon chain grows, solubility drops, but their sodium salts stay soluble.

> [!why] Why it matters
> Acid–base extraction is the standard way to separate a carboxylic acid from neutral compounds in the lab.

## Why carboxylic acids are acidic (20.2)
- In water an acid partly dissociates: RCO₂H + H₂O ⇌ RCO₂⁻ + H₃O⁺, measured by [[20 Definitions#Acidity constant (Ka)|Ka]] and [[20 Definitions#pKa|pKa]].
- Typical Ka ≈ 10⁻⁴–10⁻⁵ (pKa ≈ 4–5). Ethanoic acid pKa 4.76: only ~0.1–1% dissociated in a dilute solution – a **weak** acid compared with HCl.
- But ~10¹¹ times stronger than ethanol (pKa ≈ 16).
- Reason: in the [[20 Definitions#Carboxylate ion|carboxylate ion]] the negative charge is **delocalised over two equivalent oxygens** (two resonance forms; both C–O bonds are 127 pm). An alkoxide has the charge stuck on one O.

![[mol-585b0c4a93.svg|220]]
*ethanoate: −½ charge on each O*

<!-- oc-more -->
Carboxylic acids (pKa about 4–5) are much more acidic than alcohols (pKa about 16). The reason is the stability of the carboxylate ion. When the proton leaves, the negative charge is shared equally between the two oxygens by resonance, so both C–O bonds are the same length.

The alkoxide ion from an alcohol has its charge stuck on one oxygen, so it is much less stable. Carboxylic acids dissolve in NaOH and NaHCO₃ solutions, which is used to separate them from other organic compounds.

> [!why] Why it matters
> "Stabilise the anion → stronger acid" is the single idea behind every acidity comparison in this chapter.

## Henderson–Hasselbalch and biological acids (20.3)
- The [[20 Definitions#Henderson–Hasselbalch equation|Henderson–Hasselbalch equation]]: pH = pKa + log([A⁻]/[HA]).
- When pH = pKa, half the acid is ionised. Every pH unit above pKa makes [A⁻]/[HA] ten times bigger.
- Cells sit at [[20 Definitions#Physiological pH|physiological pH]] ≈ 7.3, about 2.5 units above a typical pKa, so acids there are > 99% ionised.
- That is why biochemists say acetate, lactate, pyruvate, citrate, not "acetic acid" etc.

<!-- oc-more -->
The Henderson–Hasselbalch equation, pH = pKa + log([A⁻]/[HA]), tells you how much of an acid is ionised at a given pH. When pH = pKa, it is half ionised. Each pH unit above the pKa makes the ratio [A⁻]/[HA] ten times bigger.

Cells are at about pH 7.3, well above the pKa of carboxylic acids, so biological acids exist almost entirely as their carboxylate anions. That is why we talk about pyruvate, lactate and citrate rather than the acids.

> [!why] Why it matters
> Enzymes use the ionised or un-ionised form deliberately; knowing which one is present explains much of biological acid–base catalysis.

## Substituent effects on acidity (20.4)
Anything that stabilises the carboxylate increases acidity (lower pKa).

- **Electron-withdrawing** groups (F, Cl, OH, NO₂, CF₃) pull charge away by the [[20 Definitions#Inductive effect|inductive effect]]: CF₃CO₂H (pKa 0.23) ≫ CH₃CO₂H (4.76).
- More halogens → stronger; closer halogen → stronger. 2-chloro- (2.86) > 3-chloro- (4.05) > 4-chlorobutanoic acid (4.52) ≈ butanoic acid (4.82).
- **Electron-donating** groups (alkyl, OCH₃, NH₂) destabilise the anion → weaker acid.
- Benzoic acids mirror electrophilic aromatic substitution: a p-substituent that makes the acid **stronger** than benzoic acid (pKa < 4.19) is a [[20 Definitions#Deactivating group|deactivating group]]; one that makes it **weaker** is an [[20 Definitions#Activating group|activating group]]. p-NO₂ 3.41, p-Cl 4.0, H 4.19, p-CH₃ 4.34, p-OCH₃ 4.46.

<!-- oc-more -->
Anything that stabilises the carboxylate ion makes the acid stronger. Electron-withdrawing groups such as Cl, F and NO₂ pull electron density away from the negative charge, spreading it out. Chloroethanoic acid (pKa 2.9) is much stronger than ethanoic acid (4.8), and trichloroethanoic acid (0.6) is stronger still.

The effect falls off quickly with distance: a chlorine on the carbon next to COOH has a big effect, but one three carbons away has almost none. Electron-donating alkyl groups have the opposite, weaker effect.

> [!why] Why it matters
> Measuring a benzoic acid's pKa is an easy experimental way to rank how activating a substituent is.

## Making carboxylic acids (20.5)
Four main routes:

1. **KMnO₄ oxidation of an alkylbenzene** → ArCO₂H (1° and 2° alkyl groups; a tertiary group has no benzylic H and is untouched).
2. **Oxidation of a 1° alcohol or aldehyde** (KMnO₄, CrO₃/H₃O⁺, or K₂Cr₂O₇/H₂SO₄ under reflux at A-level).
3. **Nitrile hydrolysis**: RX + NaCN (SN2) → RCN; then H₃O⁺, heat → RCO₂H. Adds one C. Needs a 1° (or unhindered 2°) halide.
4. **[[20 Definitions#Carboxylation|Carboxylation]] of a [[20 Definitions#Grignard reagent|Grignard reagent]]**: RX + Mg → RMgX; + CO₂; then H₃O⁺. Adds one C. Works for 3°, aryl and vinyl halides but **not** if the molecule has OH, NH, C=O or CN groups.

In cells, a stabilised carbanion (an enolate of acetyl CoA) is carboxylated instead: acetyl CoA → malonyl CoA.

<!-- oc-more -->
Carboxylic acids are made by oxidising primary alcohols or aldehydes (with acidified dichromate under reflux), or by oxidising alkylbenzene side chains with KMnO₄. Hydrolysis of a nitrile with acid or base also gives a carboxylic acid; since nitriles come from haloalkanes and cyanide, this adds one carbon to the chain.

Another way to add a carbon is to make a Grignard reagent and react it with CO₂ (dry ice), then add acid. This carboxylation gives an acid with one more carbon than the haloalkane.

> [!why] Why it matters
> Choosing between the nitrile and Grignard routes ("which halide, which other groups?") is a classic exam synthesis question.

## Reactions of carboxylic acids – overview (20.6)
Four families:

- **Deprotonation** – to carboxylate salts (20.2–20.4).
- **Reduction** – LiAlH₄ (or BH₃) gives the 1° alcohol RCH₂OH. NaBH₄ does not reduce acids.
- **Nucleophilic acyl substitution** – –OH replaced by Cl, OR, NH₂… (Chapter 21).
- **α-Substitution** – reactions at the carbon next to C=O (Chapter 22).

<!-- oc-more -->
Carboxylic acids react in several ways. As acids, they form salts with bases and give CO₂ with carbonates. The OH can be replaced in nucleophilic acyl substitution, making esters, acid chlorides and amides (covered in the next chapter).

They can also be reduced to primary alcohols, but only by strong reducing agents such as LiAlH₄ or borane, not NaBH₄.

> [!why] Why it matters
> Acid → alcohol → halide → nitrile/Grignard → longer acid is a "toolbox" you will reuse in every synthesis question.

## Chemistry of nitriles (20.7)
Nitriles are made by **SN2 of CN⁻ on a 1°/2° halide** or by **[[20 Definitions#Amide dehydration|dehydration of a primary amide]]** with SOCl₂ (not limited by steric hindrance).

The C≡N carbon is electrophilic, like a C=O carbon. Nucleophiles add to give an [[20 Definitions#Imine anion|imine anion]], R–C(Nu)=N⁻:

- **Hydrolysis** (H₃O⁺ or OH⁻, heat): OH⁻ adds → [[20 Definitions#Hydroxy imine|hydroxy imine]] → tautomerises to an amide → hydrolysed further to RCO₂H (+ NH₄⁺) or RCO₂⁻ (+ NH₃).
- **Reduction** (LiAlH₄, then H₂O): two hydrides add → RCH₂NH₂, a primary amine.
- **Grignard addition** (R'MgX, then H₃O⁺): one R' adds → imine anion → hydrolysed to a **ketone** RCOR'. Only one addition, because the imine anion is already negatively charged.

![[mol-6115429eec.svg|301]]
*PhCN + EtMgBr, then H₃O⁺ → propiophenone*

<!-- oc-more -->
The C≡N carbon is electrophilic, similar to a carbonyl carbon. Water adds to nitriles (with acid or base and heat), first giving an amide and then a carboxylic acid. LiAlH₄ adds hydride twice, reducing a nitrile to a primary amine.

Grignard reagents add once to a nitrile to form an imine anion, which hydrolyses to a ketone. So nitriles are versatile: they can become acids, amines or ketones.

> [!why] Why it matters
> One nitrile can become an acid, an amine or a ketone – and making it from RX adds a carbon, so nitriles are a key chain-lengthening tool.

## Spectroscopy (20.8)
- **IR**: acid O–H **very broad** 2500–3300 cm⁻¹ (overlapping C–H); C=O 1710 cm⁻¹ (dimer; 1760 for free acid; lower if conjugated). Nitrile C≡N sharp, ≈ 2250 cm⁻¹ (2230 if conjugated) – almost nothing else absorbs there.
- **¹H NMR**: CO₂H proton ≈ 12 δ, broad singlet; disappears on shaking with D₂O. H on the α carbon ≈ 2.0–2.5 δ.
- **¹³C NMR**: CO₂H carbon 165–185 δ; nitrile carbon 115–130 δ.

<!-- oc-more -->
Carboxylic acids show a very broad O–H stretch from 2500 to 3300 cm⁻¹ (broad because of the hydrogen-bonded dimers) and a C=O stretch at about 1710 cm⁻¹. Nitriles show a sharp, medium C≡N stretch at about 2250 cm⁻¹, in a region where few other groups absorb.

In ¹H NMR, the COOH proton appears far downfield as a broad singlet near δ 12. In ¹³C NMR, the carboxyl carbon is at 165–185 ppm, and the nitrile carbon at 115–130 ppm.

> [!why] Why it matters
> The ultra-broad O–H band plus a C=O band is the quickest way to spot a carboxylic acid in an unknown.

## Vitamin C (Chemistry Matters)
- A [[20 Definitions#Vitamin|vitamin]] is needed in small amounts and must come from the diet.
- Most mammals make [[20 Definitions#Ascorbic acid|ascorbic acid]]; humans cannot, so lack of fruit and vegetables causes scurvy.
- Industrial synthesis from glucose: reduction to sorbitol → enzymatic oxidation of one OH (no chemical reagent is selective enough) → acetone acetals protect four OH groups → NaOCl oxidises the last CH₂OH to CO₂H → acid removes the acetals and closes the lactone.

> [!why] Why it matters
> It shows protection, selective oxidation and a biocatalytic step working together in a real large-scale synthesis.

## Common mistakes

> [!mistake] Forgetting the functional carbon in the name
> Writing CH₃CH₂CH₂CN as "propanenitrile". → The C≡N carbon is C1: it is **butanenitrile**. Same for acids: CH₃CH₂CO₂H is propanoic acid.

> [!mistake] Using CN⁻ on a tertiary halide
> (CH₃)₃CCl + NaCN does not give a nitrile – CN⁻ acts as a base and E2 gives an alkene. → For 3° halides use Mg, then CO₂, then H₃O⁺.

> [!mistake] Making a Grignard from a molecule with an OH, NH or C=O
> HOCH₂CH₂CH₂Br + Mg destroys itself (the Grignard is protonated by the OH). → Use the nitrile route, or protect the OH first.

> [!mistake] Saying the carboxylate is stabilised "because O is electronegative"
> That alone also applies to alkoxides. → The key is **delocalisation of the negative charge over two equivalent O atoms** (resonance).

> [!mistake] Mixing up "stronger acid" and "higher pKa"
> → Lower pKa = larger Ka = stronger acid. p-Nitrobenzoic acid (3.41) is stronger than benzoic acid (4.19).

> [!mistake] Thinking a Grignard adds twice to a nitrile
> → Only once: the imine anion cannot accept a second carbanion, so hydrolysis gives a **ketone**, not a tertiary alcohol.

> [!mistake] Reducing an acid with NaBH₄
> → NaBH₄ does not reduce carboxylic acids (or nitriles). Use LiAlH₄ (acid → RCH₂OH; nitrile → RCH₂NH₂).

> [!mistake] Writing free acids at physiological pH
> → At pH 7.3 carboxylic acids are > 99% ionised; write and name the carboxylate (lactate, citrate).

> [!mistake] Reading the broad 2500–3300 cm⁻¹ band as an alcohol O–H
> → Alcohol O–H is 3200–3550 cm⁻¹ and narrower; the acid O–H is much broader and lower, and always comes with C=O near 1710 cm⁻¹.

## Links to related chapters
- [[02 Simple Notes|02 · Polar Covalent Bonds; Acids and Bases]]: Ka, pKa, resonance and the rules for predicting acid–base equilibria.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides]]: SN2 of CN⁻ (and why 3° halides eliminate instead).
- [[16 Simple Notes|16 · Chemistry of Benzene]]: activating/deactivating groups and KMnO₄ side-chain oxidation, mirrored in benzoic acid pKa values.
- [[17 Simple Notes|17 · Alcohols and Phenols]]: Grignard reagents, alcohol oxidation and LiAlH₄ reduction of acids.
- [[19 Simple Notes|19 · Aldehydes and Ketones]]: nucleophilic addition to C=O, imine formation and hydrolysis – the model for nitrile chemistry.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: nucleophilic acyl substitution, including the amide-hydrolysis step of nitrile hydrolysis.


## Data you'll use
[[T6.5 Equilibrium constants for acids and bases]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T5.4 Organic compounds - traditional and systematic names]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 20})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 20, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
