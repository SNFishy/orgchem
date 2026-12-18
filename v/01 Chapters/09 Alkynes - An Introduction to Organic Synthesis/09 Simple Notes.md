---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 9
page: "simple"
tags: ["oc/ch09", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 9"]]})
```

> [!tabs]
> [[09 Source Notes|Source]] **Simple** [[09 Mechanisms|Mechanisms]] [[09 Flashcards|Flashcards]] [[09 Practice Questions|Questions]] [[09 Exam Paper|Paper]] [[09 Definitions|Defs]] [[09 Equations|Eqns]] [[08 Simple Notes|◀ 8]] [[10 Simple Notes|10 ▶]]

# 9 · Alkynes: An Introduction to Organic Synthesis (simple)

> [!lede]
> Notes for chapter 9: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 9, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 9, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 9})
```

> [!oneline] In one sentence
> Alkynes (C≡C) behave much like alkenes — they add HX, X₂ and water and can be reduced to cis or trans alkenes — but terminal alkynes are also weak acids whose anions build new C–C bonds, which makes them the ideal playground for learning how to plan a multistep synthesis backwards.

## Naming alkynes (9.1)
An [[09 Definitions#Alkyne|alkyne]] contains a carbon–carbon triple bond. Naming follows the alkane/alkene rules with the ending **-yne**:

- Find the longest chain that contains the triple bond; number from the end **nearer** the triple bond.
- Give the locant of the first triple-bond carbon: CH₃CH₂C≡CCH₃ is pent-2-yne.
- Two triple bonds → -diyne; a double and a triple bond → an [[09 Definitions#Enyne|enyne]] (hex-1-en-4-yne, never "ynene").
- In an enyne, number from the end nearer the *first* multiple bond of either kind; only in a tie does the double bond get the lower number.
- Substituent groups: ethynyl (HC≡C–), prop-2-yn-1-yl (HC≡CCH₂–).

![[mol-dee60a5777.svg|309]]
*hex-1-en-4-yne — the double bond is reached first from the left*

<!-- oc-more -->
Alkynes contain a C≡C triple bond and are named like alkenes, but ending in "-yne". Number the chain so the triple bond has the lowest number: CH₃C≡CCH₃ is but-2-yne. If a molecule has both a double and a triple bond, it is an "-enyne", and the multiple bond nearer the end gets the lower number; if there is a tie, the double bond wins.

A terminal alkyne has the triple bond at the end of the chain (R–C≡C–H); an internal alkyne has it in the middle. The difference matters because only terminal alkynes have an acidic hydrogen.

> [!why] Why it matters
> You cannot follow (or write) a synthesis if you cannot name the compounds in it; enyne numbering is a favourite trap.

## Making alkynes by double elimination (9.2)
- Add Br₂ to an alkene to get a [[09 Definitions#Vicinal dihalide|vicinal dihalide]] (Br on neighbouring carbons).
- Treat it with excess strong base (KOH in hot ethanol, or NaNH₂): two molecules of HBr are eliminated, one after the other — a twofold [[09 Definitions#Dehydrohalogenation|dehydrohalogenation]].
- The first elimination gives a [[09 Definitions#Vinylic halide|vinylic halide]] (Br on a C=C carbon); the second gives the triple bond.
- So alkene → alkyne takes just two operations: Br₂, then base. Example: stilbene (1,2-diphenylethene) → diphenylethyne.
- The detailed E2 mechanism comes in Chapter 11.

<!-- oc-more -->
Alkynes are made by removing two molecules of HX from a dihalide. Treating a 1,2-dibromide (made by adding Br₂ to an alkene) with two equivalents of a very strong base such as NaNH₂ removes HBr twice, creating two π bonds.

This gives a simple two-step route from an alkene to an alkyne: add Br₂, then eliminate twice. Ethyne itself is made industrially from methane or from calcium carbide and water.

> [!why] Why it matters
> This lets you turn the easy-to-get alkene functional group into an alkyne, opening up all the chemistry below.

## Structure and addition of HX and X₂ (9.3)
- Each triple-bond carbon is **sp** hybridised: one σ bond and two π bonds; the molecule is linear (180°). The C≡C bond (120 pm, ~965 kJ mol⁻¹ in ethyne) is the shortest and strongest C–C bond.
- Electrophiles add as they do to alkenes. One equivalent of HBr gives a vinylic bromide; two equivalents give a [[09 Definitions#Geminal dihalide|geminal dihalide]] (both Br on one carbon): hex-1-yne → 2-bromohex-1-ene → 2,2-dibromohexane.
- Orientation is Markovnikov; H and X usually add **trans**.
- Br₂ and Cl₂ also add trans: one equivalent → (E)-dihaloalkene; two → tetrahaloalkane.
- The cation involved would be a [[09 Definitions#Vinylic carbocation|vinylic carbocation]] — sp-hybridised and much less stable than an alkyl cation (secondary vinylic ≈ primary alkyl), so real mechanisms are often more complex.

<!-- oc-more -->
The triple bond is one σ bond and two π bonds, with sp carbons and a linear shape. Alkynes undergo electrophilic addition like alkenes, but usually a bit more slowly, because the vinylic carbocation formed is less stable.

With one equivalent of HBr or Br₂, an alkyne gives an alkene product; with two equivalents, the addition happens twice. HX adds in a Markovnikov way, so both halogens end up on the same carbon of a terminal alkyne.

> [!why] Why it matters
> The same "π electrons attack an electrophile" logic you learnt for alkenes carries straight over — but twice, because there are two π bonds.

## Hydration: ketones and aldehydes (9.4)
- **H₂O, H₂SO₄, HgSO₄**: Markovnikov addition of water. Hg²⁺ is the electrophile; the first product is an [[09 Definitions#Enol|enol]] (OH on a C=C carbon).
- The enol instantly rearranges to a ketone by [[09 Definitions#Keto–enol tautomerism|keto–enol tautomerism]] — the two forms are [[09 Definitions#Tautomer|tautomers]], and the keto form wins.
- A terminal alkyne gives only a methyl ketone (RCOCH₃); an unsymmetrical internal alkyne gives a mixture of two ketones.
- **Hydroboration–oxidation** (bulky disiamylborane, then H₂O₂/NaOH) puts OH on the *less* substituted carbon: a terminal alkyne gives an **aldehyde**. Internal alkynes give ketones.

![[mol-5e7348c571.svg|301]]
*hexan-2-one, from hex-1-yne + H₂O/H₂SO₄/HgSO₄*

<!-- oc-more -->
Adding water to an alkyne first gives an enol, a molecule with OH on a C=C. Enols are unstable and quickly rearrange to the C=O form (keto–enol tautomerism). So hydration of an alkyne gives a carbonyl compound.

With a mercury(II) catalyst in acid, water adds in a Markovnikov way, so a terminal alkyne gives a methyl ketone. Hydroboration–oxidation adds water anti-Markovnikov, so a terminal alkyne gives an aldehyde instead.

> [!why] Why it matters
> One terminal alkyne, two different carbonyl compounds — choosing the reagent chooses the product, which is exactly the control a synthesis needs.

## Reduction: alkane, cis or trans alkene (9.5)
- **H₂ over Pd/C**: all the way to the alkane (2 H₂ per C≡C).
- **H₂ over the [[09 Definitions#Lindlar catalyst|Lindlar catalyst]]** (Pd poisoned with lead and quinoline): stops at the alkene; both H atoms add to the same face (syn), so you get the **cis** alkene. Used industrially in vitamin A synthesis.
- **Li (or Na) in liquid NH₃** at −33 °C: a [[09 Definitions#Dissolving-metal reduction|dissolving-metal reduction]] giving the **trans** alkene.
- Li/NH₃ mechanism: electron in → [[09 Definitions#Anion radical|anion radical]] → takes H⁺ from NH₃ → vinylic radical → second electron → trans vinylic anion → takes H⁺. The radical flips freely but the anion does not, so the less hindered trans geometry is locked in.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/ce8f5b20a3.sdf", "svg": "07 Molecules/_svg/ce8f5b20a3.svg", "name": "(E)-but-2-ene (trans)", "role": "", "dashed": [], "note": "07 Molecules/(E)-but-2-ene (trans)"}], "h": 230})
```


<!-- oc-more -->
Alkynes can be reduced by different amounts, depending on the reagent. H₂ with a normal Pd catalyst reduces all the way to the alkane. H₂ with a deactivated Lindlar catalyst stops at the alkene, adding both H atoms to the same side to give a cis alkene.

Lithium metal in liquid ammonia also stops at the alkene, but gives the trans alkene, because the reaction goes through a radical anion that prefers the less crowded trans shape. So you can choose cis or trans just by choosing the reagent.

> [!why] Why it matters
> Alkynes are the standard way to make a pure cis or pure trans alkene — you pick the geometry by picking the reducing agent.

## Oxidative cleavage (9.6)
- O₃ or KMnO₄ split the triple bond completely.
- Internal alkyne → two carboxylic acids (RCO₂H + R′CO₂H).
- Terminal alkyne → RCO₂H + CO₂.
- Yields are often poor and the reaction is rarely used for synthesis — but it is very useful in "identify the unknown" problems, because the fragments tell you where the triple bond was.

<!-- oc-more -->
Strong oxidising agents such as ozone or KMnO₄ split the triple bond completely. An internal alkyne gives two carboxylic acids, one from each half. A terminal alkyne gives one carboxylic acid and CO₂.

As with alkenes, the products tell you where the triple bond was: join the two COOH carbons back together.

> [!why] Why it matters
> Working back from cleavage fragments to a structure is a classic exam puzzle.

## Alkyne acidity: acetylide anions (9.7)
- Terminal alkynes are weak acids (pKa ≈ 25) — far stronger than alkenes (44) or alkanes (≈ 60).
- NaNH₂ (conjugate acid NH₃, pKa 35) removes the ≡C–H proton completely to give an [[09 Definitions#Acetylide anion|acetylide anion]]. Hydroxide and alkoxides (conjugate acids ≈ 16) are too weak.
- Rule: a base works if its conjugate acid has a **higher** pKa than the acid you want to deprotonate.
- Why: the lone pair of an acetylide sits in an sp orbital with 50% [[09 Definitions#s character|s character]], held close to the nucleus; sp² (33%) and sp³ (25%) anions are less stable.

<!-- oc-more -->
A hydrogen on a triple-bonded carbon is unusually acidic for a C–H (pKa about 25, compared with 44 for an alkene C–H and 60 for an alkane C–H). The reason is that the carbon is sp, with 50% s character, so the lone pair of the anion is held close to the nucleus and is more stable.

A very strong base such as NaNH₂ (sodium amide) removes this proton to give an acetylide anion. Hydroxide is not strong enough, because water (pKa 15.7) is a stronger acid than the alkyne.

> [!why] Why it matters
> This is the one big difference between alkynes and alkenes, and it is what lets alkynes make C–C bonds.

## Alkylation of acetylide anions (9.8)
- An acetylide is a strong carbon nucleophile. With a primary alkyl bromide or iodide it substitutes the halogen (SN2): HC≡C⁻ + CH₃Br → HC≡CCH₃ + Br⁻. This is [[09 Definitions#Alkylation|alkylation]].
- Repeat it: HC≡CH → RC≡CH → RC≡CR′. Example: hex-1-yne + NaNH₂, then 1-bromobutane → dec-5-yne.
- **Only primary (or methyl) halides.** With secondary and tertiary halides the acetylide acts as a base and you get elimination (bromocyclohexane → cyclohexene).

<!-- oc-more -->
An acetylide anion is a good carbon nucleophile. It attacks primary haloalkanes in an SN2 reaction, replacing the halogen and forming a new C–C bond. So ethyne can be built up into propyne, but-1-yne and longer alkynes one step at a time.

The haloalkane must be primary (or methyl). With secondary or tertiary haloalkanes, the acetylide acts as a base instead and causes elimination, giving an alkene.

> [!why] Why it matters
> C–C bond formation is the heart of synthesis; this is the first general method you meet.

## An introduction to organic synthesis (9.9)
- Work **backwards** ([[09 Definitions#Retrosynthetic analysis|retrosynthetic analysis]]): look at the target and ask "what was its immediate precursor?", then repeat.
- Identify the functional group in the target and list the reactions you know that make it.
- Useful backward steps from this chapter: cis alkene ⇐ alkyne + H₂/Lindlar; trans alkene ⇐ alkyne + Li/NH₃; methyl ketone ⇐ terminal alkyne + HgSO₄; aldehyde ⇐ terminal alkyne + hydroboration; internal alkyne ⇐ acetylide + primary RX.
- Example (Worked Example 9.1): cis-hex-2-ene ⇐ hex-2-yne (Lindlar) ⇐ pent-1-yne + NaNH₂ then CH₃I.
- Keep the allowed starting material in mind, but do not start from it.

<!-- oc-more -->
Organic synthesis means planning a route to make a target molecule from simpler starting materials. The best approach is to work backwards (retrosynthesis): look at the target and ask "what was the last step?", then "what came before that?", until you reach compounds you can buy.

Alkyne chemistry is a good place to practise, because acetylide alkylation builds carbon chains and the triple bond can then be turned into alkanes, cis or trans alkenes, ketones or aldehydes.

> [!why] Why it matters
> Every later chapter adds reactions to this toolkit; the backwards-thinking habit is what turns a list of reactions into the ability to make things.

## Common mistakes

> [!mistake] Numbering an enyne from the wrong end
> Giving the double bond priority even when the triple bond is nearer the end. → Number to give the lowest locant to the first multiple bond of either kind; the double bond only wins a tie.

> [!mistake] Expecting an enol as the hydration product
> Writing CH₃C(OH)=CH₂ as the product of propyne + H₂O/HgSO₄. → The enol tautomerises at once; the isolated product is the ketone (propanone).

> [!mistake] Mixing up Lindlar and Li/NH₃
> → Lindlar = syn addition of H₂ = **cis** alkene. Li in NH₃ = **trans** alkene. Pd/C with excess H₂ = alkane.

> [!mistake] Using NaOH to make an acetylide
> → Water (pKa 15.7) is a far stronger acid than an alkyne (25), so HO⁻ cannot remove the alkyne proton. Use NaNH₂ (NH₃, pKa 35).

> [!mistake] Alkylating an acetylide with a secondary or tertiary halide
> → Acetylides are strong bases; 2° and 3° halides undergo E2 elimination. Plan the route so the halide is methyl or primary.

> [!mistake] Hydroborating a terminal alkyne with BH₃
> → BH₃ adds twice to a terminal alkyne. Use a bulky dialkylborane such as disiamylborane, then H₂O₂/NaOH, to get the aldehyde.

> [!mistake] Forgetting that a terminal alkyne made with NaNH₂ is deprotonated
> → Double elimination to a *terminal* alkyne with NaNH₂ needs a third equivalent of base (it forms the acetylide); add H₃O⁺ at the end to get the neutral alkyne back.

> [!mistake] Writing a single ketone from an unsymmetrical internal alkyne
> → Pent-2-yne + H₂O/HgSO₄ gives both pentan-2-one and pentan-3-one. Only terminal or symmetrical alkynes give one ketone.

> [!mistake] Working forwards from the starting material in a synthesis
> → Start at the target, identify its functional group, and ask for the immediate precursor; repeat until you reach the allowed starting materials.

## Links to related chapters
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: electrophilic addition, carbocation stability and Markovnikov's rule, applied here to C≡C.
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: oxymercuration, hydroboration, hydrogenation and halogen addition — the alkene versions of this chapter's reactions.
- [[02 Simple Notes|02 · Polar Covalent Bonds; Acids and Bases]]: pKa and predicting acid–base equilibria, used for acetylide formation.
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: the full SN2 and E2 mechanisms behind acetylide alkylation and double dehydrohalogenation.
- [[22 Simple Notes|22 · Carbonyl Alpha-Substitution Reactions]]: keto–enol tautomerism in depth.
- [[01 Simple Notes|01 · Structure and Bonding]]: sp hybridisation and the σ + 2π triple bond.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 9})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 9, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
