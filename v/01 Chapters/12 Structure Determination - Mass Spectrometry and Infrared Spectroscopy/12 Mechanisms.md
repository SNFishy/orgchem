---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 12
page: "mechanisms"
mechanisms: 9
tags: ["oc/ch12", "oc/mechanisms", "mech/acid-base", "mech/elimination-other", "mech/pericyclic", "mech/rearrangement"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] [[12 Simple Notes|Simple]] **Mechanisms** [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Mechanisms|◀ 11]] [[13 Mechanisms|13 ▶]]

# 12 · Mechanisms

> [!lede]
> Every mechanism in chapter 12, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 12, strip: true})
```

> [!hero] 9 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (9)
> - [[#Electron-impact fragmentation of 2,2-dimethylpropane (tert-butyl cation, m/z 57)|Electron-impact fragmentation of 2,2-dimethylpropane (tert-butyl cation, m/z 57)]]
> - [[#Fragmentation of the hexane molecular ion (butyl cation, m/z 57)|Fragmentation of the hexane molecular ion (butyl cation, m/z 57)]]
> - [[#Alpha cleavage of pentan-2-ol in the mass spectrometer (m/z 45)|Alpha cleavage of pentan-2-ol in the mass spectrometer (m/z 45)]]
> - [[#Dehydration of the pentan-2-ol molecular ion (M − 18, m/z 70)|Dehydration of the pentan-2-ol molecular ion (M − 18, m/z 70)]]
> - [[#Alpha cleavage of triethylamine (iminium ion, m/z 86)|Alpha cleavage of triethylamine (iminium ion, m/z 86)]]
> - [[#Alpha cleavage of butyrophenone (benzoyl/acylium ion, m/z 105)|Alpha cleavage of butyrophenone (benzoyl/acylium ion, m/z 105)]]
> - [[#McLafferty rearrangement of butyrophenone (loss of ethene, m/z 120)|McLafferty rearrangement of butyrophenone (loss of ethene, m/z 120)]]
> - [[#Alpha cleavages of 2-methylpentan-3-ol (Worked Example 12.2: m/z 59 and 73)|Alpha cleavages of 2-methylpentan-3-ol (Worked Example 12.2: m/z 59 and 73)]]
> - [[#Protonation of a basic site in electrospray ionisation (M + H)+|Protonation of a basic site in electrospray ionisation (M + H)+]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch12-neopentane-fragmentation", "name": "Electron-impact fragmentation of 2,2-dimethylpropane (tert-butyl cation, m/z 57)", "mols": [{"sdf": "07 Molecules/sdf/08eb63888c.sdf", "svg": "07 Molecules/_svg/08eb63888c.svg", "name": "2,2-dimethylpropane (neopentane), M = 72", "role": "reactant", "dashed": [], "note": "07 Molecules/2,2-dimethylpropane (neopentane), M = 72"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation (2-methylpropan-2-yl cation), m/z 57", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/eaf79acb88.sdf", "svg": "07 Molecules/_svg/eaf79acb88.svg", "name": "methyl radical (neutral, not detected)", "role": "product", "dashed": [], "note": "07 Molecules/methyl radical"}]}, {"id": "ch12-hexane-fragmentation", "name": "Fragmentation of the hexane molecular ion (butyl cation, m/z 57)", "mols": [{"sdf": "07 Molecules/sdf/d88f27a7c7.sdf", "svg": "07 Molecules/_svg/d88f27a7c7.svg", "name": "hexane, M = 86", "role": "reactant", "dashed": [], "note": "07 Molecules/hexane, M = 86"}, {"sdf": "07 Molecules/sdf/c6cf3c6d12.sdf", "svg": "07 Molecules/_svg/c6cf3c6d12.svg", "name": "butyl cation, m/z 57 (base peak)", "role": "product", "dashed": [], "note": "07 Molecules/butyl cation, m-z 57 (base peak)"}, {"sdf": "07 Molecules/sdf/95a095a864.sdf", "svg": "07 Molecules/_svg/95a095a864.svg", "name": "ethyl radical (neutral, not detected)", "role": "product", "dashed": [], "note": "07 Molecules/ethyl radical"}]}, {"id": "ch12-alcohol-alpha-cleavage", "name": "Alpha cleavage of pentan-2-ol in the mass spectrometer (m/z 45)", "mols": [{"sdf": "07 Molecules/sdf/8add9b517b.sdf", "svg": "07 Molecules/_svg/8add9b517b.svg", "name": "pentan-2-ol (2-pentanol), M = 88", "role": "reactant", "dashed": [], "note": "07 Molecules/pentan-2-ol (2-pentanol), M = 88"}, {"sdf": "07 Molecules/sdf/d63ab5037c.sdf", "svg": "07 Molecules/_svg/d63ab5037c.svg", "name": "pentan-2-ol molecular ion [M]+•", "role": "intermediate", "dashed": [], "note": "07 Molecules/pentan-2-ol molecular ion [M]+•"}, {"sdf": "07 Molecules/sdf/1fa0cc81a3.sdf", "svg": "07 Molecules/_svg/1fa0cc81a3.svg", "name": "protonated ethanal (oxonium ion), m/z 45", "role": "product", "dashed": [], "note": "07 Molecules/protonated ethanal (oxonium form)"}, {"sdf": "07 Molecules/sdf/c3319ce572.sdf", "svg": "07 Molecules/_svg/c3319ce572.svg", "name": "propyl radical (neutral)", "role": "product", "dashed": [], "note": "07 Molecules/chain-end radical (short model)"}]}, {"id": "ch12-alcohol-dehydration-ms", "name": "Dehydration of the pentan-2-ol molecular ion (M − 18, m/z 70)", "mols": [{"sdf": "07 Molecules/sdf/d63ab5037c.sdf", "svg": "07 Molecules/_svg/d63ab5037c.svg", "name": "pentan-2-ol molecular ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/pentan-2-ol molecular ion [M]+•"}, {"sdf": "07 Molecules/sdf/497b271f4f.sdf", "svg": "07 Molecules/_svg/497b271f4f.svg", "name": "pent-2-ene (detected as its radical cation, m/z 70)", "role": "product", "dashed": [], "note": "07 Molecules/pent-2-ene (detected as its radical cation, m-z 70)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (neutral, lost)", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/7dffe4e323.sdf", "svg": "07 Molecules/_svg/7dffe4e323.svg", "name": "E2-like transition state for loss of water", "role": "transition state", "dashed": [[2, 3], [4, 3], [2, 1]], "note": "07 Molecules/E2-like transition state for loss of water"}, {"sdf": "07 Molecules/sdf/291fc1e18c.sdf", "svg": "07 Molecules/_svg/291fc1e18c.svg", "name": "C5H10+", "role": "product", "dashed": [], "note": "07 Molecules/C5H10+"}]}, {"id": "ch12-amine-alpha-cleavage", "name": "Alpha cleavage of triethylamine (iminium ion, m/z 86)", "mols": [{"sdf": "07 Molecules/sdf/a30e2c5cba.sdf", "svg": "07 Molecules/_svg/a30e2c5cba.svg", "name": "triethylamine (N,N-diethylethanamine), M = 101", "role": "reactant", "dashed": [], "note": "07 Molecules/triethylamine (N,N-diethylethanamine), M = 101"}, {"sdf": "07 Molecules/sdf/4f353a6f66.sdf", "svg": "07 Molecules/_svg/4f353a6f66.svg", "name": "triethylamine molecular ion [M]+•", "role": "intermediate", "dashed": [], "note": "07 Molecules/triethylamine molecular ion [M]+•"}, {"sdf": "07 Molecules/sdf/4b5ee4e1f2.sdf", "svg": "07 Molecules/_svg/4b5ee4e1f2.svg", "name": "N-ethyl-N-methylideneethanaminium ion, m/z 86", "role": "product", "dashed": [], "note": "07 Molecules/N-ethyl-N-methylideneethanaminium ion, m-z 86"}, {"sdf": "07 Molecules/sdf/eaf79acb88.sdf", "svg": "07 Molecules/_svg/eaf79acb88.svg", "name": "methyl radical", "role": "product", "dashed": [], "note": "07 Molecules/methyl radical"}]}, {"id": "ch12-ketone-alpha-cleavage", "name": "Alpha cleavage of butyrophenone (benzoyl/acylium ion, m/z 105)", "mols": [{"sdf": "07 Molecules/sdf/746d08a043.sdf", "svg": "07 Molecules/_svg/746d08a043.svg", "name": "butyrophenone (1-phenylbutan-1-one), M = 148", "role": "reactant", "dashed": [], "note": "07 Molecules/butyrophenone (1-phenylbutan-1-one), M = 148"}, {"sdf": "07 Molecules/sdf/d141561210.sdf", "svg": "07 Molecules/_svg/d141561210.svg", "name": "butyrophenone molecular ion [M]+•", "role": "intermediate", "dashed": [], "note": "07 Molecules/butyrophenone molecular ion [M]+•"}, {"sdf": "07 Molecules/sdf/5ebb425995.sdf", "svg": "07 Molecules/_svg/5ebb425995.svg", "name": "benzoyl cation, m/z 105", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzoyl cation, m-z 105"}, {"sdf": "07 Molecules/sdf/3cf252f361.sdf", "svg": "07 Molecules/_svg/3cf252f361.svg", "name": "phenyl cation, m/z 77", "role": "product", "dashed": [], "note": "07 Molecules/phenyl cation, m-z 77"}, {"sdf": "07 Molecules/sdf/86d25c64e3.sdf", "svg": "07 Molecules/_svg/86d25c64e3.svg", "name": "carbon monoxide (neutral, lost)", "role": "product", "dashed": [], "note": "07 Molecules/carbon monoxide (neutral, lost)"}]}, {"id": "ch12-mclafferty-butyrophenone", "name": "McLafferty rearrangement of butyrophenone (loss of ethene, m/z 120)", "mols": [{"sdf": "07 Molecules/sdf/d141561210.sdf", "svg": "07 Molecules/_svg/d141561210.svg", "name": "butyrophenone molecular ion, m/z 148", "role": "intermediate", "dashed": [], "note": "07 Molecules/butyrophenone molecular ion [M]+•"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene (neutral, lost: 28)", "role": "product", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/2e6422b0d1.sdf", "svg": "07 Molecules/_svg/2e6422b0d1.svg", "name": "1-phenylethenol (detected as its radical cation, m/z 120)", "role": "product", "dashed": [], "note": "07 Molecules/1-phenylethenol (detected as its radical cation, m-z 120)"}, {"sdf": "07 Molecules/sdf/855738a575.sdf", "svg": "07 Molecules/_svg/855738a575.svg", "name": "six-membered cyclic TS of the McLafferty rearrangement", "role": "transition state", "dashed": [[7, 8], [9, 8], [11, 10]], "note": "07 Molecules/six-membered cyclic TS of the McLafferty rearrangement"}, {"sdf": "07 Molecules/sdf/7064bc97aa.sdf", "svg": "07 Molecules/_svg/7064bc97aa.svg", "name": "C8H8O+", "role": "product", "dashed": [], "note": "07 Molecules/C8H8O+"}]}, {"id": "ch12-alpha-cleavage-2-methylpentan-3-ol", "name": "Alpha cleavages of 2-methylpentan-3-ol (Worked Example 12.2: m/z 59 and 73)", "mols": [{"sdf": "07 Molecules/sdf/81bb2e8402.sdf", "svg": "07 Molecules/_svg/81bb2e8402.svg", "name": "2-methylpentan-3-ol (2-methyl-3-pentanol), M = 102", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylpentan-3-ol (2-methyl-3-pentanol), M = 102"}, {"sdf": "07 Molecules/sdf/e93c75e9ce.sdf", "svg": "07 Molecules/_svg/e93c75e9ce.svg", "name": "molecular ion [M]+•", "role": "intermediate", "dashed": [], "note": "07 Molecules/molecular ion [M]+•"}, {"sdf": "07 Molecules/sdf/343c6e4a8b.sdf", "svg": "07 Molecules/_svg/343c6e4a8b.svg", "name": "protonated propanal (oxonium ion), m/z 59", "role": "product", "dashed": [], "note": "07 Molecules/protonated propanal (oxonium ion), m-z 59"}, {"sdf": "07 Molecules/sdf/bff927b92a.sdf", "svg": "07 Molecules/_svg/bff927b92a.svg", "name": "propan-2-yl (isopropyl) radical", "role": "product", "dashed": [], "note": "07 Molecules/propan-2-yl (isopropyl) radical"}]}, {"id": "ch12-esi-protonation", "name": "Protonation of a basic site in electrospray ionisation (M + H)+", "mols": [{"sdf": "07 Molecules/sdf/45c15a335e.sdf", "svg": "07 Molecules/_svg/45c15a335e.svg", "name": "lysine side chain (truncated model: butan-1-amine)", "role": "reactant", "dashed": [], "note": "07 Molecules/lysine side chain (truncated model - butan-1-amine)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion from the charged droplet", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/2097d9f79a.sdf", "svg": "07 Molecules/_svg/2097d9f79a.svg", "name": "protonated side chain (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/protonated side chain (truncated model)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}]})
```


