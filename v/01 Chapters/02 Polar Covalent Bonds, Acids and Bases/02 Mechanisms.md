---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 2
page: "mechanisms"
mechanisms: 9
tags: ["oc/ch02", "oc/mechanisms", "mech/acid-base", "mech/addition-other", "mech/biological-enzymatic"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] [[02 Simple Notes|Simple]] **Mechanisms** [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] [[02 Equations|Eqns]] [[01 Mechanisms|◀ 1]] [[03 Mechanisms|3 ▶]]

# 2 · Mechanisms

> [!lede]
> Every mechanism in chapter 2, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 2, strip: true})
```

> [!hero] 9 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (9)
> - [[#Proton transfer from hydrogen chloride to water|Proton transfer from hydrogen chloride to water]]
> - [[#Ammonia as a base towards water|Ammonia as a base towards water]]
> - [[#Deprotonation of ethanoic (acetic) acid by hydroxide|Deprotonation of ethanoic (acetic) acid by hydroxide]]
> - [[#Lewis acid–base reaction of boron trifluoride with dimethyl ether|Lewis acid–base reaction of boron trifluoride with dimethyl ether]]
> - [[#Ethanal (acetaldehyde) acting as a Lewis base towards H–A|Ethanal (acetaldehyde) acting as a Lewis base towards H–A]]
> - [[#Protonation of ethanoic acid on the carbonyl oxygen by sulfuric acid|Protonation of ethanoic acid on the carbonyl oxygen by sulfuric acid]]
> - [[#Deprotonation of propanone (acetone) at the α-carbon|Deprotonation of propanone (acetone) at the α-carbon]]
> - [[#Deprotonation of pentane-2,4-dione and its three resonance forms|Deprotonation of pentane-2,4-dione and its three resonance forms]]
> - [[#Internal acid–base reaction of alanine to give the zwitterion|Internal acid–base reaction of alanine to give the zwitterion]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch02-hcl-water-proton-transfer", "name": "Proton transfer from hydrogen chloride to water", "mols": [{"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (Brønsted–Lowry base)", "role": "reactant", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride (Brønsted–Lowry acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium (hydronium) ion – conjugate acid", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion – conjugate base", "role": "product", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/7d6aa75df3.sdf", "svg": "07 Molecules/_svg/7d6aa75df3.svg", "name": "proton-transfer transition state O···H···Cl", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/proton-transfer transition state O···H···Cl"}]}, {"id": "ch02-ammonia-water-proton-transfer", "name": "Ammonia as a base towards water", "mols": [{"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia (base)", "role": "reactant", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (acid)", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/df10cbaf2b.sdf", "svg": "07 Molecules/_svg/df10cbaf2b.svg", "name": "ammonium ion – conjugate acid", "role": "product", "dashed": [], "note": "07 Molecules/ammonium ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion – conjugate base", "role": "product", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/a32cca7b1d.sdf", "svg": "07 Molecules/_svg/a32cca7b1d.svg", "name": "N···H···O proton transfer", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/N···H···O proton transfer"}]}, {"id": "ch02-ethanoic-acid-hydroxide", "name": "Deprotonation of ethanoic (acetic) acid by hydroxide", "mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic (acetic) acid", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/9e7230e4ae.sdf", "svg": "07 Molecules/_svg/9e7230e4ae.svg", "name": "O···H···O proton transfer", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/O···H···O proton transfer"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "product", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch02-bf3-dimethyl-ether", "name": "Lewis acid–base reaction of boron trifluoride with dimethyl ether", "mols": [{"sdf": "07 Molecules/sdf/bdfa23441f.sdf", "svg": "07 Molecules/_svg/bdfa23441f.svg", "name": "dimethyl ether (methoxymethane), Lewis base", "role": "reactant", "dashed": [], "note": "07 Molecules/dimethyl ether (methoxymethane), Lewis base"}, {"sdf": "07 Molecules/sdf/54103aa215.sdf", "svg": "07 Molecules/_svg/54103aa215.svg", "name": "boron trifluoride, Lewis acid", "role": "reagent", "dashed": [], "note": "07 Molecules/boron trifluoride, Lewis acid"}, {"sdf": "07 Molecules/sdf/b5a603a209.sdf", "svg": "07 Molecules/_svg/b5a603a209.svg", "name": "BF3–dimethyl ether complex", "role": "product", "dashed": [], "note": "07 Molecules/BF3–dimethyl ether complex"}]}, {"id": "ch02-acetaldehyde-protonation", "name": "Ethanal (acetaldehyde) acting as a Lewis base towards H–A", "mols": [{"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal (acetaldehyde)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "HCl (model strong acid H–A)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/35ac315ab8.sdf", "svg": "07 Molecules/_svg/35ac315ab8.svg", "name": "O···H···Cl proton transfer", "role": "transition state", "dashed": [[2, 3], [3, 4]], "note": "07 Molecules/O···H···Cl proton transfer"}, {"sdf": "07 Molecules/sdf/1fa0cc81a3.sdf", "svg": "07 Molecules/_svg/1fa0cc81a3.svg", "name": "protonated ethanal (oxonium form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ethanal (oxonium form)"}, {"sdf": "07 Molecules/sdf/fd7e2f7f4b.sdf", "svg": "07 Molecules/_svg/fd7e2f7f4b.svg", "name": "protonated ethanal (carbocation resonance form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated ethanal (carbocation resonance form)"}]}, {"id": "ch02-ethanoic-acid-protonation", "name": "Protonation of ethanoic acid on the carbonyl oxygen by sulfuric acid", "mols": [{"sdf": "07 Molecules/sdf/6a2307f867.sdf", "svg": "07 Molecules/_svg/6a2307f867.svg", "name": "ethanoic acid (acting as a base)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanoic (acetic) acid"}, {"sdf": "07 Molecules/sdf/3496c01ecd.sdf", "svg": "07 Molecules/_svg/3496c01ecd.svg", "name": "sulfuric acid", "role": "reagent", "dashed": [], "note": "07 Molecules/sulfuric acid"}, {"sdf": "07 Molecules/sdf/2680f847d0.sdf", "svg": "07 Molecules/_svg/2680f847d0.svg", "name": "protonated ethanoic acid", "role": "product", "dashed": [], "note": "07 Molecules/protonated ethanoic acid"}, {"sdf": "07 Molecules/sdf/d284f30683.sdf", "svg": "07 Molecules/_svg/d284f30683.svg", "name": "hydrogensulfate ion", "role": "product", "dashed": [], "note": "07 Molecules/hydrogensulfate ion"}]}, {"id": "ch02-propanone-enolate", "name": "Deprotonation of propanone (acetone) at the α-carbon", "mols": [{"sdf": "07 Molecules/sdf/a2fe2176ee.sdf", "svg": "07 Molecules/_svg/a2fe2176ee.svg", "name": "propanone (acetone)", "role": "reactant", "dashed": [], "note": "07 Molecules/propanone (acetone)"}, {"sdf": "07 Molecules/sdf/e5afc2c09e.sdf", "svg": "07 Molecules/_svg/e5afc2c09e.svg", "name": "amide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/amide ion"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "product", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/f1cef116e3.sdf", "svg": "07 Molecules/_svg/f1cef116e3.svg", "name": "C···H···N proton transfer", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/C···H···N proton transfer"}, {"sdf": "07 Molecules/sdf/f2be215928.sdf", "svg": "07 Molecules/_svg/f2be215928.svg", "name": "propanone anion (carbanion form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/propanone anion (carbanion form)"}, {"sdf": "07 Molecules/sdf/cc83815fdc.sdf", "svg": "07 Molecules/_svg/cc83815fdc.svg", "name": "propanone anion (enolate form)", "role": "product", "dashed": [], "note": "07 Molecules/propanone anion (enolate form)"}]}, {"id": "ch02-pentanedione-anion", "name": "Deprotonation of pentane-2,4-dione and its three resonance forms", "mols": [{"sdf": "07 Molecules/sdf/916758ff3b.sdf", "svg": "07 Molecules/_svg/916758ff3b.svg", "name": "pentane-2,4-dione", "role": "reactant", "dashed": [], "note": "07 Molecules/pentane-2,4-dione"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/33d162993a.sdf", "svg": "07 Molecules/_svg/33d162993a.svg", "name": "C···H···O proton transfer", "role": "transition state", "dashed": [[3, 4], [4, 5]], "note": "07 Molecules/C···H···O proton transfer"}, {"sdf": "07 Molecules/sdf/5b1ea9c4d8.sdf", "svg": "07 Molecules/_svg/5b1ea9c4d8.svg", "name": "pentane-2,4-dione anion (carbanion form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/pentane-2,4-dione anion (carbanion form)"}, {"sdf": "07 Molecules/sdf/caa7e44469.sdf", "svg": "07 Molecules/_svg/caa7e44469.svg", "name": "pentane-2,4-dione anion (enolate form)", "role": "product", "dashed": [], "note": "07 Molecules/pentane-2,4-dione anion (enolate form)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch02-alanine-zwitterion", "name": "Internal acid–base reaction of alanine to give the zwitterion", "mols": [{"sdf": "07 Molecules/sdf/173558aa0e.sdf", "svg": "07 Molecules/_svg/173558aa0e.svg", "name": "alanine (uncharged form)", "role": "reactant", "dashed": [], "note": "07 Molecules/alanine (uncharged form)"}, {"sdf": "07 Molecules/sdf/6c31358866.sdf", "svg": "07 Molecules/_svg/6c31358866.svg", "name": "alanine zwitterion", "role": "product", "dashed": [], "note": "07 Molecules/alanine zwitterion (6c31)"}]}]})
```


