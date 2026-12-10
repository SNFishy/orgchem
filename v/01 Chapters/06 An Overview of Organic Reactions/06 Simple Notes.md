---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 6
page: "simple"
tags: ["oc/ch06", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] **Simple** [[06 Mechanisms|Mechanisms]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Simple Notes|◀ 5]] [[07 Simple Notes|7 ▶]]

# 6 · An Overview of Organic Reactions (simple)

> [!lede]
> Short notes for chapter 6: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 6, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 6})
```

> [!oneline] In one sentence
> Almost every organic reaction is an addition, elimination, substitution or rearrangement that happens either by electron pairs moving from an electron-rich nucleophile to an electron-poor electrophile (polar) or by single electrons pairing up (radical), and energy diagrams tell us how far (ΔG°) and how fast (ΔG‡) it goes.

## Four kinds of reaction (6.1)
Organic chemistry has millions of compounds but only a few *kinds* of change:
- [[06 Definitions#Addition reactions|Addition]]: two molecules join into one, nothing left over (ethene + HBr → bromoethane).
- [[06 Definitions#Elimination reactions|Elimination]]: one molecule splits into two, often losing H₂O or HBr (cyclohexanol → cyclohexene + H₂O).
- [[06 Definitions#Substitution reactions|Substitution]]: two molecules swap parts (CH₃Br + KOH → CH₃OH + KBr).
- [[06 Definitions#Rearrangement reactions|Rearrangement]]: one molecule reshuffles into an isomer (DHAP → glyceraldehyde 3-phosphate in glycolysis).

Count the molecules on each side: 2 → 1 is addition, 1 → 2 is elimination, 2 → 2 is substitution, 1 → 1 (same formula) is rearrangement.

> [!why] Why it matters
> Naming the kind of reaction is the first step to predicting the product and the mechanism.

## How reactions happen: mechanisms (6.2)
A [[06 Definitions#Mechanism|mechanism]] is the step-by-step story of which bonds break and form, and in what order.
- A bond can break **heterolytically** (both electrons go to one atom → ions) — drawn with a full curly arrow. See [[06 Definitions#Heterolytic bond breakage|heterolytic bond breakage]].
- Or **homolytically** (one electron each → radicals) — drawn with a half-headed "fish-hook" arrow. See [[06 Definitions#Homolytic bond breakage|homolytic bond breakage]].
- Bonds form the same two ways in reverse.

Reactions using electron pairs are [[06 Definitions#Polar reaction|polar reactions]] (the vast majority). Reactions using single electrons are [[06 Definitions#Radical reaction|radical reactions]]. A third, rarer class are pericyclic reactions (Chapter 30).

> [!why] Why it matters
> Every mechanism later in the book is built from these two ways of moving electrons.

## Polar reactions: nucleophiles and electrophiles (6.3)
Bonds to O, N, F or Cl make carbon δ+ (electron-poor); bonds to metals (Li, Mg) make carbon δ−. Protonating an –OH makes the carbon even more δ+, which is why so many reactions are acid-catalysed. Big atoms such as S and I have high [[06 Definitions#Polarizability|polarisability]], so C–S and C–I bonds react as if polar.

The rule is simple: **electron-rich attacks electron-poor**.
- A [[06 Definitions#Nucleophile|nucleophile]] donates an electron pair (lone pair or π bond): HO⁻, Cl⁻, NH₃, H₂O, alkenes. It is a Lewis base.
- An [[06 Definitions#Electrophile|electrophile]] accepts an electron pair: H⁺/HBr, CH₃Cl, C=O carbon, BF₃, NO₂⁺. It is a Lewis acid.
- Many neutral molecules can be both (water, carbonyl compounds, methylamine).

![[mol-9177494e3a.svg|220]]
*methanal: the δ+ carbonyl carbon is electrophilic, the O lone pairs are nucleophilic*

> [!why] Why it matters
> Spotting the nucleophile and electrophile tells you where the first curly arrow starts and ends.

## A worked polar example: HBr + ethene (6.4)
The C=C π electrons sit above and below the plane, are easy to reach and are electron-rich, so alkenes behave as nucleophiles. HBr is a strong acid, so it is an electrophile.
1. The π bond attacks H of HBr; the H–Br pair goes to Br. One carbon is left with only six electrons: a [[06 Definitions#Carbocation|carbocation]].
2. Br⁻ donates a lone pair to the positive carbon → bromoethane.

This is an [[06 Definitions#Electrophilic addition reaction|electrophilic addition reaction]]. With 2-methylpropene the H goes to the CH₂ end so the positive charge sits on the carbon with two methyl groups (a more stable tertiary cation).

![[mech-ch06-hbr-addition-ethene-s1-7ab140ea87.svg]]
![[mech-ch06-hbr-addition-ethene-s2-d23b2ea663.svg]]

> [!why] Why it matters
> This two-step pattern (electrophile adds, carbocation captured) is the core of Chapters 7–8.

## Drawing curly arrows (6.5)
Four rules keep your arrows honest:
- **Rule 1** — arrows go *from* the electrons (lone pair or bond) *to* the electron-poor atom. Never from an H⁺ or a + sign.
- **Rule 2** — a negative nucleophile becomes neutral; a neutral nucleophile becomes positive (e.g. NH₃ → R–NH₃⁺).
- **Rule 3** — a positive electrophile becomes neutral; a neutral electrophile pushes a pair onto an electronegative atom (O, N, halogen), which becomes negative.
- **Rule 4** — the octet rule: if a pair arrives at an atom that already has an octet (or H with 2), another pair must leave at the same time.

Together, Rules 2 and 3 mean **charge is conserved** across every step.

> [!why] Why it matters
> Correct arrows earn most of the marks in mechanism questions.

## Radical reactions (6.6)
A [[06 Definitions#Radical|radical]] has an unpaired electron and wants to pair it. It can:
- pull an atom off another molecule → [[06 Definitions#Radical substitution reaction|radical substitution]];
- add to a C=C → [[06 Definitions#Radical addition reaction|radical addition]].

Methane + Cl₂ under UV is a [[06 Definitions#Chain reaction|chain reaction]]:
- initiation: Cl₂ → 2 Cl·
- propagation: Cl· + CH₄ → HCl + ·CH₃, then ·CH₃ + Cl₂ → CH₃Cl + Cl·
- termination: any two radicals combine.

Radical chlorination gives mixtures when a molecule has several kinds of H. In biology, the enzyme cyclooxygenase uses radical steps to turn arachidonic acid into prostaglandins.

> [!why] Why it matters
> Radical chain reactions explain halogenation, polymer formation, ozone depletion and rancid fats.

## Equilibria and energy changes (6.7)
The [[06 Definitions#Equilibrium constant|equilibrium constant]] K tells you **how far** a reaction goes. Large K (> 10³) means essentially complete.
- K is linked to the [[06 Definitions#Gibbs free-energy change (ΔG)|Gibbs free-energy change]]: ΔG° = −RT ln K. Negative ΔG → [[06 Definitions#Exergonic|exergonic]] (favourable); positive → [[06 Definitions#Endergonic|endergonic]].
- ΔG = ΔH − TΔS. ΔH is the heat change (bond strengths): negative is [[06 Definitions#Exothermic|exothermic]], positive is [[06 Definitions#Endothermic|endothermic]]. ΔS is the change in disorder: additions (2 → 1) have negative ΔS; eliminations (1 → 2) positive.
- K says nothing about speed: petrol and oxygen have a huge K but do not react until lit.

> [!why] Why it matters
> Separating "how far" from "how fast" stops the classic exam error of saying a favourable reaction must be quick.

## Bond dissociation energies (6.8)
The [[06 Definitions#Bond dissociation energy, D|bond dissociation energy]] D is the energy to break a bond homolytically in the gas phase (CH₃–H: 439 kJ mol⁻¹). ΔH ≈ (bonds broken) − (bonds formed). Reactions are exothermic when weak bonds are swapped for strong ones. "High-energy" compounds such as ATP simply have relatively weak bonds that are easy to break.

> [!why] Why it matters
> Bond enthalpy calculations (Data Book T4.6) are a standard A-level calculation.

## Energy diagrams and transition states (6.9)
An [[06 Definitions#Energy diagram|energy diagram]] plots energy against the [[06 Definitions#Reaction coordinate|reaction coordinate]].
- The peak is the [[06 Definitions#Transition state|transition state]]: bonds half-made and half-broken; it cannot be isolated.
- The height from reactants to the peak is the [[06 Definitions#Activation energy|activation energy]] ΔG‡: it controls the **rate**.
- The height difference between reactants and products is ΔG°: it controls the **equilibrium**.
- Many organic reactions have ΔG‡ of 40–150 kJ mol⁻¹; below about 80 kJ mol⁻¹ they go at room temperature.

> [!why] Why it matters
> Sketching and reading energy profiles is a common exam skill.

## Intermediates (6.10)
In a multistep reaction, the species formed between steps (e.g. the carbocation) is an [[06 Definitions#Intermediate|intermediate]]. It sits in a dip between two transition states: more stable than the peaks, less stable than reactants or products, so usually it can't be isolated.
- Each step has its own ΔG‡ and ΔG°.
- The **overall** ΔG‡ is from the reactants to the **highest** transition state; the step with that peak is rate-determining.
- Enzymes split reactions into many small steps with small barriers and small energy changes.

> [!why] Why it matters
> Telling a transition state from an intermediate is a favourite exam question.

## Biological v laboratory reactions (6.11)
| Laboratory | Biological |
|---|---|
| organic solvent (ether, CH₂Cl₂) | water inside cells |
| wide temperature range, often no catalyst | body temperature, [[06 Definitions#Enzyme|enzyme]] catalysed |
| small reagents (Br₂, HCl, NaBH₄) | large [[06 Definitions#Coenzyme|coenzymes]] (ATP, NADH) |
| one catalyst works on many substrates | each enzyme is highly specific |

The substrate binds in the enzyme's [[06 Definitions#Active site|active site]]. With big biomolecules, focus on the small part that changes.

> [!why] Why it matters
> Later chapters always pair a lab reaction with its biological counterpart.

## Chemistry Matters: where do drugs come from?
About two-thirds of new drugs come from nature: unmodified [[06 Definitions#Natural product|natural products]], modified natural products, or biological molecules such as vaccines. Getting a drug through animal tests and three phases of human trials takes about 10 years, costs at least $500 million, and only about 20% of candidates make it.

> [!why] Why it matters
> Understanding reactions is what lets chemists make and modify these molecules.

## Common mistakes

> [!mistake] Arrow drawn from the wrong end
> Drawing the arrow from H⁺ (or from a + charge) to the alkene → arrows always start at electrons: from the π bond or lone pair **to** the electrophile.

> [!mistake] Charges not balanced
> Ending a step with a different total charge → check that the total charge is the same on both sides; a neutral nucleophile (NH₃, H₂O) becomes positive.

> [!mistake] Five-bonded carbon
> Adding an arrow to a carbon that already has four bonds without breaking one → obey the octet rule: a bond must leave as the new one forms.

> [!mistake] Full arrows in radical steps
> Using double-headed arrows for homolysis → radical steps use fish-hook arrows, one per electron.

> [!mistake] Confusing rate and equilibrium
> "K is large so the reaction is fast" → K (and ΔG°) tells you how far; ΔG‡ tells you how fast. The two are independent.

> [!mistake] Transition state = intermediate
> Calling the carbocation a transition state → intermediates sit in energy *minima* and have real lifetimes; transition states are *maxima* with partial bonds.

> [!mistake] Overall activation energy from the wrong step
> Using the largest individual step barrier → the overall ΔG‡ is measured from the starting reactants to the highest transition state on the whole diagram.

> [!mistake] Exothermic ≠ exergonic
> Assuming every exothermic reaction is favourable → check TΔS too: ΔG = ΔH − TΔS, and ΔS in kJ, not J.

## Links to related chapters
- [[02 Simple Notes|02 · Polar Covalent Bonds; Acids and Bases]]: electronegativity, bond polarity, Lewis acids/bases and the first curly arrows.
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: carbocation stability, Markovnikov's rule and the Hammond postulate build on 6.4–6.10.
- [[08 Simple Notes|08 · Alkenes: Reactions and Synthesis]]: many more electrophilic additions to C=C.
- [[10 Simple Notes|10 · Organohalides]]: radical halogenation in detail (selectivity, allylic bromination).
- [[11 Simple Notes|11 · Reactions of Alkyl Halides: Nucleophilic Substitutions and Eliminations]]: SN1, SN2, E1, E2 — the substitution and elimination types introduced here.
- [[30 Simple Notes|30 · Orbitals and Organic Chemistry: Pericyclic Reactions]]: the third class of mechanism.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T4.4 Atomic radii and Pauling electronegativities]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T1.6 Physical constants]] · [[T2.1 Atomic masses, sizes and abundances]] · [[T6.2 Reaction kinetics]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 6})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 6, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
