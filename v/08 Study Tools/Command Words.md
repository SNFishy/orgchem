---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/study-tools"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Command Words"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Molecule Index|Molecules]] [[Formula and Data Sheet|Data Sheet]] [[Data Book Home|Data Book]] [[Reagents|Reagents]] [[Reaction Map|Reaction Map]] [[Named Reactions|Named]] **Command Words**

# OCR Command Words

> [!lede]
> What each command word asks for, how marks are given, and real model answers from this vault's mark schemes

> [!about]- How this page works
> Open a *Model answer* box after you have tried the question yourself.

Every written question on an OCR paper starts with a **command word**. It tells you what kind of answer gets the marks. Below, each command word has what it asks for, how many marks it usually carries, the mistakes that cost marks in organic chemistry, and a model answer copied from this vault's own exam papers and mark schemes.

> [!why] How marks are given
> - **One ✓ = one mark.** Each ✓ in a mark scheme is a separate marking point. A 3-mark "Explain" needs three separate, correct points, so count your points against the marks.
> - **`/` means alternatives.** Any one of the wordings separated by `/` gets the mark. **ALLOW** lists other acceptable answers, **DO NOT ALLOW** lists near-misses that score nothing, and **IGNORE** marks extra material that neither gains nor loses.
> - **AO1, AO2 and AO3.** These are the assessment objectives. **AO1** is knowledge and understanding: recall a definition, reagent or mechanism (AO1.1 ideas, AO1.2 techniques). **AO2** is applying that knowledge to a given molecule or situation, including calculations (AO2.8). **AO3** is analysing, interpreting and evaluating: spectra, unfamiliar data, judging a method, planning a synthesis.
> - **ecf (error carried forward).** If an early part is wrong, later working that uses your wrong value correctly can still earn its marks. Always show your working so the examiner can award ecf.
> - **ORA (or reverse argument).** You can make the comparison either way round, for example "B is weaker" instead of "A is stronger".
> - **Level-of-response (`*`) questions.** The 6-mark questions marked with an asterisk are not marked point by point. The examiner reads the whole answer, places it in **Level 3 (5–6), Level 2 (3–4) or Level 1 (1–2)** using the indicative scientific points, then picks the higher or lower mark in that level based on how clear and well structured your line of reasoning is. Cover every part the question lists, and write in linked, logical paragraphs.

## Analyse

> [!oneline] What it wants
> Separate the information into its parts, say what each part shows, and use them together to reach a conclusion. In organic chemistry this almost always means going through spectra signal by signal.

**Typical marks:** 4–5, usually one mark per assigned signal or feature.

**Common mark-losing mistakes**
- Giving only the final structure without assigning each signal. The marks are for the assignments.
- Assigning a signal without using all three pieces of evidence: chemical shift, integration (number of H) and splitting (n + 1 neighbours).
- Forgetting that an N–H or O–H proton can couple, or forgetting that it exchanges with D₂O.
- Not checking the proposed structure against the molecular formula and the ¹³C peak count.

> [!worked]- Model answer from the vault
> **Chapter 26 paper, Q21(b)** · [[26 Exam Paper]] · [[26 Mark Scheme]]
>
> *Context:* Compound **X**, C₆H₁₁NO₃, is made from a naturally occurring amino acid. Its ¹H NMR spectrum:
>
> | ¹H NMR δ | Relative intensity | Splitting |
> |---|---|---|
> | 1.40 | 3 | doublet |
> | 2.02 | 3 | singlet |
> | 3.75 | 3 | singlet |
> | 4.60 | 1 | quintet (approx.) |
> | 6.30 | 1 | broad doublet |
>
> **Question:** Analyse the ¹H NMR spectrum. Assign each signal and explain the splitting of the signals at δ 1.40 and δ 4.60. [4]
>
> **Mark scheme (4 marks, AO3.1 ×4)**
> - δ 1.40 (3H, doublet): CH₃ on C–H, i.e. CH–CH₃; doublet because adjacent to one H (n + 1) ✓
> - δ 2.02 (3H, singlet): CH₃–C=O (acetyl), no adjacent H ✓
> - δ 3.75 (3H, singlet): O–CH₃ of an ester ✓
> - δ 4.60 (1H): N–CH(CH₃)–C=O; ≈ quintet because coupled to 3 H of CH₃ and 1 H of N–H (4 neighbours) ✓
>
> **Guidance:** Data Book 3.4. ALLOW δ 6.30 = N–H (amide), doublet from coupling to CH, as an alternative to any one of the first three marks only if the 4.60 explanation is also given.

## Calculate

> [!oneline] What it wants
> Work out a numerical answer. Show the relevant stages of your working, and give units and the requested number of significant figures or decimal places.

**Typical marks:** 1–4. There is usually one mark for each key step and one for the final value.

**Common mark-losing mistakes**
- Writing only the final number. If it is wrong you get nothing, but correct working can still earn method marks and ecf.
- Ignoring the "Give your answer to two decimal places / three significant figures" instruction. This often costs the final mark.
- Using the wrong Mr. Check the molecular formula of the organic compound carefully (for example in percentage yield or atom economy).
- Rounding intermediate values too early, or dropping units such as mol dm⁻³ or kJ mol⁻¹ when they are asked for.

> [!worked]- Model answer 1 from the vault
> **Chapter 17 paper, Q16(d)** · [[17 Exam Paper]] · [[17 Mark Scheme]]
>
> **Question:** Calculate the pH of a 0.0500 mol dm⁻³ aqueous solution of phenol. *K*a(phenol) = 1.26 × 10⁻¹⁰ mol dm⁻³. Give your answer to **two** decimal places. [2]
>
> **Mark scheme (2 marks, AO2.2 ×2)**
> - [H⁺] = √(1.26 × 10⁻¹⁰ × 0.0500) = 2.51 × 10⁻⁶ mol dm⁻³ ✓
> - pH = −log(2.51 × 10⁻⁶) = **5.60** ✓
>
> **Guidance:** ALLOW ecf from incorrect [H⁺]. Answer must be to 2 d.p. for the second mark.

> [!worked]- Model answer 2 from the vault
> **Chapter 5 paper, Q17(c)** · [[05 Exam Paper]] · [[05 Mark Scheme]]
>
> *Context:* 1.25 g of pure (−)-menthol in 25.0 cm³ of solution, in a 20.0 cm polarimeter tube, gave an observed rotation of −5.00°.
>
> **Question:** A synthetic sample of menthol was tested in the same way (1.25 g in 25.0 cm³, 20.0 cm tube). The observed rotation was −3.00°. Calculate the enantiomeric excess of the sample and the percentage of each enantiomer present. [3]
>
> **Mark scheme (3 marks, AO2.2 ×2 AO2.6)**
> - % ee = (−3.00/−5.00) × 100 = 60% ✓
> - (−)-menthol = (100 + 60)/2 = 80% ✓
> - (+)-menthol = 20% ✓
>
> **Guidance:** ALLOW ecf from % ee. ALLOW 80 : 20 written as a ratio for marks 2 and 3.

