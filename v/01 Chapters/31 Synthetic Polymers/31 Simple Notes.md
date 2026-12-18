---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 31
page: "simple"
tags: ["oc/ch31", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 31"]]})
```

> [!tabs]
> [[31 Source Notes|Source]] **Simple** [[31 Mechanisms|Mechanisms]] [[31 Flashcards|Flashcards]] [[31 Practice Questions|Questions]] [[31 Exam Paper|Paper]] [[31 Definitions|Defs]] [[31 Equations|Eqns]] [[30 Simple Notes|◀ 30]]

# 31 · Synthetic Polymers (simple)

> [!lede]
> Notes for chapter 31: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 31, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 31, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 31})
```

> [!oneline] In one sentence
> Synthetic polymers are giant molecules made either by chain-growth (an initiator – radical, cation, anion or a Ziegler–Natta/metathesis metal catalyst – adds monomer after monomer to a reactive chain end) or by step-growth (difunctional monomers link up bond by bond, as in nylons, polyesters, polycarbonates and polyurethanes), and their properties depend on chain length, tacticity, crystallinity and cross-linking.

## What a polymer is
- A [[31 Definitions#Polymer|polymer]] is a very large molecule made by joining many small [[31 Definitions#Monomer|monomers]].
- We draw only the [[31 Definitions#Repeating unit|repeating unit]] in brackets with a subscript *n*: poly(phenylethene) (polystyrene) is –[CH₂–CH(C₆H₅)]ₙ–.
- Polymers are everywhere: coffee cups, car parts, clothing, bike helmets (a polycarbonate shell over polystyrene foam), heart valves and dissolving stitches.
- Two big families, named by **how** they are made:
  - **chain-growth** (addition) – monomer adds to an active chain end;
  - **step-growth** (usually condensation) – any two molecules with the right groups can react.

![[mol-0d8912cc96.svg|265]]
*styrene (phenylethene), the monomer of polystyrene*

<!-- oc-more -->
A polymer is a very large molecule made from many small repeating units (monomers) joined together. Natural polymers include proteins, DNA, starch, cellulose and rubber. Synthetic polymers, or plastics, include poly(ethene), PVC, nylon and polyester.

Polymers are grouped by how they are made: chain-growth polymers (monomers add one at a time to a growing chain end) and step-growth polymers (any two molecules with the right groups can join, with loss of a small molecule).

> [!why] Why it matters
> Being able to go from a polymer's repeat unit back to its monomer(s), and say which family it belongs to, is the core exam skill of this topic.

## Chain-growth polymers (31.1)
A [[31 Definitions#Chain-growth polymer|chain-growth polymer]] forms when an [[31 Definitions#Initiator|initiator]] adds to the C=C of a [[31 Definitions#Vinyl monomer|vinyl monomer]], making a reactive intermediate that adds to the next monomer, and so on.

- **Radical** – works with almost any vinyl monomer. Benzoyl peroxide splits on heating → PhCO₂• → Ph• + CO₂; Ph• adds to ethene, and the chain radical keeps adding. Back-biting (H-transfer within the chain) gives the branches of LDPE.
- **[[31 Definitions#Cationic polymerisation|Cationic]]** – only for monomers with **electron-donating groups** (alkyl, aryl, –OR) that stabilise the carbocation. 2-Methylpropene + BF₃/H₂O at −80 °C → polyisobutylene (inner tubes). (The book misprints the monomer as "propene".)
- **[[31 Definitions#Anionic polymerisation|Anionic]]** – for monomers with **electron-withdrawing groups** (–CN, –CO₂CH₃, –C₆H₅). The chain-carrying step is a conjugate (Michael-type) addition. Styrene + butyllithium → polystyrene; the benzylic carbanion is stabilised by the ring.
- **Super glue** is methyl 2-cyanoacrylate: two EWGs on one carbon make the anion so stable that traces of water or base on a surface (or skin!) start the polymerisation.

<!-- oc-more -->
In chain-growth polymerisation, an initiator creates a reactive chain end (a radical, cation or anion), which adds monomers one after another. Alkenes polymerise this way: ethene gives poly(ethene), chloroethene gives PVC, and phenylethene gives polystyrene.

Radical polymerisation works for most alkenes. Alkenes with electron-donating groups, such as 2-methylpropene, prefer cationic polymerisation, while those with electron-withdrawing groups, such as propenenitrile, prefer anionic polymerisation.

> [!why] Why it matters
> Matching the initiator to the substituent (EDG → cation, EWG → anion, anything → radical) is a classic "explain" question.

## Stereochemistry: Ziegler–Natta catalysts (31.2)
- Polymerising CH₂=CHR creates a chirality centre at every other carbon. Draw the chain as a zigzag:
  - [[31 Definitions#Isotactic|isotactic]] – all R groups on the same side;
  - [[31 Definitions#Syndiotactic|syndiotactic]] – R groups alternate regularly;
  - [[31 Definitions#Atactic|atactic]] – random.
- A [[31 Definitions#Ziegler–Natta catalyst|Ziegler–Natta catalyst]] (e.g. Al(CH₂CH₃)₃ + TiCl₄) makes an alkyl-titanium species with a vacant site. Alkene coordinates to Ti and **inserts into the Ti–C bond**; a new vacant site appears and the cycle repeats.
- Two advantages: **linear** chains (no branching) and **stereocontrol** (iso-, syndio- or atactic polypropene on demand).
- Linear Ziegler–Natta polyethylene = [[31 Definitions#High-density polyethylene (HDPE)|HDPE]] (4000–7000 units, Mr 100 000–200 000): stronger and more heat-resistant than branched radical [[31 Definitions#Low-density polyethylene (LDPE)|LDPE]]. UHMW polyethylene (> 100 000 units) is used in bulletproof vests.

<!-- oc-more -->
When a monomer like propene polymerises, each new chain carbon is a chiral centre. If the methyl groups are all on the same side (isotactic) or alternate regularly (syndiotactic), the chains pack well and the polymer is strong and crystalline. If they are random (atactic), the polymer is soft and amorphous.

Ziegler–Natta catalysts, made from titanium and aluminium compounds, control this. They produce isotactic poly(propene) and high-density poly(ethene) with very little branching, which are much more useful than the radical versions.

> [!why] Why it matters
> Tacticity controls how well chains pack, so it controls crystallinity, melting point and strength – the same polymer formula can be a sticky gum (atactic PP) or a tough plastic (isotactic PP).

## Copolymers (31.3)
- [[31 Definitions#Homopolymers|Homopolymers]] have one kind of repeat unit; [[31 Definitions#Copolymers|copolymers]] are made from two or more monomers – e.g. Saran (chloroethene + 1,1-dichloroethene), butyl rubber (2-methylpropene + isoprene), ABS (acrylonitrile + buta-1,3-diene + styrene).
- Arrangements of A and B in the chain:
  - [[31 Definitions#Random copolymer|random]] –A–B–B–A–B–A–A–;
  - [[31 Definitions#Alternating copolymer|alternating]] –A–B–A–B–;
  - [[31 Definitions#Block copolymers|block]] –AAAA–BBBB– (grow A, then add excess B to the still-living chains);
  - [[31 Definitions#Graft copolymers|graft]] – branches of poly-B on a poly-A backbone (γ-irradiation makes radical sites on the A chain that start B chains).

<!-- oc-more -->
Copolymers are made from two or more different monomers. They can be arranged randomly, alternating, in blocks, or with chains of one grafted onto a backbone of the other.

Mixing monomers lets chemists combine properties. For example, Saran wrap is a copolymer of vinylidene chloride and vinyl chloride, and ABS plastic (used in LEGO bricks) combines acrylonitrile, butadiene and styrene for strength and toughness.

> [!why] Why it matters
> Copolymers let chemists blend properties – rigidity from one monomer, toughness or rubberiness from another – without inventing new chemistry.

## Step-growth polymers (31.4)
A [[31 Definitions#Step-growth polymer|step-growth polymer]] forms bond by bond, each bond made independently, usually between two difunctional monomers.

- **Nylon 6,6** – hexanedioic (adipic) acid + hexane-1,6-diamine → polyamide + water.
- **Nylon 6** – one monomer, caprolactam; a little water opens some rings to 6-aminohexanoic acid, whose –NH₂ then opens more rings.
- **[[31 Definitions#Polycarbonates|Polycarbonates]]** – C=O joined to two –OR groups. Lexan = diphenyl carbonate + bisphenol A at 300 °C (phenol distils off); very tough (helmets, bulletproof glass).
- A [[31 Definitions#Urethane|urethane]] has C=O bonded to both –OR and –NR₂. Alcohol + isocyanate (R–N=C=O) → urethane, so diol + diisocyanate → [[31 Definitions#Polyurethane|polyurethane]] (spandex, foams).
- Foams: a little water + isocyanate → a [[31 Definitions#Carbamic acid|carbamic acid]] → amine + CO₂ bubbles. Polyols (more than two OH) give rigid, cross-linked insulation foam.

![[mol-aa00c81ece.svg|410]]
*toluene-2,4-diisocyanate*

<!-- oc-more -->
Step-growth polymers form when monomers with two functional groups react with each other, usually losing a small molecule such as water. Polyamides (such as nylon) and polyesters (such as PET) are made this way, as are polycarbonates and polyurethanes.

Unlike chain growth, any two molecules can join at any time, so long chains only form late in the reaction, when almost all the groups have reacted. Very high purity and exact amounts of monomers are needed to get long chains.

> [!why] Why it matters
> Step-growth needs very high conversion to get long chains, so these reactions are pushed to completion by removing the small by-product (H₂O, PhOH, HCl).

## Olefin metathesis polymerisation (31.5)
- In an [[31 Definitions#Olefin metathesis reaction|olefin metathesis reaction]] two alkenes swap the groups on their C=C bonds.
- Catalyst: a metal carbene, M=CHR (Grubbs Ru catalyst). It adds to an alkene to form a four-membered [[31 Definitions#Metallacycle|metallacycle]], which splits the other way to give a new alkene and a new carbene (Chauvin mechanism).
- [[31 Definitions#Olefin metathesis polymerization|Metathesis polymerisation]] methods:
  - [[31 Definitions#Ring-opening metathesis polymerization (ROMP)|ROMP]] – strained cycloalkenes (cyclopentene, cyclooctene → Vestenamer, norbornene → Norsorex) open up; ring strain drives it.
  - [[31 Definitions#Acyclic diene metathesis (ADMET)|ADMET]] – α,ω-dienes (e.g. nona-1,8-diene) link up, releasing ethene gas, which drives the equilibrium.
- The polymers keep C=C bonds for later hydrogenation or functionalisation.

<!-- oc-more -->
Olefin metathesis is a reaction, catalysed by ruthenium or molybdenum complexes (such as Grubbs catalysts), that swaps the ends of two alkenes. The catalyst contains a metal–carbon double bond, which exchanges partners with the alkene's C=C.

Strained cyclic alkenes, such as norbornene, open up and join into long chains in ring-opening metathesis polymerisation (ROMP). The 2005 Nobel Prize was awarded for developing this chemistry.

> [!why] Why it matters
> Metathesis tolerates many functional groups, so it builds polymers (and rings) that radical or ionic routes cannot.

## Ring-closing metathesis (31.6)
- [[31 Definitions#Ring-closing metathesis (RCM)|Ring-closing metathesis]] is the intramolecular version: a diene closes into a cycloalkene and ethene is lost.
- Ru(II) catalysts make rings from 5 up to about 30 atoms, e.g. N-Boc-diallylamine → N-Boc-2,5-dihydropyrrole with only 0.05 mol% catalyst.

<!-- oc-more -->
Metathesis can also work the other way: a molecule with two C=C groups at its ends can close into a ring, releasing ethene gas. This ring-closing metathesis (RCM) is a powerful way to make rings of almost any size, including large rings that are hard to make in other ways.

It is used widely in making drugs and natural products, because the catalysts tolerate most other functional groups.

> [!why] Why it matters
> RCM is now a standard way to make medium and large rings in drug and natural-product synthesis.

## Structure and physical properties (31.7)
- Chemistry of a polymer = chemistry of its functional groups (polyethylene undergoes radical halogenation; nylon amide links are hydrolysed by base).
- Physical properties depend on size: long chains have large total London (van der Waals) forces, strongest where chains pack well.
- [[31 Definitions#Crystallites|Crystallites]] – ordered regions of parallel chains. Heating melts them at the [[31 Definitions#Melt transition temperature (Tm)|melt transition temperature, Tm]].
- Amorphous polymers soften at the [[31 Definitions#Glass transition temperature (Tg)|glass transition temperature, Tg]].
- Four classes:
  - [[31 Definitions#Thermoplastics|thermoplastics]] – hard at room temperature, soften on heating, little cross-linking (PET, PMMA, polystyrene). [[31 Definitions#Plasticizers|Plasticisers]] (e.g. dialkyl phthalates) keep PVC soft.
  - [[31 Definitions#Fiber|fibres]] – molten polymer extruded through a spinneret and drawn, lining up crystallites (nylon, Dacron).
  - [[31 Definitions#Elastomer|elastomers]] – amorphous, low Tg, few [[31 Definitions#Cross-link|cross-links]]; chains uncoil when stretched and recoil when released (natural rubber, *cis*; gutta-percha, *trans*, is crystalline and not elastic).
  - [[31 Definitions#Thermosetting resins|thermosetting resins]] – become heavily cross-linked on heating; cannot be remelted (Bakelite from phenol + methanal).

<!-- oc-more -->
A polymer's properties depend on how its chains are arranged. Regions where chains line up neatly are crystalline; tangled regions are amorphous. Crystalline regions make a polymer stronger and stiffer. Strong forces between chains, such as hydrogen bonds in nylon, also increase strength.

Thermoplastics soften when heated and can be remoulded. Thermosets have cross-links between chains and set hard permanently. Elastomers, such as rubber, have a few cross-links that let them stretch and spring back. The glass transition temperature (Tg) is where an amorphous polymer changes from hard and glassy to soft and rubbery.

> [!why] Why it matters
> Choosing a polymer for a job (bottle, rope, tyre, saucepan handle) is really choosing a structure: crystallinity, Tg and cross-linking.

## Degradable polymers (Chemistry Matters)
- Durable plastics persist as waste. Recycling codes 1–7 (PET, HDPE, PVC, LDPE, PP, PS, other) allow sorting and remelting.
- [[31 Definitions#Biodegradable polymer|Biodegradable]] polyesters – poly(glycolic acid) PGA, poly(lactic acid) PLA, poly(hydroxybutyrate) PHB – break down by **hydrolysis of their ester links**. A 90:10 PGA/PLA copolymer makes sutures absorbed in about 90 days.
- Polyalkenes have only C–C and C–H bonds, so they are not biodegradable; a Zr catalyst + H₂ at 200 °C can now crack polyethylene to small hydrocarbons.

> [!why] Why it matters
> Condensation polymers (polyesters, polyamides) can be hydrolysed; addition polymers cannot – a frequent A-level comparison.

## Common mistakes

> [!mistake] Drawing the repeat unit with a C=C
> The monomer's C=C is used up in chain-growth. Repeat unit of poly(propene) is –CH₂–CH(CH₃)–, with single bonds and **two** backbone carbons, bonds sticking out through the brackets.

> [!mistake] Thinking every substituted alkene polymerises cationically
> Cationic needs an **electron-donating** group (stabilises C⁺); anionic needs an **electron-withdrawing** group (stabilises C⁻). Methyl propenoate polymerises anionically, not cationically.

> [!mistake] Expecting isotactic polypropene to be optically active
> Each chain has many stereocentres, but chains are (near) mirror-symmetric/racemic as a sample, so there is no net optical rotation.

> [!mistake] Forgetting the small molecule in step-growth
> Nylon 6,6 and PET lose H₂O (or CH₃OH/HCl/PhOH) for every link formed. Write "2n H₂O" for a diacid + diamine of n units each. (Urethane formation and ring-opening of caprolactam lose nothing.)

> [!mistake] Mixing up Tg and Tm
> Tm melts **crystalline** regions; Tg is where **amorphous** regions change from glassy to rubbery. An amorphous polymer has a Tg but no Tm.

> [!mistake] Calling a block copolymer "alternating"
> Alternating = –ABAB–; block = –AAAA–BBBB–; graft = branches of B on an A backbone.

> [!mistake] Linking the wrong atoms in a polyurethane
> The O of the diol bonds to the **carbon** of N=C=O and the H goes to **N**: –O–C(=O)–NH–Ar–. The N is not bonded to the diol.

> [!mistake] Saying thermoplastics are cross-linked
> Thermoplastics have little or no cross-linking (so chains slide when melted). Thermosets are heavily cross-linked and cannot be remelted.

## Links to related chapters
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: radical polymerisation of alkenes and carbocation stability first met here.
- [[19 Simple Notes|19 · Aldehydes and Ketones]]: conjugate (1,4-) addition – the key step of anionic vinyl polymerisation.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives]]: nucleophilic acyl substitution that builds nylons, polyesters and polycarbonates.
- [[14 Simple Notes|14 · Conjugated Compounds]]: natural rubber, gutta-percha and diene polymers.
- [[16 Simple Notes|16 · Electrophilic Aromatic Substitution]]: phenol's activation explains Bakelite formation.
- [[30 Simple Notes|30 · Pericyclic Reactions]]: [2+2] cycloadditions behind the metallacycle step of metathesis.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T5.4 Organic compounds - traditional and systematic names]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 31})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 31, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