## Proton transfer from hydrogen chloride to water

<div class="mx-meta"><b>acid–base</b> · HCl(g), H₂O · HCl gas dissolved in water, 25 °C · §2.7</div>
<div class="mx-eq">HCl + H₂O → H₃O⁺ + Cl⁻</div>

Water acts as a Brønsted–Lowry base: a lone pair on O takes the δ+ hydrogen of HCl and the H–Cl bonding pair goes to chlorine. HCl (pKa −7) is a far stronger acid than H₃O⁺ (pKa −1.7), so the equilibrium lies almost entirely to the right.

> [!why] Key points
> Proton transfer always goes from the stronger acid to the stronger base.
> The same pattern (lone pair → H, H–X bond → X) describes every Brønsted–Lowry reaction in the book.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-hcl-water-proton-transfer"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Water's lone pair removes the proton; Cl takes the bonding pair
> ![[mech-ch02-hcl-water-proton-transfer-s1-5b04fd6485.svg]]
> > [!step] Electrons
> > A lone pair on the water oxygen forms a new O–H bond to the δ+ hydrogen of HCl; at the same time the H–Cl bonding pair moves onto chlorine, giving hydronium (oxonium) ion and chloride ion. Water is the base, HCl the acid; H3O+ is the conjugate acid and Cl− the conjugate base.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water (Brønsted–Lowry base)]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride (Brønsted–Lowry acid)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium (hydronium) ion – conjugate acid]] · [[07 Molecules/chloride ion – conjugate base|chloride ion – conjugate base]] · [[07 Molecules/proton-transfer transition state O···H···Cl|proton-transfer transition state O···H···Cl]]