## Compare

> [!oneline] What it wants
> Give the similarities **and** the differences between two or more things. Each point should mention both items ("A …, whereas B …").

**Typical marks:** In these papers "Compare" appears in 6-mark level-of-response (`*`) questions.

**Common mark-losing mistakes**
- Writing two separate descriptions, one of each reaction, without ever setting them side by side. Use "whereas", "both", "unlike".
- Covering only differences. Similarities count too (for example, both go via an intermediate formed by removing an α-H).
- Leaving out one of the areas the question lists (intermediate, role of acid or base, products). Level 3 needs all of them.
- Stating the outcome (for example, "base gives bromoform") without the reason. "Compare and explain" needs both.

> [!worked]- Model answer from the vault (6-mark level of response)
> **Chapter 22 paper, Q20\*** · [[22 Exam Paper]] · [[22 Mark Scheme]]
>
> **Question:** Butanone, CH₃COCH₂CH₃, can be brominated in acidic solution (Br₂ in ethanoic acid) or in basic solution (Br₂ in aqueous NaOH).
> Compare and explain the mechanisms and outcomes of these two reactions. Include the role of the acid or base, the reactive intermediate, which α position reacts, and whether further halogenation or carbon–carbon bond cleavage occurs. [6]
>
> **Mark scheme (6 marks, level of response, AO1.1 ×2 AO2.1 ×2 AO3.1 ×2): indicative scientific points**
>
> *1. Acid-catalysed bromination (Br₂ in ethanoic acid)*
> - acid protonates the C=O oxygen, making the α-H more acidic; loss of α-H⁺ gives the **enol** (neutral, rate-determining step)
> - enol C=C (electron-rich, activated by O lone pair) attacks Br₂; loss of H⁺ from the protonated carbonyl gives the α-bromoketone + HBr
> - the more substituted (more stable) enol forms preferentially → bromination mainly at the CH₂ (C3): 3-bromobutan-2-one
> - the C=O oxygen of the product is less basic (Br withdraws electrons), so enol formation is slower and reaction stops cleanly at monobromination
> - acid is a catalyst (regenerated)
>
> *2. Base-promoted bromination (Br₂ in NaOH)*
> - OH⁻ removes an α-H to give the **enolate ion** (charge delocalised over C and O); enolate attacks Br₂
> - each Br makes the remaining α-H on that carbon more acidic (electron withdrawal), so further halogenation is faster at the same carbon → polyhalogenation
> - the CH₃ group becomes CBr₃; OH⁻ adds to C=O and CBr₃⁻ is expelled (stabilised by three Br) → C–C bond cleavage: **haloform reaction**
> - products: propanoate ion (CH₃CH₂CO₂⁻) and tribromomethane CHBr₃ (bromoform)
> - base is consumed (promoted, not catalysed)
>
> *3. Comparison*
> - acid: enol intermediate, monosubstitution, more substituted side; base: enolate, multiple substitution, methyl group, C–C cleavage
> - only methyl ketones (CH₃CO–) give the haloform reaction
>
> **Levels**
> - **Level 3 (5–6 marks)** Describes both mechanisms with the correct intermediate (enol vs enolate) and role of acid/base, AND explains why acid gives monobromination at the more substituted carbon while base gives polyhalogenation of CH₃ and haloform cleavage, naming the products.
> - **Level 2 (3–4 marks)** Describes both reactions with the correct intermediates and some explanation of the outcome of each; OR gives a full account of one reaction and a partial account of the other.
> - **Level 1 (1–2 marks)** Identifies the enol and/or enolate as intermediates OR states that base gives multiple bromination/bromoform with limited explanation.
> - **0 marks** No response or no response worthy of credit.

## Comment

> [!oneline] What it wants
> Give an informed judgement or opinion based on the result or information in front of you. In these papers it usually follows a calculation: "calculate … and comment on …".

**Typical marks:** 1 mark for the comment, inside a 2–3 mark calculation.

**Common mark-losing mistakes**
- Leaving out the comment after doing the calculation. It is a separate ✓.
- Making a comment that does not use your numbers ("route 1 is better" with no reference to the values).
- Commenting on the wrong measure. If asked about atom economy, a point about yield alone does not get the mark.

> [!worked]- Model answer from the vault
> **Chapter 21 paper, Q18(e)** · [[21 Exam Paper]] · [[21 Mark Scheme]]
>
> *Context:* The banana-flavoured ester 3-methylbutyl ethanoate, CH₃CO₂CH₂CH₂CH(CH₃)₂ (*M*r = 130.2), is made by heating ethanoic acid with excess 3-methylbutan-1-ol and a sulfuric acid catalyst.
>
> CH₃COOH + (CH₃)₂CHCH₂CH₂OH ⇌ CH₃CO₂CH₂CH₂CH(CH₃)₂ + H₂O
>
> **Question:** The ester can also be made from ethanoyl chloride and 3-methylbutan-1-ol:
> CH₃COCl + (CH₃)₂CHCH₂CH₂OH → CH₃CO₂CH₂CH₂CH(CH₃)₂ + HCl
> Calculate the atom economy of **both** routes and comment on which is better on this measure. Use relative atomic masses from the Data Book. [3]
>
> **Mark scheme (3 marks, AO2.2 ×2 AO3.2)**
> - Fischer: 130.2 / (60.0 + 88.1) × 100 = **87.8%** ✓
> - acid chloride: 130.2 / (78.5 + 88.1) × 100 = **78.1%** ✓
> - Fischer route has the higher atom economy (by-product is water, not HCl) ✓
>
> **Guidance:** ALLOW 87.9% and 78.1–78.2% from rounding. ALLOW ecf for comment. ALLOW comment that the acid chloride route gives a higher yield (not reversible) as an additional point but the mark requires the atom-economy comparison.

## Complete

> [!oneline] What it wants
> Fill in the missing parts of a table, diagram, equation or mechanism that is already started for you.

**Typical marks:** 3–4, often awarded in bands for the number of correct entries.

**Common mark-losing mistakes**
- Leaving a cell blank. A blank can never score, and a band mark like "8–9 correct = 2" means every cell matters.
- Being inconsistent across columns, for example writing 6 π electrons and then "antiaromatic".
- Forgetting the charge when counting electrons (an anion adds 2 π electrons, a cation removes them).

