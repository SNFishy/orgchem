---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 24
page: "simple"
tags: ["oc/ch24", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] **Simple** [[24 Mechanisms|Mechanisms]] [[24 Flashcards|Flashcards]] [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Simple Notes|◀ 23]] [[25 Simple Notes|25 ▶]]

# 24 · Amines and Heterocycles (simple)

> [!lede]
> Notes for chapter 24: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 24, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 24, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 24})
```

> [!oneline] In one sentence
> Amines are ammonia with carbon groups attached: the lone pair on nitrogen makes them bases and nucleophiles, they are made by SN2 alkylation, reduction (of nitriles, amides, azides, nitro groups and imines) or by the Hofmann/Curtius rearrangements, and they react by alkylation, acylation, Hofmann elimination and – for arylamines – diazotization, while aromatic heterocycles such as pyrrole and pyridine behave very differently because of where their lone pair sits.

## Naming amines (24.1)
An [[24 Definitions#Amine|amine]] is NH₃ with one or more H atoms replaced by carbon groups. [[24 Definitions#Alkylamines|Alkylamines]] have sp³ carbons on N; [[24 Definitions#Arylamine|arylamines]] have N on a benzene ring.

- Classify by the number of carbon groups **on nitrogen**: [[24 Definitions#Primary amine|primary]] RNH₂, [[24 Definitions#Secondary amine|secondary]] R₂NH, [[24 Definitions#Tertiary amine|tertiary]] R₃N. Four groups give a [[24 Definitions#Quaternary ammonium salt|quaternary ammonium salt]] R₄N⁺X⁻. (Careful: (CH₃)₃CNH₂ is a *primary* amine even though its carbon is tertiary.)
- Simple names: alkyl group + *-amine* (ethylamine), or parent alkane with *-e* → *-amine* (propan-2-amine, hexane-1,6-diamine). C₆H₅NH₂ is aniline (phenylamine).
- With a higher-priority group, –NH₂ is an [[24 Definitions#Amino group|amino]] substituent (4-aminobutanoic acid).
- Unsymmetrical 2°/3° amines: the largest group is the parent and the others are *N*-substituents: CH₃NHCH₂CH₃ = *N*-methylethylamine (N-methylethanamine).
- [[24 Definitions#Heterocyclic amine|Heterocyclic amines]] have their own names (pyrrolidine, piperidine, pyrrole, pyridine, imidazole, indole...) and N is always position 1.

![[mol-47b3dcbc1c.svg|220]]
*N-ethyl-N-methylcyclohexylamine (tertiary)*

<!-- oc-more -->
Amines are derivatives of ammonia in which one, two or three hydrogens are replaced by carbon groups: primary (RNH₂), secondary (R₂NH) and tertiary (R₃N). Note this is different from alcohols, where primary/secondary/tertiary refers to the carbon. A nitrogen with four carbon groups and a positive charge is a quaternary ammonium ion.

Simple amines are named with "-amine": ethylamine or ethanamine. Where other groups take priority, NH₂ is called "amino".

> [!why] Why it matters
> "Primary/secondary/tertiary" for amines counts groups on N – a different meaning from alcohols and halides, and a classic exam trap.

## Structure and properties (24.2)
- N in an alkylamine is sp³; the three groups and the lone pair point to the corners of a tetrahedron (C–N–C ≈ 108° in trimethylamine).
- An amine with three different groups is chiral, but the enantiomers interconvert by [[24 Definitions#Pyramidal inversion|pyramidal inversion]] (N briefly becomes planar sp²; barrier only ~25 kJ mol⁻¹), so they cannot be separated.
- Primary and secondary amines hydrogen-bond (N–H···N), so they boil higher than alkanes of similar mass (diethylamine 56 °C vs pentane 36 °C) but lower than alcohols (N is less electronegative than O).
- Small amines (< 5 C) dissolve in water; they smell fishy (trimethylamine) or of rotting flesh (putrescine, cadaverine).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/7ee92e41a1.sdf", "svg": "07 Molecules/_svg/7ee92e41a1.svg", "name": "trimethylamine", "role": "", "dashed": [], "note": "07 Molecules/trimethylamine"}], "h": 230})
```


<!-- oc-more -->
The nitrogen in an amine is sp³, with a lone pair, so the molecule is pyramidal. Amines with three different groups are chiral in principle, but they flip inside out rapidly, so the enantiomers cannot be separated.

Primary and secondary amines form hydrogen bonds (N–H…N), so they boil higher than alkanes, but lower than alcohols because N–H bonds are less polar than O–H. Small amines are soluble in water and smell fishy.