## Electron-impact fragmentation of 2,2-dimethylpropane (tert-butyl cation, m/z 57)

<div class="mx-meta"><b>elimination (other)</b> · 70 eV electron beam · electron-impact ionisation, gas phase, high vacuum · §12.2</div>
<div class="mx-eq">[C(CH₃)₄]⁺• (m/z 72) → (CH₃)₃C⁺ (m/z 57) + •CH₃</div>

The impacting electron removes one electron from a C–C σ bond. The one-electron bond that is left breaks at once; the positive charge stays on the fragment that can best stabilise it (the 3° tert-butyl cation) and the odd electron leaves as a neutral methyl radical, which is not detected. So no M⁺ peak appears and the base peak is m/z 57.

> [!why] Key points
> Only charged fragments reach the detector; the neutral radical is lost on the walls.
> The 3° carbocation is stabilised by three alkyl groups (inductive effect and hyperconjugation), so this cleavage is so fast that the molecular ion (m/z 72) is not seen.
> A one-electron arrow from a bond to an atom is how the cleavage of a radical cation is usually drawn.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-neopentane-fragmentation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Ionisation of a C–C σ bond and cleavage
> ![[mech-ch12-neopentane-fragmentation-s1-7508e223a2.svg]]
> > [!step] Electrons
> > Electron impact knocks one electron out of the central C1–C2 σ bond, giving the molecular ion [C5H12]+• with a one-electron bond. The single remaining bonding electron moves onto the methyl carbon (single-electron (fish-hook) movement), so the bond breaks: C1 is left as a carbocation and CH3• leaves as a radical.
>
> *3D:* [[07 Molecules/2,2-dimethylpropane (neopentane), M = 72|2,2-dimethylpropane (neopentane), M = 72]] · [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation (2-methylpropan-2-yl cation), m/z 57]] · [[07 Molecules/methyl radical|methyl radical (neutral, not detected)]]