> [!worked]- Model answer from the vault
> **Chapter 15 paper, Q18(b)** · [[15 Exam Paper]] · [[15 Mark Scheme]]
>
> **Question:** Complete the table. [3]
>
> | Species | Number of π electrons | Aromatic, antiaromatic or non-aromatic? |
> |---|---|---|
> | cyclobuta-1,3-diene (planar, square) | | |
> | cyclopentadienyl anion, C₅H₅⁻ | | |
> | cycloheptatrienyl cation, C₇H₇⁺ | | |
> | cyclooctatetraene dianion, C₈H₈²⁻ | | |
> | cyclopropenyl anion, C₃H₃⁻ | | |
>
> **Mark scheme (3 marks, AO2.1 ×3)**
> - cyclobutadiene: 4, antiaromatic
> - C₅H₅⁻: 6, aromatic
> - C₇H₇⁺: 6, aromatic
> - C₈H₈²⁻: 10, aromatic
> - C₃H₃⁻: 4, antiaromatic
> - all 10 entries correct ✓✓✓
>
> **Guidance:** 10 correct = 3; 8–9 = 2; 5–7 = 1. Classification may be ecf from the electron count.

## Deduce

> [!oneline] What it wants
> Reach a conclusion (usually a structure, formula or number) by reasoning from the information given. Show the reasoning that links the data to your answer.

**Typical marks:** 1–2 for a number or formula; 3–6 for a structure from spectra.

**Common mark-losing mistakes**
- Giving the structure with no link to the data when the question says "Explain how the data support". Most of the marks are for the reasoning.
- Mixing up splitting and integration: a 6H singlet means two equivalent CH₃ groups with no H on the next carbon.
- Missing symmetry, such as a meso form when counting stereoisomers, or equivalent carbons when counting ¹³C peaks.
- Drawing a structure that does not fit the molecular formula.

> [!worked]- Model answer 1 from the vault
> **Chapter 11 paper, Q19(b)** · [[11 Exam Paper]] · [[11 Mark Scheme]]
>
> *Context:* Compound **P**, C₅H₁₁Br, is a tertiary halogenoalkane.
>
> **Question:** The ¹H NMR spectrum of **P** is shown below.
>
> | δ / ppm | Relative integration | Splitting |
> |---|---|---|
> | 1.05 | 3 | triplet |
> | 1.75 | 6 | singlet |
> | 1.90 | 2 | quartet |
>
> Deduce the structure of **P**. Explain how each signal supports your answer. [3]
>
> **Mark scheme (3 marks, AO3.1 ×3)**
> - **P** = 2-bromo-2-methylbutane, CH₃CH₂C(Br)(CH₃)₂ ✓
> - 6H singlet = two equivalent CH₃ on a C with no H (the C–Br carbon) ✓
> - 3H triplet + 2H quartet = CH₃CH₂– group; CH₂ is shifted downfield (δ 1.90) because it is next to C–Br ✓
>
> ![[mol-ed960e93bc.svg|229]]
> *P*
>
> **Guidance:** ALLOW full or skeletal structure.

> [!worked]- Model answer 2 from the vault
> **Chapter 5 paper, Q18(a)** · [[05 Exam Paper]] · [[05 Mark Scheme]]
>
> **Question:** Deduce the number of stereoisomers of butane-2,3-diol. Explain why it is fewer than 2ⁿ. [2]
>
> **Mark scheme (2 marks, AO2.1 ×2)**
> - 3 ✓
> - the molecule is symmetrical (same groups on each centre), so (2R,3S) and (2S,3R) are identical (meso) ✓
>
> **Guidance:** ALLOW "one of the four has a plane of symmetry so is the same as its mirror image".

## Define

> [!oneline] What it wants
> Give the precise meaning of a term. Use the accepted wording; no example or explanation is needed.

**Typical marks:** 1 (2 if two terms are asked for).

**Common mark-losing mistakes**
- Vague wording that misses the key idea. A nucleophile is an **electron-pair donor**, not something "attracted to positive charge" (this is listed as DO NOT ALLOW).
- Defining with an example instead of the general meaning ("a nucleophile is OH⁻").
- Mixing up pairs of terms: nucleophile/electrophile, enantiomer/diastereomer, homolytic/heterolytic.

> [!worked]- Model answer from the vault
> **Chapter 11 paper, Q16(a)** · [[11 Exam Paper]] · [[11 Mark Scheme]]
>
> **Question:** Define the term *nucleophile*. [1]
>
> **Mark scheme (1 mark, AO1.1)**
> - electron-pair donor ✓ (that forms a new covalent bond to an electron-deficient atom)
>
> **Guidance:** ALLOW species with a lone pair that attacks δ+ carbon. DO NOT ALLOW "attracted to positive charge" alone.

## Describe

> [!oneline] What it wants
> Give an account of what happens or what something is like: observations, steps, features. Reasons are **not** needed unless the question also says "explain". Describe = what; explain = why.

**Typical marks:** 2–4; 6 when it is a level-of-response question ("Describe and explain …").

**Common mark-losing mistakes**
- Giving vague observations. Say the starting **and** final colour ("orange → green"), not "it changes colour".
- Explaining instead of describing, which uses up time without scoring the observation marks.
- In "describe and explain" questions, describing only. Level 3 needs the mechanistic reasons too.
- Forgetting to say what happens to every compound, including the one that does not react ("stays orange").

> [!worked]- Model answer 1 from the vault
> **Chapter 17 paper, Q19(a)** · [[17 Exam Paper]] · [[17 Mark Scheme]]
>
> **Question:** A student heats each of the three alcohols below under reflux with acidified potassium dichromate(VI).
>
> | Alcohol | Structure |
> |---|---|
> | butan-1-ol | CH₃CH₂CH₂CH₂OH |
> | butan-2-ol | CH₃CH₂CH(OH)CH₃ |
> | 2-methylpropan-2-ol | (CH₃)₃COH |
>
> Describe what the student would observe in each case and name any organic product formed. [4]
>
> **Mark scheme (4 marks, AO1.2 ×2 AO2.5 ×2)**
> - butan-1-ol: orange → green; butanoic acid ✓
> - butan-2-ol: orange → green ✓
> - butanone ✓
> - 2-methylpropan-2-ol: stays orange / no reaction ✓
>
> **Guidance:** ALLOW "orange to blue-green". ALLOW butan-2-one. DO NOT ALLOW "no change" without "orange" for the last mark only if colour has not been given elsewhere.

