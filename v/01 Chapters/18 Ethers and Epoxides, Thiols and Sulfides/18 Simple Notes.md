---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "simple"
tags: ["oc/ch18", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] **Simple** [[18 Mechanisms|Mechanisms]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Simple Notes|◀ 17]] [[19 Simple Notes|19 ▶]]

# 18 · Ethers and Epoxides; Thiols and Sulfides (simple)

> [!lede]
> Notes for chapter 18: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 18, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 18})
```

> [!oneline] In one sentence
> Ethers (R–O–R′) are unreactive solvents that are made by SN2 (Williamson) or alkoxymercuration and are only cleaved by HBr/HI, except for strained three-membered epoxides, which are opened easily by acids and nucleophiles; thiols and sulfides are their sulfur versions, more acidic, more nucleophilic and easily oxidised.

## Names and properties of ethers (18.1)
An [[18 Definitions#Ether|ether]] has two carbon groups on one oxygen, R–O–R′.

- Simple ethers: name the two groups, then "ether" (diethyl ether, ethyl methyl ether). IUPAC: treat the smaller part as an [[18 Definitions#Alkoxy group|alkoxy]] substituent – CH₃CH₂OCH₂CH₃ is ethoxyethane, CH₃OC₆H₅ (anisole) is methoxybenzene.
- Shape: like water – oxygen is sp³, C–O–C angle about 112°, two lone pairs.
- Ethers are slightly polar but have **no O–H**, so they cannot hydrogen-bond to each other. Boiling points are close to alkanes of similar mass and far below alcohols. They can accept H-bonds from water, so small ethers are a little soluble.
- On standing in air, ethers such as diisopropyl ether and THF (oxolane) slowly form explosive [[18 Definitions#Peroxide|peroxides]] (O–O compounds).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/0df3bfd023.sdf", "svg": "07 Molecules/_svg/0df3bfd023.svg", "name": "ethoxyethane (diethyl ether)", "role": "", "dashed": [], "note": "07 Molecules/ethoxyethane (diethyl ether)"}], "h": 230})
```


<!-- oc-more -->
An ether has an oxygen bonded to two carbon groups, R–O–R′. Simple ethers are named by listing the two groups then "ether" (diethyl ether), or systematically as alkoxyalkanes (ethoxyethane). The C–O–C angle is about 112°, so ethers are slightly polar.

Ethers cannot hydrogen bond to each other, so they boil much lower than alcohols of similar mass. They are fairly unreactive, which makes them excellent solvents. Diethyl ether and THF are used for Grignard reactions because their lone pairs stabilise the magnesium.

> [!why] Why it matters
> Unreactive, polar-enough ethers (diethyl ether, THF) are the standard solvents for Grignard and hydride reactions.

## Making ethers (18.2)
**Acid dehydration** – heat a primary alcohol with conc. H₂SO₄: one protonated alcohol is attacked by another (SN2). Only good for symmetrical ethers from 1° alcohols; 2°/3° alcohols just give alkenes (E1).