## Fragmentation of the hexane molecular ion (butyl cation, m/z 57)

<div class="mx-meta"><b>elimination (other)</b> · 70 eV electron beam · electron-impact ionisation, gas phase · §12.2</div>
<div class="mx-eq">[CH₃(CH₂)₄CH₃]⁺• (m/z 86) → CH₃CH₂CH₂CH₂⁺ (m/z 57) + •CH₂CH₃</div>

All the C–C bonds of hexane are electronically similar, so the molecular ion breaks at every C–C bond to some extent. Loss of an ethyl radical gives the base peak at m/z 57; losses of CH₃ (71), C₃H₇ (43) and C₄H₉ (29) give the other peaks.

> [!why] Key points
> The other cleavages (Figure 12.7): loss of •CH₃ → C₅H₁₁⁺ m/z 71 (10%); loss of •C₃H₇ → C₃H₇⁺ m/z 43 (75%); loss of •C₄H₉ → C₂H₅⁺ m/z 29 (40%).
> A difference of 14 (CH₂) between neighbouring clusters is typical of a straight alkyl chain.
> In real spectra primary cations rearrange quickly to more stable secondary ones; the drawing shows only the bond that breaks.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-hexane-fragmentation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Ionisation of the C2–C3 σ bond and cleavage (loss of ethyl)
> ![[mech-ch12-hexane-fragmentation-s1-26735aef0b.svg]]
> > [!step] Electrons
> > An electron is removed from the C4–C5 σ bond (hexane numbered so that the ethyl end is C5–C6). The remaining bonding electron goes with the ethyl group (single-electron (fish-hook) movement): a butyl cation (m/z 57) and a neutral ethyl radical are formed.
>
> *3D:* [[07 Molecules/hexane, M = 86|hexane, M = 86]] · [[07 Molecules/butyl cation, m-z 57 (base peak)|butyl cation, m/z 57 (base peak)]] · [[07 Molecules/ethyl radical|ethyl radical (neutral, not detected)]]


