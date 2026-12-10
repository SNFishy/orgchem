---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/study-tools"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Compare Tables"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Molecule Index|Molecules]] [[Formula and Data Sheet|Data Sheet]] [[Data Book Home|Data Book]] [[Reagents|Reagents]] [[Reaction Map|Reaction Map]] [[Named Reactions|Named]] **Compare**

# Compare Tables

> [!lede]
> 20 side-by-side tables for the things that get mixed up: SN1 vs SN2, aldehyde vs ketone, NaBH₄ vs LiAlH₄ and more

> [!about]- How this page works
> Each table ends with the common mix-ups and a quick check question.

Many lost marks come from mixing up two things that look alike: two mechanisms, two reagents, two tests or two kinds of isomer. Each section below puts the pair side by side. It starts with the **key difference** in one line, then gives a table to learn from, the usual mix-ups, and a quick check with a hidden answer. Links go to the chapter notes for the full story.

> [!why] How to use this page
> - Read the **Key difference** line first. If you can say it from memory, most of the table follows from it.
> - Cover one column and recall it from the other column. The rows are the usual exam angles: conditions, mechanism, observations, products.
> - Rows marked **(degree)** go beyond A-level. They are there for stretch and to explain *why* the A-level rule works.
> - Wording follows OCR A: "heat under reflux", "acidified potassium dichromate(VI)", "halogen carrier".

## SN1 vs SN2

**Key difference:** SN2 happens in **one step** with the nucleophile in the rate equation. SN1 happens in **two steps** through a **carbocation**, and the nucleophile is not in the rate equation.

| | SN1 | SN2 |
|---|---|---|
| Steps | Two: C–X breaks first (slow), then Nu attacks the carbocation | One: Nu attacks as C–X breaks (concerted) |
| Rate equation | rate = *k*[RX] (first order) | rate = *k*[RX][Nu⁻] (second order overall) |
| Substrate | 3° (also allylic and benzylic) | CH₃X > 1° > 2°; 3° does not react |
| What decides the rate | **Carbocation stability** | **Steric hindrance** at the carbon |
| Stereochemistry | Planar carbocation, so attack from either face gives a **racemic** mixture | Back-side attack gives **inversion** of configuration |
| Nucleophile | Weak, neutral (often the solvent, e.g. H₂O) | Strong, usually anionic (OH⁻, CN⁻, I⁻) |
| Solvent (degree) | Polar protic (water, alcohols) | Polar aprotic (propanone, DMSO, DMF) |
| Rearrangement | Possible (carbocation shifts) | Never |
| Example | (CH₃)₃CBr + H₂O → (CH₃)₃COH + HBr | CH₃CH₂CH₂Br + OH⁻ → CH₃CH₂CH₂OH + Br⁻ |

![[mol-f95951c0e5.svg|220]]
*2-bromo-2-methylpropane: tertiary, reacts by SN1*

> [!mistake] Common mix-ups
> - Saying SN2 gives a racemic product. SN2 gives **inversion**. SN1 gives (mostly) **racemisation**. (Degree: SN1 often gives a little extra inversion, because the leaving group briefly shields one face.)
> - Saying "the tertiary haloalkane is more stable". It is the **carbocation intermediate** that is more stable.
> - The 1 and 2 in the names give the **molecularity** of the rate-determining step. They are not the number of steps.

**Quick check:** (*R*)-2-bromobutane reacts with NaCN in DMSO. Which mechanism is it, and what is the product?

> [!check]- Answer
> SN2 (secondary carbon, strong anionic nucleophile, polar aprotic solvent). Inversion gives **(*S*)-2-methylbutanenitrile**, CH₃CH₂CH(CN)CH₃. CN takes the priority rank that Br had, so inversion also flips the label from *R* to *S*.

Chapter notes: [[11 Simple Notes]], [[05 Simple Notes]]

## E1 vs E2

**Key difference:** E2 removes H⁺ and the leaving group **together** in one step using a **strong base**. E1 first loses the leaving group to form a **carbocation**, then a weak base removes H⁺.

| | E1 | E2 |
|---|---|---|
| Steps | Two, through a carbocation | One (concerted) |
| Rate equation | rate = *k*[RX] | rate = *k*[RX][base] |
| Base | Weak (H₂O, ROH, HSO₄⁻) | Strong (OH⁻ or EtO⁻ in ethanol, KOC(CH₃)₃) |
| Substrate | 3° > 2°. Also acid dehydration of 2° and 3° alcohols | 3° > 2° > 1° (any, given a strong base) |
| Main alkene | Zaitsev (more substituted, more stable) | Zaitsev usually. A bulky base (KOC(CH₃)₃) gives Hofmann (less substituted) |
| Geometry (degree) | None needed | H and leaving group **anti-periplanar** |
| Competes with | SN1 (same carbocation) | SN2 |
| Example | 2-methylbutan-2-ol + conc H₃PO₄, heat → 2-methylbut-2-ene (major) | 2-bromopropane + NaOH in ethanol, heat → propene |

> [!mistake] Common mix-ups
> - Drawing the OH⁻ attacking **carbon** in an elimination. In elimination the base takes an **H on the carbon next to** the C–X carbon.
> - Forgetting that one substrate can give **several alkenes**: different positions, and *E* and *Z* forms. Check every β-carbon that has an H.
> - Thinking alcohol dehydration involves OH⁻ leaving. The acid first **protonates** –OH, so **water** is the leaving group.

