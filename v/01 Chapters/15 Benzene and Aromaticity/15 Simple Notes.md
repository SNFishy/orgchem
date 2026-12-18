---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "simple"
tags: ["oc/ch15", "oc/simple"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] **Simple** [[15 Mechanisms|Mechanisms]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Simple Notes|◀ 14]] [[16 Simple Notes|16 ▶]]

# 15 · Benzene and Aromaticity (simple)

> [!lede]
> Notes for chapter 15: every key idea explained in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 15, strip: true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {chapter: 15})
```

> [!oneline] In one sentence
> Benzene and related rings are "aromatic": a flat, unbroken ring of p orbitals holding 4n + 2 π electrons (2, 6, 10…) makes them unusually stable, so they keep their ring by substitution rather than addition – and the same rule explains aromatic ions, heterocycles like pyridine and pyrrole, fused rings, and the tell-tale NMR ring-current.

## Naming aromatic compounds (15.1)
The word [[15 Definitions#Aromatic|aromatic]] once meant "smells nice"; now it means "benzene-like". Many aromatic compounds keep old names that IUPAC still allows: toluene (methylbenzene), phenol, aniline (phenylamine), benzoic acid, benzaldehyde, xylene (dimethylbenzene).

- One substituent: name it + "benzene" – bromobenzene, nitrobenzene, propylbenzene.
- Alkyl group with ≤ 6 C → alkylbenzene (an [[15 Definitions#Arene|arene]]); ≥ 7 C → the ring is a substituent, [[15 Definitions#Phenyl|phenyl]] (Ph–): 2-phenylheptane.
- C₆H₅CH₂– is [[15 Definitions#Benzyl|benzyl]] (one carbon more than phenyl).
- Two substituents: [[15 Definitions#Ortho (o)|ortho]] (1,2), [[15 Definitions#Meta (m)|meta]] (1,3), [[15 Definitions#Para (p)|para]] (1,4).
- Three or more: number for the lowest locants, list alphabetically. A parent like phenol or toluene puts its group at C1 (2,4,6-trinitrophenol, 2,5-dichlorotoluene).

![[mol-a52b2863e5.svg|265]]
*p-bromotoluene (1-bromo-4-methylbenzene)*

<!-- oc-more -->
Many aromatic compounds have traditional names that IUPAC still accepts, such as toluene (methylbenzene), phenol, aniline (phenylamine) and benzoic acid. Simple substituted benzenes are named with the substituent as a prefix: bromobenzene, nitrobenzene.

With two substituents, the positions can be given as numbers (1,2-, 1,3-, 1,4-) or with the prefixes ortho (o-), meta (m-) and para (p-). When the benzene ring itself is a substituent, it is called a phenyl group (C₆H₅–).

> [!why] Why it matters
> Ortho/meta/para is the language of the next chapter: where a second substituent goes on a ring is the central question of aromatic substitution.

## Why benzene is special (15.2)
Benzene, C₆H₆, looks like "cyclohexatriene", but it does not behave like one.

- Cyclohexene adds Br₂ at once; benzene reacts only slowly (with a catalyst) and **substitutes** (C₆H₅Br) instead of adding.
- [[15 Definitions#Heat of hydrogenation|Heat of hydrogenation]]: cyclohexene −118 kJ mol⁻¹, so three C=C should give −354. Benzene gives only −206 – it is **148 kJ mol⁻¹ more stable** than expected (the [[15 Definitions#Aromatic stabilisation energy|aromatic stabilisation energy]]).
- All six C–C bonds are 139 pm (between C–C 154 and C=C 134); the molecule is a flat regular hexagon, all angles 120°, all carbons sp².
- Each carbon has one p orbital; each overlaps equally with both neighbours, so the six π electrons are a [[15 Definitions#Delocalised π system|delocalised π system]] – a ring of density above and below the plane.
- In resonance terms benzene is a [[15 Definitions#Resonance hybrid|resonance hybrid]] of two Kekulé forms.
- MO picture: six p orbitals make six π MOs; three [[15 Definitions#Bonding molecular orbital|bonding]] (ψ₁ and the [[15 Definitions#Degenerate orbitals|degenerate]] pair ψ₂/ψ₃) are full, three [[15 Definitions#Antibonding molecular orbital|antibonding]] are empty.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mol3d", {"mols": [{"sdf": "07 Molecules/sdf/8448043181.sdf", "svg": "07 Molecules/_svg/8448043181.svg", "name": "benzene", "role": "", "dashed": [], "note": "07 Molecules/benzene"}], "h": 230})
```


<!-- oc-more -->
Benzene is C₆H₆ and looks like it should have three C=C double bonds, but it does not react like an alkene. It does not decolourise bromine water and does not add HBr. All six C–C bonds are the same length, between a single and a double bond.