## Alpha cleavage of pentan-2-ol in the mass spectrometer (m/z 45)

<div class="mx-meta"><b>elimination (other)</b> · 70 eV electron beam · electron-impact ionisation, gas phase · §12.3</div>
<div class="mx-eq">CH₃CH(OH)CH₂CH₂CH₃ (M = 88) → [M]⁺• → CH₃CH=OH⁺ (m/z 45) + •CH₂CH₂CH₃</div>

Ionisation removes a non-bonding electron from oxygen. The C–C bond next to the C–OH carbon (the α bond) then breaks: one of its electrons pairs with the odd electron on O to make a C=O⁺ π bond, and the other leaves with the alkyl radical. The cation is resonance-stabilised (oxonium ↔ carbocation).

> [!why] Key points
> The other α bond can also break: loss of •CH₃ gives CH₃CH₂CH₂CH=OH⁺ at m/z 73.
> The larger alkyl group is usually lost preferentially, so m/z 45 > m/z 73.
> Resonance: CH₃CH=O+H ↔ CH₃C+H–OH; the oxonium form has every atom with an octet, which is why this cation is so easy to form.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-alcohol-alpha-cleavage"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Ionisation: loss of an oxygen lone-pair electron
> ![[mech-ch12-alcohol-alpha-cleavage-s1-b5adc76b7f.svg]]
> > [!step] Electrons
> > The 70 eV electron removes the electron that is easiest to remove: one of the non-bonding (lone-pair) electrons on oxygen. The molecular ion is a radical cation with + and • on O (m/z 88).
>
> *3D:* [[07 Molecules/pentan-2-ol (2-pentanol), M = 88|pentan-2-ol (2-pentanol), M = 88]] · [[07 Molecules/pentan-2-ol molecular ion [M]+•|pentan-2-ol molecular ion [M]+•]]
>
>
> ### Step 2: Alpha cleavage: loss of a propyl radical
> ![[mech-ch12-alcohol-alpha-cleavage-s2-5601b892b9.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the odd electron on O and one electron of the C2–C3 (α) bond pair up to form a C=O π bond; the other electron of the C2–C3 bond goes with the propyl group. Products: the resonance-stabilised oxonium ion CH3CH=OH+ (m/z 45, the base peak) and a neutral propyl radical.
>
> *3D:* [[07 Molecules/pentan-2-ol molecular ion [M]+•|pentan-2-ol molecular ion]] · [[07 Molecules/protonated ethanal (oxonium form)|protonated ethanal (oxonium ion), m/z 45]] · [[07 Molecules/chain-end radical (short model)|propyl radical (neutral)]]


## Dehydration of the pentan-2-ol molecular ion (M − 18, m/z 70)

<div class="mx-meta"><b>elimination (other)</b> · 70 eV electron beam · electron-impact ionisation, gas phase · §12.3</div>
<div class="mx-eq">[CH₃CH(OH)CH₂CH₂CH₃]⁺• (m/z 88) → [pent-2-ene]+• (m/z 70) + H₂O</div>

The alcohol molecular ion loses a neutral water molecule, leaving an alkene radical cation 18 mass units lighter than M⁺. The book draws it as an E2-like loss of a β-hydrogen and OH, although the H lost is often not the β one.

> [!why] Key points
> Only a small M − 18 peak is seen for pentan-2-ol; for some alcohols (e.g. 2-methylpentan-3-ol in Worked Example 12.2) it is absent.
> In practice the H is often lost from the γ or δ carbon via a cyclic transition state, not the β carbon.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-alcohol-dehydration-ms"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Loss of H2O (drawn as an E2-type process)
> ![[mech-ch12-alcohol-dehydration-ms-s1-9580d763ac.svg]]
> > [!step] Electrons
> > The odd electron on O and one electron of the β C3–H4 bond form a new O–H bond (single-electron (fish-hook) movement); the other C–H electron becomes a one-electron π bond between C2 and C3. The C2–O bond pair moves onto O (a full curly arrow), so H2O leaves and C2 carries the + charge. The product is the pent-2-ene radical cation (drawn here with the + and • on neighbouring carbons).
>
> *3D:* [[07 Molecules/pentan-2-ol molecular ion [M]+•|pentan-2-ol molecular ion]] · [[07 Molecules/pent-2-ene (detected as its radical cation, m-z 70)|pent-2-ene (detected as its radical cation, m/z 70)]] · [[07 Molecules/water (Brønsted–Lowry base)|water (neutral, lost)]] · [[07 Molecules/E2-like transition state for loss of water|E2-like transition state for loss of water]] · [[07 Molecules/C5H10+|C5H10+]]


## Alpha cleavage of triethylamine (iminium ion, m/z 86)

<div class="mx-meta"><b>elimination (other)</b> · 70 eV electron beam · electron-impact ionisation, gas phase · §12.3</div>
<div class="mx-eq">(CH₃CH₂)₃N (M = 101) → [M]⁺• → CH₂=N+(CH₂CH₃)₂ (m/z 86) + •CH₃</div>

The nitrogen lone pair loses one electron on ionisation. A C–C bond α to nitrogen then breaks homolytically, giving a resonance-stabilised iminium ion and an alkyl radical. For triethylamine this is loss of CH₃ and gives the base peak at m/z 86.

> [!why] Key points
> The iminium ion is stabilised by resonance: CH₂=N+R2 ↔ +CH₂–NR₂, and in the iminium form every atom has an octet.
> Nitrogen rule: one N atom → odd M⁺ (101), but the even-electron fragment ion with one N has an even m/z (86).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-amine-alpha-cleavage"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Ionisation of the nitrogen lone pair
> ![[mech-ch12-amine-alpha-cleavage-s1-7cd8728cf8.svg]]
> > [!step] Electrons
> > One electron of the N lone pair is removed by electron impact, giving the aminium radical cation (m/z 101, odd: one N atom).
>
> *3D:* [[07 Molecules/triethylamine (N,N-diethylethanamine), M = 101|triethylamine (N,N-diethylethanamine), M = 101]] · [[07 Molecules/triethylamine molecular ion [M]+•|triethylamine molecular ion [M]+•]]
>
>
> ### Step 2: Alpha cleavage: loss of a methyl radical
> ![[mech-ch12-amine-alpha-cleavage-s2-adfb63f8eb.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the odd electron on N pairs with one electron of the α C–C bond to make a C=N π bond; the other electron leaves with the methyl group. The iminium ion CH2=N+Et2 (m/z 86) is the base peak.
>
> *3D:* [[07 Molecules/triethylamine molecular ion [M]+•|triethylamine molecular ion]] · [[07 Molecules/N-ethyl-N-methylideneethanaminium ion, m-z 86|N-ethyl-N-methylideneethanaminium ion, m/z 86]] · [[07 Molecules/methyl radical|methyl radical]]


## Alpha cleavage of butyrophenone (benzoyl/acylium ion, m/z 105)

<div class="mx-meta"><b>elimination (other)</b> · 70 eV electron beam · electron-impact ionisation, gas phase · §12.3</div>
<div class="mx-eq">C₆H₅COCH₂CH₂CH₃ (M = 148) → [M]⁺• → C₆H₅C≡O⁺ (m/z 105) + •CH₂CH₂CH₃</div>

Ionisation removes an oxygen lone-pair electron. The bond between the carbonyl carbon and the α carbon then breaks: one electron pairs with the odd electron on O to make a third C–O bond, giving a resonance-stabilised acylium ion, and the propyl radical (43 mass units) is lost.

> [!why] Key points
> Acylium ion resonance: C₆H₅C⁺=O ↔ C₆H₅C≡O⁺ (every atom an octet in the second form).
> The book's Figure 12.14 shows m/z 105 as the base peak of butyrophenone; m/z 77 is also strong.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-ketone-alpha-cleavage"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ionisation of an oxygen lone pair
> ![[mech-ch12-ketone-alpha-cleavage-s1-084befe556.svg]]
> > [!step] Electrons
> > Electron impact removes one non-bonding electron from the carbonyl oxygen, giving the molecular ion (m/z 148).
>
> *3D:* [[07 Molecules/butyrophenone (1-phenylbutan-1-one), M = 148|butyrophenone (1-phenylbutan-1-one), M = 148]] · [[07 Molecules/butyrophenone molecular ion [M]+•|butyrophenone molecular ion [M]+•]]
>
>
> ### Step 2: Alpha cleavage: loss of a propyl radical
> ![[mech-ch12-ketone-alpha-cleavage-s2-fe435d2daf.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the odd electron on O and one electron of the C(=O)–Cα bond form a second π bond between C and O; the other electron leaves with the propyl group. The benzoyl (acylium) ion C6H5C≡O+ appears at m/z 148 − 43 = 105.
>
> *3D:* [[07 Molecules/butyrophenone molecular ion [M]+•|butyrophenone molecular ion]]
>
>
> ### Step 3: Loss of carbon monoxide from the acylium ion
> ![[mech-ch12-ketone-alpha-cleavage-s3-be42182106.svg]]
> > [!step] Electrons
> > The acylium ion can lose neutral CO: the C–C bond pair stays with CO, leaving the phenyl cation C6H5+ at m/z 77 (a common peak for benzoyl compounds).
>
> *3D:* [[07 Molecules/benzoyl cation, m-z 105|benzoyl cation, m/z 105]] · [[07 Molecules/phenyl cation, m-z 77|phenyl cation, m/z 77]] · [[07 Molecules/carbon monoxide (neutral, lost)|carbon monoxide (neutral, lost)]]


## McLafferty rearrangement of butyrophenone (loss of ethene, m/z 120)

<div class="mx-meta"><b>rearrangement, pericyclic</b> · 70 eV electron beam · electron-impact ionisation, gas phase; needs an H on the γ carbon · §12.3</div>
<div class="mx-eq">[C₆H₅COCH₂CH₂CH₃]⁺• (m/z 148) → [C₆H₅C(OH)=CH₂]⁺• (m/z 120) + CH₂=CH₂</div>

In the carbonyl molecular ion, the γ-hydrogen is transferred to the oxygen through a six-membered cyclic transition state while the Cα–Cβ bond breaks. A neutral alkene (here ethene, 28) is lost and the charge stays on the oxygen-containing enol radical cation.

> [!why] Key points
> Conditions: the carbonyl compound must have a hydrogen on the carbon three atoms from C=O (the γ carbon).
> The neutral alkene is not detected; the even-mass fragment ion (120) from an even-mass M⁺ (148) is the clue that a rearrangement (loss of a neutral molecule) has happened.
> Other examples: pentan-2-one → m/z 58; 4-methylpentan-2-one → m/z 58 (loss of propene).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-mclafferty-butyrophenone"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: γ-H transfer to O with Cα–Cβ cleavage (six-membered cyclic TS)
> ![[mech-ch12-mclafferty-butyrophenone-s1-18b3030c68.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement in a cycle: the odd electron on O pairs with one electron of the Cγ–H bond to make O–H; the other C–H electron and one electron of the Cα–Cβ bond form the C=C π bond of ethene; the last electron of the Cα–Cβ bond stays on Cα. The ion C6H5C(=O+H)CH2• is the enol radical cation [C6H5C(OH)=CH2]+• (m/z 120).
>
> *3D:* [[07 Molecules/butyrophenone molecular ion [M]+•|butyrophenone molecular ion, m/z 148]] · [[07 Molecules/ethene|ethene (neutral, lost: 28)]] · [[07 Molecules/1-phenylethenol (detected as its radical cation, m-z 120)|1-phenylethenol (detected as its radical cation, m/z 120)]] · [[07 Molecules/six-membered cyclic TS of the McLafferty rearrangement|six-membered cyclic TS of the McLafferty rearrangement]] · [[07 Molecules/C8H8O+|C8H8O+]]


## Alpha cleavages of 2-methylpentan-3-ol (Worked Example 12.2: m/z 59 and 73)

<div class="mx-meta"><b>elimination (other)</b> · 70 eV electron beam · electron-impact ionisation, gas phase · §12.3</div>
<div class="mx-eq">[(CH₃)₂CHCH(OH)CH₂CH₃]⁺• (m/z 102) → CH₃CH₂CH=OH⁺ (m/z 59) + •CH(CH₃)₂</div>

The secondary alcohol has two different α C–C bonds. Breaking the bond to the isopropyl group (loss of 43) gives m/z 59; breaking the bond to the ethyl group (loss of 29) gives m/z 73. No dehydration peak (m/z 84) is seen.

> [!why] Key points
> The alternative α cleavage loses •CH₂CH₃ (29) and gives (CH₃)₂CHCH=OH⁺ at m/z 73.
> Loss of the radical that is more stable (2° isopropyl vs 1° ethyl) is usually favoured.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-alpha-cleavage-2-methylpentan-3-ol"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Alpha cleavage: loss of an isopropyl radical
> ![[mech-ch12-alpha-cleavage-2-methylpentan-3-ol-s1-c1b70cd59a.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the odd electron on O pairs with one electron of the C3–C2 bond (book numbering) to form C=O+H; the other electron leaves with the isopropyl group as a secondary radical. Product: CH3CH2CH=OH+, m/z 102 − 43 = 59.
>
> *3D:* [[07 Molecules/2-methylpentan-3-ol (2-methyl-3-pentanol), M = 102|2-methylpentan-3-ol (2-methyl-3-pentanol), M = 102]] · [[07 Molecules/molecular ion [M]+•|molecular ion [M]+•]] · [[07 Molecules/protonated propanal (oxonium ion), m-z 59|protonated propanal (oxonium ion), m/z 59]] · [[07 Molecules/propan-2-yl (isopropyl) radical|propan-2-yl (isopropyl) radical]]


## Protonation of a basic site in electrospray ionisation (M + H)+

<div class="mx-meta"><b>acid–base</b> · acidified solvent droplet (H₃O+), high voltage · ESI source: charged droplets from a high-voltage needle; solvent evaporates · §12.4</div>
<div class="mx-eq">R–NH₂ + H₃O⁺ → R–NH₃⁺ + H₂O (the analyte becomes [M + H]⁺; several basic sites give [M + nH]n+)</div>

Soft ionisation does not remove electrons: in ESI (and MALDI, where the acidic matrix such as 2,5-dihydroxybenzoic acid is the proton source) the molecule simply gains protons at basic sites such as amine groups, so it is detected intact as [M + H]+ or [M + nH]n+ with little fragmentation.

> [!why] Key points
> Each protonation adds 1 Da and one charge: a protein with n protons appears at m/z = (M + n)/n.
> The MALDI–TOF spectrum of lysozyme shows [M + H]+ at 14 306.76 Da.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch12-esi-protonation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Proton transfer from H3O+ to an amine group
> ![[mech-ch12-esi-protonation-s1-e2f718c23a.svg]]
> > [!step] Electrons
> > The nitrogen lone pair (here on a lysine-like side chain, truncated model) attacks a proton of H3O+; the O–H bonding pair moves onto oxygen and water is released. The protein now carries one extra positive charge and one extra mass unit.
>
> *3D:* [[07 Molecules/lysine side chain (truncated model - butan-1-amine)|lysine side chain (truncated model: butan-1-amine)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion from the charged droplet]] · [[07 Molecules/protonated side chain (truncated model)|protonated side chain (truncated model)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