**Quick check:** Butan-2-ol is heated with concentrated H₃PO₄. How many alkenes can form (stereoisomers included)?

> [!check]- Answer
> **Three:** but-1-ene, (*E*)-but-2-ene and (*Z*)-but-2-ene. But-2-ene is the major product (Zaitsev), and mostly the *E* isomer.

Chapter notes: [[11 Simple Notes]], [[17 Simple Notes]]

## Substitution vs elimination (how to decide)

**Key difference:** the same OH⁻ can act as a **nucleophile** (attacks C, gives substitution) or as a **base** (removes H, gives elimination). The **conditions** and the **substrate** decide which.

| | Favours substitution | Favours elimination |
|---|---|---|
| Solvent | **Water** (aqueous NaOH) | **Ethanol** (ethanolic NaOH or KOH) |
| Temperature | Warm | Hot (heat under reflux) |
| Reagent | Good nucleophile, weak base (CN⁻, I⁻, NH₃, H₂O) | Strong or bulky base (EtO⁻, KOC(CH₃)₃) |
| Concentration of base | Dilute | Concentrated |
| Substrate | 1° (SN2 is easy) | 3° (SN2 is blocked) |
| Organic product | Alcohol, nitrile, amine | Alkene |
| Example | CH₃CHBrCH₃ + NaOH(aq), warm → propan-2-ol | CH₃CHBrCH₃ + NaOH(ethanol), heat → propene |

> [!mistake] Common mix-ups
> - Writing "NaOH" without saying **aqueous** or **ethanolic**. The solvent is the mark.
> - Thinking you get only one product. In practice you get a **mixture**. The conditions only decide which product is **major**.
> - Saying the high temperature favours elimination "because it needs more energy" with nothing else. Better: elimination makes **more product molecules** (ΔS > 0), so the −*T*ΔS term matters more at high *T* (degree reasoning).

**Quick check:** Which conditions turn 1-bromopropane into (a) propan-1-ol and (b) propene?

> [!check]- Answer
> (a) **NaOH(aq)**, warm or heat under reflux (nucleophilic substitution). (b) **NaOH in ethanol**, heat under reflux (elimination).

Chapter notes: [[11 Simple Notes]], [[10 Simple Notes]]

## Electrophilic addition (alkenes) vs electrophilic substitution (arenes)

**Key difference:** an alkene **adds** the electrophile and loses its π bond. Benzene **swaps an H for the electrophile** so that it keeps its delocalised, aromatic π system.

| | Electrophilic addition (alkene) | Electrophilic substitution (arene) |
|---|---|---|
| π electrons | Localised in one C=C (high electron density) | Delocalised over 6 C (lower electron density) |
| Electrophiles | Br₂, HBr, H₂O (with H₃PO₄ catalyst) | NO₂⁺, Br⁺, RC≡O⁺, R⁺ |
| Catalyst | Usually none | Needed to **make** a strong electrophile (conc H₂SO₄, or a halogen carrier such as AlCl₃ or FeBr₃) |
| Intermediate | Carbocation | Arenium (Wheland) ion: a positive charge delocalised over 5 C |
| Second step | Anion (Br⁻) **adds** to C⁺ | **H⁺ is lost**, which restores aromaticity |
| Product | Saturated addition product | Substituted arene + HX or H₂O |
| Regiochemistry | Markovnikov (via the more stable carbocation) | Set by existing substituents (2,4- or 3-directing) |
| Example | CH₂=CH₂ + Br₂ → CH₂BrCH₂Br | C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (conc H₂SO₄, about 50 °C) |

> [!mistake] Common mix-ups
> - Drawing Br⁻ adding to the arenium ion. That would destroy aromaticity. The ion **loses H⁺** instead.
> - Leaving out the equation for **making the electrophile** (for example HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻) and the step that **regenerates the catalyst**.
> - Drawing the delocalised ring in the intermediate as a full circle. It is a **horseshoe** covering 5 carbons, with + inside, and the sp³ carbon left out.

**Quick check:** Why does the arenium ion lose H⁺ rather than gain Br⁻?

> [!check]- Answer
> Losing H⁺ **restores the stable delocalised π system** (aromatic stabilisation, about 150 kJ mol⁻¹). Adding Br⁻ would give a non-aromatic, less stable product.

Chapter notes: [[08 Simple Notes]], [[16 Simple Notes]], [[15 Simple Notes]]

## Nucleophilic addition (aldehydes/ketones) vs nucleophilic acyl substitution

**Key difference:** both start with a nucleophile attacking the C=O carbon to make a tetrahedral intermediate. An aldehyde or ketone has **no leaving group**, so the intermediate is **protonated** (addition). An acyl compound **expels Y⁻** and re-forms C=O (substitution).

| | Nucleophilic addition | Nucleophilic acyl substitution |
|---|---|---|
| Substrate | RCHO, RCOR′ | RCOY: Y = Cl, OCOR, OR′, NH₂ |
| Group on the C=O carbon | H or R (H⁻ and R⁻ are very poor leaving groups) | Y, which can leave as Y⁻ |
| Tetrahedral intermediate | Alkoxide O⁻ is **protonated** | C=O **re-forms** and Y⁻ leaves |
| C=O in product? | No: product carbon is sp³ | Yes: still a carbonyl compound |
| Typical products | Alcohols, hydroxynitriles | Esters, amides, carboxylic acids |
| Other names | – | "Addition–elimination" (other boards) |
| Example | CH₃CHO + HCN (KCN, H⁺) → CH₃CH(OH)CN | CH₃COCl + CH₃OH → CH₃COOCH₃ + HCl |
| Grignard (degree) | One R adds: ketone → 3° alcohol | Ester + **two** RMgX → 3° alcohol (substitution, then addition) |