> [!worked]- Model answer 2 from the vault (6-mark level of response)
> **Chapter 8 paper, Q20\*** · [[08 Exam Paper]] · [[08 Mark Scheme]]
>
> **Question:** cis-But-2-ene and trans-but-2-ene can each be converted into butane-2,3-diol either by reaction with OsO₄ followed by aqueous NaHSO₃, or by reaction with mCPBA followed by dilute aqueous acid.
> Describe and explain the stereochemistry of the butane-2,3-diol formed from **each** alkene by **each** method. Include the mechanistic features that control the stereochemistry and state whether each product is optically active. [6]
>
> **Mark scheme (6 marks, level of response, AO1.1 ×2 AO2.1 ×2 AO2.5 ×2): indicative scientific points**
>
> *1. Mechanism and stereochemistry of each method*
> - OsO₄ adds in one concerted step to give a cyclic osmate ester; both C–O bonds form on the same face → **syn** dihydroxylation; NaHSO₃ cleaves Os–O bonds, not C–O bonds.
> - mCPBA transfers one O in a concerted, syn step: cis-alkene → cis (meso) epoxide; trans-alkene → trans (racemic) epoxide.
> - Acid hydrolysis: the epoxide O is protonated; water attacks a ring carbon from the back side (SN2-like), with inversion at that carbon → overall **anti** dihydroxylation.
>
> *2. Products*
> - cis-but-2-ene + OsO₄ → **meso**-butane-2,3-diol (2R,3S).
> - trans-but-2-ene + OsO₄ → **(2R,3R) + (2S,3S)** racemic pair.
> - cis-but-2-ene via epoxide → racemic (2R,3R)/(2S,3S) (attack at either carbon equally likely).
> - trans-but-2-ene via epoxide → meso diol.
>
> *3. Optical activity*
> - meso diol is achiral (internal plane of symmetry) → inactive.
> - racemic products are 50 : 50 mixtures of enantiomers → rotations cancel, inactive.
> - All products are inactive because the reactants and reagents are achiral; the two methods give **diastereomeric** products from the same alkene.
>
> **Levels**
> - **Level 3 (5–6 marks)** Explains the mechanistic origin of syn (OsO₄) **and** anti (epoxide hydrolysis) addition, **and** correctly identifies all four products (meso / racemic) **and** explains why each is optically inactive.
> - **Level 2 (3–4 marks)** Identifies syn and anti addition with some mechanistic justification **and** correctly identifies at least two of the four products **or** correctly identifies all four products with little mechanistic explanation. Some reference to optical activity.
> - **Level 1 (1–2 marks)** States that OsO₄ gives syn (cis) addition **or** that epoxide hydrolysis gives anti (trans) addition **or** identifies one product correctly.
> - **0 marks** No response or no response worthy of credit.
>
> **Guidance:** ALLOW threo/erythro or labelled 3D drawings for R/S labels. ALLOW "racemic so not optically active". DO NOT ALLOW "cis and trans diols" for an open-chain product without explaining meso/racemic for Level 3.

## Determine

> [!oneline] What it wants
> Work out an exact answer from the data or principles given, usually a number or a structure, and show how you got it.

**Typical marks:** 2–3.

**Common mark-losing mistakes**
- Giving the number with no method. In the example below a bare "16" scores only 1 of 2.
- Miscounting chirality centres. Check every sp³ carbon for four different groups.
- Forgetting a supporting diagram (such as a Newman projection) when the question asks for one.

> [!worked]- Model answer from the vault
> **Chapter 25 paper, Q16(d)** · [[25 Exam Paper]] · [[25 Mark Scheme]]
>
> **Question:** Determine the number of stereoisomeric aldohexoses. Explain your answer. [2]
>
> **Mark scheme (2 marks, AO2.1 ×2)**
> - four chirality centres (C2–C5) ✓
> - 2⁴ = **16** stereoisomers (8 D + 8 L) ✓
>
> **Guidance:** 16 with no explanation scores 1.

## Draw

> [!oneline] What it wants
> Produce a diagram: a structure (skeletal, displayed or 3D), a resonance form or a mechanism with curly arrows. Every bond, charge, lone pair and arrow you draw is marked.

**Typical marks:** 1–2 for a structure; 3–5 for a mechanism.

**Common mark-losing mistakes**
- Curly arrows that start in the wrong place. They must start at a **lone pair or a bond**, not at an atom or a charge (for CN⁻, from the lone pair on **C**, not N).
- Leaving out the dipoles (δ+/δ−), the lone pairs or the intermediate when the question lists them. Each is usually part of a ✓.
- Forgetting the final step, such as protonation of an alkoxide, or regeneration of a catalyst.
- Structures with five-bonded carbons, missing hydrogens in displayed formulae, or the wrong isomer (check E/Z and wedge/dash).

> [!worked]- Model answer 1 from the vault
> **Chapter 19 paper, Q16(b)** · [[19 Exam Paper]] · [[19 Mark Scheme]]
>
> *Context:* Propanal reacts with hydrogen cyanide in the presence of a small amount of potassium cyanide.
>
> **Question:** Draw the mechanism for the reaction of propanal with HCN in the presence of KCN. Show curly arrows, relevant lone pairs and dipoles, and the structure of the intermediate. [4]
>
> **Mark scheme (4 marks, AO1.2 ×2 AO2.5 ×2)**
> - dipole on C=O (Cᵟ⁺=Oᵟ⁻) AND curly arrow from lone pair on C of ⁻CN to the carbonyl carbon ✓
> - curly arrow from C=O π bond to O ✓
> - correct intermediate CH₃CH₂CH(CN)O⁻ ✓
> - curly arrow from O⁻ lone pair to H of H–CN AND arrow from H–C bond to C (CN⁻ regenerated) ✓
>
> **Guidance:** Lone pair must be shown on C of CN⁻ (ALLOW on the negative charge if it is clearly on C, DO NOT ALLOW arrow from N). ALLOW H⁺ or H₂O as the proton source for mark 4.
>
> ![[mech-ch19-cyanohydrin-s1-1e2a30e85d.svg]]
> ![[mech-ch19-cyanohydrin-s2-2a9065b061.svg]]

> [!worked]- Model answer 2 from the vault
> **Chapter 22 paper, Q16(b)** · [[22 Exam Paper]] · [[22 Mark Scheme]]
>
> **Question:** Draw the structures of the **two** enol tautomers of butan-2-one. [2]
>
> **Mark scheme (2 marks, AO2.5 ×2)**
> - CH₂=C(OH)CH₂CH₃ (but-1-en-2-ol) ✓
> - CH₃C(OH)=CHCH₃ (but-2-en-2-ol) ✓
>
> ![[mol-ad340aecd6.svg|229]]
> *but-1-en-2-ol* ![[mol-677f2f6a0e.svg|229]]
> *but-2-en-2-ol*
>
> **Guidance:** ALLOW E/Z isomers of but-2-en-2-ol. ALLOW skeletal or structural formulae.

## Estimate

> [!oneline] What it wants
> Give an approximate value, using the data supplied and a sensible simplifying assumption. Show the quick calculation.

**Typical marks:** 1.

**Common mark-losing mistakes**
- Not saying which values you used. One line of working ("728 − 377") makes the answer clear.
- Using the wrong pair of values, for example C≡C − C=C instead of C=C − C–C for the first π bond.
- Spending a long time on precision that is not needed. An estimate is meant to be quick.

> [!worked]- Model answer from the vault
> **Chapter 1 paper, Q17(b)(ii)** · [[01 Exam Paper]] · [[01 Mark Scheme]]
>
> *Context:* The table shows data for carbon–carbon bonds.
>
> | Bond | Compound | Bond length / pm | Bond strength / kJ mol⁻¹ |
> |---|---|---|---|
> | C–C | ethane | 153 | 377 |
> | C=C | ethene | 134 | 728 |
> | C≡C | ethyne | 120 | 965 |
>
> **Question:** Use the table to estimate the strength of the π bond in ethene. [1]
>
> **Mark scheme (1 mark, AO2.8)**
> - 728 − 377 = 351 kJ mol⁻¹ ✓
>
> **Guidance:** ALLOW 350. Units not required.