## Ammonia as a base towards water

<div class="mx-meta"><b>acid–base</b> · NH₃, H₂O · aqueous solution, 25 °C · §2.7</div>
<div class="mx-eq">NH₃ + H₂O ⇌ NH₄⁺ + OH⁻</div>

Here water is the acid: the nitrogen lone pair of ammonia removes a proton from water, giving ammonium and hydroxide ions. Because H₂O (pKa 15.74) is a much weaker acid than NH₄⁺ (pKa 9.25), the equilibrium lies well to the left — ammonia is a weak base.

> [!why] Key points
> Equilibrium favours the weaker acid/weaker base pair (here NH₃ + H₂O on the left).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-ammonia-water-proton-transfer"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Nitrogen lone pair removes a proton from water
> ![[mech-ch02-ammonia-water-proton-transfer-s1-c16ddb7ac5.svg]]
> > [!step] Electrons
> > The N lone pair forms an N–H bond to a water hydrogen; the O–H bonding pair moves onto oxygen, giving hydroxide. Water is amphoteric: it is a base towards HCl but an acid towards NH3.
>
> *3D:* [[07 Molecules/ammonia (base)|ammonia (base)]] · [[07 Molecules/water (Brønsted–Lowry base)|water (acid)]] · [[07 Molecules/ammonium ion – conjugate acid|ammonium ion – conjugate acid]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion – conjugate base]] · [[07 Molecules/N···H···O proton transfer|N···H···O proton transfer]]