> [!mistake] Common mix-ups
> - Drawing H⁻ or R⁻ leaving from an aldehyde or ketone intermediate. It does not happen.
> - Using HCN on its own for the arrows. The nucleophile is **CN⁻** (from KCN). The O⁻ then takes H⁺ from HCN or H₂O.
> - Thinking acyl substitution is a one-step SN2. It goes through a **tetrahedral intermediate** (degree).

**Quick check:** Propanoyl chloride and propanal each react with methanol. Which one gives a stable ester, and what kind of reaction is it?

> [!check]- Answer
> **Propanoyl chloride** gives methyl propanoate + HCl by **nucleophilic acyl substitution** (Cl⁻ leaves). Propanal can only add methanol reversibly (hemiacetal; acetal with acid catalyst, degree).

Chapter notes: [[19 Simple Notes]], [[21 Simple Notes]]

## Aldehyde vs ketone (tests and reactions)

**Key difference:** an aldehyde has an **H on the C=O carbon**, so it is easily **oxidised**. A ketone has two C groups there and is not.

| | Aldehyde, RCHO | Ketone, RCOR′ |
|---|---|---|
| C=O position | End of chain | Inside the chain |
| 2,4-DNP (Brady's reagent) | **Orange precipitate** | **Orange precipitate** |
| Tollens' reagent, warm | **Silver mirror** (Ag⁺ → Ag) | No change |
| Acidified K₂Cr₂O₇, heat | Orange → **green** (→ RCOOH) | Stays orange |
| Fehling's or Benedict's (other boards) | Blue → brick-red precipitate | No change |
| NaBH₄ reduction | → **primary** alcohol | → **secondary** alcohol |
| Reactivity with nucleophiles | Higher (less crowded, less +I donation) | Lower |
| Identifying which one | Melting point of the 2,4-DNP derivative compared with data | Same method |

![[mol-48c07d9be4.svg|229]]
*propanal: aldehyde, positive Tollens' test*

![[mol-4d78ab2c41.svg|220]]
*propanone: ketone, negative Tollens' test*

> [!mistake] Common mix-ups
> - Saying 2,4-DNP tells aldehydes from ketones. It detects **C=O in both**. Tollens' tells them apart.
> - Saying Tollens' reagent is "reduced to a silver mirror" with no species. **Ag⁺ is reduced** to Ag. The **aldehyde is oxidised** (to the carboxylate in alkaline Tollens').
> - Saying 2,4-DNP reacts with carboxylic acids or esters. It does not: their C=O is less electrophilic.

**Quick check:** C₃H₆O gives an orange precipitate with 2,4-DNP and no change with Tollens'. Name it.