## Evaluate

> [!oneline] What it wants
> Judge the evidence or the claim: weigh up strengths and weaknesses or the alternatives, and finish with a supported conclusion.

**Typical marks:** 2 for evaluating a statement; 6 as a level-of-response question.

**Common mark-losing mistakes**
- Describing the methods without judging them. You must say which is better, or whether the claim is right, and why.
- Not reaching a conclusion. Every evaluation should end with a clear verdict.
- Reasons that are not chemical. "It is easier" scores nothing; "Cl• is poorly selective, so a mixture of isomers forms" does.
- In 6-mark versions, covering only one of the compounds or methods the question asks about. That caps you at Level 2.

> [!worked]- Model answer 1 from the vault
> **Chapter 2 paper, Q17(e)** · [[02 Exam Paper]] · [[02 Mark Scheme]]
>
> **Question:** A student writes: "The ethanoate ion spends half of its time as one resonance form and half as the other."
> Evaluate this statement. [2]
>
> **Mark scheme (2 marks, AO3.1 ×2)**
> - statement is incorrect: resonance forms are not real / the ion does not switch between them ✓
> - ethanoate has one unchanging structure (a hybrid), with both C–O bonds equal (127 pm) and charge shared equally ✓
>
> **Guidance:** ALLOW "electrons are delocalised all the time" for mark 2.

> [!worked]- Model answer 2 from the vault (6-mark level of response)
> **Chapter 10 paper, Q23\*** · [[10 Exam Paper]] · [[10 Mark Scheme]]
>
> **Question:** A chemist needs pure samples of two haloalkanes: 3-bromocyclohexene and 2-chloro-2-methylpropane.
> Evaluate the possible methods of preparing each compound from a suitable hydrocarbon or alcohol. Your answer should explain the selectivity of each method in terms of bond strengths and the stability of the intermediates. [6]
>
> **Mark scheme (6 marks, level of response, AO1.1 ×2 AO2.1 ×2 AO3.1 ×2): indicative scientific points**
>
> *3-Bromocyclohexene*
> - Use cyclohexene + NBS, light (hν), CCl₄: radical chain substitution at the allylic position.
> - Allylic C–H (≈ 370 kJ mol⁻¹) is much weaker than other C–H bonds (2° ≈ 410, vinylic ≈ 465 kJ mol⁻¹), so Br• removes it selectively.
> - Allylic radical is resonance-stabilised (unpaired electron delocalised over C1 and C3); in cyclohexene both ends are equivalent, so only one product.
> - NBS keeps [Br₂] low so electrophilic addition across C=C (1,2-dibromocyclohexane) does not compete; Br₂ alone would give addition.
> - Radical bromination of cyclohexane would give bromocyclohexane, not the target.
>
> *2-Chloro-2-methylpropane*
> - Best from 2-methylpropan-2-ol + HCl (gas into cold ether / conc. HCl): fast, single product, via a stable tertiary carbocation (SN1).
> - Radical chlorination of 2-methylpropane gives a mixture: 65% 1-chloro-2-methylpropane and only 35% 2-chloro-2-methylpropane (9 primary H vs 1 tertiary H; Cl• poorly selective, 3° only ≈ 5 × 1°), plus polychlorinated products.
> - Tertiary C–H is weakest (400 vs 421 kJ mol⁻¹) and 3° radical most stable, but this is not selective enough with chlorine.
> - (Radical bromination would be highly selective for the 3° position but gives the bromide, not the chloride.)
> - SOCl₂/PBr₃ are reserved for 1° and 2° alcohols; HX is ideal for 3°.
>
> **Levels**
> - **Level 3 (5–6 marks)** Evaluates suitable methods for **both** compounds, identifying the best method for each, **and** explains selectivity using bond strengths/radical stability (allylic bromination) and intermediate stability or product mixtures (tertiary chloride).
> - **Level 2 (3–4 marks)** Identifies a suitable method for both compounds with some explanation of selectivity, **or** gives a full evaluation with explanation for one compound and a correct method for the other.
> - **Level 1 (1–2 marks)** Identifies a suitable reagent/method for at least one compound **or** gives a simple statement about selectivity (e.g. radical chlorination gives a mixture).
> - **0 marks** No response or no response worthy of credit.
>
> **Guidance:** Indicative content need not all be present for Level 3.

## Explain

> [!oneline] What it wants
> Give the reasons **why** or **how** something happens, linking cause to effect ("…, so …", "…, because …"). Stating the fact alone is not an explanation.

**Typical marks:** 1–3 per part; 6 as a level-of-response question.

**Common mark-losing mistakes**
- Restating the observation in the question ("benzene is less reactive because it does not react").
- Comparing only one of the two species. Explanations of differences need both sides, for example localised π electrons in cyclohexene **and** delocalised π electrons in benzene.
- Missing the last link in the chain: from a structural feature (delocalisation) to its effect (lower electron density), and then to the consequence (cannot polarise Br₂).
- Talking about the wrong species, for example the stability of the acid instead of its **conjugate base**, or the alkene instead of the **carbocation**.

> [!worked]- Model answer 1 from the vault
> **Chapter 15 paper, Q16(e)** · [[15 Exam Paper]] · [[15 Mark Scheme]]
>
> **Question:** Cyclohexene decolourises bromine at room temperature in the dark, but benzene does not react with bromine unless a halogen carrier is present.
> Explain this difference in reactivity. [3]
>
> **Mark scheme (3 marks, AO1.1 AO2.1 ×2)**
> - benzene has delocalised π electrons; cyclohexene has localised π electrons in the C=C bond ✓
> - so benzene has lower π-electron density (between any two carbons) ✓
> - benzene cannot polarise / induce a dipole in Br₂ sufficiently (so a halogen carrier is needed to make a stronger electrophile) ✓
>
> **Guidance:** ALLOW addition would destroy the stable delocalised system / high activation energy as an alternative to M3. ORA throughout.

