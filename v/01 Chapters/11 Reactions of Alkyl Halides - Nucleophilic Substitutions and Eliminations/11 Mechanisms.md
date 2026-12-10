---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 11
page: "mechanisms"
mechanisms: 16
tags: ["oc/ch11", "oc/mechanisms", "mech/acid-base", "mech/biological-enzymatic", "mech/e1", "mech/e1cb", "mech/e2", "mech/sn1", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 11"]]})
```

> [!tabs]
> [[11 Source Notes|Source]] [[11 Simple Notes|Simple]] **Mechanisms** [[11 Flashcards|Flashcards]] [[11 Practice Questions|Questions]] [[11 Exam Paper|Paper]] [[11 Definitions|Defs]] [[11 Equations|Eqns]] [[10 Mechanisms|◀ 10]] [[12 Mechanisms|12 ▶]]

# 11 · Mechanisms

> [!lede]
> Every mechanism in chapter 11, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 11, strip: true})
```

> [!hero] 16 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (16)
> - [[#SN2 reaction of (S)-2-bromobutane with hydroxide ion|SN2 reaction of (S)-2-bromobutane with hydroxide ion]]
> - [[#SN1 hydrolysis of 2-bromo-2-methylpropane|SN1 hydrolysis of 2-bromo-2-methylpropane]]
> - [[#SN1 conversion of 2-methylpropan-2-ol into 2-bromo-2-methylpropane with HBr|SN1 conversion of 2-methylpropan-2-ol into 2-bromo-2-methylpropane with HBr]]
> - [[#Conversion of a secondary alcohol to an alkyl bromide with PBr3 (SN2 on a dibromophosphite)|Conversion of a secondary alcohol to an alkyl bromide with PBr3 (SN2 on a dibromophosphite)]]
> - [[#SN2 displacement of a tosylate by acetate (Walden cycle, step 2)|SN2 displacement of a tosylate by acetate (Walden cycle, step 2)]]
> - [[#Ring opening of propene oxide (2-methyloxirane) by HCl|Ring opening of propene oxide (2-methyloxirane) by HCl]]
> - [[#Alkylation of an acetylide anion: 1-bromobutane + HC≡C⁻ (SN2)|Alkylation of an acetylide anion: 1-bromobutane + HC≡C⁻ (SN2)]]
> - [[#Biosynthesis of geraniol from dimethylallyl and isopentenyl diphosphate (two SN1 reactions)|Biosynthesis of geraniol from dimethylallyl and isopentenyl diphosphate (two SN1 reactions)]]
> - [[#Biosynthesis of limonene from linalyl diphosphate (Problem 11-14)|Biosynthesis of limonene from linalyl diphosphate (Problem 11-14)]]
> - [[#Biological SN2 methylation: norepinephrine + S-adenosylmethionine → epinephrine|Biological SN2 methylation: norepinephrine + S-adenosylmethionine → epinephrine]]
> - [[#E2 elimination of 2-bromo-2-methylbutane with ethoxide (Zaitsev product)|E2 elimination of 2-bromo-2-methylbutane with ethoxide (Zaitsev product)]]
> - [[#Stereospecific anti-periplanar E2 of meso-1,2-dibromo-1,2-diphenylethane|Stereospecific anti-periplanar E2 of meso-1,2-dibromo-1,2-diphenylethane]]
> - [[#E2 of cis-1-bromo-4-tert-butylcyclohexane (trans-diaxial H and Br)|E2 of cis-1-bromo-4-tert-butylcyclohexane (trans-diaxial H and Br)]]
> - [[#E1 elimination of 2-chloro-2-methylpropane|E1 elimination of 2-chloro-2-methylpropane]]
> - [[#E1cB dehydration of 4-hydroxybutan-2-one|E1cB dehydration of 4-hydroxybutan-2-one]]
> - [[#Biological E1cB dehydration of a 3-hydroxybutyryl thioester to a crotonyl thioester|Biological E1cB dehydration of a 3-hydroxybutyryl thioester to a crotonyl thioester]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch11-sn2-2-bromobutane-hydroxide", "name": "SN2 reaction of (S)-2-bromobutane with hydroxide ion", "mols": [{"sdf": "07 Molecules/sdf/dce8285c38.sdf", "svg": "07 Molecules/_svg/dce8285c38.svg", "name": "(S)-2-bromobutane", "role": "reactant", "dashed": [], "note": "07 Molecules/(S)-2-bromobutane"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/a958d26657.sdf", "svg": "07 Molecules/_svg/a958d26657.svg", "name": "SN2 transition state: HO···C···Br collinear, CH3/H/C2H5 planar", "role": "transition state", "dashed": [[0, 1], [1, 3]], "note": "07 Molecules/SN2 transition state - HO···C···Br collinear, CH3-H-C2H5 planar"}, {"sdf": "07 Molecules/sdf/d14035a13a.sdf", "svg": "07 Molecules/_svg/d14035a13a.svg", "name": "(R)-butan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/(R)-butan-2-ol (from Si-face attack)"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}, {"id": "ch11-sn1-tert-butyl-bromide-water", "name": "SN1 hydrolysis of 2-bromo-2-methylpropane", "mols": [{"sdf": "07 Molecules/sdf/a515b82344.sdf", "svg": "07 Molecules/_svg/a515b82344.svg", "name": "2-bromo-2-methylpropane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-bromo-2-methylpropane"}, {"sdf": "07 Molecules/sdf/34f3737dac.sdf", "svg": "07 Molecules/_svg/34f3737dac.svg", "name": "TS of ionisation: C···Br stretched, charge separating", "role": "transition state", "dashed": [[1, 4]], "note": "07 Molecules/TS of ionisation (C···Br stretching)"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/cec726d448.sdf", "svg": "07 Molecules/_svg/cec726d448.svg", "name": "oxonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)"}, {"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium (hydronium) ion", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch11-sn1-tertiary-alcohol-hbr", "name": "SN1 conversion of 2-methylpropan-2-ol into 2-bromo-2-methylpropane with HBr", "mols": [{"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}, {"sdf": "07 Molecules/sdf/a67736c3a1.sdf", "svg": "07 Molecules/_svg/a67736c3a1.svg", "name": "hydrogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen bromide"}, {"sdf": "07 Molecules/sdf/33080db855.sdf", "svg": "07 Molecules/_svg/33080db855.svg", "name": "proton transfer O···H···Br", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/proton transfer O···H···Br"}, {"sdf": "07 Molecules/sdf/cec726d448.sdf", "svg": "07 Molecules/_svg/cec726d448.svg", "name": "protonated alcohol (oxonium ion)", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/a515b82344.sdf", "svg": "07 Molecules/_svg/a515b82344.svg", "name": "2-bromo-2-methylpropane", "role": "product", "dashed": [], "note": "07 Molecules/2-bromo-2-methylpropane"}]}, {"id": "ch11-pbr3-alcohol", "name": "Conversion of a secondary alcohol to an alkyl bromide with PBr3 (SN2 on a dibromophosphite)", "mols": [{"sdf": "07 Molecules/sdf/7908c955ad.sdf", "svg": "07 Molecules/_svg/7908c955ad.svg", "name": "butan-2-ol", "role": "reactant", "dashed": [], "note": "07 Molecules/butan-2-ol"}, {"sdf": "07 Molecules/sdf/e5914e5640.sdf", "svg": "07 Molecules/_svg/e5914e5640.svg", "name": "phosphorus tribromide", "role": "reagent", "dashed": [], "note": "07 Molecules/phosphorus tribromide"}, {"sdf": "07 Molecules/sdf/c2808e9686.sdf", "svg": "07 Molecules/_svg/c2808e9686.svg", "name": "activated alcohol", "role": "intermediate", "dashed": [], "note": "07 Molecules/activated alcohol"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/bromide ion"}, {"sdf": "07 Molecules/sdf/e2ba2a6cb6.sdf", "svg": "07 Molecules/_svg/e2ba2a6cb6.svg", "name": "SN2 TS Br···C···O", "role": "transition state", "dashed": [[4, 2], [2, 5]], "note": "07 Molecules/SN2 TS Br···C···O"}, {"sdf": "07 Molecules/sdf/7ac36dd00c.sdf", "svg": "07 Molecules/_svg/7ac36dd00c.svg", "name": "2-bromobutane", "role": "product", "dashed": [], "note": "07 Molecules/2-bromobutane"}, {"sdf": "07 Molecules/sdf/a474aeb32a.sdf", "svg": "07 Molecules/_svg/a474aeb32a.svg", "name": "dibromophosphorous acid (HOPBr2)", "role": "product", "dashed": [], "note": "07 Molecules/dibromophosphorous acid (HOPBr2)"}]}, {"id": "ch11-tosylate-acetate-walden", "name": "SN2 displacement of a tosylate by acetate (Walden cycle, step 2)", "mols": [{"sdf": "07 Molecules/sdf/c3267eeff4.sdf", "svg": "07 Molecules/_svg/c3267eeff4.svg", "name": "(S)-1-phenylpropan-2-yl tosylate", "role": "reactant", "dashed": [], "note": "07 Molecules/(S)-1-phenylpropan-2-yl tosylate"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate (acetate) ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/d5d3a89ff0.sdf", "svg": "07 Molecules/_svg/d5d3a89ff0.svg", "name": "SN2 TS AcO···C···OTs", "role": "transition state", "dashed": [[3, 4], [4, 13]], "note": "07 Molecules/SN2 TS AcO···C···OTs"}, {"sdf": "07 Molecules/sdf/bb4bbd14e6.sdf", "svg": "07 Molecules/_svg/bb4bbd14e6.svg", "name": "(R)-1-phenylpropan-2-yl ethanoate", "role": "product", "dashed": [], "note": "07 Molecules/(R)-1-phenylpropan-2-yl ethanoate"}, {"sdf": "07 Molecules/sdf/46a47f2464.sdf", "svg": "07 Molecules/_svg/46a47f2464.svg", "name": "tosylate ion", "role": "product", "dashed": [], "note": "07 Molecules/tosylate ion"}]}, {"id": "ch11-epoxide-hcl-opening", "name": "Ring opening of propene oxide (2-methyloxirane) by HCl", "mols": [{"sdf": "07 Molecules/sdf/8556413b2b.sdf", "svg": "07 Molecules/_svg/8556413b2b.svg", "name": "2-methyloxirane (propene oxide)", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methyloxirane"}, {"sdf": "07 Molecules/sdf/d0375f5ac5.sdf", "svg": "07 Molecules/_svg/d0375f5ac5.svg", "name": "hydrogen chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/hydrogen chloride (Brønsted–Lowry acid)"}, {"sdf": "07 Molecules/sdf/c0272bc2c8.sdf", "svg": "07 Molecules/_svg/c0272bc2c8.svg", "name": "protonated epoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated epoxide (c027)"}, {"sdf": "07 Molecules/sdf/825a95e02d.sdf", "svg": "07 Molecules/_svg/825a95e02d.svg", "name": "chloride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/chloride ion – conjugate base"}, {"sdf": "07 Molecules/sdf/ba7ccb338a.sdf", "svg": "07 Molecules/_svg/ba7ccb338a.svg", "name": "SN2-like TS Cl···CH2···O", "role": "transition state", "dashed": [[3, 2], [2, 4]], "note": "07 Molecules/SN2-like TS Cl···CH2···O"}, {"sdf": "07 Molecules/sdf/df44c083ac.sdf", "svg": "07 Molecules/_svg/df44c083ac.svg", "name": "1-chloropropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/1-chloropropan-2-ol"}]}, {"id": "ch11-acetylide-alkylation", "name": "Alkylation of an acetylide anion: 1-bromobutane + HC≡C⁻ (SN2)", "mols": [{"sdf": "07 Molecules/sdf/5e882c2448.sdf", "svg": "07 Molecules/_svg/5e882c2448.svg", "name": "1-bromobutane", "role": "reactant", "dashed": [], "note": "07 Molecules/1-bromobutane"}, {"sdf": "07 Molecules/sdf/e1eb6d0b8b.sdf", "svg": "07 Molecules/_svg/e1eb6d0b8b.svg", "name": "ethynide (acetylide) ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethynide (acetylide) anion"}, {"sdf": "07 Molecules/sdf/0fe91053e4.sdf", "svg": "07 Molecules/_svg/0fe91053e4.svg", "name": "SN2 TS HC≡C···C···Br", "role": "transition state", "dashed": [[1, 2], [2, 3]], "note": "07 Molecules/SN2 TS HC≡C···C···Br"}, {"sdf": "07 Molecules/sdf/a7d8fd7d05.sdf", "svg": "07 Molecules/_svg/a7d8fd7d05.svg", "name": "hex-1-yne", "role": "product", "dashed": [], "note": "07 Molecules/hex-1-yne"}, {"sdf": "07 Molecules/sdf/4020a2b845.sdf", "svg": "07 Molecules/_svg/4020a2b845.svg", "name": "bromide ion", "role": "product", "dashed": [], "note": "07 Molecules/bromide ion"}]}, {"id": "ch11-geraniol-biosynthesis", "name": "Biosynthesis of geraniol from dimethylallyl and isopentenyl diphosphate (two SN1 reactions)", "mols": [{"sdf": "07 Molecules/sdf/427d2b5f3f.sdf", "svg": "07 Molecules/_svg/427d2b5f3f.svg", "name": "dimethylallyl diphosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/dimethylallyl diphosphate"}, {"sdf": "07 Molecules/sdf/432b72cf96.sdf", "svg": "07 Molecules/_svg/432b72cf96.svg", "name": "ionisation TS (C···O stretched)", "role": "transition state", "dashed": [[4, 5]], "note": "07 Molecules/ionisation TS (C···O stretched)"}, {"sdf": "07 Molecules/sdf/065563dd1d.sdf", "svg": "07 Molecules/_svg/065563dd1d.svg", "name": "dimethylallyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/dimethylallyl cation"}, {"sdf": "07 Molecules/sdf/1ccb5d71bb.sdf", "svg": "07 Molecules/_svg/1ccb5d71bb.svg", "name": "isopentenyl diphosphate", "role": "reagent", "dashed": [], "note": "07 Molecules/isopentenyl diphosphate"}, {"sdf": "07 Molecules/sdf/ef78765623.sdf", "svg": "07 Molecules/_svg/ef78765623.svg", "name": "3° carbocation", "role": "intermediate", "dashed": [], "note": "07 Molecules/3° carbocation"}, {"sdf": "07 Molecules/sdf/527048209c.sdf", "svg": "07 Molecules/_svg/527048209c.svg", "name": "imidazole (truncated model of enzyme histidine base)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazole (truncated model of enzyme histidine base)"}, {"sdf": "07 Molecules/sdf/f9e9ba2df7.sdf", "svg": "07 Molecules/_svg/f9e9ba2df7.svg", "name": "geranyl diphosphate", "role": "intermediate", "dashed": [], "note": "07 Molecules/geranyl diphosphate"}, {"sdf": "07 Molecules/sdf/96d95faeaf.sdf", "svg": "07 Molecules/_svg/96d95faeaf.svg", "name": "geranyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/geranyl cation"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/3f103dfa62.sdf", "svg": "07 Molecules/_svg/3f103dfa62.svg", "name": "protonated geraniol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated geraniol"}, {"sdf": "07 Molecules/sdf/74bf5734af.sdf", "svg": "07 Molecules/_svg/74bf5734af.svg", "name": "geraniol, (E)-3,7-dimethylocta-2,6-dien-1-ol", "role": "product", "dashed": [], "note": "07 Molecules/geraniol, (E)-3,7-dimethylocta-2,6-dien-1-ol"}]}, {"id": "ch11-limonene-biosynthesis", "name": "Biosynthesis of limonene from linalyl diphosphate (Problem 11-14)", "mols": [{"sdf": "07 Molecules/sdf/9c0eef98bb.sdf", "svg": "07 Molecules/_svg/9c0eef98bb.svg", "name": "linalyl diphosphate", "role": "reactant", "dashed": [], "note": "07 Molecules/linalyl diphosphate"}, {"sdf": "07 Molecules/sdf/5f122a5a93.sdf", "svg": "07 Molecules/_svg/5f122a5a93.svg", "name": "linalyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/linalyl cation"}, {"sdf": "07 Molecules/sdf/15af3ff656.sdf", "svg": "07 Molecules/_svg/15af3ff656.svg", "name": "α-terpinyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/α-terpinyl cation (isomeric carbocation)"}, {"sdf": "07 Molecules/sdf/527048209c.sdf", "svg": "07 Molecules/_svg/527048209c.svg", "name": "imidazole (truncated model of enzyme base)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazole (truncated model of enzyme histidine base)"}, {"sdf": "07 Molecules/sdf/a1786f57d0.sdf", "svg": "07 Molecules/_svg/a1786f57d0.svg", "name": "limonene, 1-methyl-4-(prop-1-en-2-yl)cyclohexene", "role": "product", "dashed": [], "note": "07 Molecules/limonene, 1-methyl-4-(prop-1-en-2-yl)cyclohexene"}]}, {"id": "ch11-sam-methylation-norepinephrine", "name": "Biological SN2 methylation: norepinephrine + S-adenosylmethionine → epinephrine", "mols": [{"sdf": "07 Molecules/sdf/863b3b3687.sdf", "svg": "07 Molecules/_svg/863b3b3687.svg", "name": "(R)-norepinephrine (noradrenaline)", "role": "reactant", "dashed": [], "note": "07 Molecules/(R)-norepinephrine (noradrenaline) (863b)"}, {"sdf": "07 Molecules/sdf/43cc9aab6b.sdf", "svg": "07 Molecules/_svg/43cc9aab6b.svg", "name": "trimethylsulfonium (truncated model of SAM)", "role": "reagent", "dashed": [], "note": "07 Molecules/trimethylsulfonium (truncated model of SAM)"}, {"sdf": "07 Molecules/sdf/09fff2b631.sdf", "svg": "07 Molecules/_svg/09fff2b631.svg", "name": "SN2 TS N···CH3···S", "role": "transition state", "dashed": [[0, 1], [1, 2]], "note": "07 Molecules/SN2 TS N···CH3···S"}, {"sdf": "07 Molecules/sdf/89a74a2902.sdf", "svg": "07 Molecules/_svg/89a74a2902.svg", "name": "epinephrine (adrenaline), N-protonated", "role": "product", "dashed": [], "note": "07 Molecules/epinephrine (adrenaline), N-protonated"}, {"sdf": "07 Molecules/sdf/8d83264ab9.sdf", "svg": "07 Molecules/_svg/8d83264ab9.svg", "name": "dimethyl sulfide (truncated model of SAH)", "role": "product", "dashed": [], "note": "07 Molecules/dimethyl sulfide (truncated model of SAH)"}]}, {"id": "ch11-e2-2-bromo-2-methylbutane", "name": "E2 elimination of 2-bromo-2-methylbutane with ethoxide (Zaitsev product)", "mols": [{"sdf": "07 Molecules/sdf/b6fdf523ca.sdf", "svg": "07 Molecules/_svg/b6fdf523ca.svg", "name": "2-bromo-2-methylbutane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-bromo-2-methylbutane"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/c842385e9a.sdf", "svg": "07 Molecules/_svg/c842385e9a.svg", "name": "E2 TS: EtO···H···C, C···Br partial, anti periplanar", "role": "transition state", "dashed": [[2, 3], [3, 4], [6, 9]], "note": "07 Molecules/E2 TS - EtO···H···C, C···Br partial, anti periplanar"}, {"sdf": "07 Molecules/sdf/4ab0e50f6a.sdf", "svg": "07 Molecules/_svg/4ab0e50f6a.svg", "name": "2-methylbut-2-ene (Zaitsev, ~70%)", "role": "product", "dashed": [], "note": "07 Molecules/2-methylbut-2-ene"}, {"sdf": "07 Molecules/sdf/68c3ef84c9.sdf", "svg": "07 Molecules/_svg/68c3ef84c9.svg", "name": "2-methylbut-1-ene (~30%)", "role": "product", "dashed": [], "note": "07 Molecules/2-methylbut-1-ene (~30%)"}, {"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol", "role": "product", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}]}, {"id": "ch11-e2-meso-dibromostilbene", "name": "Stereospecific anti-periplanar E2 of meso-1,2-dibromo-1,2-diphenylethane", "mols": [{"sdf": "07 Molecules/sdf/26cc5e7227.sdf", "svg": "07 Molecules/_svg/26cc5e7227.svg", "name": "meso-1,2-dibromo-1,2-diphenylethane", "role": "reactant", "dashed": [], "note": "07 Molecules/meso-1,2-dibromo-1,2-diphenylethane"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/90ebd42f79.sdf", "svg": "07 Molecules/_svg/90ebd42f79.svg", "name": "anti-periplanar E2 TS", "role": "transition state", "dashed": [[0, 1], [1, 2], [10, 11]], "note": "07 Molecules/anti-periplanar E2 TS"}, {"sdf": "07 Molecules/sdf/a660eb0e3d.sdf", "svg": "07 Molecules/_svg/a660eb0e3d.svg", "name": "(E)-1-bromo-1,2-diphenylethene", "role": "product", "dashed": [], "note": "07 Molecules/(E)-1-bromo-1,2-diphenylethene"}]}, {"id": "ch11-e2-cyclohexane-trans-diaxial", "name": "E2 of cis-1-bromo-4-tert-butylcyclohexane (trans-diaxial H and Br)", "mols": [{"sdf": "07 Molecules/sdf/43f061137c.sdf", "svg": "07 Molecules/_svg/43f061137c.svg", "name": "cis-1-bromo-4-tert-butylcyclohexane", "role": "reactant", "dashed": [], "note": "07 Molecules/cis-1-bromo-4-tert-butylcyclohexane"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/d623f4c8aa.sdf", "svg": "07 Molecules/_svg/d623f4c8aa.svg", "name": "E2 TS (trans-diaxial)", "role": "transition state", "dashed": [[2, 3], [3, 4], [13, 14]], "note": "07 Molecules/E2 TS (trans-diaxial)"}, {"sdf": "07 Molecules/sdf/1b02093632.sdf", "svg": "07 Molecules/_svg/1b02093632.svg", "name": "4-tert-butylcyclohexene", "role": "product", "dashed": [], "note": "07 Molecules/4-tert-butylcyclohexene"}]}, {"id": "ch11-e1-tert-butyl-chloride", "name": "E1 elimination of 2-chloro-2-methylpropane", "mols": [{"sdf": "07 Molecules/sdf/45924ab309.sdf", "svg": "07 Molecules/_svg/45924ab309.svg", "name": "2-chloro-2-methylpropane", "role": "reactant", "dashed": [], "note": "07 Molecules/2-chloro-2-methylpropane"}, {"sdf": "07 Molecules/sdf/0385311bd8.sdf", "svg": "07 Molecules/_svg/0385311bd8.svg", "name": "ionisation TS", "role": "transition state", "dashed": [[1, 4]], "note": "07 Molecules/TS - C···Cl stretched, charge separating"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (base)", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "product", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}]}, {"id": "ch11-e1cb-4-hydroxybutan-2-one", "name": "E1cB dehydration of 4-hydroxybutan-2-one", "mols": [{"sdf": "07 Molecules/sdf/5697b5f146.sdf", "svg": "07 Molecules/_svg/5697b5f146.svg", "name": "4-hydroxybutan-2-one", "role": "reactant", "dashed": [], "note": "07 Molecules/4-hydroxybutan-2-one"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/4d76c1c8e1.sdf", "svg": "07 Molecules/_svg/4d76c1c8e1.svg", "name": "enolate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate ion (4d76)"}, {"sdf": "07 Molecules/sdf/db83e0d3d1.sdf", "svg": "07 Molecules/_svg/db83e0d3d1.svg", "name": "but-3-en-2-one (methyl vinyl ketone)", "role": "product", "dashed": [], "note": "07 Molecules/but-3-en-2-one (methyl vinyl ketone)"}]}, {"id": "ch11-e1cb-dehydratase-hydroxybutyryl", "name": "Biological E1cB dehydration of a 3-hydroxybutyryl thioester to a crotonyl thioester", "mols": [{"sdf": "07 Molecules/sdf/926f07b4ab.sdf", "svg": "07 Molecules/_svg/926f07b4ab.svg", "name": "S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl ACP)", "role": "reactant", "dashed": [], "note": "07 Molecules/S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl A"}, {"sdf": "07 Molecules/sdf/527048209c.sdf", "svg": "07 Molecules/_svg/527048209c.svg", "name": "imidazole (truncated model of histidine)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazole (truncated model of enzyme histidine base)"}, {"sdf": "07 Molecules/sdf/810e788f8f.sdf", "svg": "07 Molecules/_svg/810e788f8f.svg", "name": "thioester enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/thioester enolate (810e)"}, {"sdf": "07 Molecules/sdf/0704fc5ed3.sdf", "svg": "07 Molecules/_svg/0704fc5ed3.svg", "name": "imidazolium (protonated histidine)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazolium (protonated histidine)"}, {"sdf": "07 Molecules/sdf/105a061e49.sdf", "svg": "07 Molecules/_svg/105a061e49.svg", "name": "S-methyl (E)-but-2-enethioate (truncated model of crotonyl ACP)", "role": "product", "dashed": [], "note": "07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}]})
```


## SN2 reaction of (S)-2-bromobutane with hydroxide ion

<div class="mx-meta"><b>SN2</b> · NaOH (HO⁻) · aqueous or polar aprotic solvent, warm · §11.2</div>
<div class="mx-eq">(S)-2-bromobutane + HO⁻ → (R)-butan-2-ol + Br⁻</div>

One concerted step: HO⁻ attacks the C–Br carbon from the back (180° from Br) while Br⁻ leaves, so the configuration inverts (Walden inversion). Rate = k[RBr][HO⁻].

> [!why] Key points
> Second-order kinetics: rate = k[RX][Nu⁻].
> Inversion of configuration (Walden inversion) – the sign of rotation is not what decides this; the 3D arrangement is.
> Reactivity: CH₃ > 1° > 2° ≫ 3° (no reaction) because of steric hindrance at the back of the carbon.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-sn2-2-bromobutane-hydroxide"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Backside attack and loss of bromide (one step)
> ![[mech-ch11-sn2-2-bromobutane-hydroxide-s1-ccf8820c72.svg]]
> > [!step] Electrons
> > A lone pair on O of HO⁻ attacks the δ+ carbon on the side opposite Br; at the same time the C–Br bonding pair moves onto Br. Through a trigonal-bipyramidal transition state the three other groups flip like an umbrella, so (S) becomes (R).
>
> *3D:* [[07 Molecules/(S)-2-bromobutane|(S)-2-bromobutane]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/SN2 transition state - HO···C···Br collinear, CH3-H-C2H5 planar|SN2 transition state: HO···C···Br collinear, CH3/H/C2H5 planar]] · [[07 Molecules/(R)-butan-2-ol (from Si-face attack)|(R)-butan-2-ol]] · [[07 Molecules/bromide ion|bromide ion]]


## SN1 hydrolysis of 2-bromo-2-methylpropane

<div class="mx-meta"><b>SN1</b> · H₂O · water (polar protic solvent), room temperature · §11.4</div>
<div class="mx-eq">(CH₃)₃CBr + H₂O → (CH₃)₃COH + HBr</div>

The C–Br bond ionises on its own in a slow, rate-limiting step to give the 3° tert-butyl carbocation; water then attacks quickly and loses a proton. Rate = k[RBr], independent of [H₂O].

> [!why] Key points
> 3° substrate ~10⁶ times faster than CH₃Br in water – the opposite of the SN2 order.
> A chiral substrate would give a racemic (or slightly inverted, ion-pair) product because the cation is planar.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-sn1-tert-butyl-bromide-water"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ionisation to the carbocation (slow, rate-limiting)
> ![[mech-ch11-sn1-tert-butyl-bromide-water-s1-9e4add199d.svg]]
> > [!step] Electrons
> > The C–Br bond breaks heterolytically; both electrons go to bromine. The planar sp² tert-butyl cation forms. Only the substrate is involved, so the reaction is first order.
>
> *3D:* [[07 Molecules/2-bromo-2-methylpropane|2-bromo-2-methylpropane]] · [[07 Molecules/TS of ionisation (C···Br stretching)|TS of ionisation: C···Br stretched, charge separating]]
>
>
> ### Step 2: Water attacks the carbocation (fast)
> ![[mech-ch11-sn1-tert-butyl-bromide-water-s2-b51a78d60d.svg]]
> > [!step] Electrons
> > A lone pair on the water oxygen bonds to the empty p orbital of C⁺. It can attack either face of the planar cation.
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Deprotonation by a second water molecule
> ![[mech-ch11-sn1-tert-butyl-bromide-water-s3-4f6807d11b.svg]]
> > [!step] Electrons
> > Water removes H⁺ from the oxonium ion; the O–H bonding pair returns to oxygen, giving the neutral alcohol and H₃O⁺.
>
> *3D:* [[07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)|oxonium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium (hydronium) ion]]


## SN1 conversion of 2-methylpropan-2-ol into 2-bromo-2-methylpropane with HBr

<div class="mx-meta"><b>SN1, acid–base</b> · HBr · concentrated HBr, room temperature · §11.5</div>
<div class="mx-eq">(CH₃)₃COH + HBr → (CH₃)₃CBr + H₂O</div>

Protonation turns the poor leaving group HO⁻ into neutral water. The oxonium ion ionises (rate-limiting) to the tert-butyl cation, which is captured by Br⁻. Works well only for 3° alcohols, which give stable cations.

> [!why] Key points
> Rate is the same for HCl, HBr and HI – the nucleophile is not in the rate-limiting step.
> 1° and 2° alcohols are better converted with SOCl₂ or PBr₃ (SN2, see ch11-pbr3-alcohol).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-sn1-tertiary-alcohol-hbr"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Protonation of the OH group
> ![[mech-ch11-sn1-tertiary-alcohol-hbr-s1-57a6236504.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol O takes H⁺ from HBr; the H–Br bonding pair goes to Br. Fast, reversible acid–base step.
>
> *3D:* [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]] · [[07 Molecules/hydrogen bromide|hydrogen bromide]] · [[07 Molecules/proton transfer O···H···Br|proton transfer O···H···Br]]
>
>
> ### Step 2: Loss of water to give the carbocation (slow, rate-limiting)
> ![[mech-ch11-sn1-tertiary-alcohol-hbr-s2-bcdc281339.svg]]
> > [!step] Electrons
> > The C–O bond breaks heterolytically; the electrons stay on oxygen, so neutral H₂O leaves – a far better leaving group than HO⁻.
>
> *3D:* [[07 Molecules/protonated 2-methylpropan-2-ol (oxonium ion)|protonated alcohol (oxonium ion)]]
>
>
> ### Step 3: Bromide captures the carbocation (fast)
> ![[mech-ch11-sn1-tertiary-alcohol-hbr-s3-b41362e2ef.svg]]
> > [!step] Electrons
> > A lone pair on Br⁻ forms the new C–Br bond to the planar carbocation.
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/2-bromo-2-methylpropane|2-bromo-2-methylpropane]]


## Conversion of a secondary alcohol to an alkyl bromide with PBr3 (SN2 on a dibromophosphite)

<div class="mx-meta"><b>SN2</b> · PBr₃ · ether, 0 °C to room temperature · §11.3</div>
<div class="mx-eq">butan-2-ol + PBr₃ → 2-bromobutane + HOPBr₂</div>

The OH is turned into a good leaving group (–OPBr₂) by attack of O on phosphorus; bromide then displaces it by backside SN2 attack, so the C–O carbon is inverted.

> [!why] Key points
> The book draws the intermediate as the neutral dibromophosphite ROPBr₂ (after loss of H⁺); either way the C–O bond breaks only in the SN2 step.
> SOCl₂ works the same way: ROH → chlorosulfite ROS(O)Cl, then Cl⁻ SN2.
> Only 1° and 2° alcohols (SN2-accessible).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-pbr3-alcohol"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Alcohol O attacks phosphorus
> ![[mech-ch11-pbr3-alcohol-s1-98daf358aa.svg]]
> > [!step] Electrons
> > A lone pair on the alcohol oxygen bonds to P and a P–Br bond breaks, releasing Br⁻. The C–O bond is not touched, so the carbon keeps its configuration in this step.
>
> *3D:* [[07 Molecules/butan-2-ol|butan-2-ol]] · [[07 Molecules/phosphorus tribromide|phosphorus tribromide]]
>
>
> ### Step 2: Bromide displaces the –O(H)PBr2 leaving group (SN2)
> ![[mech-ch11-pbr3-alcohol-s2-21609577eb.svg]]
> > [!step] Electrons
> > Br⁻ attacks the carbon from the back and the C–O bond breaks, so the configuration inverts. HOPBr₂ (a weak base) leaves.
>
> *3D:* [[07 Molecules/activated alcohol|activated alcohol]] · [[07 Molecules/bromide ion|bromide ion]] · [[07 Molecules/SN2 TS Br···C···O|SN2 TS Br···C···O]] · [[07 Molecules/2-bromobutane|2-bromobutane]] · [[07 Molecules/dibromophosphorous acid (HOPBr2)|dibromophosphorous acid (HOPBr2)]]


## SN2 displacement of a tosylate by acetate (Walden cycle, step 2)

<div class="mx-meta"><b>SN2</b> · CH₃CO₂⁻ (e.g. CH₃CO₂Na) · polar solvent, heat · §11.1</div>
<div class="mx-eq">(S)-1-phenylpropan-2-yl tosylate + CH₃CO₂⁻ → (R)-1-phenylpropan-2-yl ethanoate + TsO⁻</div>

Tosylate (p-toluenesulfonate) is an excellent leaving group (conjugate base of a strong acid). Acetate attacks from the back, so this is the step of the Walden cycle in which the chirality centre inverts.

> [!why] Key points
> Steps 1 (ROH + TsCl/pyridine) and 3 (ester hydrolysis by HO⁻) break O–H and O–C(=O) bonds, not the C–O bond at the chirality centre, so they keep the configuration.
> Net: (+)-alcohol → (–)-alcohol, proving the SN2 step inverts.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-tosylate-acetate-walden"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Backside attack by acetate, loss of tosylate
> ![[mech-ch11-tosylate-acetate-walden-s1-5c3c1e8b5b.svg]]
> > [!step] Electrons
> > A lone pair on the acetate O⁻ attacks C2 opposite the C–OTs bond; the C–O(Ts) bonding pair moves onto oxygen, giving the resonance-stabilised tosylate anion. (S) → (R).
>
> *3D:* [[07 Molecules/(S)-1-phenylpropan-2-yl tosylate|(S)-1-phenylpropan-2-yl tosylate]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate (acetate) ion]] · [[07 Molecules/SN2 TS AcO···C···OTs|SN2 TS AcO···C···OTs]] · [[07 Molecules/(R)-1-phenylpropan-2-yl ethanoate|(R)-1-phenylpropan-2-yl ethanoate]] · [[07 Molecules/tosylate ion|tosylate ion]]


## Ring opening of propene oxide (2-methyloxirane) by HCl

<div class="mx-meta"><b>SN2, acid–base</b> · HCl · anhydrous HCl, ether · §11.3</div>
<div class="mx-eq">2-methyloxirane + HCl → 1-chloropropan-2-ol</div>

Epoxides are the exception among ethers: ring strain makes them reactive. The O is protonated, then Cl⁻ attacks the less hindered primary carbon from the back (SN2-like).

> [!why] Key points
> Backside attack at the less substituted carbon – the regiochemistry of an SN2 reaction. More detail in Chapter 18.5.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-epoxide-hcl-opening"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Protonation of the epoxide oxygen
> ![[mech-ch11-epoxide-hcl-opening-s1-b8998551fe.svg]]
> > [!step] Electrons
> > A lone pair on the ring O takes H⁺ from HCl, giving a protonated epoxide (better leaving group) and Cl⁻.
>
> *3D:* [[07 Molecules/2-methyloxirane|2-methyloxirane (propene oxide)]] · [[07 Molecules/hydrogen chloride (Brønsted–Lowry acid)|hydrogen chloride]]
>
>
> ### Step 2: Chloride opens the ring at the primary carbon
> ![[mech-ch11-epoxide-hcl-opening-s2-3d19f5cc08.svg]]
> > [!step] Electrons
> > Cl⁻ attacks the less hindered CH₂ from the side opposite the C–O bond; the strained C–O bond breaks and the electrons go to O, giving the alcohol.
>
> *3D:* [[07 Molecules/protonated epoxide (c027)|protonated epoxide]] · [[07 Molecules/chloride ion – conjugate base|chloride ion]] · [[07 Molecules/SN2-like TS Cl···CH2···O|SN2-like TS Cl···CH2···O]] · [[07 Molecules/1-chloropropan-2-ol|1-chloropropan-2-ol]]


## Alkylation of an acetylide anion: 1-bromobutane + HC≡C⁻ (SN2)

<div class="mx-meta"><b>SN2</b> · HC≡CLi (or HC≡CNa) · THF or liquid NH₃ · §11.3</div>
<div class="mx-eq">CH₃CH₂CH₂CH₂Br + HC≡C⁻ → hex-1-yne + Br⁻</div>

The acetylide carbanion is a strong nucleophile; it displaces bromide from an unhindered primary carbon in one step, forming a new C–C bond.

> [!why] Key points
> Works only with methyl and 1° halides: acetylide is also a strong base, so 2° and 3° halides give E2 alkenes instead (Section 9.8).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-acetylide-alkylation"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Acetylide attacks C1, bromide leaves
> ![[mech-ch11-acetylide-alkylation-s1-a8b98990b7.svg]]
> > [!step] Electrons
> > The lone pair on the sp carbon attacks the δ+ CH₂ from the back, and the C–Br electrons go to Br⁻.
>
> *3D:* [[07 Molecules/1-bromobutane|1-bromobutane]] · [[07 Molecules/ethynide (acetylide) anion|ethynide (acetylide) ion]] · [[07 Molecules/SN2 TS HC≡C···C···Br|SN2 TS HC≡C···C···Br]] · [[07 Molecules/hex-1-yne|hex-1-yne]] · [[07 Molecules/bromide ion|bromide ion]]


## Biosynthesis of geraniol from dimethylallyl and isopentenyl diphosphate (two SN1 reactions)

<div class="mx-meta"><b>SN1, biological / enzymatic</b> · isopentenyl diphosphate, Mg²⁺, enzyme base, H₂O · enzyme-catalysed (prenyltransferase, then geraniol synthase), Mg²⁺, pH ~7 · §11.6</div>
<div class="mx-eq">dimethylallyl diphosphate + isopentenyl diphosphate → geranyl diphosphate → geraniol</div>

Diphosphate (PPᵢ) is the biological leaving group. Dimethylallyl diphosphate ionises to an allylic cation, which is attacked by the C=C of isopentenyl diphosphate; loss of H⁺ gives geranyl diphosphate, which ionises again and is captured by water.

> [!why] Key points
> OPP = diphosphate; Mg²⁺ neutralises its charge and makes it a better leaving group.
> From the IPP side step 2 is an electrophilic addition; from the DMAPP side it is SN1 with an alkene as nucleophile.
> C=C stereochemistry (E) is not shown in the step drawings.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-geraniol-biosynthesis"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Ionisation of dimethylallyl diphosphate (SN1, rate-limiting)
> ![[mech-ch11-geraniol-biosynthesis-s1-9b8469952f.svg]]
> > [!step] Electrons
> > Mg²⁺ (not drawn) complexes the diphosphate; the C–O bond breaks and diphosphate leaves, giving the resonance-stabilised dimethylallyl (allylic) cation.
>
> *3D:* [[07 Molecules/dimethylallyl diphosphate|dimethylallyl diphosphate]] · [[07 Molecules/ionisation TS (C···O stretched)|ionisation TS (C···O stretched)]]
>
>
> ### Step 2: C=C of isopentenyl diphosphate attacks the allylic cation
> ![[mech-ch11-geraniol-biosynthesis-s2-b78c93d7fa.svg]]
> > [!step] Electrons
> > The π electrons of isopentenyl diphosphate act as the nucleophile; the new C–C bond forms at the CH₂ end so the positive charge ends up on the 3° carbon (Markovnikov).
>
> *3D:* [[07 Molecules/dimethylallyl cation|dimethylallyl cation]] · [[07 Molecules/isopentenyl diphosphate|isopentenyl diphosphate]]
>
>
> ### Step 3: Enzyme base removes the pro-R hydrogen
> ![[mech-ch11-geraniol-biosynthesis-s3-886ec96a29.svg]]
> > [!step] Electrons
> > A basic residue (modelled as imidazole, truncated model of histidine) removes H⁺ from the carbon next to C⁺; the C–H electrons form the new C=C, giving geranyl diphosphate.
>
> *3D:* [[07 Molecules/3° carbocation|3° carbocation]] · [[07 Molecules/imidazole (truncated model of enzyme histidine base)|imidazole (truncated model of enzyme histidine base)]]
>
>
> ### Step 4: Ionisation of geranyl diphosphate (second SN1)
> ![[mech-ch11-geraniol-biosynthesis-s4-fc2ece67f3.svg]]
> > [!step] Electrons
> > Geranyl diphosphate is itself an allylic diphosphate, so it ionises in the same way, giving the geranyl (allylic) cation and PPᵢ.
>
> *3D:* [[07 Molecules/geranyl diphosphate|geranyl diphosphate]]
>
>
> ### Step 5: Water captures the geranyl cation
> ![[mech-ch11-geraniol-biosynthesis-s5-0d59e49aa7.svg]]
> > [!step] Electrons
> > A lone pair on water bonds to the cationic CH₂ carbon, giving an oxonium ion.
>
> *3D:* [[07 Molecules/geranyl cation|geranyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 6: Loss of H⁺ gives geraniol
> ![[mech-ch11-geraniol-biosynthesis-s6-277e0638b8.svg]]
> > [!step] Electrons
> > A base removes H⁺ from the oxonium ion; the O–H electrons return to oxygen to give the neutral alcohol.
>
> *3D:* [[07 Molecules/protonated geraniol|protonated geraniol]] · [[07 Molecules/imidazole (truncated model of enzyme histidine base)|imidazole (truncated model of enzyme base)]] · [[07 Molecules/geraniol, (E)-3,7-dimethylocta-2,6-dien-1-ol|geraniol, (E)-3,7-dimethylocta-2,6-dien-1-ol]]


## Biosynthesis of limonene from linalyl diphosphate (Problem 11-14)

<div class="mx-meta"><b>SN1, biological / enzymatic, E1</b> · Mg²⁺, enzyme base · enzyme-catalysed (limonene synthase), Mg²⁺ · §11.6</div>
<div class="mx-eq">linalyl diphosphate → limonene + PPi + H⁺</div>

Ionisation of the tertiary allylic diphosphate gives an allylic cation; the remote C=C attacks the terminal CH₂ to close a six-membered ring (an intramolecular SN1-type C–C bond formation), and loss of H⁺ from the new 3° cation gives limonene.

> [!why] Key points
> For the ring to close, the C2=C3 bond in the new ring must be Z (cis) – this is why the tertiary linalyl (not geranyl, E) diphosphate is the substrate.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-limonene-biosynthesis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Ionisation of linalyl diphosphate
> ![[mech-ch11-limonene-biosynthesis-s1-b2c5df4a2c.svg]]
> > [!step] Electrons
> > The C–OPP bond breaks; PPᵢ leaves (helped by Mg²⁺) to give a 3° allylic carbocation.
>
> *3D:* [[07 Molecules/linalyl diphosphate|linalyl diphosphate]]
>
>
> ### Step 2: Ring closure: the remote C=C attacks the allylic system
> ![[mech-ch11-limonene-biosynthesis-s2-833eaacb31.svg]]
> > [!step] Electrons
> > The π electrons of the trisubstituted C=C bond to the terminal CH₂ of the allyl cation while the vinyl π electrons move to C2–C3, cancelling the charge there. A six-membered ring forms and the + appears on a new 3° carbon (the α-terpinyl cation).
>
> *3D:* [[07 Molecules/linalyl cation|linalyl cation]]
>
>
> ### Step 3: Loss of H⁺ from a methyl group (E1-type)
> ![[mech-ch11-limonene-biosynthesis-s3-bb30983889.svg]]
> > [!step] Electrons
> > An enzyme base (truncated model: imidazole) removes H⁺ from a CH₃ next to C⁺; the C–H electrons form the C=C of the isopropenyl group.
>
> *3D:* [[07 Molecules/α-terpinyl cation (isomeric carbocation)|α-terpinyl cation]] · [[07 Molecules/imidazole (truncated model of enzyme histidine base)|imidazole (truncated model of enzyme base)]] · [[07 Molecules/limonene, 1-methyl-4-(prop-1-en-2-yl)cyclohexene|limonene, 1-methyl-4-(prop-1-en-2-yl)cyclohexene]]


## Biological SN2 methylation: norepinephrine + S-adenosylmethionine → epinephrine

<div class="mx-meta"><b>SN2, biological / enzymatic</b> · S-adenosylmethionine (SAM) · enzyme-catalysed (PNMT), pH ~7 · §11.6</div>
<div class="mx-eq">norepinephrine + SAM → epinephrine (as ammonium ion) + S-adenosylhomocysteine</div>

The amine N lone pair attacks the methyl carbon of the sulfonium ion; neutral S-adenosylhomocysteine is the leaving group. SAM is the biological equivalent of CH₃Cl.

> [!why] Key points
> The positively charged S makes the CH₃ carbon very electrophilic and makes the neutral sulfide a good leaving group.
> Almost all biological methylations use SAM (see also Problems 11-33 and 11-73).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-sam-methylation-norepinephrine"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Nitrogen attacks the CH3 of the sulfonium ion
> ![[mech-ch11-sam-methylation-norepinephrine-s1-f51b4e1420.svg]]
> > [!step] Electrons
> > The nitrogen lone pair attacks the methyl carbon from the back; the C–S electrons go to sulfur, which becomes a neutral sulfide (leaving group). SAM is shown as a truncated model (trimethylsulfonium).
>
> *3D:* [[07 Molecules/(R)-norepinephrine (noradrenaline) (863b)|(R)-norepinephrine (noradrenaline)]] · [[07 Molecules/trimethylsulfonium (truncated model of SAM)|trimethylsulfonium (truncated model of SAM)]] · [[07 Molecules/SN2 TS N···CH3···S|SN2 TS N···CH3···S]] · [[07 Molecules/epinephrine (adrenaline), N-protonated|epinephrine (adrenaline), N-protonated]] · [[07 Molecules/dimethyl sulfide (truncated model of SAH)|dimethyl sulfide (truncated model of SAH)]]


## E2 elimination of 2-bromo-2-methylbutane with ethoxide (Zaitsev product)

<div class="mx-meta"><b>E2</b> · NaOCH₂CH₃ (or KOH) · ethanol, heat · §11.8</div>
<div class="mx-eq">2-bromo-2-methylbutane + EtO⁻ → 2-methylbut-2-ene (major) + 2-methylbut-1-ene (minor) + EtOH + Br⁻</div>

One concerted step: the base removes a β-H while the C=C forms and Br⁻ leaves, through an anti-periplanar transition state. Rate = k[RBr][base]; shows a deuterium isotope effect. The more substituted alkene predominates (Zaitsev).

> [!why] Key points
> Evidence: second-order kinetics; C–D bonds react ~7 times slower (deuterium isotope effect) so C–H breaks in the rate-limiting step; anti-periplanar stereospecificity.
> Removing an H from a CH₃ instead gives the minor, less substituted alkene.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-e2-2-bromo-2-methylbutane"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Concerted removal of β-H and loss of Br⁻
> ![[mech-ch11-e2-2-bromo-2-methylbutane-s1-6f0ca79ea6.svg]]
> > [!step] Electrons
> > Ethoxide uses a lone pair to take the β-H on C3; the C–H bonding pair becomes the π bond; the C–Br bonding pair leaves with Br⁻. H and Br are anti periplanar (180° dihedral) so the orbitals line up.
>
> *3D:* [[07 Molecules/2-bromo-2-methylbutane|2-bromo-2-methylbutane]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]] · [[07 Molecules/E2 TS - EtO···H···C, C···Br partial, anti periplanar|E2 TS: EtO···H···C, C···Br partial, anti periplanar]] · [[07 Molecules/2-methylbut-2-ene|2-methylbut-2-ene (Zaitsev, ~70%)]] · [[07 Molecules/2-methylbut-1-ene (~30%)|2-methylbut-1-ene (~30%)]] · [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol]]


## Stereospecific anti-periplanar E2 of meso-1,2-dibromo-1,2-diphenylethane

<div class="mx-meta"><b>E2</b> · KOH · ethanol, heat · §11.8</div>
<div class="mx-eq">meso-1,2-dibromo-1,2-diphenylethane → (E)-1-bromo-1,2-diphenylethene + HBr</div>

Because H and Br must be anti periplanar, the meso diastereomer can only give the E alkene (and the (1S,2S)/(1R,2R) isomers only the Z alkene).

> [!why] Key points
> Stereospecific: each diastereomer gives one alkene isomer. Draw a Newman projection with H and Br at 180° to check.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-e2-meso-dibromostilbene"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Anti-periplanar elimination of HBr
> ![[mech-ch11-e2-meso-dibromostilbene-s1-ff6da2e235.svg]]
> > [!step] Electrons
> > In the reacting conformation the H on one carbon is anti to the Br on the other. HO⁻ removes that H, the π bond forms and Br⁻ leaves; groups keep their relative positions, so the two phenyls end up cis and the product is (E)-1-bromo-1,2-diphenylethene.
>
> *3D:* [[07 Molecules/meso-1,2-dibromo-1,2-diphenylethane|meso-1,2-dibromo-1,2-diphenylethane]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/anti-periplanar E2 TS|anti-periplanar E2 TS]] · [[07 Molecules/(E)-1-bromo-1,2-diphenylethene|(E)-1-bromo-1,2-diphenylethene]]


## E2 of cis-1-bromo-4-tert-butylcyclohexane (trans-diaxial H and Br)

<div class="mx-meta"><b>E2</b> · NaOCH₂CH₃ · ethanol, heat · §11.9</div>
<div class="mx-eq">cis-1-bromo-4-tert-butylcyclohexane + EtO⁻ → 4-tert-butylcyclohexene + EtOH + Br⁻</div>

In a cyclohexane, H and Br are anti periplanar only when both are axial (trans-diaxial). The tert-butyl group locks the ring; in the cis isomer Br is axial, so E2 is fast; in the trans isomer Br is equatorial and E2 is very slow.

> [!why] Key points
> Same idea explains menthyl vs neomenthyl chloride: neomenthyl (axial Cl) reacts 200× faster and gives the Zaitsev 3-menthene; menthyl must ring-flip and gives 2-menthene.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-e2-cyclohexane-trans-diaxial"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Base removes an axial β-H anti to axial Br
> ![[mech-ch11-e2-cyclohexane-trans-diaxial-s1-956a260b7d.svg]]
> > [!step] Electrons
> > With t-Bu equatorial, the cis Br is axial; the axial H on the adjacent carbon is anti periplanar to it. The base removes this H, the π bond forms and Br⁻ leaves in one step.
>
> *3D:* [[07 Molecules/cis-1-bromo-4-tert-butylcyclohexane|cis-1-bromo-4-tert-butylcyclohexane]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]] · [[07 Molecules/E2 TS (trans-diaxial)|E2 TS (trans-diaxial)]] · [[07 Molecules/4-tert-butylcyclohexene|4-tert-butylcyclohexene]]


## E1 elimination of 2-chloro-2-methylpropane

<div class="mx-meta"><b>E1</b> · H₂O / ethanol (weak base) · 80% aqueous ethanol, 65 °C (competes with SN₁) · §11.10</div>
<div class="mx-eq">(CH₃)₃CCl → (CH₃)₂C=CH₂ + HCl</div>

Same rate-limiting ionisation as SN1; the carbocation then loses a β-proton to a weak base instead of being captured. First order, no deuterium isotope effect, gives the Zaitsev alkene.

> [!why] Key points
> In 80% aqueous ethanol at 65 °C: 64% 2-methylpropan-2-ol (SN1) : 36% 2-methylpropene (E1).
> No geometric requirement – the Zaitsev alkene is favoured.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-e1-tert-butyl-chloride"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Ionisation to the carbocation (slow, rate-limiting)
> ![[mech-ch11-e1-tert-butyl-chloride-s1-f61d874d15.svg]]
> > [!step] Electrons
> > The C–Cl bond breaks heterolytically to give the 3° carbocation and Cl⁻. Rate = k[RCl].
>
> *3D:* [[07 Molecules/2-chloro-2-methylpropane|2-chloro-2-methylpropane]] · [[07 Molecules/TS - C···Cl stretched, charge separating|ionisation TS]]
>
>
> ### Step 2: Loss of a β-proton (fast)
> ![[mech-ch11-e1-tert-butyl-chloride-s2-53daf13356.svg]]
> > [!step] Electrons
> > Water (a weak base) removes H⁺ from a carbon next to C⁺; the C–H bonding pair forms the π bond. C–H breaks after the rate-limiting step, so there is no isotope effect.
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/water (Brønsted–Lowry base)|water (base)]] · [[07 Molecules/2-methylpropene|2-methylpropene]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]


## E1cB dehydration of 4-hydroxybutan-2-one

<div class="mx-meta"><b>E1cB</b> · NaOH · aqueous base, warm · §11.10</div>
<div class="mx-eq">HOCH₂CH₂COCH₃ → CH₂=CHCOCH₃ (but-3-en-2-one) + H₂O</div>

Base first removes the acidic H α to the C=O, giving a resonance-stabilised enolate (carbanion, the conjugate base); in a second step the enolate expels the poor leaving group HO⁻ from the β carbon.

> [!why] Key points
> E1cB = elimination, unimolecular, conjugate base. Needs an acidic H (next to C=O) and a leaving group on the β carbon; HO⁻ is a poor leaving group, so E1 and E2 cannot compete.
> The C=C produced is conjugated with C=O (driving force).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-e1cb-4-hydroxybutan-2-one"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Deprotonation α to the carbonyl (rate-limiting)
> ![[mech-ch11-e1cb-4-hydroxybutan-2-one-s1-33cc6d93e0.svg]]
> > [!step] Electrons
> > HO⁻ removes the α-H; the C–H electrons move towards the C=O and the C=O π electrons onto oxygen, giving the enolate ion (carbanion ↔ enolate resonance).
>
> *3D:* [[07 Molecules/4-hydroxybutan-2-one|4-hydroxybutan-2-one]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Enolate expels hydroxide
> ![[mech-ch11-e1cb-4-hydroxybutan-2-one-s2-9c28303f91.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O, the C=C electrons shift to make the new C2=C3 π bond, and the C–OH bond breaks so HO⁻ leaves.
>
> *3D:* [[07 Molecules/enolate ion (4d76)|enolate ion]] · [[07 Molecules/but-3-en-2-one (methyl vinyl ketone)|but-3-en-2-one (methyl vinyl ketone)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]


## Biological E1cB dehydration of a 3-hydroxybutyryl thioester to a crotonyl thioester

<div class="mx-meta"><b>E1cB, biological / enzymatic</b> · histidine base (enzyme) · enzyme-catalysed (dehydratase), fatty-acid biosynthesis, pH ~7 · §11.11</div>
<div class="mx-eq">(R)-3-hydroxybutyryl thioester → (E)-crotonyl (but-2-enoyl) thioester + H₂O</div>

A histidine removes the pro-R α-hydrogen to form a thioester enolate; the enolate then expels the β-OH, which is protonated by the same histidine (now imidazolium) as it leaves, so H₂O rather than HO⁻ departs.

> [!why] Key points
> Biological eliminations are usually E1cB: substrate is a β-hydroxy carbonyl compound and the leaving group is assisted by protonation.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch11-e1cb-dehydratase-hydroxybutyryl"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Histidine removes the α-hydrogen
> ![[mech-ch11-e1cb-dehydratase-hydroxybutyryl-s1-f1936ed71a.svg]]
> > [!step] Electrons
> > The basic N of histidine (truncated model: imidazole) takes the H next to the thioester C=O; electrons flow onto the carbonyl oxygen, giving an enolate. The thioester is modelled as an S-methyl ester (truncated model of the acyl-carrier protein).
>
> *3D:* [[07 Molecules/S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl A|S-methyl 3-hydroxybutanethioate (truncated model of 3-hydroxybutyryl ACP)]] · [[07 Molecules/imidazole (truncated model of enzyme histidine base)|imidazole (truncated model of histidine)]]
>
>
> ### Step 2: Enolate expels OH, protonated as it leaves
> ![[mech-ch11-e1cb-dehydratase-hydroxybutyryl-s2-77b5bb2478.svg]]
> > [!step] Electrons
> > The enolate O⁻ re-forms C=O, the C=C shifts to C2=C3 and the C3–O bond breaks; the departing OH takes H⁺ from the imidazolium so water leaves and the histidine is regenerated.
>
> *3D:* [[07 Molecules/thioester enolate (810e)|thioester enolate]] · [[07 Molecules/imidazolium (protonated histidine)|imidazolium (protonated histidine)]] · [[07 Molecules/trans-crotonyl ACP (truncated model - S-methyl thioester)|S-methyl (E)-but-2-enethioate (truncated model of crotonyl ACP)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
