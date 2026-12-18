---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 23
page: "simple"
tags: ["oc/ch23", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> [[23 Source Notes|Source]] **Simple** [[23 Mechanisms|Mechanisms]] [[23 Flashcards|Flashcards]] [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] [[23 Equations|Eqns]] [[22 Simple Notes|◀ 22]] [[24 Simple Notes|24 ▶]]

# 23 · Carbonyl Condensation Reactions (simple)

> [!lede]
> Notes for chapter 23: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 23, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 23, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 23})
```

> [!oneline] In one sentence
> In a carbonyl condensation one carbonyl compound is turned into an enolate (or enamine) nucleophile that attacks the C=O (or C=C–C=O) of a second carbonyl compound, forming a new C–C bond – the aldol, Claisen, Dieckmann, Michael, Stork enamine and Robinson annulation reactions are all variations on this one idea.

## The aldol reaction (23.1)
A [[23 Definitions#Carbonyl condensation reaction|carbonyl condensation reaction]] joins two carbonyl compounds. One partner plays the **nucleophile** (donor), the other the **electrophile** (acceptor).

- Base removes an α-H from one molecule → **enolate ion**.
- The enolate's α carbon attacks the C=O carbon of a second, un-ionised molecule → alkoxide.
- Protonation gives a **β-hydroxy aldehyde or ketone** (the two O atoms are 1,3).

This is the [[23 Definitions#Aldol reaction|aldol reaction]]. Ethanal + a little NaOH gives 3-hydroxybutanal ("aldol" = **ald**ehyde + alcoh**ol**).

- The donor undergoes α substitution; the acceptor undergoes nucleophilic addition.
- Every step is reversible. Unhindered aldehydes (RCH₂CHO) favour the product; R₂CHCHO and most ketones favour the starting material because the product is crowded.
- The reverse, a **retro-aldol**, splits a β-hydroxy carbonyl compound in two.

![[mol-722651f614.svg|265]]
*3-hydroxybutanal ("aldol")*

<!-- oc-more -->
In the aldol reaction, the enolate of one aldehyde or ketone attacks the C=O of another molecule. This joins them with a new C–C bond and gives a β-hydroxy carbonyl compound (an "aldol": aldehyde + alcohol). For ethanal, the product is 3-hydroxybutanal.

The reaction is reversible. For aldehydes, the equilibrium usually favours the aldol product; for ketones, it often favours the starting materials because they are more crowded.

> [!why] Why it matters
> Making C–C bonds is the heart of synthesis. The aldol reaction lets you join two small molecules into a bigger one with handy functional groups already in place.

## Condensation or α substitution? (23.2)
Both reactions go through enolates, so the conditions decide which happens.

- **α Substitution (alkylation)**: a full equivalent of a strong base (LDA, THF, −78 °C). All the carbonyl compound becomes enolate, so none is left to be attacked. Then add the alkyl halide quickly.
- **Condensation**: only a *catalytic* amount of a weaker base (e.g. 0.05 equiv NaOMe in methanol). A little enolate forms while plenty of neutral carbonyl compound is still there to accept it.

<!-- oc-more -->
Enolate chemistry can go two ways. If a full equivalent of a strong base (such as LDA) is used, the carbonyl compound is turned completely into its enolate, and no neutral carbonyl is left to attack: the enolate then reacts with an added electrophile (α-substitution).

If only a small amount of base is used, most molecules stay as neutral carbonyls, and the few enolates attack them: this gives carbonyl condensation. So the choice of base decides which reaction you get.

> [!why] Why it matters
> The same starting ketone can give two quite different products. You choose which by the amount and strength of base you use.

## Dehydration: making enones (23.3)
Heat the aldol product with acid or base and it loses water. The product is an α,β-unsaturated carbonyl compound, a **conjugated enone**. "Condensation" means that water is lost.

- **Base**: the α-H between C=O and C–OH is acidic. Removing it gives an enolate, which then pushes out HO⁻. This is an **E1cB** elimination.
- **Acid**: an enol forms, the –OH is protonated and water leaves.
- Conjugation of C=C with C=O spreads the π electrons over four atoms, so the enone is more stable than a non-conjugated isomer.
- Removing water pulls even unfavourable aldol equilibria over to the product. Cyclohexanone gives cyclohexylidenecyclohexanone in 92% yield.

<!-- oc-more -->
On heating, aldol products usually lose water to form α,β-unsaturated carbonyl compounds (enones). The dehydration happens easily because the α-hydrogen is acidic and the new C=C is conjugated with the C=O, which makes the product extra stable.

The overall reaction (aldol addition plus dehydration) is called an aldol condensation. Removing water helps drive the reversible aldol reaction to completion.

> [!why] Why it matters
> Dehydration is why ketone aldol reactions are useful at all. It also explains why aldol reactions often give enones directly.

## Using aldol reactions in synthesis (23.4)
Work backwards. Look for a **β-hydroxy carbonyl** or a **conjugated enone** in the target and "undo" the aldol:

- Break the bond between the α carbon and the β carbon (the C=C of an enone).
- The β carbon was the acceptor's C=O; the α carbon was the donor's α-CH₂.

Later steps can disguise the aldol product. For example, **2-ethylhexan-1-ol** (for plasticisers) comes from butanal: aldol condensation → 2-ethylhex-2-enal → H₂/catalyst → 2-ethylhexanal → reduction.

<!-- oc-more -->
To spot an aldol product in a target molecule, look for a β-hydroxy carbonyl or an α,β-unsaturated carbonyl. Break the bond between the α-carbon and the β-carbon in your mind: the two halves are the two carbonyl compounds you need.

This backward analysis is a powerful way to plan syntheses of larger molecules from simple aldehydes and ketones.

> [!why] Why it matters
> Recognising the "1,3-dioxygenated" or enone pattern is one of the most useful retrosynthesis skills in carbonyl chemistry.

## Mixed (crossed) aldol reactions (23.5)
Two different enolisable aldehydes or ketones give **four** products, which is useless. A mixed aldol works cleanly only if:

- one partner has **no α-H** but is a good acceptor (benzaldehyde, methanal). It can only be attacked. Example: propanone + benzaldehyde → 4-phenylbut-3-en-2-one; or
- one partner is **much more acidic** (a 1,3-dicarbonyl such as ethyl acetoacetate, pKa 11). It is the only one that forms an enolate.

<!-- oc-more -->
If two different carbonyl compounds are mixed with base, each can form an enolate and each can be attacked, giving up to four products. This is usually useless.

A mixed aldol works well if one partner has no α-hydrogens (so it cannot form an enolate), such as benzaldehyde or methanal, and is a good electrophile. Alternatively, one partner can be completely converted to its enolate with LDA first, then the other added.

> [!why] Why it matters
> In exam questions, always check which partner has α-H atoms. That decides whether you get one product or a mixture.

## Intramolecular aldol reactions (23.6)
A dicarbonyl compound can react with itself to form a ring. This is an [[23 Definitions#Intramolecular, intermolecular|intramolecular]] aldol.

- **1,4-diketones → cyclopentenones**: hexane-2,5-dione → 3-methylcyclopent-2-enone.
- **1,5-diketones → cyclohexenones**: heptane-2,6-dione → 3-methylcyclohex-2-enone.
- Other enolates could close 3- or 4-membered rings. Every step is reversible, though, so the unstrained 5- or 6-membered ring wins (thermodynamic control).

![[mol-7ab75d8908.svg|264]]
*3-methylcyclopent-2-en-1-one*

<!-- oc-more -->
If a molecule has two carbonyl groups, an enolate from one can attack the other within the same molecule, closing a ring. Dicarbonyl compounds such as hexane-2,5-dione give five-membered rings, and 1,5-diketones give six-membered rings.

Five- and six-membered rings form preferentially because they have little strain. Smaller rings are too strained and larger ones are less likely to form.

> [!why] Why it matters
> Count the atoms between the two C=O groups to predict the ring size. This is the key step of the Robinson annulation.

## The Claisen condensation (23.7)
Esters do the same trick. The [[23 Definitions#Claisen condensation reaction|Claisen condensation]] joins two ester molecules (1 equiv NaOEt, then H₃O⁺) to give a **β-keto ester**. 2 ethyl ethanoate → ethyl 3-oxobutanoate (ethyl acetoacetate) + ethanol.

- The ester enolate adds to a second ester and gives a tetrahedral intermediate.
- **Difference from aldol**: the intermediate *expels* EtO⁻ (nucleophilic acyl substitution) instead of being protonated.
- The β-keto ester (pKa ≈ 11) is deprotonated by EtO⁻. This drives the reaction to completion, so a **full equivalent** of base is needed.
- An ester with only one α-H fails, because its product cannot be deprotonated.

<!-- oc-more -->
The Claisen condensation is the ester version of the aldol. An ester enolate attacks the C=O of another ester molecule. Because esters have an alkoxide leaving group, the tetrahedral intermediate kicks out RO⁻, giving a β-keto ester.

The reaction needs a full equivalent of base, because the product is deprotonated (its central CH₂ is very acidic), and this final step drives the equilibrium forward. Acid is added at the end to give the neutral β-keto ester.

> [!why] Why it matters
> β-Keto esters are the starting point for the acetoacetic ester synthesis (Ch 22). Nature uses Claisen reactions to build fatty acids.

## Mixed Claisen condensations (23.8)
These are clean only when one ester has **no α-H**, so it can only act as the acceptor. Good acceptors are ethyl benzoate, ethyl methanoate (formate), diethyl ethanedioate (oxalate) and diethyl carbonate.

- Ester + ketone works too ("Claisen-like") and gives a **β-diketone**, e.g. ethyl methanoate + a ketone.
- Ethyl ethanoate + diethyl ethanedioate (oxalate) → EtO₂C–CO–CH₂–CO₂Et, diethyl 2-oxobutanedioate (diethyl oxaloacetate).

<!-- oc-more -->
As with mixed aldols, mixed Claisen reactions work only if one ester cannot form an enolate. Esters such as ethyl benzoate and ethyl methanoate have no α-hydrogens and are useful partners.

Ketones can also be used as the enolate partner and attacked by an ester, giving β-diketones. Since ketones are more acidic than esters, they form the enolate preferentially.

> [!why] Why it matters
> The "no α-H" rule is the same as for mixed aldols. Learn the four standard non-enolisable acceptors.

## Dieckmann cyclisation (23.9)
The [[23 Definitions#Dieckmann cyclization|Dieckmann cyclisation]] is an intramolecular Claisen condensation of a diester.

- **1,6-diesters** (hexanedioates) → five-membered cyclic β-keto esters.
- **1,7-diesters** (heptanedioates) → six-membered cyclic β-keto esters (ethyl 2-oxocyclohexanecarboxylate).
- Then alkylate (NaOEt, RX) and hydrolyse/decarboxylate (H₃O⁺, heat) to make **2-alkylcycloalkanones**.

<!-- oc-more -->
The Dieckmann cyclisation is an intramolecular Claisen condensation. A diester with its two ester groups in the right positions forms a cyclic β-keto ester. 1,6-diesters give five-membered rings and 1,7-diesters give six-membered rings.

The product can be alkylated at the carbon between the two carbonyls, then hydrolysed and decarboxylated, giving a substituted cyclic ketone. This is a valuable way to make rings.

> [!why] Why it matters
> Dieckmann + alkylation + decarboxylation is a reliable route to substituted five- and six-membered ring ketones.

## The Michael reaction (23.10)
The [[23 Definitions#Michael reaction|Michael reaction]] is the **conjugate (1,4-) addition** of a stabilised enolate to the β carbon of an α,β-unsaturated carbonyl compound.

- **Donors**: β-diketones, β-keto esters, malonic esters, β-keto nitriles, nitroalkanes. These are acidic, "soft" and stable.
- **Acceptors**: enones, enals, α,β-unsaturated esters, thioesters, nitriles, amides, nitroalkenes.
- Product: a **1,5-dicarbonyl** compound. The new bond joins the donor α-C to the acceptor β-C.
- Only catalytic base is needed.

<!-- oc-more -->
The Michael reaction is a conjugate (1,4-) addition of an enolate to an α,β-unsaturated carbonyl compound. The enolate attacks the β-carbon, forming a new C–C bond and a new enolate, which is then protonated.

The best Michael donors are stabilised enolates, such as those from β-diketones or malonic esters. Common acceptors include propenal, butenone and propenenitrile. The product is a 1,5-dicarbonyl compound.

> [!why] Why it matters
> Simple enolates tend to add directly to C=O. Stabilised enolates add 1,4 instead, which gives a reliable way to make 1,5-dicarbonyls.

## The Stork enamine reaction (23.11)
An **enamine** (made from a ketone and a secondary amine such as pyrrolidine) is a neutral enolate equivalent. The N lone pair pushes electron density onto the α carbon.

In the [[23 Definitions#Stork enamine reaction|Stork enamine reaction]]:
1. ketone + R₂NH → enamine
2. enamine + α,β-unsaturated acceptor → Michael-type addition (iminium ion)
3. H₃O⁺ hydrolysis → **1,5-dicarbonyl** + R₂NH back

Advantages: enamines are neutral and easy to handle, and they let a *simple monoketone* act as a Michael donor.

![[mol-a8d2012d78.svg|296]]
*pyrrolidine enamine of cyclohexanone*

<!-- oc-more -->
Enamines, made from ketones and secondary amines, behave like enolates: the nitrogen's lone pair pushes electron density onto the α-carbon, making it nucleophilic. But enamines are neutral and easier to handle than enolates.

In the Stork reaction, an enamine adds to an α,β-unsaturated carbonyl in a Michael-type reaction. Hydrolysis then removes the amine and gives back the C=O, so the overall result is a Michael addition of a ketone.

> [!why] Why it matters
> The enamine is how you add an ordinary ketone in a Michael fashion. Type I aldolases use the same trick in your cells.

## The Robinson annulation (23.12)
An [[23 Definitions#Annulation|annulation]] builds a new ring onto a molecule. The [[23 Definitions#Robinson annulation reaction|Robinson annulation]] is:

**Michael addition** (β-diketone / β-keto ester / enamine + enone such as but-3-en-2-one) → **1,5-diketone** → **intramolecular aldol condensation** → a new **cyclohexenone** ring.

- It was used in the synthesis of steroids such as estrone. 2-Methylcyclopentane-1,3-dione was the donor.
- 2-Methylcyclohexane-1,3-dione + but-3-en-2-one gives the Wieland–Miescher ketone.

![[mol-f5de8197a8.svg|301]]
*Wieland–Miescher ketone*

<!-- oc-more -->
The Robinson annulation builds a new six-membered ring onto an existing ketone in two steps. First, a Michael reaction adds the ketone's enolate to an α,β-unsaturated ketone (such as butenone), giving a 1,5-diketone. Then an intramolecular aldol condensation closes a six-membered ring, giving a cyclohexenone.

This reaction is widely used to make steroids and other fused-ring compounds.

> [!why] Why it matters
> It turns two simple pieces into a fused six-membered ring with a useful enone. This is the classic way to build steroid and terpene skeletons.

## Biological carbonyl condensations (23.13) and Chemistry Matters
- **Aldolases** catalyse mixed aldol reactions, e.g. dihydroxyacetone phosphate + glyceraldehyde 3-phosphate → fructose 1,6-bisphosphate.
  - **Type I** (animals, plants): DHAP forms an **enamine** with a lysine –NH₂.
  - **Type II** (bacteria, fungi): an enolate forms and **Zn²⁺** activates the acceptor C=O as a Lewis acid.
- **Claisen condensations** build fatty acids. Malonyl ACP loses CO₂ to make a thioester enolate, which attacks an acyl–S–synthase to give acetoacetyl ACP.
- **Glycolysis**: fructose (a β-hydroxy ketone) is split by a **retro-aldol** reaction into two three-carbon pieces.
- Enzymes make mixed reactions selective, which would give mixtures in a flask.

<!-- oc-more -->
Cells use the same reactions to build and break carbon chains. Aldolase enzymes carry out aldol and retro-aldol reactions in glycolysis and gluconeogenesis, for example splitting fructose-1,6-bisphosphate into two three-carbon pieces.

Claisen condensations, using thioesters such as acetyl CoA instead of esters, build fatty acids and terpenoids. The enzyme's active site holds everything in place and controls the stereochemistry.

> [!why] Why it matters
> "Biochemistry is carbonyl chemistry": the four carbonyl reactions (addition, acyl substitution, α substitution, condensation) explain most metabolic pathways (Ch 29).

## Common mistakes

> [!mistake] Joining the wrong atoms
> In an aldol the new C–C bond is between the **α carbon of the donor** and the **carbonyl carbon of the acceptor**. It is never C=O to C=O. Check that the product's two O atoms are 1,3 (β-hydroxy carbonyl).

> [!mistake] Thinking hydroxide just leaves from any alcohol
> HO⁻ leaves easily only from a β-hydroxy carbonyl, via the enolate (E1cB). Simple alcohols are not dehydrated by base.

> [!mistake] Using catalytic base for a Claisen
> Claisen and Dieckmann reactions need a **full equivalent** of alkoxide, because the β-keto ester product is deprotonated. That deprotonation is what drives the equilibrium.

> [!mistake] Wrong alkoxide or using NaOH with esters
> Use NaOEt with ethyl esters (NaOMe with methyl esters). A different alkoxide causes transesterification, and NaOH hydrolyses (saponifies) the ester.

> [!mistake] Mixing two enolisable partners
> Ethanal + propanone, or ethyl ethanoate + ethyl propanoate, gives a mixture of four products. One partner must have no α-H, or be much more acidic.

> [!mistake] Adding the Michael donor to the C=O
> The donor adds to the **β carbon** of the C=C–C=O system (1,4-addition), giving a 1,5-dicarbonyl compound, not an alcohol.

> [!mistake] Using a primary amine for a Stork reaction
> Primary amines give imines. Enamines need a **secondary** amine such as pyrrolidine, morpholine or (CH₃)₂NH.

> [!mistake] Wrong ring size in intramolecular reactions
> Count the atoms. 1,4-diketones give 5-rings, 1,5-diketones give 6-rings. 1,6-diesters give 5-rings and 1,7-diesters give 6-rings in a Dieckmann. A 3- or 4-membered ring is not formed when a strain-free option exists.

> [!mistake] Forgetting the dehydration in a Robinson annulation
> The final product is an α,β-unsaturated **cyclohexenone**. The C=C is conjugated with the new C=O and sits at the ring-fusion carbon.

## Links to related chapters
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: enols, enolates, LDA, pKa of carbonyl compounds and the acetoacetic/malonic ester syntheses used after Claisen and Dieckmann reactions.
- [[19 Simple Notes|19 · Aldehydes and Ketones: Nucleophilic Addition Reactions]]: nucleophilic addition to C=O, enamine and iminium chemistry, conjugate addition to enones.
- [[21 Simple Notes|21 · Carboxylic Acid Derivatives: Nucleophilic Acyl Substitution Reactions]]: the addition–elimination step that ends a Claisen condensation.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: the E1cB mechanism behind aldol dehydration.
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: why conjugated enones are extra stable and absorb in the UV.
- [[29 Simple Notes|29 · The Organic Chemistry of Metabolic Pathways]]: aldolases, fatty-acid synthesis and glycolysis use these reactions.


## Data you'll use
[[T6.5 Equilibrium constants for acids and bases]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T1.6 Physical constants]] · [[T5.4 Organic compounds - traditional and systematic names]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 23})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 23, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