> [!worked]- Model answer 2 from the vault (6-mark level of response)
> **Chapter 15 paper, Q20\*** · [[15 Exam Paper]] · [[15 Mark Scheme]]
>
> **Question:** Pyridine, C₅H₅N, and pyrrole, C₄H₄NH, are both aromatic nitrogen heterocycles.
>
> ![[mol-7ab0211c07.svg|220]]
> *pyridine*
> ![[mol-84864b89f6.svg|220]]
> *pyrrole*
>
> The conjugate acid of pyridine has pKa = 5.2, so pyridine is a moderately strong base. The conjugate acid of pyrrole has pKa ≈ −4, so pyrrole is an extremely weak base.
>
> Explain why both molecules are aromatic and why their basicities are so different. In your answer, refer to the hybridisation of the nitrogen atoms, the orbitals occupied by the nitrogen lone pairs and the number of π electrons. [6]
>
> **Mark scheme (6 marks, level of response, AO1.1 ×2 AO2.1 ×2 AO3.1 ×2): indicative scientific points**
>
> *1. Aromaticity of pyridine*
> - Ring is planar and cyclic; all five C and the N are sp² hybridised, each with one p orbital perpendicular to the ring.
> - Each C and the N contribute **one** electron (N is in a C=N double bond: "pyridine-like" N).
> - 6 π electrons = 4n + 2 (n = 1) delocalised over six atoms → aromatic.
>
> *2. Aromaticity of pyrrole*
> - Ring is planar and cyclic; four sp² C contribute one π electron each.
> - The N–H nitrogen is sp² and its lone pair is in a p orbital, contributing **two** electrons.
> - 4 + 2 = 6 π electrons = 4n + 2 → aromatic.
>
> *3. Basicity*
> - Pyridine's N lone pair is in an sp² orbital in the plane of the ring, **not** part of the π system, so it is available to accept H⁺; protonation leaves the aromatic sextet intact.
> - Pyrrole's N lone pair is part of the aromatic sextet; accepting H⁺ at N would make N sp³ and destroy the aromaticity (lose ~100+ kJ mol⁻¹ stabilisation).
> - So protonation of pyrrole is very unfavourable: conjugate acid very strong (pKa ≈ −4), pyrrole a very weak base; pyridinium pKa 5.2 → pyridine a much stronger base (by ~10⁹).
> - (Protonation of pyrrole actually occurs on carbon, not N.)
>
> **Levels**
> - **Level 3 (5–6 marks)** Explains why **both** compounds are aromatic with correct π-electron counts and the role of the N in each (one vs two electrons, hybridisation, orbital of the lone pair) **and** links the availability of the lone pair to the difference in basicity, including the loss of aromaticity on protonating pyrrole.
> - **Level 2 (3–4 marks)** Explains the aromaticity of both compounds with some correct electron counting **and** gives a partial explanation of the basicity difference (e.g. lone pair delocalised in pyrrole) **or** gives a full explanation of basicity with limited treatment of aromaticity.
> - **Level 1 (1–2 marks)** Makes a simple relevant statement, e.g. both have 6 π electrons, **or** the pyrrole lone pair is part of the ring/delocalised so is less available.
> - **0 marks** No response or no response worthy of credit.

## Give

> [!oneline] What it wants
> Produce a short answer (a formula, a name, reagents and conditions, a value) from recall or from the information given. No explanation is needed.

**Typical marks:** 1–2.

**Common mark-losing mistakes**
- Giving the reagent but not the conditions when both are asked for (for example "acidified dichromate" without "heat under reflux"). These are often separate ✓.
- Writing incomplete reagents, such as "dichromate" without the acid, or "H⁺" alone.
- Giving a list of several answers. A wrong answer in a list can cancel a right one.

> [!worked]- Model answer from the vault
> **Chapter 1 paper, Q22(c)** · [[01 Exam Paper]] · [[01 Mark Scheme]]
>
> *Context:* Propanone can be made from propene in two steps: propene → intermediate **Y** → propanone.
>
> **Question:** Give the reagents and conditions for step 2, **Y** → propanone. [2]
>
> **Mark scheme (2 marks, AO1.2 ×2)**
> - K₂Cr₂O₇ / Cr₂O₇²⁻ and H₂SO₄ / H⁺ (acidified dichromate) ✓
> - heat (under reflux) ✓
>
> **Guidance:** ALLOW acidified KMnO₄. ALLOW distil.

## Identify

> [!oneline] What it wants
> Pick out or name the relevant item (a bond, functional group, species, reagent or compound) from data or from a choice, usually with no extra explanation unless the question asks for one.

**Typical marks:** 1–2 for each item identified.

**Common mark-losing mistakes**
- Being too general, for example "C–H" instead of "≡C–H stretch (terminal alkyne)".
- Naming a functional group when the question asks for a bond, or the other way round.
- Identifying fragment ions without the positive charge, for example CH₃CO instead of CH₃CO⁺.

> [!worked]- Model answer from the vault
> **Chapter 9 paper, Q22(c)** · [[09 Exam Paper]] · [[09 Mark Scheme]]
>
> *Context:* Compound X is a hydrocarbon with Mr = 82.1. Infrared spectrum of X:
>
> | Wavenumber / cm⁻¹ | Intensity |
> |---|---|
> | 3310 | strong, sharp |
> | 2960–2870 | strong |
> | 2120 | weak |
>
> **Question:** Identify the bonds responsible for the IR absorptions at 3310 cm⁻¹ and 2120 cm⁻¹. [2]
>
> **Mark scheme (2 marks, AO3.1 ×2)**
> - 3310 cm⁻¹: ≡C–H stretch (terminal alkyne) ✓
> - 2120 cm⁻¹: C≡C stretch ✓
>
> **Guidance:** Data Book T3.3. IGNORE C–H (alkane) at 2960–2870.

## Justify

> [!oneline] What it wants
> Support a choice, answer or conclusion with evidence or a reason. On OCR papers this is often worded as "Explain your choice" or "State, with a reason …".

**Typical marks:** 1 mark for the justification, usually alongside a mark for the choice itself.

**Common mark-losing mistakes**
- Making the choice but giving no reason, or a reason that would apply equally to the rejected option.
- Justifying a wrong choice. If the reagent is wrong, the justification mark is usually lost too ("no second mark if reagent is wrong").
- Not using the evidence given (the structure, data or conditions in the question).

> [!worked]- Model answer from the vault
> *No question in the vault's papers uses the word "Justify". This example uses OCR's equivalent wording, "Explain your choice".*
>
> **Chapter 17 paper, Q17(a)(i)** · [[17 Exam Paper]] · [[17 Mark Scheme]]
>
> *Context:* Compound **X**:
>
> ![[mol-da0e80c334.svg|338]]
> *compound X*
>
> **Question:** Identify a reagent that converts **X** into methyl 4-hydroxypentanoate. Explain your choice. [2]
>
> **Mark scheme (2 marks, AO1.2 AO2.5)**
> - NaBH₄ (in ethanol/water, then acid work-up) ✓
> - NaBH₄ reduces the ketone but not the ester ✓
>
> **Guidance:** DO NOT ALLOW LiAlH₄ (reduces both); no second mark if reagent is wrong.

## Name

> [!oneline] What it wants
> Give the correct technical term or IUPAC name. One or two words is usually enough.

**Typical marks:** 1 (in a longer part, combined with a "draw" or an "explain").

**Common mark-losing mistakes**
- Leaving out half of a mechanism name: "addition" or "nucleophilic" alone is not enough; it must be "nucleophilic addition".
- Mixing up the attacking species: a Grignard reagent adds to C=O as a **nucleophile**, so "electrophilic addition" is DO NOT ALLOW.
- IUPAC errors: wrong locants, a missing "e" (but-2-ene), or substituents not in alphabetical order.