> [!check]- Answer
> **Propanone.** C=O is present (2,4-DNP), and it is not an aldehyde (Tollens'), so it must be the ketone.

Chapter notes: [[19 Simple Notes]]

## Primary vs secondary vs tertiary alcohols

**Key difference:** the class is set by how many **carbons are bonded to the C–OH carbon**. Oxidation needs an **H on that carbon**, and a tertiary alcohol has none.

| | Primary (1°) | Secondary (2°) | Tertiary (3°) |
|---|---|---|---|
| C atoms on the C–OH carbon | 1 (or 0 for methanol) | 2 | 3 |
| Example | propan-1-ol | propan-2-ol | 2-methylpropan-2-ol |
| Acidified K₂Cr₂O₇ | Orange → green | Orange → green | **Stays orange** |
| Oxidation product | Aldehyde (**distil**). Carboxylic acid (**reflux**, excess oxidant) | Ketone (reflux) | None |
| Lucas test, ZnCl₂/conc HCl (not OCR) | No visible change at room temperature | Cloudy in about 3–5 min | Cloudy **at once** |
| Why the Lucas order | 1° carbocation too unstable | 2° carbocation (slow SN1) | 3° carbocation forms fast (SN1) |
| Dehydration (acid, heat) | Hardest | Easier | Easiest |

![[mol-7acb28aa81.svg|220]]
*2-methylpropan-2-ol: no H on the C–OH carbon, so no oxidation*

> [!mistake] Common mix-ups
> - Counting the OH groups, or the total carbons, to classify. Count only the **carbons on the C–OH carbon**.
> - Mixing up **distillation** (to stop at the aldehyde, which boils lower and is removed) with **reflux** (to go all the way to the acid).
> - Saying the 3° alcohol "reduces the dichromate" or "turns it green". A 3° alcohol gives **no colour change**.

**Quick check:** Butan-2-ol and 2-methylpropan-2-ol are both C₄H₁₀O. Give a test to tell them apart, with observations.

> [!check]- Answer
> Heat with **acidified potassium dichromate(VI)**. Butan-2-ol (2°): **orange → green** (butanone forms). 2-Methylpropan-2-ol (3°): **stays orange**.

Chapter notes: [[17 Simple Notes]]

## NaBH₄ vs LiAlH₄

**Key difference:** both deliver **H⁻ (hydride)** as a nucleophile. NaBH₄ is **mild** and reduces only aldehydes and ketones. LiAlH₄ is **powerful** and also reduces acids, esters, amides and nitriles.

| | NaBH₄ | LiAlH₄ |
|---|---|---|
| Strength | Mild, selective | Powerful, unselective |
| Solvent | Water, methanol or ethanol | **Dry** ether or THF, then aqueous work-up |
| With water | Stable enough to use in water | Reacts **violently** (gives H₂) |
| Aldehyde → 1° alcohol | Yes | Yes |
| Ketone → 2° alcohol | Yes | Yes |
| Carboxylic acid or ester → 1° alcohol | **No** | Yes |
| Amide or nitrile → amine | No | Yes |
| C=C (not conjugated) | No | No |
| A-level equation | Use [H]: CH₃CHO + 2[H] → CH₃CH₂OH | Same [H] notation |

> [!mistake] Common mix-ups
> - Saying NaBH₄ reduces C=C. Neither hydride does. Use **H₂ with a Ni catalyst** for C=C (and, at A-level, for nitriles → amines).
> - Writing H⁺ or H· as the nucleophile in the mechanism. It is **H⁻** (hydride) attacking δ+ C, then the O⁻ is protonated (by water).
> - Forgetting to balance the [H]. Aldehyde or ketone → alcohol needs **2[H]**.

**Quick check:** 4-Oxopentanoic acid, CH₃COCH₂CH₂COOH, is treated with (a) NaBH₄ and (b) excess LiAlH₄ then water. Give each product.

> [!check]- Answer
> (a) Only the ketone is reduced: **4-hydroxypentanoic acid**, CH₃CH(OH)CH₂CH₂COOH. (b) Both groups are reduced: **pentane-1,4-diol**, CH₃CH(OH)CH₂CH₂CH₂OH.

![[mol-5e8b4288db.svg|301]]
*4-oxopentanoic acid: ketone and acid in one molecule*

Chapter notes: [[17 Simple Notes]], [[19 Simple Notes]], [[21 Simple Notes]]

## Acid vs base hydrolysis of esters

**Key difference:** acid hydrolysis is **reversible** and gives the **carboxylic acid**. Base hydrolysis goes to **completion** and gives the **carboxylate salt**.

| | Acid hydrolysis | Base hydrolysis (saponification) |
|---|---|---|
| Reagent | Dilute H₂SO₄ or HCl | NaOH(aq) |
| Conditions | Heat under reflux | Heat under reflux |
| Role of the reagent | H⁺ is a **catalyst** | OH⁻ is **used up** (degree: "base-promoted") |
| Extent | Reversible equilibrium, incomplete | Goes to completion |
| Why | Reverse of esterification | Carboxylate ion (RCOO⁻) cannot be attacked by the alcohol |
| Products | RCOOH + R′OH | RCOO⁻Na⁺ + R′OH |
| To get the free acid | Already formed | Add a strong acid (e.g. HCl) afterwards |
| Example | CH₃COOCH₂CH₃ + H₂O ⇌ CH₃COOH + CH₃CH₂OH | CH₃COOCH₂CH₃ + NaOH → CH₃COONa + CH₃CH₂OH |

> [!mistake] Common mix-ups
> - Writing RCOOH as the product of alkaline hydrolysis. In NaOH you get **RCOO⁻Na⁺**.
> - Writing ⇌ for base hydrolysis, or → for acid hydrolysis.
> - Putting H₂O in the alkaline equation. NaOH supplies the OH⁻ that ends up in the alcohol.

**Quick check:** A fat (a triester of propane-1,2,3-triol) is boiled with NaOH(aq). What are the products, and what are they used for?

> [!check]- Answer
> **Propane-1,2,3-triol (glycerol)** + **3 sodium salts of the fatty acids**. The salts are **soaps**.

Chapter notes: [[21 Simple Notes]], [[27 Simple Notes]]

## Acyl chlorides vs acid anhydrides vs esters vs amides (reactivity)

**Key difference:** reactivity follows **leaving-group ability**. Cl⁻ is the best leaving group (weakest base). NH₂⁻ is the worst. Lone-pair donation from Y into C=O also rises along the same order, which makes the C=O carbon less δ+.

| | Acyl chloride, RCOCl | Anhydride, (RCO)₂O | Ester, RCOOR′ | Amide, RCONH₂ |
|---|---|---|---|---|
| Reactivity | Highest | High | Low | Lowest |
| Leaving group (pKa of conj. acid) | Cl⁻ (HCl, −7) | RCOO⁻ (about 5) | R′O⁻ (about 16) | NH₂⁻ (about 35) |
| With water | Violent at room temperature, **steamy fumes** of HCl | Slow, warm → 2 RCOOH | Needs acid or base and **reflux** | Needs **prolonged** reflux with acid or base |
| With an alcohol | Ester + HCl, room temperature | Ester + RCOOH, warm | Transesterification (acid catalyst, degree) | No reaction |
| With NH₃ or an amine | Amide + NH₄Cl | Amide + RCOO⁻NH₄⁺ | Slow (degree) | No reaction |
| With phenol | Phenyl ester (phenol is too weak a nucleophile for RCOOH) | Phenyl ester (used to make aspirin) | No | No |
| By-product | HCl (corrosive) | RCOOH (safer) | R′OH | NH₃ |

![[mol-92d6747171.svg|220]]
*ethanoyl chloride: most reactive*

![[mol-1de6d93dd2.svg|220]]
*ethanamide: least reactive*

> [!mistake] Common mix-ups
> - Explaining the order by the size of Y, or by bond strength alone. Explain it with **leaving-group ability** (weaker base = better leaving group) and with **lone-pair donation** into C=O.
> - Forgetting the **2 mol** of NH₃ (or amine) needed with acyl chlorides. The second mole reacts with HCl to form NH₄Cl.
> - Saying anhydrides are used industrially because they are "more reactive". They are **less** reactive than acyl chlorides. They are cheaper, less corrosive and do not make HCl.

**Quick check:** Put these in order of how fast they react with water, fastest first: ethanamide, ethanoyl chloride, ethyl ethanoate, ethanoic anhydride.

> [!check]- Answer
> **Ethanoyl chloride > ethanoic anhydride > ethyl ethanoate > ethanamide.**

Chapter notes: [[21 Simple Notes]]

## Phenol vs alcohol vs carboxylic acid (acidity and tests)

**Key difference:** all three have O–H, but the **anion** is stabilised differently: charge **localised** on O (alkoxide), **delocalised into the ring** (phenoxide), or **delocalised over two O** (carboxylate).

| | Alcohol (ethanol) | Phenol | Carboxylic acid (ethanoic) |
|---|---|---|---|
| pKa | 16 | 9.9 | 4.8 |
| Sodium metal | Fizzes (H₂) | Fizzes (H₂) | Fizzes (H₂) |
| NaOH(aq) | No reaction | Reacts → sodium phenoxide | Reacts → sodium ethanoate |
| Na₂CO₃ or NaHCO₃ | No reaction | **No fizzing** | **Fizzes (CO₂)** |
| Bromine water | No change | Decolourises, **white precipitate** (2,4,6-tribromophenol) | No change |
| Esterification | With RCOOH + conc H₂SO₄ catalyst | Needs an **acyl chloride or anhydride** | Is the acid partner |
| Acidified K₂Cr₂O₇ | 1° and 2° oxidised | Not used as a test | No reaction (except methanoic acid) |

![[mol-704f5d1443.svg|265]]
*2,4,6-tribromophenol: the white precipitate*

> [!mistake] Common mix-ups
> - Saying phenol fizzes with carbonate. It does **not**: phenol (pKa 9.9) is weaker than carbonic acid (pKa 6.4).
> - Using sodium metal to tell them apart. **All three** fizz with Na.
> - Explaining acidity by how easily the O–H breaks. The marks are for the **stability of the anion** (see [[Trends]]).

**Quick check:** Give two tests that, together, distinguish ethanol, phenol and ethanoic acid.

> [!check]- Answer
> **NaHCO₃(aq):** only ethanoic acid fizzes (CO₂ turns limewater milky). **Bromine water:** only phenol decolourises it and gives a white precipitate. Ethanol gives neither.

Chapter notes: [[17 Simple Notes]], [[20 Simple Notes]], [[02 Simple Notes]]

## Benzene vs alkene with Br₂

**Key difference:** an alkene's **localised** π electrons polarise Br₂ and **add** it at room temperature. Benzene's **delocalised** π electrons cannot polarise Br₂, so it needs a **halogen carrier**, and then it **substitutes**.

| | Alkene (cyclohexene) | Benzene |
|---|---|---|
| Reagent | Br₂ (bromine water, or Br₂ in an organic solvent) | Br₂ + **halogen carrier** (FeBr₃, AlBr₃ or Fe) |
| Conditions | Room temperature, dark | Room temperature, dry |
| Observation | Orange → **colourless** at once | No change without the carrier. With it: slow decolourisation, **steamy fumes** (HBr) |
| Reaction type | Electrophilic **addition** | Electrophilic **substitution** |
| Product | 1,2-dibromocyclohexane | Bromobenzene + HBr |
| Electron density | High (2 π electrons between 2 C) | Lower (6 π electrons spread over 6 C) |
| Electrophile | Br₂ polarised by the C=C (Br^δ+) | Br⁺ made by FeBr₃: Br₂ + FeBr₃ → Br⁺ + FeBr₄⁻ |
| Product keeps aromaticity? | Not relevant | Yes, which is why it substitutes |

> [!mistake] Common mix-ups
> - Saying benzene "does not react with bromine". It does, **with a halogen carrier**.
> - Saying benzene is less reactive because it has **fewer** π electrons. It has **more** (6). They are **spread out**, so the electron density is lower.
> - Forgetting that **phenol** decolourises bromine water with no catalyst: the O lone pair feeds electron density into the ring.

**Quick check:** Explain why cyclohexene decolourises bromine water but benzene does not.

> [!check]- Answer
> Cyclohexene has **localised π electrons** in the C=C, giving **high electron density** that **polarises Br₂** (induced dipole). Benzene's π electrons are **delocalised**, so the electron density is lower and it **cannot polarise Br₂** enough. Benzene also has extra stability that addition would destroy.

Chapter notes: [[08 Simple Notes]], [[16 Simple Notes]]

## Kekulé vs delocalised model of benzene

**Key difference:** the Kekulé model has **three fixed C=C bonds**. The real structure has **six identical bonds** and a ring of **delocalised π electrons**.

| | Kekulé model (cyclohexa-1,3,5-triene) | Delocalised model |
|---|---|---|
| Bonding | Alternating C=C and C–C | 6 p orbitals overlap sideways: a π ring above and below the plane |
| Bond lengths | Two lengths: 0.134 nm (C=C), 0.154 nm (C–C) | All **0.139 nm** (X-ray diffraction) |
| Enthalpy of hydrogenation | Predicted 3 × (−120) = **−360 kJ mol⁻¹** | Measured **−208 kJ mol⁻¹** |
| Stability | – | About **152 kJ mol⁻¹ more stable** (delocalisation energy) |
| Bromine water | Predicted to decolourise it | Does **not** |
| 1,2-Dibromobenzene isomers | Two predicted (Br–C=C–Br or Br–C–C–Br) | Only **one** exists |
| Shape | Planar, 120° | Planar regular hexagon, 120° |
| Degree | – | Aromatic: planar, cyclic, conjugated, 4n + 2 π electrons (Hückel) |

![[mol-3c7581646c.svg|220]]
*benzene: drawn as Kekulé, but every C–C bond is the same*

> [!mistake] Common mix-ups
> - Saying the bonds "flip between single and double". **Resonance forms are not real**. The molecule is always the delocalised structure.
> - Mixing up the numbers: −120 is **cyclohexene** (one C=C). −360 is the **Kekulé prediction**. −208 is **real benzene**. (Book: −118 and −206 kJ mol⁻¹.)
> - Saying benzene is more stable "because it is a ring". The reason is **delocalisation** of the π electrons.

**Quick check:** Use enthalpy data to show that benzene is more stable than the Kekulé structure.

> [!check]- Answer
> Kekulé predicts 3 × (−120) = −360 kJ mol⁻¹. The real value is −208 kJ mol⁻¹, so **152 kJ mol⁻¹ less** energy is released. Benzene is therefore 152 kJ mol⁻¹ **lower in energy (more stable)** than the Kekulé structure, because its π electrons are delocalised.

Chapter notes: [[15 Simple Notes]]

## Structural vs stereoisomers (E/Z vs optical)

**Key difference:** structural isomers have **different bonding (connectivity)**. Stereoisomers have the **same bonding** but a different **arrangement in space**. E/Z isomerism comes from a C=C. Optical isomerism comes from a **chiral centre**.

| | Structural isomers | E/Z isomers | Optical isomers (enantiomers) |
|---|---|---|---|
| Structural formula | Different | Same | Same |
| Cause | Different chain, position or functional group | **Restricted rotation** about C=C | **Chiral centre**: C with **4 different** groups |
| Condition | – | **Two different groups on each** C of the C=C | Non-superimposable mirror images |
| Naming | Different names | *E* or *Z* (CIP priorities). cis/trans when each C has one H | *R* or *S* (degree). (+) or (−) |
| Physical properties | Different | Different (b.p., m.p., dipole) | **Identical**, except they rotate plane-polarised light in **opposite** directions |
| Chemical properties | Often different | Similar | Same, except with **other chiral** molecules (enzymes, drugs) |
| Example | butan-1-ol and 2-methylpropan-2-ol | (*E*)- and (*Z*)-but-2-ene | (*R*)- and (*S*)-butan-2-ol |

![[mol-477098c97a.svg|229]]
*(E)-but-2-ene*

![[mol-b26b0754bd.svg|220]]
*one enantiomer of butan-2-ol (chiral centre at C2)*

> [!mistake] Common mix-ups
> - Assuming cis always means *Z*. Not when the groups used for cis/trans are not the higher-priority ones. For example, 2-bromobut-2-ene with the two CH₃ groups cis is ***E*** (Br outranks CH₃).
> - Marking C=C carbons or CH₂ groups as chiral centres. A chiral centre needs **four different groups** on an sp³ carbon.
> - Saying optical isomers have different boiling points. Enantiomers have **identical** physical properties apart from the direction they rotate plane-polarised light. (Degree: diastereomers do differ, and *meso* compounds have chiral centres but are not chiral.)

**Quick check:** How many stereoisomers does pent-3-en-2-ol, CH₃CH=CHCH(OH)CH₃, have?

> [!check]- Answer
> **Four.** The C=C has *E*/*Z* (each C carries H and a different group), and C2 is a chiral centre. That gives 2 × 2 = 4: (*E*,*R*), (*E*,*S*), (*Z*,*R*), (*Z*,*S*).

Chapter notes: [[05 Simple Notes]], [[07 Simple Notes]], [[03 Simple Notes]]

## Addition vs condensation polymers

**Key difference:** addition polymers form from **C=C monomers** with **nothing lost**. Condensation polymers join **two different functional groups** and **lose a small molecule** (H₂O or HCl) at every link.

| | Addition polymer | Condensation polymer |
|---|---|---|
| Monomer | Has a C=C | Has two functional groups (or two monomers with one type each) |
| Small molecule lost | None | H₂O (or HCl from acyl chlorides) |
| Backbone | C–C only | Contains **ester** (–COO–) or **amide** (–CONH–) links |
| Repeat unit | Same atoms as the monomer, C=C now single | Monomers minus H₂O |
| Examples | Poly(ethene), poly(propene), PVC, PTFE | Polyesters (PET/Terylene, PLA), polyamides (nylon-6,6, Kevlar, proteins) |
| Breakdown | Inert, not biodegradable. Recycle, burn for energy, or feedstock recycling | **Hydrolysed** by acid or alkali. Some biodegradable |
| Mechanism type (degree) | Chain-growth (radical, cationic, anionic, Ziegler–Natta) | Usually step-growth |

![[mol-ddbc144517.svg|338]]
*benzene-1,4-dicarboxylic acid: a monomer for PET*

> [!mistake] Common mix-ups
> - Leaving the C=C in the repeat unit of an addition polymer, or forgetting the **extension bonds** through the brackets.
> - Putting the side groups in the main chain (for example drawing poly(propene) as –CH₂CH₂CH₂–). The **CH₃ is a branch**.
> - For condensation, writing n H₂O instead of **2n H₂O** (or 2n − 1) when two monomers make each repeat unit.

**Quick check:** Ethane-1,2-diol and benzene-1,4-dicarboxylic acid polymerise. Which type of polymer forms, and what is the link?

> [!check]- Answer
> A **condensation polymer** (a **polyester**, PET). Each link is an **ester** group, –COO–, and H₂O is lost for each link formed.

Chapter notes: [[31 Simple Notes]], [[21 Simple Notes]]

## Amines vs amides (basicity)

**Key difference:** in an amine the N **lone pair is free** to accept H⁺, so amines are **basic**. In an amide the lone pair is **delocalised into the C=O**, so amides are **essentially neutral**.

| | Amine (ethylamine, CH₃CH₂NH₂) | Amide (ethanamide, CH₃CONH₂) |
|---|---|---|
| Functional group | –NH₂ on an alkyl or aryl C | –CONH₂ |
| N lone pair | Available (pushed up by +I alkyl group) | Delocalised over N–C=O |
| Basicity (pKa of conj. acid) | Basic (10.7) | Not basic (about −0.5, and protonates on **O**) |
| With HCl(aq) | Forms a salt: CH₃CH₂NH₃⁺Cl⁻ | No salt. Hydrolysed slowly on heating |
| Smell, litmus | Fishy. Aqueous solution turns red litmus blue | No base reaction |
| As a nucleophile | Good (reacts with haloalkanes and acyl chlorides) | Poor |
| Made by | NH₃ + haloalkane (excess NH₃, ethanol), or nitrile reduction | Acyl chloride + NH₃ or amine |
| Hydrolysis | Not applicable | Acid → RCOOH + NH₄⁺. Alkali → RCOO⁻ + NH₃ |

![[mol-6b0f791ea2.svg|220]]
*ethylamine: basic*

> [!mistake] Common mix-ups
> - Calling amides "weak bases like amines". The lone pair is **delocalised**, so they are not basic at all.
> - Forgetting **phenylamine** sits in between (pKa 4.6). Its lone pair is partly delocalised into the ring, so it is much weaker than ethylamine.
> - Thinking "amine" and "amide" can be swapped in a name. *Amide* always has the **C=O**.

**Quick check:** Explain why ethylamine is a stronger base than ethanamide.

> [!check]- Answer
> In **ethylamine**, the N lone pair is **localised** and the ethyl group **donates electrons** (+I), so the lone pair readily accepts H⁺. In **ethanamide**, the N lone pair is **delocalised** into the C=O, so it is much less available to accept H⁺.

Chapter notes: [[24 Simple Notes]], [[21 Simple Notes]]

## Radical vs ionic mechanisms

**Key difference:** radical mechanisms break bonds **homolytically** (one electron to each atom) and run as a **chain**. Ionic mechanisms break bonds **heterolytically** (both electrons to one atom) and involve **nucleophiles and electrophiles**.

| | Radical | Ionic (polar) |
|---|---|---|
| Bond fission | Homolytic | Heterolytic |
| Species | Radicals (an unpaired electron, written as a dot) | Ions, carbocations, nucleophiles, electrophiles |
| Curly arrows | **Half-headed** (fish-hook), one electron | **Full** arrows, an electron pair |
| Started by | UV light, high temperature, peroxides | Polar reagents. Often a catalyst or solvent |
| Stages | Initiation, propagation, termination | Usually 1–3 steps, no chain |
| Selectivity | Poor: mixtures, further substitution | Usually one main product |
| Example | CH₄ + Cl₂ → CH₃Cl + HCl (UV) | CH₂=CH₂ + Br₂ → CH₂BrCH₂Br |
| Other examples | Ozone depletion by Cl·, radical polymerisation | SN1/SN2, addition to C=C or C=O, nitration |

> [!mistake] Common mix-ups
> - Using full curly arrows in radical mechanisms. OCR does **not** ask for arrows in radical substitution. If you draw any, they must be **half-headed**.
> - Putting a radical in a termination step product, or two radicals in a propagation step. **Propagation**: one radical in, one radical out. **Termination**: two radicals in, none out.
> - Thinking Br₂ + alkene is radical because Br₂ is "a halogen like Cl₂ in the radical reaction". In the dark with an alkene it is **ionic** (electrophilic addition).

**Quick check:** Write the two propagation steps for the bromination of ethane in UV light.

> [!check]- Answer
> C₂H₆ + Br· → C₂H₅· + HBr
> C₂H₅· + Br₂ → C₂H₅Br + Br·

Chapter notes: [[06 Simple Notes]], [[10 Simple Notes]], [[03 Simple Notes]]

## Kinetic vs thermodynamic control

**Key difference:** the **kinetic** product forms **fastest** (lowest activation energy). The **thermodynamic** product is **most stable** (lowest energy). Which one you get depends on whether the reaction can **reverse**.

| | Kinetic control | Thermodynamic control |
|---|---|---|
| Major product | Forms fastest | Most stable |
| Decided by | Height of the **transition state** (*E*a) | Energy of the **product** (ΔG) |
| Conditions | **Low temperature**, short time | **Higher temperature**, longer time |
| Reversible? | No (products are trapped) | Yes (equilibrium is reached) |
| HBr + buta-1,3-diene | 1,2-addition: 3-bromobut-1-ene (0 °C: about 71%) | 1,4-addition: 1-bromobut-2-ene (40 °C: about 85%) |
| Why there | Br⁻ attacks the C⁺ nearest to it in the allylic cation | 1,4-product has the more substituted (more stable) C=C |
| A-level link | Boltzmann distribution, *E*a | Equilibrium, Le Chatelier |

![[mol-4f96bd3574.svg|220]]
*3-bromobut-1-ene: kinetic (1,2) product*

![[mol-3477d7546a.svg|265]]
*1-bromobut-2-ene: thermodynamic (1,4) product*

> [!mistake] Common mix-ups
> - Thinking the most stable product **always** forms the most. Only when the reaction is reversible and given enough time and energy.
> - Saying "high temperature speeds up the thermodynamic product only". High temperature speeds up **both**, but it also lets the kinetic product **reverse** and convert.
> - Mixing up ΔH (which product is lower) with *E*a (which product forms faster). They are different arrows on an energy profile.

**Quick check:** HBr adds to buta-1,3-diene at −80 °C. The mixture is then warmed to 40 °C. How does the product ratio change, and why?

> [!check]- Answer
> At −80 °C the **1,2-product** (kinetic) is major. On warming the addition becomes **reversible**, so the mixture equilibrates to mainly the **1,4-product**, which is more stable (more substituted C=C).

Chapter notes: [[14 Simple Notes]]

## ¹H NMR vs ¹³C NMR

**Key difference:** ¹³C NMR tells you **how many carbon environments** there are, as single peaks. ¹H NMR also tells you **how many H** are in each environment (peak area) and **how many H are on neighbouring carbons** (splitting).

| | ¹H NMR | ¹³C NMR |
|---|---|---|
| Nucleus and abundance | ¹H, 99.98% | ¹³C, only 1.1% (weaker signal) |
| Chemical shift range | 0–12 ppm | 0–220 ppm |
| Number of signals | Number of **H** environments | Number of **C** environments |
| Relative peak area (integration) | Ratio of H in each environment | Not used (not reliable) |
| Splitting | **n + 1 rule**: n = H on adjacent C | None (proton-decoupled, single peaks) |
| O–H and N–H | Broad singlet. Disappears with **D₂O** | Not seen |
| Standard and solvent | TMS = 0 ppm. CDCl₃ (no ¹H signal) | TMS = 0 ppm. CDCl₃ |
| Best for | Neighbours, numbers of H | Carbon skeleton, symmetry, C=O (160–220 ppm) |

![[mol-a6f56c2829.svg|220]]
*propan-2-ol: 2 C environments, 3 H environments*

> [!mistake] Common mix-ups
> - Using the n + 1 rule on a ¹³C spectrum. ¹³C peaks are **not split** as A-level spectra are run.
> - Counting the H **in** the environment for splitting. n is the number of H on **adjacent** carbons (O–H usually does not split, because it exchanges).
> - Explaining TMS only as "the standard". Give a reason: **one signal** (12 equivalent H, 4 equivalent C), **inert**, volatile, and it absorbs **upfield** of almost everything.

**Quick check:** How many peaks would propan-1-ol and propan-2-ol each give in ¹³C NMR? Describe the ¹H spectrum of propan-2-ol.

> [!check]- Answer
> ¹³C: propan-1-ol **3**, propan-2-ol **2**. ¹H of propan-2-ol: CH₃ (6H, **doublet**), CH (1H, **septet**/multiplet), OH (1H, **singlet**, disappears with D₂O). Area ratio 6 : 1 : 1.