> [!why] Why it matters
> Pyramidal inversion explains why a stereocentre on nitrogen is not counted unless the N is locked (e.g. in a quaternary salt or a small ring).

## Basicity of amines (24.3)
- The N lone pair accepts H⁺: RNH₂ + H₂O ⇌ RNH₃⁺ + OH⁻, measured by the [[24 Definitions#Basicity constant, Kb|basicity constant Kb]] or, more usefully, by the p$K_a$ of the [[24 Definitions#Ammonium ion|ammonium ion]]. **Larger p$K_a$ of RNH₃⁺ = stronger base.** p$K_a$ + p$K_b$ = 14.
- Simple alkylamines: p$K_a$ 10–11 (all similar). Ammonia 9.26. Aniline 4.63. Pyridine 5.25. Pyrrole 0.4.
- [[24 Definitions#Amide (non-basic)|Amides are not basic]]: their N lone pair is delocalised onto the C=O oxygen.
- Purification trick: shake a mixture with dilute HCl – the amine goes into the water layer as RNH₃⁺Cl⁻; add NaOH to get it back.
- Primary/secondary amines are also *very* weak acids (p$K_a$ ≈ 35–40): BuLi + iPr₂NH gives LDA.

<!-- oc-more -->
The lone pair on nitrogen makes amines bases: they accept a proton to form ammonium ions. Basicity is measured by the pKa of the conjugate acid (R₃NH⁺): a higher pKa means a stronger base. Most simple alkylamines have pKa values of about 10–11, so they are stronger bases than ammonia (9.3).

Alkyl groups push electron density onto the nitrogen, making the lone pair more available. Amides, by contrast, are not basic at all, because their lone pair is shared with the C=O.

> [!why] Why it matters
> Almost every question about amine reactivity comes back to "how available is the N lone pair?"

## Basicity of arylamines (24.4)
- Arylamines are about a million times weaker bases than alkylamines: the N lone pair is **delocalised into the ring** (five resonance forms), so it is less available, and this stabilisation is lost on protonation.
- Ring substituents tune this: **electron-donating** groups (–CH₃, –OCH₃, –NH₂) make the aniline **more** basic; **electron-withdrawing** groups (–Cl, –CN, –CHO, –NO₂) make it **less** basic. p-Nitroaniline (p$K_a$ 1.0) is especially weak because the lone pair can delocalise right onto the nitro group.
- The same groups that activate a ring for electrophilic substitution increase arylamine basicity.

![[mol-602591aa6e.svg|301]]
*4-nitroaniline: lone pair delocalised onto NO2 – very weak base*

<!-- oc-more -->
Arylamines such as phenylamine (aniline) are much weaker bases (pKa of conjugate acid about 4.6) than alkylamines. The nitrogen lone pair is delocalised into the benzene ring, so it is less available to accept a proton.

Electron-withdrawing groups on the ring, such as NO₂, make arylamines even weaker bases, while electron-donating groups such as CH₃ or OCH₃ make them a little stronger.

> [!why] Why it matters
> Ranking substituted anilines by basicity is a favourite exam question: donors up, withdrawers down, para/ortho resonance strongest.

## Amines in the body: Henderson–Hasselbalch (24.5)
- The [[24 Definitions#Henderson–Hasselbalch equation|Henderson–Hasselbalch equation]] pH = p$K_a$ + log([RNH₂]/[RNH₃⁺]) tells you the form present at a given pH.
- At cell pH 7.3 an alkylamine (p$K_a$ ≈ 10.6) is > 99.9% protonated – so biological amines are drawn as RNH₃⁺ and amino acids as zwitterions.
- Weak bases such as pyrimidine (p$K_a$ 1.3) are essentially all neutral; histidine's imidazole (p$K_a$ ≈ 6) is only a few % protonated.

<!-- oc-more -->
Using the Henderson–Hasselbalch equation, an amine with a conjugate acid pKa of 10 at body pH (about 7.3) is almost entirely protonated, as R–NH₃⁺. So amines in the body, including amino acids and many drugs, exist mainly as their ammonium ions.

This affects how drugs are absorbed and how they bind to their targets. Amine drugs are often sold as hydrochloride salts because the ionic form is more water-soluble.

> [!why] Why it matters
> Drug absorption and enzyme mechanisms depend on whether an amine is charged at body pH.

## Making amines I: substitution and reduction (24.6)
- **Reduction**: nitriles (RC≡N → RCH₂NH₂, one carbon added if you started from RX + CN⁻) and amides (RCONR'₂ → RCH₂NR'₂) with LiAlH₄; nitroarenes → arylamines with H₂/Pt, Fe or Sn/HCl, or SnCl₂.
- **SN2 alkylation** of NH₃ or an amine by RX works, but the product amine is still nucleophilic, so you get mixtures (1°, 2°, 3° and R₄N⁺). Use excess NH₃.
- Cleaner 1° amines: [[24 Definitions#Azide synthesis|azide synthesis]] (NaN₃, then LiAlH₄) or the [[24 Definitions#Gabriel amine synthesis|Gabriel amine synthesis]] (potassium phthalimide – an [[24 Definitions#Imide|imide]] anion – then NaOH(aq)). Both are SN2 and need primary (or secondary) halides.
- [[24 Definitions#Reductive amination|Reductive amination]]: aldehyde/ketone + NH₃ / RNH₂ / R₂NH + NaBH₄ (or NaBH(OAc)₃, H₂/Ni). The amine adds to C=O → [[24 Definitions#Carbinolamine|carbinolamine]] → imine/iminium → reduced. Cells do the same with NADH (proline synthesis).

![[mol-15105834ae.svg|301]]
*amphetamine – from phenylpropan-2-one + NH3 + H2/Ni*

<!-- oc-more -->
Ammonia and amines react with haloalkanes by SN2, but this tends to give mixtures, because the amine product is also a nucleophile and reacts again. Better methods avoid this. The Gabriel synthesis uses the phthalimide ion to make only primary amines.

Reduction is also useful. Nitriles and amides are reduced to amines by LiAlH₄, nitroarenes are reduced to arylamines by tin and HCl or by H₂ with a catalyst, and reductive amination combines a ketone and an amine with a reducing agent to make a new amine.

> [!why] Why it matters
> Reductive amination is the most versatile lab route to 1°, 2° and 3° amines – and the strategy is just "cut a C–N bond and put a C=O there".

## Making amines II: Hofmann and Curtius rearrangements (24.6)
- [[24 Definitions#Hofmann rearrangement|Hofmann rearrangement]]: RCONH₂ + Br₂ + NaOH → RNH₂ + CO₂. N-bromination, then R migrates from C to N as Br⁻ leaves, giving an [[24 Definitions#Isocyanate|isocyanate]] R–N=C=O; water adds to give a [[24 Definitions#Carbamic acid|carbamic acid]], which loses CO₂.
- [[24 Definitions#Curtius rearrangement|Curtius rearrangement]]: RCOCl + NaN₃ → [[24 Definitions#Acyl azide|acyl azide]] RCON₃; heat → R–N=C=O + N₂; then H₂O → RNH₂ + CO₂.
- Both lose **one carbon** and the migrating group keeps its stereochemistry. To plan: swap the target's –NH₂ for –CO₂H.

<!-- oc-more -->
The Hofmann and Curtius rearrangements turn a carboxylic acid derivative into an amine with one carbon fewer. In the Hofmann rearrangement, an amide reacts with Br₂ and NaOH; in the Curtius rearrangement, an acyl azide is heated.

In both, an alkyl group moves from the carbonyl carbon to the nitrogen, forming an isocyanate, which water then converts into the amine and CO₂. These are useful when you need to remove a carbon while installing an NH₂ group.

> [!why] Why it matters
> These are the standard ways to make an amine on a tertiary carbon or directly on a ring – positions SN2 cannot reach.

## Reactions of amines: acylation and Hofmann elimination (24.7)
- Alkylation (SN2 with RX) – messy for 1°/2°, clean for 3° → quaternary salts.
- Acylation with acid chlorides or anhydrides gives amides (stops at one acyl group because the amide N is no longer nucleophilic).
- [[24 Definitions#Hofmann elimination reaction|Hofmann elimination]]: [[24 Definitions#Exhaustive methylation|exhaustive methylation]] with excess CH₃I turns –NH₂ into –N(CH₃)₃⁺ (a good leaving group); Ag₂O/H₂O swaps I⁻ for OH⁻; heating causes E2.
- Unlike most E2 reactions it gives the **less substituted (Hofmann) alkene**, because the bulky leaving group makes the base take the most accessible H. Pentan-2-amine → pent-1-ene.
- Biology uses protonated amines as leaving groups (adenylosuccinate → fumarate + AMP).

<!-- oc-more -->
Amines act as nucleophiles. They react with acid chlorides and anhydrides to form amides, which is how many drugs and the amide links in nylon are made. They also react with haloalkanes and with aldehydes and ketones.

In the Hofmann elimination, an amine is converted to a quaternary ammonium salt (by excess iodomethane) and then heated with a base. It eliminates to form an alkene, but gives the less substituted alkene (non-Zaitsev), because the bulky leaving group makes the base remove the most accessible hydrogen.

> [!why] Why it matters
> Hofmann elimination was historically used to work out alkaloid structures – counting how many eliminations remove the N tells you about rings.

## Reactions of arylamines: substitution and diazonium salts (24.8)
- –NH₂ is strongly activating and o,p-directing: aniline + Br₂(aq) gives 2,4,6-tribromoaniline at once. Friedel–Crafts fails (NH₂ complexes AlCl₃).
- Fix: protect as the acetamide (CH₃CONH–), do the substitution, then hydrolyse. This is how sulfa drugs are made.
- [[24 Definitions#Diazotization|Diazotization]]: ArNH₂ + NaNO₂/H₂SO₄ at 0–5 °C → [[24 Definitions#Arenediazonium salt|arenediazonium salt]] ArN₂⁺ (via the [[24 Definitions#Nitrosonium ion|nitrosonium ion]] NO⁺).
- The [[24 Definitions#Diazonio group|diazonio group]] can be replaced: CuCl/CuBr/CuCN ([[24 Definitions#Sandmeyer reaction|Sandmeyer reaction]], via aryl radicals), NaI → ArI, Cu₂O/Cu(NO₃)₂/H₂O → ArOH, H₃PO₂ → ArH.
- [[24 Definitions#Diazonium coupling reaction|Diazonium coupling]] with phenols or arylamines (para position) gives coloured [[24 Definitions#Azo compounds|azo compounds]] (dyes).

![[mol-3ebb8a8d5d.svg|411]]
*p-(dimethylamino)azobenzene – yellow azo dye*

<!-- oc-more -->
The NH₂ group strongly activates a benzene ring, so phenylamine reacts with bromine water instantly to give 2,4,6-tribromophenylamine. To control this, the NH₂ is often turned into an amide first, which is less activating.

Arylamines react with nitrous acid (NaNO₂ + HCl) below 5 °C to form diazonium salts, ArN₂⁺. These are very useful: the N₂ group can be replaced by Cl, Br, CN, OH or H, and diazonium ions couple with phenols to form brightly coloured azo dyes.

> [!why] Why it matters
> Nitration → reduction → diazotization → replacement lets you put almost any group anywhere on a benzene ring, beating normal directing effects.

## Heterocyclic amines (24.9)
- Saturated rings (pyrrolidine, piperidine) behave like ordinary amines.
- [[24 Definitions#Pyrrole|Pyrrole]]: the N lone pair is part of the aromatic sextet → not basic, but the ring carbons are very electron-rich → fast electrophilic substitution at C2 (three resonance forms for the cation).
- [[24 Definitions#Pyridine|Pyridine]]: lone pair in an sp² orbital in the ring plane, not used in the sextet → weakly basic (p$K_a$ 5.25; sp² has more s character than sp³). The electronegative N makes the ring electron-poor → EAS is slow and goes to C3.
- [[24 Definitions#Imidazole|Imidazole]] (one basic, one non-basic N), [[24 Definitions#Pyrimidine|pyrimidine]] (p$K_a$ 1.3), thiazole, quinoline, [[24 Definitions#Indole|indole]] (attack at C3) and purine follow the same "pyrrole-like vs pyridine-like N" logic.

![[mol-84864b89f6.svg|220]]
*pyrrole – lone pair in the π sextet, non-basic*

<!-- oc-more -->
Many important molecules contain nitrogen in a ring. Pyrrole and pyridine are aromatic, but behave differently: pyrrole's lone pair is part of the aromatic sextet, so it is not basic; pyridine's lone pair is not part of it, so pyridine is a moderate base.

Fused heterocycles such as indole, quinoline and purine appear in amino acids (tryptophan), DNA bases (adenine and guanine) and many drugs. Recognising these ring systems helps when you meet complex natural molecules.

> [!why] Why it matters
> Deciding whether each N's lone pair is in the π system or in the ring plane predicts basicity in DNA bases, histidine and countless drugs.

## Spectroscopy of amines (24.10)
- IR: N–H stretch 3300–3500 cm⁻¹, sharper and weaker than O–H. **Primary: two bands** (~3350 and 3450); **secondary: one band**; tertiary: none.
- ¹H NMR: N–H is broad, variable and disappears with D₂O; H on C next to N ≈ 2.3–3.0 ppm; N–CH₃ is a sharp singlet at 2.2–2.6 ppm.
- ¹³C NMR: C bonded to N ≈ 20 ppm downfield of an alkane carbon (30–65 ppm).
- Mass spec: the [[24 Definitions#Nitrogen rule|nitrogen rule]] (odd M = odd number of N) and [[24 Definitions#α Cleavage (amines)|α cleavage]] giving iminium ions.

<!-- oc-more -->
In IR, primary amines show two N–H stretches at about 3350 and 3450 cm⁻¹, secondary amines show one, and tertiary amines show none. In ¹H NMR, protons on carbons next to N appear at δ 2.2–2.9, and the N–H proton gives a broad signal that disappears with D₂O.

In mass spectrometry, the nitrogen rule helps: a molecule with an odd number of nitrogens has an odd molecular mass. Amines also fragment by α-cleavage, breaking the C–C bond next to the nitrogen.

> [!why] Why it matters
> Counting N–H bands in the IR is the quickest way to tell a 1°, 2° or 3° amine apart.

## Chemistry Matters: ionic liquids
- [[24 Definitions#Ionic liquid|Ionic liquids]] are salts that melt below ~100 °C, often near room temperature, e.g. 1-butyl-3-methylimidazolium hexafluorophosphate, [bmim][PF₆].
- Bulky, unsymmetrical ions pack badly, so lattice energy is low.
- Non-volatile, non-flammable, thermally stable and reusable – good "green" solvents (pravadoline synthesis, PetroChina alkylation catalyst).

> [!why] Why it matters
> Replacing volatile organic solvents is one of the main goals of green chemistry.

## Common mistakes

> [!mistake] Classifying amines like alcohols
> Calling (CH₃)₃CNH₂ a tertiary amine. → Count the carbons on **nitrogen**: one, so it is primary. Trimethylamine (CH₃)₃N is tertiary.

> [!mistake] Using Ka of the ammonium ion backwards
> Thinking a larger p$K_a$ means a weaker base. → A large p$K_a$ for RNH₃⁺ means the ion holds its proton tightly, so the amine is a **stronger** base.

> [!mistake] Treating amides as bases
> Saying ethanamide is protonated like ethylamine. → The amide N lone pair is delocalised onto O; amides are essentially neutral (and protonate on O if at all).

> [!mistake] Forgetting over-alkylation
> Writing RBr + NH₃ → RNH₂ as a clean route. → The product amine reacts again; use excess NH₃, or better azide, Gabriel or reductive amination.

> [!mistake] Wrong carbon count in Hofmann/Curtius
> Expecting pentanamide to give pentylamine with Br₂/NaOH. → It gives **butylamine** (one carbon lost as CO₂). LiAlH₄ reduction keeps all five carbons.

> [!mistake] Zaitsev in a Hofmann elimination
> Predicting the more substituted alkene. → The bulky –N(CH₃)₃⁺ group gives the **less** substituted alkene as the major product.

> [!mistake] Warm diazotization
> Forgetting the temperature. → Make diazonium salts at 0–5 °C; warming gives the phenol and N₂. Only **primary arylamines** give stable diazonium salts.

> [!mistake] Friedel–Crafts on aniline
> Adding CH₃COCl/AlCl₃ to aniline. → The –NH₂ complexes the Lewis acid (and is acylated on N); protect as the acetanilide first.

> [!mistake] Pyrrole is basic because it is an amine
> → Pyrrole's lone pair is part of the aromatic sextet; protonating N would destroy aromaticity. Pyridine's lone pair is in the ring plane and is available.

## Links to related chapters
- [[11 Simple Notes|11 · Reactions of Alkyl Halides]]: SN2 alkylations of amines, azide and phthalimide; E2 and Zaitsev vs Hofmann regiochemistry.
- [[15 Simple Notes|15 · Benzene and Aromaticity]]: why pyrrole and pyridine are aromatic and where their lone pairs sit.
- [[16 Simple Notes|16 · Electrophilic Aromatic Substitution]]: –NH₂ as an activator; nitration then reduction to make arylamines.
- [[19 Simple Notes|19 · Aldehydes and Ketones]]: imine formation – the first half of reductive amination.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: amide formation, amide/nitrile reduction with LiAlH₄, imide hydrolysis.
- [[26 Simple Notes|26 · Amino Acids, Peptides and Proteins]]: amino acids as zwitterions at physiological pH; histidine's imidazole.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 24})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 24, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