> [!worked]- Model answer from the vault
> **Chapter 17 paper, Q17(c)** · [[17 Exam Paper]] · [[17 Mark Scheme]]
>
> **Question:** Name the type of reaction that occurs when a Grignard reagent reacts with a ketone. [1]
>
> **Mark scheme (1 mark, AO1.1)**
> - nucleophilic addition ✓
>
> **Guidance:** IGNORE "reduction". DO NOT ALLOW electrophilic addition.

## Outline

> [!oneline] What it wants
> Set out the main points or steps briefly, without detail or explanation. In organic chemistry this usually means a multi-step synthesis: reagents, conditions and intermediates for each step.

**Typical marks:** 3–5, usually one per reagent/condition and one per intermediate.

**Common mark-losing mistakes**
- Leaving out the intermediate structure or name, which is usually a ✓ of its own.
- Giving a reagent that works but does the wrong thing. NaBH₄ reduces an aryl ketone only to the alcohol, not to the CH₂ group.
- Missing an essential condition: "anhydrous" AlCl₃, "dry ether", "heat under reflux", "UV light".
- Writing a long mechanistic explanation. An outline does not need one.

> [!worked]- Model answer from the vault
> **Chapter 16 paper, Q18(b)** · [[16 Exam Paper]] · [[16 Mark Scheme]]
>
> **Question:** Outline a **two-step** synthesis of propylbenzene from benzene. Give reagents and conditions for each step and the structure of the intermediate. [3]
>
> **Mark scheme (3 marks, AO1.2 AO2.5 AO1.2)**
> - Step 1: CH₃CH₂COCl (propanoyl chloride) with anhydrous AlCl₃ ✓
> - intermediate 1-phenylpropan-1-one, C₆H₅COCH₂CH₃ ✓
> - Step 2: H₂ with Pd catalyst ✓
>
> **Guidance:** ALLOW Zn(Hg)/conc. HCl or Wolff–Kishner for step 2. DO NOT ALLOW NaBH₄ (gives alcohol). Intermediate may be named or drawn.

## Predict

> [!oneline] What it wants
> Say what will happen or what will be observed (a product, a spectrum, a number of peaks), based on the information and principles you know. Add a reason only if the question asks for one.

**Typical marks:** 1–3.

**Common mark-losing mistakes**
- For a predicted ¹H NMR spectrum, giving only some of the three pieces of information. Each mark needs **shift, integration and splitting**.
- Forgetting equivalent environments: the two CH₃ groups of an isopropyl group give one 6H signal.
- Applying the n + 1 rule to the wrong neighbours. Count the H atoms on **adjacent** carbons only.

> [!worked]- Model answer from the vault
> **Chapter 13 paper, Q21(d)** · [[13 Exam Paper]] · [[13 Mark Scheme]]
>
> **Question:** Predict the ¹H NMR spectrum of 3-methylbutan-2-one. Give the chemical shift, the relative integration and the splitting pattern of each signal. [3]
>
> **Mark scheme (3 marks, AO2.1 ×3)**
> - 1.0–1.1 δ, 6H, doublet ✓
> - 2.1–2.2 δ, 3H, singlet ✓
> - 2.5–2.7 δ, 1H, septet ✓
>
> **Guidance:** Each mark needs shift (within the given ranges), integration and splitting. ALLOW multiplet for the septet.

## Show

> [!oneline] What it wants
> "Show that …" gives you the answer. You must give clear working or reasoning that arrives at it. In mechanism questions, "Show curly arrows, lone pairs …" lists what must appear in your drawing.

**Typical marks:** 1–2 for "show that"; as part of a "Draw the mechanism" question, the listed features are each marked.

**Common mark-losing mistakes**
- Restating the given answer without working. The marks are for the route, not the result.
- Skipping a step, for example not saying how a halogen is treated in the degree-of-unsaturation formula.
- In mechanisms, leaving out an item from the "Show …" list (dipoles, lone pairs, intermediate). Each is usually part of a ✓.

> [!worked]- Model answer from the vault
> **Synoptic Paper 2, Q18(a)** · [[Synoptic Paper 2]] · [[Synoptic Paper 2 Mark Scheme]]
>
> *Context:* Compound **E**, C₅H₉Br, is formed when 2-methylbuta-1,3-diene (isoprene) reacts with HBr at 40 °C.
>
> **Question:** Show that **E** has one degree of unsaturation. [1]
>
> **Mark scheme (1 mark, AO2.8)**
> - treat Br as H: C₅H₁₀ compared with saturated C₅H₁₂, so (12 − 10)/2 = 1 ✓
>
> **Guidance:** ALLOW DoU = (2C + 2 − H − X)/2 = (12 − 9 − 1)/2 = 1.

## Sketch

> [!oneline] What it wants
> Draw a rough graph or diagram (not to scale) that shows the correct shape and the key labelled features, such as a reaction profile.

**Typical marks:** 3–4, mostly for correct shape and labels.

**Common mark-losing mistakes**
- Drawing only one hump for a two-step reaction. There must be two transition states with the intermediate in the dip between them.
- Making the wrong hump higher. The rate-determining step has the larger activation energy.
- Leaving out labels (intermediate, both transition states, Ea or ΔG‡, rate-determining step), or putting products above reactants for an exothermic reaction.

> [!worked]- Model answer from the vault
> **Chapter 7 paper, Q17(d)** · [[07 Exam Paper]] · [[07 Mark Scheme]]
>
> *Context:* 2-Methylbut-2-ene reacts with hydrogen bromide at room temperature (electrophilic addition via a carbocation).
>
> **Question:** Sketch a labelled reaction profile (energy against progress of reaction) for this two-step reaction. Label the intermediate, the transition states and the rate-determining step. [3]
>
> **Mark scheme (3 marks, AO1.2 AO2.1 ×2)**
> - two humps (transition states) with a valley (intermediate) between them; products lower than reactants (exothermic/exergonic) ✓
> - intermediate (carbocation) labelled in the valley AND both TS labelled ✓
> - first hump higher (larger Ea/ΔG‡), labelled as the rate-determining step ✓
>
> **Guidance:** ALLOW the curve drawn as an enthalpy or free-energy profile. IGNORE values.

## State

> [!oneline] What it wants
> Give a short, clear answer: a fact, a rule or a value. No explanation or working is needed.

**Typical marks:** 1–2.

**Common mark-losing mistakes**
- Giving only some of the conditions in a rule. In the example, each mark needs **both** conditions in its pair.
- Being imprecise, for example "has delocalised electrons" instead of "cyclic, planar, fully conjugated, 4n + 2 π electrons".
- Writing a long explanation that contains a wrong statement, which can cancel a correct one.