## Deprotonation of ethanoic (acetic) acid by hydroxide

<div class="mx-meta"><b>acid–base</b> · NaOH(aq) · aqueous, room temperature · §2.9</div>
<div class="mx-eq">CH₃CO₂H + OH⁻ → CH₃CO₂⁻ + H₂O</div>

Hydroxide removes the O–H proton of ethanoic acid. Water (pKa 15.74) is a far weaker acid than ethanoic acid (pKa 4.76), so K ≈ 10¹¹ and the reaction is essentially complete. The ethanoate ion formed is resonance-stabilised: the charge is shared equally by both oxygens.

> [!why] Key points
> Resonance stabilisation of the conjugate base is why carboxylic acids (pKa ≈ 5) are ~10¹¹ times more acidic than alcohols (pKa ≈ 16).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-ethanoic-acid-hydroxide"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide removes the acidic O–H proton
> ![[mech-ch02-ethanoic-acid-hydroxide-s1-c5d805df0f.svg]]
> > [!step] Electrons
> > A lone pair on hydroxide forms a bond to the δ+ hydrogen; the O–H bonding pair moves onto the carboxyl oxygen, giving ethanoate and water.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic (acetic) acid]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/O···H···O proton transfer|O···H···O proton transfer]]
>
>
> ### Step 2: Resonance delocalises the negative charge (resonance forms, not a reaction)
> ![[mech-ch02-ethanoic-acid-hydroxide-s2-d993e9cb00.svg]]
> > [!step] Electrons
> > A lone pair on O− moves into the C–O bond while the C=O π electrons move onto the other oxygen. No atoms move: the two structures are equivalent resonance forms, so both C–O bonds are 127 pm and each O carries −½.
>
> *3D:* [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Lewis acid–base reaction of boron trifluoride with dimethyl ether

<div class="mx-meta"><b>acid–base, addition (other)</b> · BF₃ · anhydrous, room temperature · §2.11</div>
<div class="mx-eq">(CH₃)₂O + BF₃ → (CH₃)₂O⁺–B−F₃</div>

Boron in BF₃ has only six valence electrons and a vacant 2p orbital, so it is a Lewis acid. A lone pair on the ether oxygen (Lewis base) is donated into that orbital to form a dative O→B bond, giving O a +1 and B a −1 formal charge.

> [!why] Key points
> Formal charges: O 6 − 3 − 2 = +1; B 3 − 4 − 0 = −1.
> In electrostatic potential maps B becomes more negative and O more positive after reaction.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-bf3-dimethyl-ether"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Ether lone pair donated into boron's empty p orbital
> ![[mech-ch02-bf3-dimethyl-ether-s1-4aa3cce5ea.svg]]
> > [!step] Electrons
> > One curved arrow from a lone pair on O to B shows the new O–B bond. Boron becomes tetrahedral (sp3) with an octet; O now has three bonds and one lone pair.
>
> *3D:* [[07 Molecules/dimethyl ether (methoxymethane), Lewis base|dimethyl ether (methoxymethane), Lewis base]] · [[07 Molecules/boron trifluoride, Lewis acid|boron trifluoride, Lewis acid]] · [[07 Molecules/BF3–dimethyl ether complex|BF3–dimethyl ether complex]]


## Ethanal (acetaldehyde) acting as a Lewis base towards H–A

<div class="mx-meta"><b>acid–base</b> · strong acid H–A (e.g. HCl) · strong acid · §2.11</div>
<div class="mx-eq">CH₃CHO + H–A ⇌ CH₃CH=OH⁺ + A⁻</div>

A lone pair on the carbonyl oxygen accepts a proton from a strong acid (Worked Example 2.6). The resulting protonated aldehyde is resonance-stabilised, with positive charge shared between O and the carbonyl carbon — which is why acid activates carbonyl groups towards nucleophiles.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-acetaldehyde-protonation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Carbonyl oxygen lone pair takes the proton
> ![[mech-ch02-acetaldehyde-protonation-s1-d11c43e4f3.svg]]
> > [!step] Electrons
> > The curved arrow starts at a lone pair on O and points at the H of H–A (HCl used as the model acid); the H–A bonding pair moves onto A.
>
> *3D:* [[07 Molecules/ethanal (acetaldehyde)|ethanal (acetaldehyde)]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|HCl (model strong acid H–A)]] · [[07 Molecules/O···H···Cl proton transfer|O···H···Cl proton transfer]]
>
>
> ### Step 2: Resonance: positive charge shared onto carbon
> ![[mech-ch02-acetaldehyde-protonation-s2-f88d278740.svg]]
> > [!step] Electrons
> > Moving the C=O π electrons onto O gives a second resonance form with the positive charge on carbon. The hybrid is an oxonium/carbocation with a strongly δ+ carbon.
>
> *3D:* [[07 Molecules/protonated ethanal (oxonium form)|protonated ethanal (oxonium form)]] · [[07 Molecules/protonated ethanal (carbocation resonance form)|protonated ethanal (carbocation resonance form)]]