Chapter notes: [[13 Simple Notes]]

## IR spectroscopy vs mass spectrometry

**Key difference:** IR tells you **which bonds (functional groups)** are present. Mass spectrometry tells you the **molar mass** (M⁺ peak) and gives **fragments** of the carbon skeleton.

| | Infrared (IR) spectroscopy | Mass spectrometry (MS) |
|---|---|---|
| What is measured | Absorption of IR radiation by bonds that **vibrate** (stretch, bend) | Mass-to-charge ratio (*m*/*z*) of **positive ions** |
| x-axis | Wavenumber, cm⁻¹ (4000–500) | *m*/*z* (no units) |
| Main information | Functional groups: O–H, C=O, N–H, C≡N | *M*r from the **M⁺ peak** (furthest right, ignore M+1) |
| Key signals | C=O 1630–1820. O–H (alcohol) 3200–3600, broad. O–H (acid) 2500–3300, very broad | M+1 (¹³C). M+2 for Cl (3 : 1) and Br (1 : 1) |
| Fingerprint | Below 1500 cm⁻¹: match against a database | Fragmentation pattern: match against a database |
| Fragments seen? | – | Only **cations** are detected. Radicals are not |
| Uses | Breathalysers (C–H in ethanol), greenhouse gas absorption | GC–MS in drug and forensic testing, sport |
| Does **not** tell you | *M*r, chain length | Functional group directly (only hints from fragment masses) |

> [!mistake] Common mix-ups
> - Calling the tallest peak the molecular ion. The tallest is the **base peak**. M⁺ is at the **highest m/z** (ignoring the small M+1).
> - Writing fragment ions without a **positive charge**, or showing the radical as the detected species.
> - Reading the broad O–H of a carboxylic acid (2500–3300) as an alcohol. Look for the **C=O as well**.

**Quick check:** A compound has M⁺ at *m*/*z* = 74 and IR peaks at 1715 cm⁻¹ and 2500–3300 cm⁻¹ (very broad). Identify it.

> [!check]- Answer
> C=O plus a very broad O–H means a **carboxylic acid**. Mr 74 = C₂H₅COOH, **propanoic acid**.

Chapter notes: [[12 Simple Notes]]

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