The reason is that its six p orbitals overlap all the way round the ring, so the six π electrons are delocalised above and below the ring. This makes benzene much more stable than a hypothetical "cyclohexatriene": about 150 kJ mol⁻¹ more stable, as shown by its heat of hydrogenation. Reactions that would destroy this ring of electrons are strongly avoided.

> [!why] Why it matters
> This is the OCR "Kekulé vs delocalised model" story: hydrogenation enthalpy, bond lengths and lack of addition are the three pieces of evidence you must be able to quote.

## The Hückel 4n + 2 rule (15.3)
Being cyclic and conjugated is not enough. The [[15 Definitions#Hückel 4n + 2 rule|Hückel 4n + 2 rule]] says a ring is aromatic only if it is

1. cyclic, 2. planar, 3. fully conjugated (a p orbital on **every** ring atom – [[15 Definitions#Cyclic conjugation|cyclic conjugation]]), and 4. holds 4n + 2 π electrons: 2, 6, 10, 14, 18…

- Benzene: 6 π → aromatic.
- Cyclobutadiene: 4 π → [[15 Definitions#Antiaromatic|antiaromatic]]; so reactive it dimerises (Diels–Alder) even at −78 °C.
- Cyclooctatetraene: 8 π, but it bends into a tub so the p orbitals do not line up → [[15 Definitions#Non-aromatic|non-aromatic]]; alternating bonds (134/147 pm), alkene-like δ 5.78, adds Br₂ like an alkene.
- Why 4n + 2? Cyclic π MOs come as one lowest orbital, then [[15 Definitions#Degenerate orbitals|degenerate]] pairs. 2 electrons fill the bottom one and 4 fill each pair, so only 4n + 2 gives a closed shell.

<!-- oc-more -->
Not every ring of alternating double bonds is aromatic. Hückel's rule says a molecule is aromatic if it is cyclic, flat, fully conjugated (a p orbital on every atom of the ring) and has 4n + 2 π electrons, where n is a whole number: 2, 6, 10, 14 and so on.

Rings with 4n π electrons (4, 8…) that are flat and conjugated are antiaromatic and very unstable. Cyclobutadiene, with 4, is antiaromatic. Cyclooctatetraene, with 8, avoids this by folding into a tub shape so it is not conjugated.

> [!why] Why it matters
> The rule lets you predict stability for rings you have never seen – ions, heterocycles and drug molecules – by counting π electrons.

## Aromatic ions (15.4)
Nothing in Hückel's rule says the species must be neutral or that π electrons = ring atoms.

- From cyclopentadiene, remove H⁺ → the [[15 Definitions#Cyclopentadienyl anion|cyclopentadienyl anion]]: 5 p orbitals, 6 π electrons → aromatic. So cyclopentadiene has pKa ≈ 16 (like water!), while most hydrocarbons are ≈ 50.
- Removing H⁻ (→ cation, 4 π) or H· (→ radical, 5 π) from cyclopentadiene gives unstable species.
- From cycloheptatriene, remove H⁻ (hydride) → the [[15 Definitions#Cycloheptatrienyl cation|cycloheptatrienyl cation]] (tropylium): 7 p orbitals, 6 π → aromatic, stable as a salt.
- Other aromatic ions: cyclopropenyl cation (2 π, n = 0), cyclooctatetraene dianion (10 π, becomes planar).
- In each aromatic ion the charge is spread equally over all ring atoms (one NMR signal).

![[mol-5d26944043.svg|220]]
*cyclopentadienyl anion – 6 π electrons*

<!-- oc-more -->
Hückel's rule applies to ions too. Cyclopentadiene is unusually acidic for a hydrocarbon (pKa about 16), because losing H⁺ gives the cyclopentadienyl anion, which has 6 π electrons in a ring of five p orbitals and is aromatic.

Similarly, the cycloheptatrienyl (tropylium) cation, with 6 π electrons in a seven-membered ring, is aromatic and unusually stable. The charge is spread evenly round the ring.

> [!why] Why it matters
> Aromaticity can make a C–H bond acidic or stabilise a carbocation by many orders of magnitude – a big effect on reactivity.

## Aromatic heterocycles: pyridine and pyrrole (15.5)
A [[15 Definitions#Heterocycle|heterocycle]] can be aromatic too. The trick is deciding whether a heteroatom gives one or two π electrons.

- [[15 Definitions#Pyridine|Pyridine]]: the N is in a C=N double bond – a [[15 Definitions#Pyridine-like nitrogen|pyridine-like nitrogen]] – giving 1 π electron. Its lone pair lies in the ring plane (sp²), not in the π system, so pyridine is basic. [[15 Definitions#Pyrimidine|Pyrimidine]] has two such N.
- [[15 Definitions#Pyrrole|Pyrrole]]: the N–H nitrogen is not in a double bond – a [[15 Definitions#Pyrrole-like nitrogen|pyrrole-like nitrogen]] – and its lone pair sits in a p orbital, giving 2 π electrons. 4 C + 2 = 6 π. Protonating N would destroy aromaticity, so pyrrole is hardly basic.
- [[15 Definitions#Imidazole|Imidazole]] has one of each kind (histidine side chain).
- [[15 Definitions#Furan|Furan]] (O) and [[15 Definitions#Thiophene|thiophene]] (S): one lone pair in a p orbital (2 π), the other in the plane.

![[mol-84864b89f6.svg|220]]
*pyrrole*

<!-- oc-more -->
Rings containing atoms other than carbon can be aromatic too. In pyridine, nitrogen replaces one CH of benzene. Its lone pair sits in an sp² orbital in the plane of the ring, not part of the π system, so pyridine keeps 6 π electrons and its lone pair is free to act as a base.

In pyrrole, the nitrogen's lone pair is in a p orbital and is part of the 6 π electron system. So pyrrole is aromatic, but its nitrogen is a very weak base, because protonating it would destroy the aromaticity.

> [!why] Why it matters
> DNA bases (pyrimidines and purines), histidine, tryptophan and countless drugs are aromatic heterocycles; the "one or two electrons?" question decides their basicity and reactivity.

## Polycyclic aromatic compounds (15.6)
[[15 Definitions#Polycyclic aromatic compound|Polycyclic aromatic compounds]] have [[15 Definitions#Fused rings|fused rings]] that share a bond.

- Naphthalene (2 rings, 10 π electrons), anthracene (3), benzo[a]pyrene (5, a carcinogen in tobacco smoke), coronene (6).
- Hückel's rule strictly applies to single rings, but naphthalene is clearly aromatic: about 250 kJ mol⁻¹ stabilisation, substitution with Br₂ rather than addition, 10 π electrons delocalised round the periphery and across the middle bond.
- Naphthalene has three resonance forms, so its bonds are not all equal (C1–C2 136 pm, C2–C3 139 pm).
- Heterocyclic versions: quinoline, isoquinoline (pyridine-like N), indole (pyrrole-like N; in tryptophan), purine (both kinds; in adenine and guanine).

![[mol-9448b5d92a.svg|265]]
*naphthalene*

<!-- oc-more -->
Some aromatic compounds have rings fused together, sharing bonds. Naphthalene has two fused benzene rings with 10 π electrons; anthracene and phenanthrene have three. They are aromatic and quite stable, although their rings are not all equally benzene-like.

Many fused aromatics are found in coal tar and smoke. Some, such as benzo[a]pyrene from cigarette smoke and burnt food, are converted in the body into compounds that damage DNA and cause cancer.

> [!why] Why it matters
> Counting electrons in fused rings uses exactly the same pyridine-like/pyrrole-like rules, and PAHs matter environmentally and in cancer biology.

## Spectroscopy of aromatic compounds (15.7)
Aromatic rings leave fingerprints in every kind of spectrum.

- **IR**: weak aromatic C–H stretch ≈ 3030 cm⁻¹; ring C=C stretches at 1450–1600 (strongest ≈ 1500 and 1600); strong [[15 Definitions#Out-of-plane bending|out-of-plane bending]] at 690–900 cm⁻¹ shows the substitution pattern (mono 690–710 + 730–770; ortho 735–770; meta 690–710 + 810–850; para 810–840).
- **UV**: intense band near 205 nm and a weaker one at 255–275 nm.
- **¹H NMR**: aromatic H at δ 6.5–8.0, further downfield than vinylic H (4.5–6.5) because of the [[15 Definitions#Ring-current|ring-current]]: circulating π electrons make a field that adds to B₀ outside the ring. Protons inside a big aromatic ring are shielded instead ([18]annulene: inside −3.0, outside 9.3).
- [[15 Definitions#Benzylic position|Benzylic]] H: δ 2.3–3.0. p-Disubstituted rings give two "doublets" (2H + 2H).
- **¹³C NMR**: aromatic C at δ 110–140 – same region as alkene carbons, so it needs backing up.

<!-- oc-more -->
Aromatic rings give recognisable signals. In IR there are C–H stretches just above 3000 cm⁻¹ and ring C=C stretches around 1450–1600. In ¹H NMR, aromatic protons appear far downfield, at δ 6.5–8.0, because the ring current of the delocalised electrons deshields them.

In ¹³C NMR, aromatic carbons appear at 110–160 ppm. The number of aromatic carbon signals reveals the symmetry and substitution pattern of the ring.

> [!why] Why it matters
> A peak at δ 7, a band near 1600/1500 cm⁻¹ and an out-of-plane band are the quickest way to spot – and place the substituents on – a benzene ring in an unknown.

## Aromatic drugs: aspirin, NSAIDs and COX-2 inhibitors (Chemistry Matters)
- Willow bark contains salicin → hydrolysed to salicyl alcohol → oxidised to salicylic acid (good painkiller, but corrodes the stomach).
- Converting the phenol –OH into an ethanoate ester gives aspirin (acetylsalicylic acid): as effective, less corrosive.
- [[15 Definitions#NSAID|NSAIDs]] (aspirin, ibuprofen, naproxen) are aromatic carboxylic acids that block [[15 Definitions#Cyclooxygenase (COX)|cyclooxygenase]] enzymes and so prostaglandin synthesis.
- Selective COX-2 inhibitors (celecoxib, rofecoxib) target inflammation only, but some caused heart problems and were withdrawn.

![[mol-6799b796a7.svg|301]]
*aspirin (2-ethanoyloxybenzoic acid)*

> [!why] Why it matters
> It shows how a small change to an aromatic molecule (phenol → ester) changes how a drug behaves in the body.

## Common mistakes

> [!mistake] Counting every lone pair as π electrons
> In pyridine the N lone pair is in the ring plane and is **not** counted; in pyrrole it is in a p orbital and **is** counted. Fix: if the heteroatom is already in a double bond it gives 1 π electron; if not, one lone pair (2 electrons) goes in.

> [!mistake] Forgetting the planarity / continuity conditions
> 4n + 2 electrons alone do not make a ring aromatic. Cyclodecapentaene (10 π) is not flat, and cyclopentadiene's sp³ CH₂ breaks the conjugation. Fix: check cyclic, planar, a p orbital on every ring atom – then count.

> [!mistake] Calling every 4n ring "antiaromatic"
> Antiaromatic needs planarity too. Cyclooctatetraene escapes by bending into a tub and is **non-aromatic**. Fix: 4n + planar + conjugated = antiaromatic; 4n but non-planar = non-aromatic.

> [!mistake] Mixing up phenyl and benzyl
> Phenyl = C₆H₅–; benzyl = C₆H₅CH₂–. Fix: benzyl has the extra CH₂ (benzyl alcohol is C₆H₅CH₂OH, not phenol).

> [!mistake] Using the circle and losing count of electrons
> A circle in a hexagon does not show how many π electrons there are (it means 6 in benzene but 10 in naphthalene). Fix: draw Kekulé structures when you need to count or push arrows.

> [!mistake] Treating resonance forms as real, interconverting molecules
> Benzene does not flip between two cyclohexatrienes; all bonds are 139 pm all the time. Fix: the hybrid is the only real structure.

> [!mistake] "Benzene does not react with bromine"
> It does – slowly and with a catalyst (FeBr₃) – but by **substitution**, keeping the ring. Fix: say benzene does not undergo **addition** with Br₂ at room temperature.

> [!mistake] Assuming δ 110–140 in ¹³C NMR proves an aromatic ring
> Alkene carbons appear there too. Fix: confirm with ¹H δ 6.5–8, IR 1600/1500 cm⁻¹ or UV ≈ 205/260 nm.

> [!mistake] Ordering numbering by alphabet instead of lowest locants
> Fix: first choose numbering for the lowest set of locants; alphabetical order is only for listing the prefixes (and breaks a tie).

## Links to related chapters
- [[02 Simple Notes|02 · Polar Covalent Bonds; Acids and Bases]]: resonance forms and pKa – the tools used to explain aromatic ions.
- [[07 Simple Notes|07 · Alkenes: Structure and Reactivity]]: heats of hydrogenation and alkene addition, the comparison that shows benzene is special.
- [[14 Simple Notes|14 · Conjugated Compounds and Ultraviolet Spectroscopy]]: π MOs of butadiene, Diels–Alder reaction and UV absorption extended here to rings.
- [[16 Simple Notes|16 · Chemistry of Benzene: Electrophilic Aromatic Substitution]]: how aromatic rings actually react, using o/m/p language.
- [[24 Simple Notes|24 · Amines and Heterocycles]]: basicity and reactions of pyridine, pyrrole, indole and other heterocycles.
- [[13 Simple Notes|13 · Structure Determination: Nuclear Magnetic Resonance Spectroscopy]]: chemical shift and splitting used to identify aromatic substitution patterns.


## Data you'll use
[[T4.6 Bond lengths and bond energies]] · [[T3.3 Infra-red spectroscopy]] · [[T3.4 Nuclear magnetic resonance spectroscopy]] · [[T6.5 Equilibrium constants for acids and bases]] · [[T5.4 Organic compounds - traditional and systematic names]]


## Teach it back
```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/teachback", {chapter: 15})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {ch: 15, page: "Simple", compact: true})
```

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