## Protonation of ethanoic acid on the carbonyl oxygen by sulfuric acid

<div class="mx-meta"><b>acid–base</b> · conc. H₂SO₄ · concentrated sulfuric acid · §2.11</div>
<div class="mx-eq">CH₃CO₂H + H₂SO₄ ⇌ CH₃C(OH)₂⁺ + HSO₄⁻</div>

Ethanoic acid has lone pairs on two oxygens. Protonation occurs on the C=O oxygen, not the –OH oxygen, because the cation formed is stabilised by resonance (positive charge shared over both oxygens and carbon).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-ethanoic-acid-protonation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: C=O oxygen lone pair removes a proton from H2SO4
> ![[mech-ch02-ethanoic-acid-protonation-s1-ef5b5d4784.svg]]
> > [!step] Electrons
> > A lone pair on the doubly bonded oxygen bonds to the acidic H of sulfuric acid; the O–H bonding pair goes to the sulfuric acid oxygen, giving hydrogensulfate.
>
> *3D:* [[07 Molecules/ethanoic (acetic) acid|ethanoic acid (acting as a base)]] · [[07 Molecules/sulfuric acid|sulfuric acid]]
>
>
> ### Step 2: Resonance stabilises the cation
> ![[mech-ch02-ethanoic-acid-protonation-s2-b48ab8fc59.svg]]
> > [!step] Electrons
> > A lone pair on the OH oxygen forms a C=O π bond while the original C=O π electrons move onto the protonated oxygen: two equivalent resonance forms. Protonation on the –OH oxygen would give a cation with no such resonance, so it is not formed.
>
> *3D:* [[07 Molecules/protonated ethanoic acid|protonated ethanoic acid]] · [[07 Molecules/hydrogensulfate ion|hydrogensulfate ion]]


## Deprotonation of propanone (acetone) at the α-carbon

<div class="mx-meta"><b>acid–base</b> · strong base, e.g. NaNH₂ · strong base (conjugate acid pKa &gt; 19) · §2.5</div>
<div class="mx-eq">CH₃COCH₃ + NH₂⁻ → CH₃COCH₂⁻ + NH₃</div>