**[[18 Definitions#Williamson ether synthesis|Williamson ether synthesis]]** – the general method:
- make an alkoxide: ROH + NaH → RO⁻Na⁺ + H₂
- SN2 on a methyl or primary halide/tosylate: RO⁻ + R′CH₂X → ROCH₂R′ + X⁻
- Put the **hindered** group on the alkoxide and the **unhindered** group on the halide. (CH₃)₃CO⁻ + CH₃I gives tert-butyl methyl ether; CH₃O⁻ + (CH₃)₃CCl gives only 2-methylpropene (E2).
- Ag₂O variant: the free alcohol reacts directly (used to methylate sugars).

**[[18 Definitions#Alkoxymercuration|Alkoxymercuration]]** – alkene + ROH + (CF₃CO₂)₂Hg, then NaBH₄: Markovnikov addition of R–O and H, no rearrangement. Good when one side of the ether is secondary or tertiary.

![[mol-88564bde5e.svg|229]]
*2-methoxy-2-methylpropane, made from (CH₃)₃CO⁻ + CH₃I*

<!-- oc-more -->
The Williamson ether synthesis is the most common route. An alcohol is turned into an alkoxide ion (using NaH), which then attacks a primary haloalkane in an SN2 reaction. Because it is SN2, the haloalkane should be primary or methyl; otherwise elimination takes over.

For an unsymmetrical ether, plan which half should be the alkoxide and which the haloalkane, so the SN2 step happens at a primary carbon.

> [!why] Why it matters
> Choosing the right disconnection (which side is the nucleophile) is a classic exam synthesis skill.

## Cleaving ethers with acid (18.3)
Ethers ignore bases, dilute acids, halogens and most nucleophiles. Their one general reaction is [[18 Definitions#Acidic cleavage|cleavage]] by strong **HBr or HI** (HCl is too weak a nucleophile).

- Step 1 always: protonate the oxygen, making a neutral alcohol the leaving group.
- **1° and 2° groups → SN2**: X⁻ attacks the less hindered carbon. CH₃CH₂–O–CH(CH₃)₂ + HI → CH₃CH₂I + propan-2-ol.
- **3°, benzylic or allylic groups → SN1 or E1** (stable carbocation). tert-Butyl ethers fall apart even with CF₃CO₂H at 0 °C, giving 2-methylpropene.
- **Aryl–O is never broken**: PhOR + HBr → PhOH + RBr.

<!-- oc-more -->
Ethers are unreactive towards most reagents, but strong acids such as HBr and HI break them. The oxygen is protonated, making a good leaving group, and the halide ion then attacks.

If the ether has primary or secondary groups, the halide attacks the less hindered carbon by SN2. If one group is tertiary, the reaction goes by SN1 or E1 instead, giving a tertiary halide or an alkene.

> [!why] Why it matters
> It tells you which half becomes the alcohol and which the halide – a favourite "predict the products" question – and why tert-butyl ethers are useful protecting groups.

## Epoxides (18.4)
An [[18 Definitions#Epoxide|epoxide]] (oxirane) is a three-membered cyclic ether. Large [[18 Definitions#Ring strain|ring strain]] (60° angles) makes it far more reactive than other ethers. Ethylene oxide (oxirane) is made industrially from ethene + O₂ over silver at about 300 °C.

Two lab methods:
- **Peroxyacid** (mCPBA) – one concerted step, syn: cis-alkene → cis-epoxide, trans → trans.
- **[[18 Definitions#Halohydrin|Halohydrin]] + base** – the alkoxide displaces the neighbouring halide ([[18 Definitions#Intramolecular Williamson synthesis|intramolecular Williamson]]). O⁻ and X must be anti (trans).

![[mol-e70125fd09.svg|220]]
*cis-2,3-dimethyloxirane from cis-but-2-ene*

<!-- oc-more -->
Epoxides are three-membered rings containing an oxygen. They are made by treating an alkene with a peroxyacid such as mCPBA, or by closing a halohydrin with base in an intramolecular Williamson reaction.

The three-membered ring is very strained (about 110 kJ mol⁻¹). That strain makes epoxides much more reactive than ordinary ethers, and their ring-opening reactions are very useful in synthesis.

> [!why] Why it matters
> Epoxides are spring-loaded: they let you add two groups across a C=C with control of both position and stereochemistry.

## Opening epoxides (18.5)
**With acid** (H₃O⁺, HX), the protonated epoxide is attacked from the back, so the two new groups are **trans** (a trans-1,2-diol or [[18 Definitions#Vicinal glycol|vicinal glycol]], or a trans-halohydrin).
- Regiochemistry: 1°/2° carbons → attack at the **less** substituted carbon (SN2-like); a **3°** carbon → attack **there** (SN1-like, it carries most δ+).
- The transition state is a hybrid: SN2 geometry, SN1 charge.

**With bases/nucleophiles** (HO⁻, RO⁻, RNH₂, RMgX) – plain SN2 at the **less hindered** carbon, then protonation.
- Grignard + oxirane → primary alcohol with two more carbons (BuMgBr → hexan-1-ol).
- Amine + epoxide is how β-blockers such as metoprolol are made.

<!-- oc-more -->
Epoxides open with both acids and bases. Under acidic conditions, the oxygen is protonated first, and the nucleophile attacks the more substituted carbon, because that carbon carries more positive charge. Aqueous acid gives a trans-1,2-diol.

Under basic conditions, a strong nucleophile such as OH⁻, RO⁻ or a Grignard reagent attacks directly by SN2, at the less hindered carbon. In both cases the nucleophile comes in from the opposite side to the oxygen, so the two new groups end up trans.

> [!why] Why it matters
> The acid-versus-base switch in regiochemistry is one of the most tested ideas in this chapter.

## Crown ethers (18.6)
[[18 Definitions#Crown ethers|Crown ethers]] are large-ring polyethers named x-crown-y (x ring atoms, y oxygens).

- The oxygens line a cavity that grips a cation of the right size: 18-crown-6 binds K⁺, 15-crown-5 Na⁺, 12-crown-4 Li⁺.
- They drag salts into non-polar solvents (KMnO₄ in toluene) and leave the anion "naked", so it reacts much faster in SN2 – like a polar aprotic solvent. This makes them [[18 Definitions#Phase-transfer catalyst|phase-transfer catalysts]].
- Natural [[18 Definitions#Ionophore|ionophores]] such as valinomycin carry K⁺ across membranes.

<!-- oc-more -->
Crown ethers are large rings with several oxygen atoms, such as 18-crown-6. The oxygens point their lone pairs into the centre of the ring, creating a cavity that holds a metal cation of the right size, such as K⁺.

By wrapping up the cation, a crown ether can carry an ionic compound such as KMnO₄ into a non-polar solvent like benzene. The anion is left "naked" and becomes much more reactive.

> [!why] Why it matters
> Shows how size-matching and ion–dipole attraction control solubility and reactivity.

## Thiols and sulfides (18.7)
A [[18 Definitions#Thiol|thiol]] (R–SH, [[18 Definitions#Mercapto group|mercapto group]]) is the sulfur version of an alcohol; a [[18 Definitions#Sulfide|sulfide]] (R–S–R′) is the sulfur version of an ether.

- Thiols smell terrible (skunks, gas leak odorant), hardly hydrogen-bond, and are more acidic (CH₃SH pKa 10.3) than alcohols (about 16), giving [[18 Definitions#Thiolate ion|thiolate ions]] RS⁻.
- Make thiols: RX + HS⁻ (excess) or, better, RX + thiourea then NaOH(aq).
- Thiols ⇌ [[18 Definitions#Disulfides (RSSR′)|disulfides]]: oxidise with Br₂/I₂, reduce with Zn/H⁺. Disulfide bridges hold proteins in shape; glutathione protects cells this way.
- Make sulfides: RS⁻ + R′X (SN2, like Williamson).
- Sulfur is bigger and more polarisable, so sulfides are good nucleophiles: R₂S + R′X → [[18 Definitions#Sulfonium ions|sulfonium ions]] R₂R′S⁺, which are methyl donors (SAM).
- Sulfides oxidise easily: H₂O₂ → [[18 Definitions#Sulfoxide|sulfoxide]] (R₂S=O, e.g. DMSO); peroxyacid → [[18 Definitions#Sulfone|sulfone]] (R₂SO₂).

![[mol-a65ba7b412.svg|220]]
*dimethyl sulfoxide (DMSO)*

<!-- oc-more -->
Thiols (R–SH) and sulfides (R–S–R′) are the sulfur versions of alcohols and ethers. Thiols famously have strong, unpleasant smells; they are added to natural gas so that leaks can be detected. Thiols are more acidic than alcohols, and their anions (thiolates, RS⁻) are excellent nucleophiles.

Thiols are easily oxidised to disulfides (R–S–S–R), and this is easily reversed. In proteins, disulfide bridges between cysteine residues help hold the folded shape together.

> [!why] Why it matters
> Cysteine thiols, disulfide bridges and SAM methylations are everywhere in biochemistry.

## Spectroscopy of ethers (18.8)
- **IR**: C–O stretch at 1050–1150 cm⁻¹ – but many other bands are there too, so IR alone cannot prove an ether. The key is what is **absent**: no broad O–H (3200–3550) and no C=O (about 1700). Aryl alkyl ethers show two bands, about 1050 and 1250 cm⁻¹.
- **¹H NMR**: H on C next to O at δ 3.4–4.5. Epoxide H at δ 2.5–3.5.
- **¹³C NMR**: C–O carbons at δ 50–80.

<!-- oc-more -->
Ethers show a C–O stretch in the IR at 1050–1150 cm⁻¹, but no O–H stretch, which separates them from alcohols. In ¹H NMR, hydrogens on carbons next to the oxygen are deshielded and appear at δ 3.4–4.5.

In ¹³C NMR, carbons bonded to oxygen appear at 50–80 ppm. Epoxide protons are a little further upfield, at δ 2.5–3.5, because of the ring strain.

> [!why] Why it matters
> "No O–H, no C=O, but a C–O band and H at δ 3.4" is the standard ether fingerprint in unknown-structure questions.

## Epoxy resins (Chemistry Matters)
- Bisphenol A (as its anion) reacts with epichlorohydrin at both ends: once by SN2 on the C–Cl and once by opening the epoxide. This builds a prepolymer with epoxide groups at the ends and OH groups along the chain.
- A curing agent (a tertiary amine) makes chain OH groups open the end epoxides of other chains. This cross-links the chains into a hard 3-D network (adhesives, aircraft, kayaks).

> [!why] Why it matters
> Industrial step-growth polymer chemistry built entirely from this chapter's SN2 reactions.

## Preview of carbonyl chemistry
The C=O group is planar and sp², with a δ+ carbon (electrophile) and a δ− oxygen. Nearly all its reactions are one of four kinds:
1. **[[18 Definitions#Nucleophilic addition reaction|Nucleophilic addition]]** (aldehydes and ketones): Nu⁻ adds to C and gives a tetrahedral alkoxide. This is then protonated (an alcohol) or loses water (an imine with RNH₂).
2. **[[18 Definitions#Nucleophilic acyl substitution reaction|Nucleophilic acyl substitution]]** (acid derivatives): addition, then the leaving group (Cl, OR, NR₂…) is expelled.
3. **[[18 Definitions#Alpha-substitution reaction|Alpha substitution]]**: an α-H is replaced via an enol or [[18 Definitions#Enolate ion|enolate]].
4. **[[18 Definitions#Carbonyl condensation reaction|Carbonyl condensation]]**: the enolate of one carbonyl compound adds to another (aldol).

<!-- oc-more -->
The next several chapters are all about the carbonyl group, C=O. It is the most important functional group in organic and biological chemistry. The C=O is polar: the carbon is δ+ and electrophilic, the oxygen δ− and weakly basic.

Carbonyl compounds react in four general ways: nucleophilic addition (aldehydes and ketones), nucleophilic acyl substitution (acids and their derivatives), substitution at the α-carbon (via enols and enolates) and carbonyl condensation (enolates attacking another C=O). Keeping these four patterns in mind makes the next chapters much easier.

> [!why] Why it matters
> These four patterns organise all of Chapters 19–23.

## Common mistakes

> [!mistake] Williamson with the wrong partner
> Using a tertiary halide with an alkoxide → only alkene (E2). Fix: put the tertiary/hindered group on the oxygen (alkoxide) and use CH₃X or a 1° halide.

> [!mistake] Aryl halides in a Williamson
> PhBr + RO⁻ does not give PhOR – no SN2 at an sp² carbon. Fix: use PhO⁻ (phenoxide) + RX.

> [!mistake] Cleaving the wrong bond with HI
> Putting the iodine on the more hindered carbon of a 1°/2° ether. Fix: SN2 → I goes on the less hindered carbon; with a 3° group the 3° carbon gets X (SN1); Ar–O never breaks (gives phenol).

> [!mistake] Using HCl to cleave an ether
> Cl⁻ is too poor a nucleophile in water. Fix: use HBr or HI (or BBr₃).

> [!mistake] Same regiochemistry for acid and base opening
> Base/nucleophile (SN2) always attacks the less hindered carbon. Acid with a tertiary carbon attacks the more substituted carbon. Fix: check the conditions first, then the substitution pattern.

> [!mistake] Forgetting stereochemistry in epoxide opening
> Writing a cis-diol from epoxide + H₃O⁺. Fix: back-side attack → trans (anti) product; the cis-diol comes from OsO₄.

> [!mistake] Thinking ethers hydrogen-bond like alcohols
> Ethers have no O–H. Fix: they only accept H-bonds (from water), so their boiling points are close to alkanes.

> [!mistake] Thiols hydrogen-bond and are less acidic than alcohols
> Both wrong. Fix: S is not electronegative enough for strong H-bonds, and RS⁻ is stabilised by the large S atom, so thiols (pKa ≈ 10) are about 10⁵–10⁶ times more acidic than alcohols.

> [!mistake] Calling the sulfoxide → sulfone step a reduction
> Adding O to S is oxidation. Fix: sulfide → sulfoxide (H₂O₂) → sulfone (RCO₃H); thiol → disulfide is also oxidation (H atoms lost).

## Links to related chapters
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: epoxidation, halohydrins and oxymercuration, which alkoxymercuration copies.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: SN1/SN2/E2 rules behind the Williamson synthesis, ether cleavage and epoxide opening.
- [[13 Simple Notes|13 · Structure Determination: Nuclear Magnetic Resonance Spectroscopy]]: δ 3.4–4.5 for H–C–O and diastereotopic epoxide protons.
- [[17 Simple Notes|17 · Alcohols and Phenols]]: alkoxide formation, Grignard reagents and dehydration.
- [[19 Simple Notes|19 · Aldehydes and Ketones: Nucleophilic Addition Reactions]]: the first carbonyl chapter previewed here.
- [[26 Simple Notes|26 · Biomolecules: Amino Acids, Peptides, and Proteins]]: disulfide bridges and tert-butyl protecting groups.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T4.6 Bond lengths and bond energies]] · [[T2.1 Atomic masses, sizes and abundances]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 18})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 18, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
