---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "simple"
tags: ["oc/ch16", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] **Simple** [[16 Mechanisms|Mechanisms]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Simple Notes|◀ 15]] [[17 Simple Notes|17 ▶]]

# 16 · Chemistry of Benzene: Electrophilic Aromatic Substitution (simple)

> [!lede]
> Notes for chapter 16: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 16, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 16, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 16})
```

> [!oneline] In one sentence
> Benzene keeps its stable aromatic ring by reacting through substitution, not addition: an electrophile attacks to give a short-lived carbocation that loses H⁺, and the groups already on the ring decide how fast this happens and where the new group goes, while side chains, nucleophilic substitution, benzyne and ring reduction extend what can be made.

## Bromination: substitution, not addition (16.1)
Alkenes decolorise bromine instantly; benzene does not. Benzene needs a [[16 Definitions#Halogen carrier|halogen carrier]] such as FeBr₃.

- FeBr₃ accepts a lone pair from Br₂ and polarises it, so the outer Br behaves like Br⁺.
- The ring's π electrons attack Br⁺. This gives an [[16 Definitions#Arenium ion|arenium ion]]: a carbocation shared over three ring carbons. It is no longer aromatic, so this step is slow.
- A base (FeBr₄⁻) removes H⁺ from the sp³ carbon, and the ring becomes aromatic again.
- If Br⁻ added instead, about 150 kJ mol⁻¹ of aromatic stability would be lost. Substitution keeps it, so substitution wins.

This two-step pattern is called [[16 Definitions#Electrophilic aromatic substitution|electrophilic aromatic substitution]] (SEAr).

![[mol-0be0a7444c.svg|234]]
*the arenium ion (σ-complex) from bromination*

<!-- oc-more -->
Benzene does react with bromine, but only with a Lewis acid catalyst such as FeBr₃, which polarises Br₂ to make a strong electrophile. The benzene π electrons attack it, forming a positively charged intermediate (an arenium ion or sigma complex) in which the ring's aromaticity is temporarily lost.

Instead of adding Br⁻ (which would leave a non-aromatic product), the intermediate loses H⁺ from the carbon carrying the bromine. This restores the aromatic ring. Overall, a hydrogen has been replaced by a bromine: electrophilic aromatic substitution.

> [!why] Why it matters
> Every other reaction in this chapter uses the same two steps: attack by E⁺, then loss of H⁺. Learn this mechanism once.

## Other electrophiles: Cl, I, F, NO₂, SO₃H, OH (16.2)
Only the electrophile changes. The two steps stay the same.

- **Chlorination**: Cl₂ + FeCl₃ (or AlCl₃).
- **Iodination**: I₂ + an oxidant (H₂O₂ or CuCl₂), which makes "I⁺". In the thyroid gland, tyrosine is iodinated by HOI.
- **Fluorination**: F₂ is too violent, so an N–F⁺ reagent ([[16 Definitions#Selectfluor|Selectfluor]]) is used instead.
- **[[16 Definitions#Nitration|Nitration]]**: conc. HNO₃ + conc. H₂SO₄ make the [[16 Definitions#Nitronium ion|nitronium ion]], NO₂⁺. Nitrobenzene can then be reduced (Fe or Sn/HCl) to phenylamine (aniline).
- **[[16 Definitions#Sulfonation|Sulfonation]]**: SO₃ in H₂SO₄ ([[16 Definitions#Fuming sulfuric acid|fuming sulfuric acid]]). It is **reversible**: hot dilute acid removes the –SO₃H again ([[16 Definitions#Desulfonation|desulfonation]]).
- **Hydroxylation**: rare in the lab. In cells, an enzyme uses FAD–OOH as an "OH⁺" source.

<!-- oc-more -->
The same two-step pattern works with many electrophiles. Chlorine with FeCl₃ gives chlorobenzene. Iodine needs an oxidising agent to make I⁺. Nitration uses concentrated nitric and sulfuric acids to make the nitronium ion, NO₂⁺. Sulfonation uses fuming sulfuric acid (SO₃).

In every case, the hard part is making a strong enough electrophile, because benzene is a much weaker nucleophile than an alkene. The nitro group can later be reduced to an amine, which makes nitration very useful in synthesis.

> [!why] Why it matters
> Nitration followed by reduction is the standard way to put –NH₂ on a ring, which leads to dyes and drugs. Sulfonation's reversibility lets –SO₃H act as a temporary blocking group.

## Friedel–Crafts alkylation and acylation (16.3)
A [[16 Definitions#Friedel–Crafts reaction|Friedel–Crafts reaction]] makes a new C–C bond to the ring.

- **[[16 Definitions#Alkylation|Alkylation]]**: RCl + AlCl₃ gives a carbocation, R⁺. Four limits:
  1. only alkyl halides work (aryl and vinyl halides do not);
  2. it fails on deactivated rings (–NO₂, C=O, –CN, –SO₃H) and on rings with –NH₂/–NR₂ groups, which bind AlCl₃;
  3. [[16 Definitions#Polyalkylation|polyalkylation]] happens, because the product is more reactive than the starting arene;
  4. the cation may rearrange by a [[16 Definitions#Hydride shift|hydride shift]] or [[16 Definitions#Alkyl shift|alkyl shift]]. For example, 1-chlorobutane gives mainly (butan-2-yl)benzene.
- **[[16 Definitions#Acylation|Acylation]]**: RCOCl + AlCl₃ gives an [[16 Definitions#Acylium ion|acylium ion]], R–C≡O⁺. It does not rearrange, and it reacts only once, because the ketone product is deactivated.
- In living cells, an allylic diphosphate plus Mg²⁺ does the same job as RCl + AlCl₃ (for example, in vitamin K biosynthesis).

<!-- oc-more -->
Friedel–Crafts reactions form new C–C bonds to a benzene ring using AlCl₃ as catalyst. Alkylation uses a haloalkane, which forms a carbocation that attacks the ring. It has problems: the carbocation can rearrange, the product is more reactive than benzene so it reacts again (polyalkylation), and it fails on rings with strongly deactivating groups.

Acylation uses an acyl chloride, which forms an acylium ion (R–C≡O⁺). This does not rearrange, and the ketone product is less reactive, so it reacts only once. The ketone can then be reduced to an alkyl group, which avoids the problems of alkylation.

> [!why] Why it matters
> These are the main ways to make C–C bonds to a ring. Acylation followed by reduction avoids every problem that alkylation has.

## Substituent effects: how fast and where (16.4)
A group already on the ring does two things. It changes the **rate**, and it decides the **position** of the next group.

- [[16 Definitions#Activating groups|Activating groups]] donate electrons. Examples are –NH₂, –OH, –OR, –NHCOR and alkyl groups. They are all [[16 Definitions#Ortho and para director|ortho/para directors]].
- [[16 Definitions#Deactivating groups|Deactivating groups]] withdraw electrons. –NO₂, –CN, –SO₃H, –CHO, –COR, –CO₂H and –NR₃⁺ are [[16 Definitions#Meta director|meta directors]].
- **Halogens** are the odd ones out: they deactivate the ring but still direct ortho/para.
- The [[16 Definitions#Inductive effect|inductive effect]] works through σ bonds (electronegativity). The [[16 Definitions#Resonance effect|resonance effect]] works through π overlap. A lone pair on the atom attached to the ring gives donation by resonance.
- **Why o/p?** After ortho or para attack, one resonance form puts the + charge on the carbon that carries the substituent. A lone pair (O, N, X) or an alkyl group can stabilise that charge. A δ+ group such as C=O destabilises it, so meta attack wins.

![[mol-f53785167a.svg|297]]
*para-nitration of phenol: the extra oxonium resonance form (every atom has an octet)*

<!-- oc-more -->
A group already on the ring changes both how fast the ring reacts and where the next group goes. Activating groups, which push electrons into the ring (OH, NH₂, OCH₃, alkyl), make it react faster and direct new groups to the ortho and para positions.

Deactivating groups, which pull electrons out (NO₂, C=O, CN, SO₃H), make it react more slowly and direct new groups to the meta position. Halogens are unusual: they deactivate the ring (by induction) but still direct ortho and para (because their lone pairs can donate by resonance). The pattern comes from which positions give the most stable intermediate.

> [!why] Why it matters
> Nearly every exam question on aromatic synthesis depends on this table of directing effects.

## Two groups already on the ring (16.5)
The idea of [[16 Definitions#Additivity of effects|additivity of effects]] gives three rules:

1. If the two groups direct to the same place, you get one product. For example, 4-nitrotoluene brominates ortho to CH₃.
2. If they disagree, the **stronger activator** wins. For example, 4-methylphenol brominates ortho to OH.
3. A new group almost never goes **between** two groups that are meta to each other, because that position is too crowded.

<!-- oc-more -->
When a ring has two substituents, their directing effects may agree or compete. If they reinforce each other, the outcome is easy to predict. If they compete, the more strongly activating group usually wins.

Also, new groups rarely go between two groups that are meta to each other, because that position is too crowded. Working out the outcome step by step, and checking for steric hindrance, gives the right answer in most cases.

> [!why] Why it matters
> These rules let you predict the products of disubstituted rings, and they let you check whether a planned synthesis is possible.

## Nucleophilic aromatic substitution (16.6)
Aryl halides do not react by SN1 (aryl cations are too unstable) or by SN2 (a backside attack would have to go through the ring). But [[16 Definitions#Nucleophilic aromatic substitution reactions|nucleophilic aromatic substitution]] does happen when there are strong electron-withdrawing groups **ortho or para** to the halogen.

- **Addition**: the nucleophile adds to the carbon that carries X. This gives a carbanion called the [[16 Definitions#Meisenheimer complex|Meisenheimer complex]]. Its negative charge spreads onto the oxygens of an ortho or para –NO₂ group.
- **Elimination**: X⁻ leaves and the ring becomes aromatic again.
- A meta –NO₂ group cannot stabilise the charge, so m-chloronitrobenzene does not react. [[16 Definitions#Sanger's reagent|Sanger's reagent]] (2,4-dinitrofluorobenzene) works this way.

<!-- oc-more -->
Normally, nucleophiles do not attack aromatic rings, because the ring is electron-rich. But if the ring carries strongly electron-withdrawing groups, such as NO₂, ortho or para to a leaving group (a halogen), a nucleophile can attack.

The nucleophile adds first, forming a negatively charged intermediate (a Meisenheimer complex) stabilised by the nitro groups. Then the halide leaves and the aromatic ring is restored. This addition–elimination mechanism is the opposite of electrophilic substitution.

> [!why] Why it matters
> This is the mirror image of SEAr. Electron-withdrawing groups now **speed up** the reaction and direct **ortho/para**, and the group replaced is X, not H.

## Benzyne (16.7)
Chlorobenzene with no activating groups still reacts under very forcing conditions, for example in the [[16 Definitions#Dow process|Dow process]] (NaOH, 340 °C) or with KNH₂ in liquid NH₃.

- The strong base removes the H **next to** X, and X⁻ leaves. This makes [[16 Definitions#Benzyne|benzyne]], a ring with a very strained "triple bond". The extra bond is a weak, in-plane overlap of two sp² orbitals.
- The nucleophile adds to **either** end of that bond. A ¹⁴C label ends up half on C1 and half on C2, and substituted rings give mixtures (for example, m- and p-methylaniline).
- Furan traps benzyne in a Diels–Alder reaction. This is the evidence that benzyne is really formed.

![[mol-6b3aed385d.svg|220]]
*benzyne (1,2-didehydrobenzene)*

<!-- oc-more -->
Halobenzenes without activating groups can still undergo substitution with very strong bases such as NaNH₂, by an elimination–addition route. The base removes an H next to the halogen, and the halide leaves, forming benzyne: a benzene ring with an extra, very weak and strained "triple bond".

A nucleophile then adds to either end of the benzyne. Isotope labelling experiments show that the incoming group can end up on the carbon that held the halogen or on the next carbon, which is strong evidence for benzyne.

> [!why] Why it matters
> It explains the "wrong" products (*cine*-substitution) that you get from unactivated aryl halides with strong bases.

## Side chains: oxidation and benzylic bromination (16.8)
The ring itself resists KMnO₄, but the [[16 Definitions#Benzylic position|benzylic position]] next to the ring is reactive.

- **[[16 Definitions#Side-chain oxidation|Side-chain oxidation]]**: hot KMnO₄ turns any alkyl chain that has a benzylic H into –CO₂H. Butylbenzene gives benzoic acid; tert-butylbenzene does not react. p-Xylene oxidised by air with a Co catalyst gives terephthalic acid, which is used to make polyester.
- **[[16 Definitions#Benzylic bromination|Benzylic bromination]]**: [[16 Definitions#N-Bromosuccinimide|NBS]] with a peroxide initiator replaces a benzylic H with Br by a radical chain. The benzylic radical is stabilised by resonance with the ring (it is about as stable as an allyl radical).
- Nature does the same: dopamine is hydroxylated at its benzylic carbon to give noradrenaline.

<!-- oc-more -->
Although the ring itself resists oxidation, a carbon attached directly to it (the benzylic position) is reactive. Hot KMnO₄ oxidises any alkyl side chain with at least one benzylic hydrogen all the way to a COOH group, so methylbenzene becomes benzoic acid.

NBS with light brominates the benzylic position, because the benzylic radical is stabilised by resonance with the ring. The benzylic bromide can then be used in substitution reactions.

> [!why] Why it matters
> These reactions turn a –CH₃ into –CO₂H (which changes an o/p director into a meta director). Benzylic bromides can then be converted into alkenes, alcohols, nitriles and so on.

## Reducing aromatic rings (16.9)
- H₂/Pd at 1 atm reduces C=C bonds but leaves the aromatic ring alone.
- [[16 Definitions#Catalytic hydrogenation of arenes|Ring hydrogenation]] needs H₂/Pt at high pressure, or H₂ over Rh/C. Benzene rings become cyclohexanes.
- **[[16 Definitions#Aryl alkyl ketone reduction|Aryl ketone → alkyl]]**: H₂/Pd reduces ArC(=O)R to ArCH₂R. So Friedel–Crafts acylation followed by reduction gives straight chains, such as propylbenzene, with no rearrangement. Watch out: –NO₂ is reduced to –NH₂ under the same conditions.

<!-- oc-more -->
Because of aromatic stability, a benzene ring is much harder to hydrogenate than an alkene. With H₂ and Pd under mild conditions, a C=C double bond or a C=O group can be reduced while the ring is untouched.

To reduce the ring itself to cyclohexane, you need a more powerful catalyst, such as platinum or rhodium, and high pressure. Aryl ketones can be reduced to alkylbenzenes with H₂ and Pd, because the benzylic C–O bond is easily broken.

> [!why] Why it matters
> Choosing the catalyst decides which group gets reduced. The acylation–reduction pair is a standard synthesis tool.

## Planning syntheses of substituted benzenes (16.10)
Work **backwards** ([[16 Definitions#Retrosynthetic analysis|retrosynthesis]]). At each step, ask: *which group was added last, and could it have gone to that position?*

- **Order matters.** To get a meta pattern, put the meta director on first. To get o/p, put the o/p director on first.
- You can **change a director** during the route: –CH₃ (o/p) can be oxidised to –CO₂H (meta), and –NO₂ (meta) can be reduced to –NH₂ (o/p).
- Never plan a Friedel–Crafts reaction on a ring that is already deactivated. Use acylation plus reduction to make 1° alkyl groups.

<!-- oc-more -->
When making a substituted benzene, the order of steps matters. Think about which group must be on the ring first to direct the next one to the right position. For example, to make m-bromonitrobenzene, nitrate first (NO₂ is meta-directing), then brominate.

Sometimes you need a group that can be changed later. Nitro groups can be reduced to amines, ketones to alkyl groups, and alkyl groups oxidised to acids, each with a different directing effect. Working backwards from the target is usually the best strategy.

> [!why] Why it matters
> These are classic exam questions. They test whether you know every reaction and its limits.

## Chemistry Matters: combinatorial chemistry
[[16 Definitions#Combinatorial chemistry|Combinatorial chemistry]] makes large libraries of related compounds on polymer beads.

- In [[16 Definitions#Parallel synthesis|parallel synthesis]], each compound is made in its own well.
- In [[16 Definitions#Split synthesis|split synthesis]], the beads are split, reacted and recombined. With 4 building blocks this gives 4 → 16 → 64 … compounds, and more than 10⁶ after 10 steps.

> [!why] Why it matters
> Drug discovery needs to test huge numbers of compounds. Aromatic scaffolds such as benzodiazepines are common starting points.

## Common mistakes

> [!mistake] Drawing addition instead of substitution
> Writing a dibromide as the product of benzene + Br₂ is wrong. The arenium ion **loses H⁺** and the aromatic ring re-forms, so the product is C₆H₅Br + HBr.

> [!mistake] Arrow from the wrong place
> In SEAr the first curly arrow must start **inside the ring** (from the delocalised π system) and point to the electrophile. The second arrow starts from the **C–H bond** and goes back into the ring. The arenium ion is drawn as a broken horseshoe, with + in the middle, open at the sp³ carbon.

> [!mistake] "Halogens are activating because they direct o/p"
> Halogens **deactivate** (their inductive withdrawal is stronger than their resonance donation), yet they direct **ortho/para**. The direction a group sends the electrophile and its effect on rate are two separate things.

> [!mistake] Friedel–Crafts on the wrong ring
> FC alkylation or acylation does **not** work on nitrobenzene, benzoic acid, benzonitrile or aniline. Do the FC step **before** adding the deactivating group.

> [!mistake] Forgetting rearrangement
> Benzene + 1-chloropropane/AlCl₃ gives mainly **(propan-2-yl)benzene**, not propylbenzene. To get propylbenzene, use propanoyl chloride/AlCl₃ and then H₂/Pd.

> [!mistake] Missing the regeneration of the catalyst
> In mechanism answers, show that H⁺ combines with FeBr₄⁻/AlCl₄⁻/HSO₄⁻ to give HBr/HCl/H₂SO₄ **and** the catalyst again. OCR mark schemes give a mark for this.

> [!mistake] Mixing up SNAr and SEAr directing effects
> In SNAr, –NO₂ must be **ortho/para** to the leaving group. In SEAr, –NO₂ directs **meta**. Ask yourself whether the ring is being attacked by a nucleophile or by an electrophile.

> [!mistake] Oxidising tert-butyl groups
> KMnO₄ needs at least one **benzylic H**. –C(CH₃)₃ is not oxidised, and a long chain is cut back to a single –CO₂H, not to a longer acid.

## Links to related chapters
- [[15 Simple Notes|15 · Benzene and Aromaticity]]: why benzene is so stable, and naming ortho/meta/para compounds.
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: electrophilic addition, carbocation stability and rearrangements, compared with SEAr.
- [[10 Simple Notes|10 · Organohalides]]: allylic bromination with NBS, the model for benzylic bromination.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides]]: SN1/SN2/E1/E2, and why aryl halides can't do them.
- [[14 Simple Notes|14 · Conjugated Compounds and UV]]: the Diels–Alder reaction that traps benzyne.
- [[17 Simple Notes|17 · Alcohols and Phenols]]: phenol acidity and the very reactive phenol ring.


## Data you'll use
[[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T4.6 Bond lengths and bond energies]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T1.6 Physical constants]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 16})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 16, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