A C–H next to a C=O group is weakly acidic (pKa 19.3) because the anion formed is resonance-stabilised, with one resonance form placing the negative charge on the electronegative oxygen. Amide ion (NH₃ pKa 36) deprotonates it essentially completely.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-propanone-enolate"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Amide ion removes an α-hydrogen
> ![[mech-ch02-propanone-enolate-s1-ff16728e4b.svg]]
> > [!step] Electrons
> > The N lone pair of NH2− bonds to an α-H; the C–H bonding pair stays on carbon, giving a carbanion and ammonia.
>
> *3D:* [[07 Molecules/propanone (acetone)|propanone (acetone)]] · [[07 Molecules/amide ion|amide ion]] · [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/C···H···N proton transfer|C···H···N proton transfer]]
>
>
> ### Step 2: Resonance places the charge on oxygen (enolate ion)
> ![[mech-ch02-propanone-enolate-s2-703acd4d07.svg]]
> > [!step] Electrons
> > The carbon lone pair forms a C=C π bond while the C=O π electrons move onto oxygen. The two forms are not equivalent; the hybrid resembles the more stable form with the negative charge on O.
>
> *3D:* [[07 Molecules/propanone anion (carbanion form)|propanone anion (carbanion form)]] · [[07 Molecules/propanone anion (enolate form)|propanone anion (enolate form)]]


## Deprotonation of pentane-2,4-dione and its three resonance forms

<div class="mx-meta"><b>acid–base</b> · NaOH(aq) · aqueous base · §2.6</div>
<div class="mx-eq">CH₃COCH₂COCH₃ + OH⁻ → CH₃COCH−COCH₃ + H₂O</div>

The CH₂ between two C=O groups is unusually acidic (pKa 9) because its conjugate base is delocalised over both carbonyl oxygens (three resonance forms). Hydroxide (water pKa 15.74) deprotonates it completely.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-pentanedione-anion"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Hydroxide removes a proton from the central CH2
> ![[mech-ch02-pentanedione-anion-s1-f27ab4ebdb.svg]]
> > [!step] Electrons
> > The O lone pair of hydroxide bonds to an H on C3; the C–H bonding pair stays on C3, giving a carbanion flanked by two C=O groups.
>
> *3D:* [[07 Molecules/pentane-2,4-dione|pentane-2,4-dione]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/C···H···O proton transfer|C···H···O proton transfer]]
>
>
> ### Step 2: Resonance onto the left-hand oxygen
> ![[mech-ch02-pentanedione-anion-s2-0788ef9753.svg]]
> > [!step] Electrons
> > Three-atom group O=C–C(−): swap the π bond and the lone pair, putting the negative charge on the left oxygen.
>
> *3D:* [[07 Molecules/pentane-2,4-dione anion (carbanion form)|pentane-2,4-dione anion (carbanion form)]]
>
>
> ### Step 3: Resonance onto the right-hand oxygen
> ![[mech-ch02-pentanedione-anion-s3-d358e5cc07.svg]]
> > [!step] Electrons
> > The same swap on the other side gives a third resonance form. With the charge spread over C3 and two oxygens, the anion is very stable, so the C–H is ~10^10 times more acidic than in propanone.
>
> *3D:* [[07 Molecules/pentane-2,4-dione anion (enolate form)|pentane-2,4-dione anion (enolate form)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Internal acid–base reaction of alanine to give the zwitterion

<div class="mx-meta"><b>acid–base, biological / enzymatic</b> · none (intramolecular) · solid state or neutral aqueous solution · §2.10</div>
<div class="mx-eq">H₂N–CH(CH₃)–CO₂H ⇌ +H₃N–CH(CH₃)–CO₂⁻</div>

Alanine contains a basic amino group and an acidic carboxyl group. Proton transfer from –CO₂H to –NH₂ gives the doubly charged zwitterion, which is the main form of amino acids in the solid and in neutral water (carboxylic acid pKa ≈ 2.3 is far lower than the ammonium pKa ≈ 9.7).

> [!why] Key points
> Zwitterions explain the high melting points and water solubility of amino acids (Chapter 26).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch02-alanine-zwitterion"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Proton moves from the carboxyl group to the amino group
> ![[mech-ch02-alanine-zwitterion-s1-340bfa465e.svg]]
> > [!step] Electrons
> > The N lone pair takes the carboxyl proton and the O–H bonding pair stays on oxygen. In practice the proton is relayed via water molecules rather than transferred directly within one molecule.
>
> *3D:* [[07 Molecules/alanine (uncharged form)|alanine (uncharged form)]] · [[07 Molecules/alanine zwitterion (6c31)|alanine zwitterion]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
