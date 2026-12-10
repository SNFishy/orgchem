---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 5
page: "mechanisms"
mechanisms: 6
tags: ["oc/ch05", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/conjugate-addition", "mech/nucleophilic-addition", "mech/oxidation", "mech/radical-substitution", "mech/reduction", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 5"]]})
```

> [!tabs]
> [[05 Source Notes|Source]] [[05 Simple Notes|Simple]] **Mechanisms** [[05 Flashcards|Flashcards]] [[05 Practice Questions|Questions]] [[05 Exam Paper|Paper]] [[05 Definitions|Defs]] [[05 Equations|Eqns]] [[04 Mechanisms|◀ 4]] [[06 Mechanisms|6 ▶]]

# 5 · Mechanisms

> [!lede]
> Every mechanism in chapter 5, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 5, strip: true})
```

> [!hero] 6 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (6)
> - [[#Hydride reduction of prochiral butan-2-one (Re/Si face attack)|Hydride reduction of prochiral butan-2-one (Re/Si face attack)]]
> - [[#Yeast alcohol dehydrogenase: ethanol oxidised by NAD⁺ (pro-R hydrogen to the Re face)|Yeast alcohol dehydrogenase: ethanol oxidised by NAD⁺ (pro-R hydrogen to the Re face)]]
> - [[#Fumarase: hydration of fumarate to (S)-malate (anti addition)|Fumarase: hydration of fumarate to (S)-malate (anti addition)]]
> - [[#Resolution of (±)-lactic acid with (R)-1-phenylethylamine (diastereomeric salts)|Resolution of (±)-lactic acid with (R)-1-phenylethylamine (diastereomeric salts)]]
> - [[#SN2 reaction of (S)-2-bromobutane with HS⁻ (inversion of configuration)|SN2 reaction of (S)-2-bromobutane with HS⁻ (inversion of configuration)]]
> - [[#Radical chlorination at C2 of (S)-1-chloro-2-methylbutane (planar radical → racemate)|Radical chlorination at C2 of (S)-1-chloro-2-methylbutane (planar radical → racemate)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch05-butanone-hydride-reduction", "name": "Hydride reduction of prochiral butan-2-one (Re/Si face attack)", "mols": [{"sdf": "07 Molecules/sdf/fd1937b363.sdf", "svg": "07 Molecules/_svg/fd1937b363.svg", "name": "butan-2-one (prochiral ketone)", "role": "reactant", "dashed": [], "note": "07 Molecules/butan-2-one (prochiral ketone)"}, {"sdf": "07 Molecules/sdf/cb604580a5.sdf", "svg": "07 Molecules/_svg/cb604580a5.svg", "name": "tetrahydridoborate ion (from NaBH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoborate ion (from NaBH4)"}, {"sdf": "07 Molecules/sdf/1332ee140e.sdf", "svg": "07 Molecules/_svg/1332ee140e.svg", "name": "TS: hydride transfer to C=O", "role": "transition state", "dashed": [[5, 1], [5, 6]], "note": "07 Molecules/TS - hydride transfer to C=O"}, {"sdf": "07 Molecules/sdf/9d4316fc14.sdf", "svg": "07 Molecules/_svg/9d4316fc14.svg", "name": "butan-2-olate (alkoxide intermediate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/butan-2-olate (alkoxide intermediate)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/37ce944213.sdf", "svg": "07 Molecules/_svg/37ce944213.svg", "name": "(S)-butan-2-ol (from Re-face attack)", "role": "product", "dashed": [], "note": "07 Molecules/(S)-butan-2-ol (from Re-face attack)"}, {"sdf": "07 Molecules/sdf/d14035a13a.sdf", "svg": "07 Molecules/_svg/d14035a13a.svg", "name": "(R)-butan-2-ol (from Si-face attack)", "role": "product", "dashed": [], "note": "07 Molecules/(R)-butan-2-ol (from Si-face attack)"}]}, {"id": "ch05-adh-ethanol-nad", "name": "Yeast alcohol dehydrogenase: ethanol oxidised by NAD⁺ (pro-R hydrogen to the Re face)", "mols": [{"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol (H₄ = pro-R hydrogen)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}, {"sdf": "07 Molecules/sdf/d5ea7fd0c3.sdf", "svg": "07 Molecules/_svg/d5ea7fd0c3.svg", "name": "histidine side chain (truncated model: 1-methylimidazole)", "role": "catalyst", "dashed": [], "note": "07 Molecules/histidine side chain (truncated model - 1-methylimidazole)"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide (zinc-bound in the enzyme)", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model: 1-methylnicotinamide cation)", "role": "reagent", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}, {"sdf": "07 Molecules/sdf/204d7335d3.sdf", "svg": "07 Molecules/_svg/204d7335d3.svg", "name": "TS: hydride transfer C1(ethanol) → C4(NAD⁺)", "role": "transition state", "dashed": [[1, 3], [3, 4]], "note": "07 Molecules/TS - hydride transfer C1(ethanol) → C4(NAD⁺)"}, {"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal (acetaldehyde)", "role": "product", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "product", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}]}, {"id": "ch05-fumarase-hydration", "name": "Fumarase: hydration of fumarate to (S)-malate (anti addition)", "mols": [{"sdf": "07 Molecules/sdf/0082273341.sdf", "svg": "07 Molecules/_svg/0082273341.svg", "name": "fumarate (planar, achiral; prochiral faces)", "role": "reactant", "dashed": [], "note": "07 Molecules/fumarate (planar, achiral, prochiral faces)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide (enzyme-activated water)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/562c9566b3.sdf", "svg": "07 Molecules/_svg/562c9566b3.svg", "name": "aci-carboxylate intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/aci-carboxylate intermediate"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "acid group of the enzyme (modelled as H₃O⁺)", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/de37ca3ef5.sdf", "svg": "07 Molecules/_svg/de37ca3ef5.svg", "name": "(S)-malate", "role": "product", "dashed": [], "note": "07 Molecules/(S)-malate"}]}, {"id": "ch05-resolution-lactic-acid", "name": "Resolution of (±)-lactic acid with (R)-1-phenylethylamine (diastereomeric salts)", "mols": [{"sdf": "07 Molecules/sdf/c3382a00d8.sdf", "svg": "07 Molecules/_svg/c3382a00d8.svg", "name": "(R)-lactic acid ((R)-2-hydroxypropanoic acid)", "role": "reactant", "dashed": [], "note": "07 Molecules/(R)-lactic acid ((R)-2-hydroxypropanoic acid)"}, {"sdf": "07 Molecules/sdf/ff9b066eb0.sdf", "svg": "07 Molecules/_svg/ff9b066eb0.svg", "name": "(R)-1-phenylethylamine (resolving agent)", "role": "reagent", "dashed": [], "note": "07 Molecules/(R)-1-phenylethylamine (resolving agent)"}, {"sdf": "07 Molecules/sdf/e83fbd2249.sdf", "svg": "07 Molecules/_svg/e83fbd2249.svg", "name": "(R)-lactate (from the separated salt)", "role": "intermediate", "dashed": [], "note": "07 Molecules/(R)-lactate (from the separated salt)"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrochloric acid", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}]}, {"id": "ch05-sn2-2-bromobutane-hs", "name": "SN2 reaction of (S)-2-bromobutane with HS⁻ (inversion of configuration)", "mols": [{"sdf": "07 Molecules/sdf/e5f017007a.sdf", "svg": "07 Molecules/_svg/e5f017007a.svg", "name": "hydrosulfide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrosulfide ion"}, {"sdf": "07 Molecules/sdf/dce8285c38.sdf", "svg": "07 Molecules/_svg/dce8285c38.svg", "name": "(S)-2-bromobutane", "role": "reactant", "dashed": [], "note": "07 Molecules/(S)-2-bromobutane"}, {"sdf": "07 Molecules/sdf/7130afe65c.sdf", "svg": "07 Molecules/_svg/7130afe65c.svg", "name": "SN2 transition state (trigonal bipyramidal carbon)", "role": "transition state", "dashed": [[0, 1], [1, 5]], "note": "07 Molecules/SN2 transition state (trigonal bipyramidal carbon) (7130)"}, {"sdf": "07 Molecules/sdf/2e5327857f.sdf", "svg": "07 Molecules/_svg/2e5327857f.svg", "name": "(R)-butane-2-thiol", "role": "product", "dashed": [], "note": "07 Molecules/(R)-butane-2-thiol"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}, {"id": "ch05-radical-chlorination-racemisation", "name": "Radical chlorination at C2 of (S)-1-chloro-2-methylbutane (planar radical → racemate)", "mols": [{"sdf": "07 Molecules/sdf/d28e581369.sdf", "svg": "07 Molecules/_svg/d28e581369.svg", "name": "(S)-1-chloro-2-methylbutane", "role": "reactant", "dashed": [], "note": "07 Molecules/(S)-1-chloro-2-methylbutane"}, {"sdf": "07 Molecules/sdf/7cf0630f76.sdf", "svg": "07 Molecules/_svg/7cf0630f76.svg", "name": "chlorine atom (radical)", "role": "reagent", "dashed": [], "note": "07 Molecules/chlorine radical"}, {"sdf": "07 Molecules/sdf/2425ddf90a.sdf", "svg": "07 Molecules/_svg/2425ddf90a.svg", "name": "TS: H abstraction", "role": "transition state", "dashed": [[2, 6], [6, 7]], "note": "07 Molecules/TS - H abstraction"}, {"sdf": "07 Molecules/sdf/cb22d0d834.sdf", "svg": "07 Molecules/_svg/cb22d0d834.svg", "name": "1-chloro-2-methylbutan-2-yl radical (planar, achiral)", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-chloro-2-methylbutan-2-yl radical (planar, achiral)"}, {"sdf": "07 Molecules/sdf/5541731c38.sdf", "svg": "07 Molecules/_svg/5541731c38.svg", "name": "chlorine", "role": "reagent", "dashed": [], "note": "07 Molecules/chlorine"}, {"sdf": "07 Molecules/sdf/97330540bd.sdf", "svg": "07 Molecules/_svg/97330540bd.svg", "name": "(R)- or (S)-1,2-dichloro-2-methylbutane (formed 50 : 50)", "role": "product", "dashed": [], "note": "07 Molecules/(R)- or (S)-1,2-dichloro-2-methylbutane (formed 50 - 50)"}, {"sdf": "07 Molecules/sdf/8179c8a1cb.sdf", "svg": "07 Molecules/_svg/8179c8a1cb.svg", "name": "enantiomer (formed in equal amount)", "role": "product", "dashed": [], "note": "07 Molecules/enantiomer (formed in equal amount)"}]}]})
```


## Hydride reduction of prochiral butan-2-one (Re/Si face attack)

<div class="mx-meta"><b>nucleophilic addition, reduction</b> · NaBH₄, then H₃O⁺ (or H₂O) · NaBH₄ in methanol or water, room temperature; aqueous work-up · §5.11</div>
<div class="mx-eq">butan-2-one + [H] → butan-2-ol (racemic with an achiral reagent)</div>

Hydride from BH₄⁻ adds to the planar carbonyl carbon of butan-2-one, a prochiral ketone. Attack on the Re face gives (S)-butan-2-ol and attack on the Si face gives (R)-butan-2-ol; an achiral reagent attacks both faces equally, so the product is a racemate.

> [!why] Key points
> Ranking at the carbonyl carbon: O > CH₂CH₃ > CH₃. Looking at the Re face, O → Et → Me runs clockwise.
> Re-face attack → (S)-butan-2-ol; Si-face attack → (R)-butan-2-ol.
> NaBH₄ is achiral, so both faces react at the same rate: a racemate forms and the product is optically inactive. An enzyme (a chiral environment) delivers hydride to one face only.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch05-butanone-hydride-reduction"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydride attacks the carbonyl carbon (from the Re or Si face)
> ![[mech-ch05-butanone-hydride-reduction-s1-5914ec2d79.svg]]
> > [!step] Electrons
> > The B–H bonding pair moves to the δ+ carbonyl carbon, forming the new C–H bond; the C=O π electrons move onto oxygen, giving a tetrahedral alkoxide. The new C–H bond forms on whichever face the hydride approaches, so this step sets the configuration of the new chirality centre.
>
> *3D:* [[07 Molecules/butan-2-one (prochiral ketone)|butan-2-one (prochiral ketone)]] · [[07 Molecules/tetrahydridoborate ion (from NaBH4)|tetrahydridoborate ion (from NaBH4)]] · [[07 Molecules/TS - hydride transfer to C=O|TS: hydride transfer to C=O]]
>
>
> ### Step 2: Protonation of the alkoxide on work-up
> ![[mech-ch05-butanone-hydride-reduction-s2-783cc51b60.svg]]
> > [!step] Electrons
> > A lone pair on the alkoxide oxygen takes a proton from H₃O⁺; the O–H bonding pair of H₃O⁺ stays on the water. The chirality centre is not touched in this step.
>
> *3D:* [[07 Molecules/butan-2-olate (alkoxide intermediate)|butan-2-olate (alkoxide intermediate)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/(S)-butan-2-ol (from Re-face attack)|(S)-butan-2-ol (from Re-face attack)]] · [[07 Molecules/(R)-butan-2-ol (from Si-face attack)|(R)-butan-2-ol (from Si-face attack)]]


## Yeast alcohol dehydrogenase: ethanol oxidised by NAD⁺ (pro-R hydrogen to the Re face)

<div class="mx-meta"><b>biological / enzymatic, oxidation</b> · NAD⁺, yeast alcohol dehydrogenase (Zn₂⁺, His base) · enzyme active site, pH ≈ 7, 37 °C · §5.11</div>
<div class="mx-eq">ethanol + NAD⁺ → ethanal + NADH + H⁺</div>

The enzyme deprotonates zinc-bound ethanol, then the alkoxide collapses to ethanal while the pro-R hydrogen of the CH₂ group is transferred as hydride to the Re face of C4 of the nicotinamide ring. Deuterium labelling shows only the pro-R H moves and it only reaches the Re face.

> [!why] Key points
> Pro-R H of ethanol: replace it by D and the carbon becomes R.
> The chiral enzyme provides a chiral environment, so the two 'identical' CH₂ hydrogens and the two faces of NAD⁺ are distinguishable (Section 5.12).
> The reaction is reversible: reduction of ethanal by NADH delivers the same (pro-R) hydrogen back.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch05-adh-ethanol-nad"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Deprotonation of zinc-bound ethanol
> ![[mech-ch05-adh-ethanol-nad-s1-dc38c324a8.svg]]
> > [!step] Electrons
> > A basic histidine nitrogen (modelled as 1-methylimidazole) uses its lone pair to remove the O–H proton; the O–H bonding pair stays on oxygen. In the enzyme the alkoxide is held by Zn²⁺, which makes the O–H more acidic.
>
> *3D:* [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol (H₄ = pro-R hydrogen)]] · [[07 Molecules/histidine side chain (truncated model - 1-methylimidazole)|histidine side chain (truncated model: 1-methylimidazole)]]
>
>
> ### Step 2: Hydride transfer of H(pro-R) to the Re face of NAD⁺ (rate-determining)
> ![[mech-ch05-adh-ethanol-nad-s2-31e34e8230.svg]]
> > [!step] Electrons
> > An oxygen lone pair forms the C=O π bond; the C–H(pro-R) bonding pair moves with the H (as hydride) to C4 of the pyridinium ring; the C3=C4 π electrons move to C2–C3 and the N=C2 π electrons move onto the positive nitrogen, neutralising it. The enzyme holds the ring so H arrives only on its Re face.
>
> *3D:* [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide (zinc-bound in the enzyme)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model: 1-methylnicotinamide cation)]] · [[07 Molecules/TS - hydride transfer C1(ethanol) → C4(NAD⁺)|TS: hydride transfer C1(ethanol) → C4(NAD⁺)]] · [[07 Molecules/ethanal (acetaldehyde)|ethanal (acetaldehyde)]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]]


## Fumarase: hydration of fumarate to (S)-malate (anti addition)

<div class="mx-meta"><b>biological / enzymatic, conjugate addition</b> · H₂O, fumarase · enzyme active site, citric acid cycle, pH ≈ 7 · §5.11</div>
<div class="mx-eq">fumarate + H₂O → (S)-malate</div>

OH⁻ (from enzyme-activated water) adds to the Si face of one alkene carbon of fumarate, giving a stabilised carbanion (aci-carboxylate) intermediate; the other carbon is then protonated from the opposite side. Only (S)-malate forms because the enzyme distinguishes the two faces of the planar, achiral substrate.

> [!why] Key points
> Fumarate is achiral but prochiral: OH adding to the Si face of C2 gives the S chirality centre.
> In a test tube (achiral acid catalysis) both faces react and racemic malate would form.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch05-fumarase-hydration"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide adds to the Si face of C2
> ![[mech-ch05-fumarase-hydration-s1-addf2f9f4a.svg]]
> > [!step] Electrons
> > A lone pair on OH⁻ attacks C2 (the Si face); the C=C π electrons shift towards C3 and on into the neighbouring carboxylate, so the negative charge is delocalised onto oxygen (an aci-carboxylate/enolate-like intermediate).
>
> *3D:* [[07 Molecules/fumarate (planar, achiral, prochiral faces)|fumarate (planar, achiral; prochiral faces)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide (enzyme-activated water)]]
>
>
> ### Step 2: Protonation of C3 from the opposite face
> ![[mech-ch05-fumarase-hydration-s2-e5c15056a1.svg]]
> > [!step] Electrons
> > The oxygen lone pair re-forms C=O, pushing the C=C electrons onto C3, which takes a proton from an acidic group (modelled as H₃O⁺). The H arrives on the face opposite to the OH, so the overall addition is anti.
>
> *3D:* [[07 Molecules/aci-carboxylate intermediate|aci-carboxylate intermediate]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|acid group of the enzyme (modelled as H₃O⁺)]] · [[07 Molecules/(S)-malate|(S)-malate]]


## Resolution of (±)-lactic acid with (R)-1-phenylethylamine (diastereomeric salts)

<div class="mx-meta"><b>acid–base</b> · (R)-1-phenylethylamine, then HCl(aq) · mix in solvent, crystallise the less soluble diastereomeric salt; acidify each salt with strong acid · §5.8</div>
<div class="mx-eq">(R)-lactic acid + (S)-lactic acid + (R)-amine → (R,R) salt + (S,R) salt (diastereomers) → separate → acidify → pure (R)⁻ and (S)-lactic acid</div>

A chiral, enantiomerically pure amine is protonated by each enantiomer of the racemic acid. The two ammonium carboxylate salts are diastereomers (R,R and S,R), so they have different solubilities and can be separated by crystallisation. Strong acid then regenerates each pure enantiomer of lactic acid.

> [!why] Key points
> Enantiomers + achiral reagent → enantiomeric products (same properties, cannot be separated).
> Enantiomers + single-enantiomer reagent → diastereomeric products (different properties, separable).
> Like left and right hands trying on the same right-handed glove.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch05-resolution-lactic-acid"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Proton transfer: acid + chiral amine → ammonium carboxylate salt
> ![[mech-ch05-resolution-lactic-acid-s1-211b26c71a.svg]]
> > [!step] Electrons
> > The nitrogen lone pair of the amine removes the acidic O–H proton; the O–H bonding pair stays on oxygen, giving a carboxylate anion and an ammonium cation. No bond to either chirality centre is touched, so both configurations are retained. (S)-lactic acid does the same, giving the (S,R) salt — a diastereomer of this (R,R) salt.
>
> *3D:* [[07 Molecules/(R)-lactic acid ((R)-2-hydroxypropanoic acid)|(R)-lactic acid ((R)-2-hydroxypropanoic acid)]] · [[07 Molecules/(R)-1-phenylethylamine (resolving agent)|(R)-1-phenylethylamine (resolving agent)]]
>
>
> ### Step 2: After separation: strong acid regenerates the pure enantiomer
> ![[mech-ch05-resolution-lactic-acid-s2-70e939dd71.svg]]
> > [!step] Electrons
> > A lone pair on the carboxylate oxygen takes H⁺ from HCl; the H–Cl bonding pair leaves as chloride. The free (R)-lactic acid is recovered, and the amine (now its hydrochloride) can be recovered for reuse.
>
> *3D:* [[07 Molecules/(R)-lactate (from the separated salt)|(R)-lactate (from the separated salt)]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrochloric acid]] · [[07 Molecules/(R)-lactic acid ((R)-2-hydroxypropanoic acid)|(R)-lactic acid (resolved)]]


## SN2 reaction of (S)-2-bromobutane with HS⁻ (inversion of configuration)

<div class="mx-meta"><b>SN2</b> · NaSH (HS⁻) · polar aprotic solvent (e.g. DMF or propanone), room temperature · §5.5 (Problem 5-75; full treatment in Chapter 11)</div>
<div class="mx-eq">(S)-2-bromobutane + HS⁻ → (R)-butane-2-thiol + Br⁻</div>

HS⁻ attacks the C–Br carbon from the side opposite the leaving group in one concerted step, so the other three groups flip like an umbrella (Walden inversion). Because –SH takes the same priority (1) that –Br had, the descriptor changes from S to R.

> [!why] Key points
> The spatial arrangement is inverted AND the label changes here, but only because the nucleophile takes the leaving group's priority. R/S labels are names, not a direct record of which way atoms moved.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch05-sn2-2-bromobutane-hs"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Backside attack and loss of bromide (one concerted step)
> ![[mech-ch05-sn2-2-bromobutane-hs-s1-40eb25d7ab.svg]]
> > [!step] Electrons
> > A lone pair on S attacks the δ+ carbon 180° from Br; as the new C–S bond forms, the C–Br bonding pair leaves with bromide. The H, CH₃ and C₂H₅ groups invert through a planar arrangement in the transition state.
>
> *3D:* [[07 Molecules/hydrosulfide ion|hydrosulfide ion]] · [[07 Molecules/(S)-2-bromobutane|(S)-2-bromobutane]] · [[07 Molecules/SN2 transition state (trigonal bipyramidal carbon) (7130)|SN2 transition state (trigonal bipyramidal carbon)]] · [[07 Molecules/(R)-butane-2-thiol|(R)-butane-2-thiol]] · [[07 Molecules/bromide ion|bromide ion]]


## Radical chlorination at C2 of (S)-1-chloro-2-methylbutane (planar radical → racemate)

<div class="mx-meta"><b>radical substitution</b> · Cl₂, UV light · UV light (hν), gas phase or inert solvent, room temperature · §Problem 5-70</div>
<div class="mx-eq">(S)-1-chloro-2-methylbutane + Cl₂ → (±)-1,2-dichloro-2-methylbutane + HCl</div>

A chlorine atom abstracts the tertiary H from the chirality centre, giving a planar (sp²) tertiary radical that has lost the stereochemical information. Cl₂ then reacts equally on both faces, so 1,2-dichloro-2-methylbutane is formed as a racemate (optically inactive).

> [!why] Key points
> Substitution at C4 instead gives (S)-1,4-dichloro-2-methylbutane: the chirality centre is never touched, so that product stays optically active.
> Any reaction that goes through a planar intermediate (radical, carbocation, carbonyl) at a chirality centre with no chiral influence gives a racemate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch05-radical-chlorination-racemisation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Propagation 1: Cl• abstracts the tertiary H
> ![[mech-ch05-radical-chlorination-racemisation-s1-7e1b61753a.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired electron on Cl pairs with one electron of the C–H bond to make H–Cl; the other C–H electron stays on carbon, giving a planar tertiary radical. The chirality centre is destroyed.
>
> *3D:* [[07 Molecules/(S)-1-chloro-2-methylbutane|(S)-1-chloro-2-methylbutane]] · [[07 Molecules/chlorine radical|chlorine atom (radical)]] · [[07 Molecules/TS - H abstraction|TS: H abstraction]]
>
>
> ### Step 2: Propagation 2: the planar radical attacks Cl₂ from either face
> ![[mech-ch05-radical-chlorination-racemisation-s2-9d9d9e3950.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the carbon radical electron and one electron from the Cl–Cl bond form the new C–Cl bond; the other Cl–Cl electron leaves on Cl•, which carries the chain on. Top-face and bottom-face attack are equally likely, giving a 50 : 50 mixture of R and S.
>
> *3D:* [[07 Molecules/1-chloro-2-methylbutan-2-yl radical (planar, achiral)|1-chloro-2-methylbutan-2-yl radical (planar, achiral)]] · [[07 Molecules/chlorine|chlorine]] · [[07 Molecules/(R)- or (S)-1,2-dichloro-2-methylbutane (formed 50 - 50)|(R)- or (S)-1,2-dichloro-2-methylbutane (formed 50 : 50)]] · [[07 Molecules/enantiomer (formed in equal amount)|enantiomer (formed in equal amount)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