> [!worked]- Model answer from the vault
> **Chapter 15 paper, Q18(a)** · [[15 Exam Paper]] · [[15 Mark Scheme]]
>
> **Question:** State the conditions that a species must meet to be aromatic according to the Hückel rule. [2]
>
> **Mark scheme (2 marks, AO1.1 ×2)**
> - cyclic AND planar ✓
> - fully conjugated (a p orbital on every ring atom) AND 4n + 2 π electrons (n = 0, 1, 2…) ✓
>
> **Guidance:** ALLOW "2, 6, 10… π electrons" for 4n + 2. Both conditions needed for each mark.

## Suggest

> [!oneline] What it wants
> Apply what you know to an unfamiliar situation and propose a sensible answer. More than one answer may be acceptable, so the marks reward a plausible, chemically reasoned idea.

**Typical marks:** 1–2.

**Common mark-losing mistakes**
- Leaving it blank because the context looks unfamiliar. Link it to a principle you know (nucleophile strength, steric hindrance, selectivity, stability).
- Suggesting a reagent that gives the wrong oxidation level, for example KMnO₄ (gives hexanedioic acid) instead of O₃ then Zn (gives hexanedial).
- Giving one vague idea when two marks need two linked points (cause **and** consequence).

> [!worked]- Model answer 1 from the vault
> **Chapter 19 paper, Q16(f)** · [[19 Exam Paper]] · [[19 Mark Scheme]]
>
> *Context:* Propanal reacts with hydrogen cyanide in the presence of a small amount of potassium cyanide.
>
> **Question:** Suggest why a small amount of KCN is added rather than using HCN alone. [2]
>
> **Mark scheme (2 marks, AO3.1 ×2)**
> - HCN is a weak acid / poor nucleophile (only slightly dissociated) ✓
> - KCN provides CN⁻ ions, the (strong) nucleophile; CN⁻ is regenerated so only a catalytic amount is needed ✓
>
> **Guidance:** ALLOW "HCN is toxic gas so generate in situ" as an alternative for the first mark only if linked to CN⁻ being the nucleophile.

> [!worked]- Model answer 2 from the vault
> **Chapter 8 paper, Q21(c)** · [[08 Exam Paper]] · [[08 Mark Scheme]]
>
> **Question:** Suggest a two-step synthesis of hexanedial, OHC(CH₂)₄CHO, from cyclohexanol. Give reagents and conditions for each step. [2]
>
> **Mark scheme (2 marks, AO3.2 ×2)**
> - concentrated H₂SO₄ or H₃PO₄, heat → cyclohexene ✓
> - 1. O₃ (−78 °C); 2. Zn / ethanoic acid (or (CH₃)₂S) ✓
>
> **Guidance:** DO NOT ALLOW KMnO₄ (gives hexanedioic acid).

## Write

> [!oneline] What it wants
> Write a chemical equation (or formula, or rate equation) that is correct and balanced, with charges and state symbols if they are asked for.

**Typical marks:** 1–2 per equation.

**Common mark-losing mistakes**
- Unbalanced atoms or charges. Check both sides for every element and for the overall charge.
- Leaving out a product, such as H₂O or HSO₄⁻, or writing a species that does not exist.
- For radical steps, leaving out the dot (•); for oxidations, not using [O] when told to.
- Writing an overall equation when the question asks for the individual steps.

> [!worked]- Model answer from the vault
> **Chapter 16 paper, Q16(a)** · [[16 Exam Paper]] · [[16 Mark Scheme]]
>
> *Context:* Nitrobenzene is made by reacting benzene with a mixture of concentrated nitric acid and concentrated sulfuric acid.
>
> **Question:** Write **two** equations to show how the electrophile is formed from the two acids. [2]
>
> **Mark scheme (2 marks, AO1.2 ×2)**
> - HNO₃ + H₂SO₄ → H₂NO₃⁺ + HSO₄⁻ ✓
> - H₂NO₃⁺ → NO₂⁺ + H₂O ✓
>
> **Guidance:** ALLOW HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻ for 2 marks. ALLOW HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O for 1 mark only.

## Quick reference

| Command word | What to do | Example stem | Typical marks |
|---|---|---|---|
| Analyse | Break data into parts, interpret each part, conclude | Analyse the ¹H NMR spectrum. Assign each signal … | 4–5 |
| Calculate | Get a numerical answer, showing working, units and sig. figs | Calculate the pH of a 0.0500 mol dm⁻³ solution of phenol. | 1–4 |
| Compare | Give similarities and differences, mentioning both items in each point | Compare and explain the mechanisms and outcomes of these two reactions. | 6\* |
| Comment | Give an informed judgement based on your result | … and comment on which is better on this measure. | 1 (within 2–3) |
| Complete | Fill in the missing parts of a table, equation or diagram | Complete the table. | 3–4 |
| Deduce | Reach a conclusion from the information given, showing the reasoning | Deduce the structure of **P**. Explain how each signal supports your answer. | 1–6 |
| Define | Give the precise meaning of a term | Define the term *nucleophile*. | 1 |
| Describe | Say what happens or what something is like (no reasons) | Describe what the student would observe in each case … | 2–4, 6\* |
| Determine | Work out an exact answer from data or principles | Determine the number of stereoisomeric aldohexoses. | 2–3 |
| Draw | Produce a structure or a mechanism with curly arrows | Draw the mechanism for the reaction of propanal with HCN … | 1–5 |
| Estimate | Give an approximate value with quick working | Use the table to estimate the strength of the π bond in ethene. | 1 |
| Evaluate | Weigh up evidence or methods and reach a supported verdict | Evaluate this statement. / Evaluate the possible methods … | 2, 6\* |
| Explain | Give reasons why or how, linking cause and effect | Explain this difference in reactivity. | 1–3, 6\* |
| Give | Short answer from recall or data (reagents, formula, value) | Give the reagents and conditions for step 2 … | 1–2 |
| Identify | Pick out or name the relevant bond, group, species or reagent | Identify the bonds responsible for the IR absorptions at … | 1–2 |
| Justify | Support a choice or conclusion with evidence or a reason | … Explain your choice. | 1 (within 2) |
| Name | Give the technical term or IUPAC name | Name the type of reaction that occurs when … | 1 |
| Outline | Give the main steps briefly (reagents, conditions, intermediates) | Outline a two-step synthesis of propylbenzene from benzene. | 3–5 |
| Predict | Say what will happen or be observed, from principles | Predict the ¹H NMR spectrum of 3-methylbutan-2-one. | 1–3 |
| Show | Give working that leads to the stated result | Show that **E** has one degree of unsaturation. | 1–2 |
| Sketch | Rough labelled graph or diagram showing key features | Sketch a labelled reaction profile … | 3–4 |
| State | Short fact, rule or value; no explanation | State the conditions that a species must meet to be aromatic … | 1–2 |
| Suggest | Apply knowledge to an unfamiliar context; plausible answer | Suggest why a small amount of KCN is added … | 1–2 |
| Write | A correct, balanced equation or formula | Write two equations to show how the electrophile is formed … | 1–2 |

\* = level-of-response question, marked as a whole using Level 1–3 descriptors.

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
