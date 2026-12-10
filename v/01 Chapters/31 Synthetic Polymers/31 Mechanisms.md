---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 31
page: "mechanisms"
mechanisms: 18
tags: ["oc/ch31", "oc/mechanisms", "mech/addition-other", "mech/condensation", "mech/conjugate-addition", "mech/electrophilic-addition", "mech/electrophilic-aromatic-substitution", "mech/elimination-other", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/organometallic", "mech/pericyclic", "mech/polymerisation-step-growth", "mech/radical-polymerisation", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 31"]]})
```

> [!tabs]
> [[31 Source Notes|Source]] [[31 Simple Notes|Simple]] **Mechanisms** [[31 Flashcards|Flashcards]] [[31 Practice Questions|Questions]] [[31 Exam Paper|Paper]] [[31 Definitions|Defs]] [[31 Equations|Eqns]] [[30 Mechanisms|◀ 30]]

# 31 · Mechanisms

> [!lede]
> Every mechanism in chapter 31, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 31, strip: true})
```

> [!hero] 18 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (18)
> - [[#Radical chain-growth polymerisation of ethene (benzoyl peroxide initiator)|Radical chain-growth polymerisation of ethene (benzoyl peroxide initiator)]]
> - [[#Cationic polymerisation of 2-methylpropene (BF₃/H₂O) to polyisobutylene|Cationic polymerisation of 2-methylpropene (BF₃/H₂O) to polyisobutylene]]
> - [[#Anionic polymerisation of styrene with butyllithium|Anionic polymerisation of styrene with butyllithium]]
> - [[#Anionic polymerisation of methyl 2-cyanoacrylate (super glue)|Anionic polymerisation of methyl 2-cyanoacrylate (super glue)]]
> - [[#Ziegler–Natta polymerisation (coordination–insertion at titanium)|Ziegler–Natta polymerisation (coordination–insertion at titanium)]]
> - [[#Step-growth formation of nylon 6,6: amide bond from hexanedioic acid and hexane-1,6-diamine|Step-growth formation of nylon 6,6: amide bond from hexanedioic acid and hexane-1,6-diamine]]
> - [[#Ring-opening polymerisation of caprolactam to nylon 6|Ring-opening polymerisation of caprolactam to nylon 6]]
> - [[#Polycarbonate (Lexan) formation by transesterification of diphenyl carbonate with bisphenol A|Polycarbonate (Lexan) formation by transesterification of diphenyl carbonate with bisphenol A]]
> - [[#Urethane formation: alcohol + isocyanate (polyurethane step)|Urethane formation: alcohol + isocyanate (polyurethane step)]]
> - [[#Isocyanate + water: carbamic acid and loss of CO₂ (polyurethane foaming)|Isocyanate + water: carbamic acid and loss of CO₂ (polyurethane foaming)]]
> - [[#Olefin metathesis (Chauvin mechanism) with a Grubbs-type ruthenium carbene|Olefin metathesis (Chauvin mechanism) with a Grubbs-type ruthenium carbene]]
> - [[#Ring-opening metathesis polymerisation (ROMP) of cyclopentene|Ring-opening metathesis polymerisation (ROMP) of cyclopentene]]
> - [[#Acyclic diene metathesis (ADMET) polymerisation of nona-1,8-diene|Acyclic diene metathesis (ADMET) polymerisation of nona-1,8-diene]]
> - [[#Ring-closing metathesis (RCM) of N-Boc-diallylamine to N-Boc-2,5-dihydropyrrole|Ring-closing metathesis (RCM) of N-Boc-diallylamine to N-Boc-2,5-dihydropyrrole]]
> - [[#Acid-catalysed phenol–methanal condensation (Bakelite)|Acid-catalysed phenol–methanal condensation (Bakelite)]]
> - [[#Graft copolymerisation: radical sites made by γ-irradiation start new branches|Graft copolymerisation: radical sites made by γ-irradiation start new branches]]
> - [[#Anionic ring-opening polymerisation of epoxyethane (Carbowax, PEG) – Problem 31-15|Anionic ring-opening polymerisation of epoxyethane (Carbowax, PEG) – Problem 31-15]]
> - [[#Base hydrolysis of a polyester link (degradable PLA/PGA)|Base hydrolysis of a polyester link (degradable PLA/PGA)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch31-radical-polymerisation-ethene", "name": "Radical chain-growth polymerisation of ethene (benzoyl peroxide initiator)", "mols": [{"sdf": "07 Molecules/sdf/e6c4b72a12.sdf", "svg": "07 Molecules/_svg/e6c4b72a12.svg", "name": "benzoyl peroxide", "role": "reagent", "dashed": [], "note": "07 Molecules/benzoyl peroxide"}, {"sdf": "07 Molecules/sdf/a2587e5102.sdf", "svg": "07 Molecules/_svg/a2587e5102.svg", "name": "benzoyloxy radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzoyloxy radical"}, {"sdf": "07 Molecules/sdf/402985e4a5.sdf", "svg": "07 Molecules/_svg/402985e4a5.svg", "name": "O–O homolysis TS", "role": "transition state", "dashed": [[8, 9]], "note": "07 Molecules/O–O homolysis TS"}, {"sdf": "07 Molecules/sdf/1545434ad0.sdf", "svg": "07 Molecules/_svg/1545434ad0.svg", "name": "phenyl radical (Ph•)", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenyl radical"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "reactant", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/541a205eaa.sdf", "svg": "07 Molecules/_svg/541a205eaa.svg", "name": "2-phenylethyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/growing chain radical"}, {"sdf": "07 Molecules/sdf/cbf9411d22.sdf", "svg": "07 Molecules/_svg/cbf9411d22.svg", "name": "lengthened chain radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/chain radical (short model)"}, {"sdf": "07 Molecules/sdf/cfb639c55c.sdf", "svg": "07 Molecules/_svg/cfb639c55c.svg", "name": "primary chain-end radical (model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/primary chain-end radical (model)"}, {"sdf": "07 Molecules/sdf/1d0552c3b3.sdf", "svg": "07 Molecules/_svg/1d0552c3b3.svg", "name": "secondary mid-chain radical (model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/secondary mid-chain radical (model)"}, {"sdf": "07 Molecules/sdf/2fa6e710a7.sdf", "svg": "07 Molecules/_svg/2fa6e710a7.svg", "name": "1,5-H shift (6-membered TS)", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/1,5-H shift (6-membered TS)"}, {"sdf": "07 Molecules/sdf/e03e48f0c3.sdf", "svg": "07 Molecules/_svg/e03e48f0c3.svg", "name": "chain radical (model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/chain radical (model)"}, {"sdf": "07 Molecules/sdf/05ee512fbf.sdf", "svg": "07 Molecules/_svg/05ee512fbf.svg", "name": "dead polymer chain (model)", "role": "product", "dashed": [], "note": "07 Molecules/polymer chain (short model)"}]}, {"id": "ch31-cationic-polymerisation-isobutylene", "name": "Cationic polymerisation of 2-methylpropene (BF₃/H₂O) to polyisobutylene", "mols": [{"sdf": "07 Molecules/sdf/54103aa215.sdf", "svg": "07 Molecules/_svg/54103aa215.svg", "name": "boron trifluoride", "role": "catalyst", "dashed": [], "note": "07 Molecules/boron trifluoride, Lewis acid"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/11390ae99c.sdf", "svg": "07 Molecules/_svg/11390ae99c.svg", "name": "BF₃·OH₂ complex (H⁺ BF₃OH⁻)", "role": "catalyst", "dashed": [], "note": "07 Molecules/BF₃·OH₂ complex (H⁺ BF₃OH⁻)"}, {"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene (isobutylene)", "role": "reactant", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation (3°)", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/420bc853d3.sdf", "svg": "07 Molecules/_svg/420bc853d3.svg", "name": "BF₃OH⁻ counter-ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/BF₃OH⁻ counter-ion"}, {"sdf": "07 Molecules/sdf/335991d90c.sdf", "svg": "07 Molecules/_svg/335991d90c.svg", "name": "protonation TS", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/protonation TS (3359)"}, {"sdf": "07 Molecules/sdf/cbd4ca91ba.sdf", "svg": "07 Molecules/_svg/cbd4ca91ba.svg", "name": "dimeric 3° carbocation", "role": "intermediate", "dashed": [], "note": "07 Molecules/dimeric 3° carbocation"}, {"sdf": "07 Molecules/sdf/7c2c034da9.sdf", "svg": "07 Molecules/_svg/7c2c034da9.svg", "name": "alkene-terminated chain (model)", "role": "product", "dashed": [], "note": "07 Molecules/alkene-terminated chain (model)"}]}, {"id": "ch31-anionic-polymerisation-styrene", "name": "Anionic polymerisation of styrene with butyllithium", "mols": [{"sdf": "07 Molecules/sdf/e797951b00.sdf", "svg": "07 Molecules/_svg/e797951b00.svg", "name": "butyllithium", "role": "reagent", "dashed": [], "note": "07 Molecules/butyllithium"}, {"sdf": "07 Molecules/sdf/8f6ed7c002.sdf", "svg": "07 Molecules/_svg/8f6ed7c002.svg", "name": "styrene (phenylethene)", "role": "reactant", "dashed": [], "note": "07 Molecules/styrene (phenylethene)"}, {"sdf": "07 Molecules/sdf/ec9e8c69f8.sdf", "svg": "07 Molecules/_svg/ec9e8c69f8.svg", "name": "benzylic carbanion", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzylic carbanion"}, {"sdf": "07 Molecules/sdf/5c81bf49b0.sdf", "svg": "07 Molecules/_svg/5c81bf49b0.svg", "name": "lengthened chain carbanion", "role": "intermediate", "dashed": [], "note": "07 Molecules/lengthened chain carbanion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/5cba236695.sdf", "svg": "07 Molecules/_svg/5cba236695.svg", "name": "polymer chain end (model)", "role": "product", "dashed": [], "note": "07 Molecules/propylbenzene"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion – conjugate base", "role": "product", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}]}, {"id": "ch31-anionic-polymerisation-cyanoacrylate", "name": "Anionic polymerisation of methyl 2-cyanoacrylate (super glue)", "mols": [{"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion (initiator)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/b73dec2c9d.sdf", "svg": "07 Molecules/_svg/b73dec2c9d.svg", "name": "methyl 2-cyanoacrylate (methyl 2-cyanoprop-2-enoate)", "role": "reactant", "dashed": [], "note": "07 Molecules/methyl 2-cyanoacrylate (methyl 2-cyanoprop-2-enoate)"}, {"sdf": "07 Molecules/sdf/0009b56f42.sdf", "svg": "07 Molecules/_svg/0009b56f42.svg", "name": "stabilised enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/stabilised enolate"}, {"sdf": "07 Molecules/sdf/b871e0f387.sdf", "svg": "07 Molecules/_svg/b871e0f387.svg", "name": "conjugate addition TS", "role": "transition state", "dashed": [[0, 1]], "note": "07 Molecules/conjugate addition TS"}, {"sdf": "07 Molecules/sdf/f54c8d3466.sdf", "svg": "07 Molecules/_svg/f54c8d3466.svg", "name": "chain-end enolate (dimer)", "role": "intermediate", "dashed": [], "note": "07 Molecules/chain-end enolate (dimer)"}]}, {"id": "ch31-ziegler-natta", "name": "Ziegler–Natta polymerisation (coordination–insertion at titanium)", "mols": [{"sdf": "07 Molecules/sdf/7185bf250d.sdf", "svg": "07 Molecules/_svg/7185bf250d.svg", "name": "triethylaluminium", "role": "reagent", "dashed": [], "note": "07 Molecules/triethylaluminium"}, {"sdf": "07 Molecules/sdf/d393d2c97a.sdf", "svg": "07 Molecules/_svg/d393d2c97a.svg", "name": "titanium(IV) chloride", "role": "catalyst", "dashed": [], "note": "07 Molecules/titanium(IV) chloride"}, {"sdf": "07 Molecules/sdf/860c3d9f33.sdf", "svg": "07 Molecules/_svg/860c3d9f33.svg", "name": "ethyltitanium species (truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethyltitanium species (truncated model)"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "reactant", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/1d369b916a.sdf", "svg": "07 Molecules/_svg/1d369b916a.svg", "name": "propyltitanium (growing chain, truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/propyltitanium (growing chain, truncated)"}, {"sdf": "07 Molecules/sdf/60bf8db992.sdf", "svg": "07 Molecules/_svg/60bf8db992.svg", "name": "chain lengthened by C₂", "role": "intermediate", "dashed": [], "note": "07 Molecules/chain lengthened by C₂"}, {"sdf": "07 Molecules/sdf/0b4209a174.sdf", "svg": "07 Molecules/_svg/0b4209a174.svg", "name": "four-centred insertion TS", "role": "transition state", "dashed": [[1, 4], [4, 7], [1, 8]], "note": "07 Molecules/four-centred insertion TS"}, {"sdf": "07 Molecules/sdf/4e859b5324.sdf", "svg": "07 Molecules/_svg/4e859b5324.svg", "name": "propene", "role": "reactant", "dashed": [], "note": "07 Molecules/propene"}, {"sdf": "07 Molecules/sdf/e5a6ca5eb2.sdf", "svg": "07 Molecules/_svg/e5a6ca5eb2.svg", "name": "chain with a new CH(CH₃) unit (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/chain with a new CH(CH₃) unit (truncated)"}]}, {"id": "ch31-nylon-66-amide-formation", "name": "Step-growth formation of nylon 6,6: amide bond from hexanedioic acid and hexane-1,6-diamine", "mols": [{"sdf": "07 Molecules/sdf/94b9b6024e.sdf", "svg": "07 Molecules/_svg/94b9b6024e.svg", "name": "hexanedioic acid (adipic acid)", "role": "reactant", "dashed": [], "note": "07 Molecules/hexanedioic acid (adipic acid)"}, {"sdf": "07 Molecules/sdf/394d61fd03.sdf", "svg": "07 Molecules/_svg/394d61fd03.svg", "name": "hexane-1,6-diamine", "role": "reactant", "dashed": [], "note": "07 Molecules/hexane-1,6-diamine"}, {"sdf": "07 Molecules/sdf/9d96753972.sdf", "svg": "07 Molecules/_svg/9d96753972.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (9d96)"}, {"sdf": "07 Molecules/sdf/11b11485e9.sdf", "svg": "07 Molecules/_svg/11b11485e9.svg", "name": "intermediate with –OH₂⁺ leaving group", "role": "intermediate", "dashed": [], "note": "07 Molecules/intermediate with –OH₂⁺ leaving group"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/39ae0a5e3d.sdf", "svg": "07 Molecules/_svg/39ae0a5e3d.svg", "name": "amide-linked dimer (both ends still reactive)", "role": "product", "dashed": [], "note": "07 Molecules/amide-linked dimer (both ends still reactive)"}]}, {"id": "ch31-nylon-6-caprolactam", "name": "Ring-opening polymerisation of caprolactam to nylon 6", "mols": [{"sdf": "07 Molecules/sdf/65c2b3cd62.sdf", "svg": "07 Molecules/_svg/65c2b3cd62.svg", "name": "6-aminohexanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/6-aminohexanoic acid"}, {"sdf": "07 Molecules/sdf/7ad6b14d8f.sdf", "svg": "07 Molecules/_svg/7ad6b14d8f.svg", "name": "caprolactam (azepan-2-one)", "role": "reactant", "dashed": [], "note": "07 Molecules/caprolactam (azepan-2-one)"}, {"sdf": "07 Molecules/sdf/9d8c5fb648.sdf", "svg": "07 Molecules/_svg/9d8c5fb648.svg", "name": "zwitterionic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic tetrahedral intermediate (9d8c)"}, {"sdf": "07 Molecules/sdf/be27f76c4c.sdf", "svg": "07 Molecules/_svg/be27f76c4c.svg", "name": "dimer with a new terminal NH₂", "role": "product", "dashed": [], "note": "07 Molecules/dimer with a new terminal NH₂"}]}, {"id": "ch31-polycarbonate-lexan", "name": "Polycarbonate (Lexan) formation by transesterification of diphenyl carbonate with bisphenol A", "mols": [{"sdf": "07 Molecules/sdf/27103eeb48.sdf", "svg": "07 Molecules/_svg/27103eeb48.svg", "name": "bisphenol A phenoxide", "role": "reactant", "dashed": [], "note": "07 Molecules/bisphenol A phenoxide"}, {"sdf": "07 Molecules/sdf/8c217182e6.sdf", "svg": "07 Molecules/_svg/8c217182e6.svg", "name": "diphenyl carbonate", "role": "reactant", "dashed": [], "note": "07 Molecules/diphenyl carbonate"}, {"sdf": "07 Molecules/sdf/06f6225055.sdf", "svg": "07 Molecules/_svg/06f6225055.svg", "name": "phenoxide ion", "role": "product", "dashed": [], "note": "07 Molecules/phenoxide ion"}, {"sdf": "07 Molecules/sdf/274c7b8f6f.sdf", "svg": "07 Molecules/_svg/274c7b8f6f.svg", "name": "aryl phenyl carbonate link (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/aryl phenyl carbonate link (truncated model)"}]}, {"id": "ch31-urethane-formation", "name": "Urethane formation: alcohol + isocyanate (polyurethane step)", "mols": [{"sdf": "07 Molecules/sdf/89b394fd02.sdf", "svg": "07 Molecules/_svg/89b394fd02.svg", "name": "ethanol (model alcohol)", "role": "reactant", "dashed": [], "note": "07 Molecules/ethanol (H₄ = pro-R hydrogen)"}, {"sdf": "07 Molecules/sdf/508744b085.sdf", "svg": "07 Molecules/_svg/508744b085.svg", "name": "methyl isocyanate (model isocyanate)", "role": "reactant", "dashed": [], "note": "07 Molecules/methyl isocyanate (model isocyanate)"}, {"sdf": "07 Molecules/sdf/ecfededa74.sdf", "svg": "07 Molecules/_svg/ecfededa74.svg", "name": "zwitterionic adduct", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic adduct (ecfe)"}, {"sdf": "07 Molecules/sdf/bee94d990a.sdf", "svg": "07 Molecules/_svg/bee94d990a.svg", "name": "ethyl N-methylcarbamate (a urethane)", "role": "product", "dashed": [], "note": "07 Molecules/ethyl N-methylcarbamate (a urethane)"}]}, {"id": "ch31-isocyanate-water-foaming", "name": "Isocyanate + water: carbamic acid and loss of CO₂ (polyurethane foaming)", "mols": [{"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/508744b085.sdf", "svg": "07 Molecules/_svg/508744b085.svg", "name": "isocyanate (methyl model)", "role": "reactant", "dashed": [], "note": "07 Molecules/methyl isocyanate (model isocyanate)"}, {"sdf": "07 Molecules/sdf/90dc6db7bb.sdf", "svg": "07 Molecules/_svg/90dc6db7bb.svg", "name": "N-methylcarbamic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-methylcarbamic acid"}, {"sdf": "07 Molecules/sdf/c7eee22c0e.sdf", "svg": "07 Molecules/_svg/c7eee22c0e.svg", "name": "carbamate zwitterion", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbamate zwitterion"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide (foams the polymer)", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "amine (methylamine model)", "role": "product", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}]}, {"id": "ch31-olefin-metathesis", "name": "Olefin metathesis (Chauvin mechanism) with a Grubbs-type ruthenium carbene", "mols": [{"sdf": "07 Molecules/sdf/d466a64d5f.sdf", "svg": "07 Molecules/_svg/d466a64d5f.svg", "name": "Grubbs-type Ru carbene (truncated, PCy₃ omitted)", "role": "catalyst", "dashed": [], "note": "07 Molecules/Grubbs-type Ru carbene (truncated, PCy₃ omitted)"}, {"sdf": "07 Molecules/sdf/dd69b3e4bf.sdf", "svg": "07 Molecules/_svg/dd69b3e4bf.svg", "name": "but-2-ene (olefin 1, R′ = CH₃)", "role": "reactant", "dashed": [], "note": "07 Molecules/but-2-ene (olefin 1, R′ = CH₃)"}, {"sdf": "07 Molecules/sdf/372b212beb.sdf", "svg": "07 Molecules/_svg/372b212beb.svg", "name": "metallacyclobutane", "role": "intermediate", "dashed": [], "note": "07 Molecules/metallacyclobutane"}, {"sdf": "07 Molecules/sdf/129bf3cdf8.sdf", "svg": "07 Molecules/_svg/129bf3cdf8.svg", "name": "[2+2] TS", "role": "transition state", "dashed": [[3, 10], [1, 12]], "note": "07 Molecules/[2+2] TS (129b)"}, {"sdf": "07 Molecules/sdf/8dd79967c7.sdf", "svg": "07 Molecules/_svg/8dd79967c7.svg", "name": "ethylidene carbene Ru=CHR′", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethylidene carbene Ru=CHR′"}, {"sdf": "07 Molecules/sdf/58e346e13e.sdf", "svg": "07 Molecules/_svg/58e346e13e.svg", "name": "1-phenylprop-1-ene", "role": "product", "dashed": [], "note": "07 Molecules/1-phenylprop-1-ene"}, {"sdf": "07 Molecules/sdf/081676c7db.sdf", "svg": "07 Molecules/_svg/081676c7db.svg", "name": "hex-3-ene (olefin 2)", "role": "reactant", "dashed": [], "note": "07 Molecules/hex-3-ene (olefin 2)"}, {"sdf": "07 Molecules/sdf/e7162c4371.sdf", "svg": "07 Molecules/_svg/e7162c4371.svg", "name": "second metallacycle", "role": "intermediate", "dashed": [], "note": "07 Molecules/second metallacycle"}, {"sdf": "07 Molecules/sdf/497b271f4f.sdf", "svg": "07 Molecules/_svg/497b271f4f.svg", "name": "pent-2-ene (metathesis product)", "role": "product", "dashed": [], "note": "07 Molecules/pent-2-ene (detected as its radical cation, m-z 70)"}, {"sdf": "07 Molecules/sdf/35963566f9.sdf", "svg": "07 Molecules/_svg/35963566f9.svg", "name": "Ru=CHR″ carbene", "role": "catalyst", "dashed": [], "note": "07 Molecules/Ru=CHR″ carbene"}]}, {"id": "ch31-romp-cyclopentene", "name": "Ring-opening metathesis polymerisation (ROMP) of cyclopentene", "mols": [{"sdf": "07 Molecules/sdf/8dd79967c7.sdf", "svg": "07 Molecules/_svg/8dd79967c7.svg", "name": "Ru carbene (truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethylidene carbene Ru=CHR′"}, {"sdf": "07 Molecules/sdf/92df7aa0bf.sdf", "svg": "07 Molecules/_svg/92df7aa0bf.svg", "name": "cyclopentene", "role": "reactant", "dashed": [], "note": "07 Molecules/cyclopentene"}, {"sdf": "07 Molecules/sdf/f22d304012.sdf", "svg": "07 Molecules/_svg/f22d304012.svg", "name": "fused metallacycle", "role": "intermediate", "dashed": [], "note": "07 Molecules/fused metallacycle"}, {"sdf": "07 Molecules/sdf/7dff4bba4a.sdf", "svg": "07 Molecules/_svg/7dff4bba4a.svg", "name": "[2+2] TS", "role": "transition state", "dashed": [[3, 5], [1, 9]], "note": "07 Molecules/[2+2] TS (7dff)"}, {"sdf": "07 Molecules/sdf/6449c4f3e6.sdf", "svg": "07 Molecules/_svg/6449c4f3e6.svg", "name": "ring-opened chain carbene", "role": "intermediate", "dashed": [], "note": "07 Molecules/ring-opened chain carbene"}, {"sdf": "07 Molecules/sdf/022af8ddfa.sdf", "svg": "07 Molecules/_svg/022af8ddfa.svg", "name": "growing polymer carbene", "role": "intermediate", "dashed": [], "note": "07 Molecules/growing polymer carbene"}]}, {"id": "ch31-admet-nonadiene", "name": "Acyclic diene metathesis (ADMET) polymerisation of nona-1,8-diene", "mols": [{"sdf": "07 Molecules/sdf/100a3ce303.sdf", "svg": "07 Molecules/_svg/100a3ce303.svg", "name": "nona-1,8-diene", "role": "reactant", "dashed": [], "note": "07 Molecules/nona-1,8-diene"}, {"sdf": "07 Molecules/sdf/288f5a0bf7.sdf", "svg": "07 Molecules/_svg/288f5a0bf7.svg", "name": "alkylidene from a monomer (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/alkylidene from a monomer (truncated)"}, {"sdf": "07 Molecules/sdf/fdf9e4d26d.sdf", "svg": "07 Molecules/_svg/fdf9e4d26d.svg", "name": "linked diene (dimer)", "role": "product", "dashed": [], "note": "07 Molecules/linked diene (dimer)"}, {"sdf": "07 Molecules/sdf/fb4c59d0af.sdf", "svg": "07 Molecules/_svg/fb4c59d0af.svg", "name": "Ru methylidene", "role": "catalyst", "dashed": [], "note": "07 Molecules/Ru methylidene"}, {"sdf": "07 Molecules/sdf/70220cb6ea.sdf", "svg": "07 Molecules/_svg/70220cb6ea.svg", "name": "chain end (truncated model)", "role": "reactant", "dashed": [], "note": "07 Molecules/oct-1-ene"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene (escapes)", "role": "product", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/1f6908532e.sdf", "svg": "07 Molecules/_svg/1f6908532e.svg", "name": "chain-end carbene", "role": "catalyst", "dashed": [], "note": "07 Molecules/chain-end carbene"}]}, {"id": "ch31-ring-closing-metathesis", "name": "Ring-closing metathesis (RCM) of N-Boc-diallylamine to N-Boc-2,5-dihydropyrrole", "mols": [{"sdf": "07 Molecules/sdf/45faa4d99e.sdf", "svg": "07 Molecules/_svg/45faa4d99e.svg", "name": "N-Boc-diallylamine (tert-butyl diallylcarbamate)", "role": "reactant", "dashed": [], "note": "07 Molecules/N-Boc-diallylamine (tert-butyl diallylcarbamate)"}, {"sdf": "07 Molecules/sdf/fb4c59d0af.sdf", "svg": "07 Molecules/_svg/fb4c59d0af.svg", "name": "Ru methylidene (truncated)", "role": "catalyst", "dashed": [], "note": "07 Molecules/Ru methylidene"}, {"sdf": "07 Molecules/sdf/67f56ffc88.sdf", "svg": "07 Molecules/_svg/67f56ffc88.svg", "name": "ethene", "role": "product", "dashed": [], "note": "07 Molecules/ethene"}, {"sdf": "07 Molecules/sdf/374774f0b9.sdf", "svg": "07 Molecules/_svg/374774f0b9.svg", "name": "Ru alkylidene of the substrate", "role": "intermediate", "dashed": [], "note": "07 Molecules/Ru alkylidene of the substrate"}, {"sdf": "07 Molecules/sdf/405946bac4.sdf", "svg": "07 Molecules/_svg/405946bac4.svg", "name": "tert-butyl 2,5-dihydro-1H-pyrrole-1-carboxylate", "role": "product", "dashed": [], "note": "07 Molecules/tert-butyl 2,5-dihydro-1H-pyrrole-1-carboxylate"}]}, {"id": "ch31-bakelite-phenol-formaldehyde", "name": "Acid-catalysed phenol–methanal condensation (Bakelite)", "mols": [{"sdf": "07 Molecules/sdf/3ef3f01968.sdf", "svg": "07 Molecules/_svg/3ef3f01968.svg", "name": "methanal (formaldehyde)", "role": "reactant", "dashed": [], "note": "07 Molecules/methanal (formaldehyde)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion (acid catalyst)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/b0794c7da8.sdf", "svg": "07 Molecules/_svg/b0794c7da8.svg", "name": "protonated methanal", "role": "intermediate", "dashed": [], "note": "07 Molecules/hydroxymethylidene oxonium ion, m-z 31"}, {"sdf": "07 Molecules/sdf/3db4fe6829.sdf", "svg": "07 Molecules/_svg/3db4fe6829.svg", "name": "phenol", "role": "reactant", "dashed": [], "note": "07 Molecules/phenol"}, {"sdf": "07 Molecules/sdf/6b7b144b90.sdf", "svg": "07 Molecules/_svg/6b7b144b90.svg", "name": "arenium (oxonium) intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium (oxonium) intermediate"}, {"sdf": "07 Molecules/sdf/696718ebf4.sdf", "svg": "07 Molecules/_svg/696718ebf4.svg", "name": "EAS TS", "role": "transition state", "dashed": [[2, 3]], "note": "07 Molecules/EAS TS"}, {"sdf": "07 Molecules/sdf/0b8baa256f.sdf", "svg": "07 Molecules/_svg/0b8baa256f.svg", "name": "2-(hydroxymethyl)phenol", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-(hydroxymethyl)phenol"}, {"sdf": "07 Molecules/sdf/e5a788f9f7.sdf", "svg": "07 Molecules/_svg/e5a788f9f7.svg", "name": "protonated hydroxymethylphenol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated hydroxymethylphenol"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/065660be4b.sdf", "svg": "07 Molecules/_svg/065660be4b.svg", "name": "bis(2-hydroxyphenyl)methane", "role": "product", "dashed": [], "note": "07 Molecules/bis(2-hydroxyphenyl)methane"}]}, {"id": "ch31-graft-copolymerisation", "name": "Graft copolymerisation: radical sites made by γ-irradiation start new branches", "mols": [{"sdf": "07 Molecules/sdf/7f59a34b69.sdf", "svg": "07 Molecules/_svg/7f59a34b69.svg", "name": "polybutadiene segment (model)", "role": "reactant", "dashed": [], "note": "07 Molecules/polybutadiene segment (model)"}, {"sdf": "07 Molecules/sdf/5437909026.sdf", "svg": "07 Molecules/_svg/5437909026.svg", "name": "allylic radical on the backbone", "role": "intermediate", "dashed": [], "note": "07 Molecules/allylic radical on the backbone"}, {"sdf": "07 Molecules/sdf/8f6ed7c002.sdf", "svg": "07 Molecules/_svg/8f6ed7c002.svg", "name": "styrene", "role": "reactant", "dashed": [], "note": "07 Molecules/styrene (phenylethene)"}, {"sdf": "07 Molecules/sdf/ccbb203074.sdf", "svg": "07 Molecules/_svg/ccbb203074.svg", "name": "growing graft (benzylic radical)", "role": "intermediate", "dashed": [], "note": "07 Molecules/growing graft (benzylic radical)"}]}, {"id": "ch31-anionic-ring-opening-epoxyethane", "name": "Anionic ring-opening polymerisation of epoxyethane (Carbowax, PEG) – Problem 31-15", "mols": [{"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/067ef6b0a4.sdf", "svg": "07 Molecules/_svg/067ef6b0a4.svg", "name": "epoxyethane (ethylene oxide)", "role": "reactant", "dashed": [], "note": "07 Molecules/oxirane (ethylene oxide)"}, {"sdf": "07 Molecules/sdf/4dc724f923.sdf", "svg": "07 Molecules/_svg/4dc724f923.svg", "name": "2-hydroxyethoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-hydroxyethoxide"}, {"sdf": "07 Molecules/sdf/10019b5eb7.sdf", "svg": "07 Molecules/_svg/10019b5eb7.svg", "name": "SN2 TS", "role": "transition state", "dashed": [[0, 1], [1, 3]], "note": "07 Molecules/SN2 TS (1001)"}, {"sdf": "07 Molecules/sdf/5ea7d4d3fc.sdf", "svg": "07 Molecules/_svg/5ea7d4d3fc.svg", "name": "chain alkoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/chain alkoxide"}]}, {"id": "ch31-polyester-hydrolysis", "name": "Base hydrolysis of a polyester link (degradable PLA/PGA)", "mols": [{"sdf": "07 Molecules/sdf/68872ba7fa.sdf", "svg": "07 Molecules/_svg/68872ba7fa.svg", "name": "poly(lactic acid) segment (truncated)", "role": "reactant", "dashed": [], "note": "07 Molecules/poly(lactic acid) segment (truncated)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/8a1fef1e9a.sdf", "svg": "07 Molecules/_svg/8a1fef1e9a.svg", "name": "carboxylic acid chain end", "role": "product", "dashed": [], "note": "07 Molecules/carboxylic acid chain end"}, {"sdf": "07 Molecules/sdf/ae6347dae3.sdf", "svg": "07 Molecules/_svg/ae6347dae3.svg", "name": "alkoxide chain end", "role": "product", "dashed": [], "note": "07 Molecules/alkoxide chain end"}]}]})
```


## Radical chain-growth polymerisation of ethene (benzoyl peroxide initiator)

<div class="mx-meta"><b>radical polymerisation</b> · benzoyl peroxide (initiator), ethene · heat (≈ 80–200 °C); high pressure (1000–3000 atm) for LDPE · §31.1</div>
<div class="mx-eq">n H₂C=CH₂ → –(CH₂–CH₂)ₙ– (low-density poly(ethene), branched)</div>

Homolysis of the weak O–O bond of benzoyl peroxide gives benzoyloxy radicals that lose CO₂ to give phenyl radicals; these add to ethene and the carbon radical adds to monomer after monomer. Chains stop when two radicals meet; intramolecular H-abstraction (back-biting) causes the branching in LDPE.

> [!why] Key points
> Radical initiation works with almost any vinyl monomer.
> LDPE (radical, high pressure) is branched, so chains pack poorly: lower density, lower Tm than Ziegler–Natta HDPE.
> Termination is by combination or disproportionation; radical chains are not 'living'.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-radical-polymerisation-ethene"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Initiation 1: homolysis of the O–O bond
> ![[mech-ch31-radical-polymerisation-ethene-s1-38c0c8bbab.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the weak O–O bond (≈ 140 kJ mol⁻¹) breaks homolytically on heating, one electron going to each oxygen, giving two benzoyloxy radicals.
>
> *3D:* [[07 Molecules/benzoyl peroxide|benzoyl peroxide]] · [[07 Molecules/benzoyloxy radical|benzoyloxy radical]] · [[07 Molecules/O–O homolysis TS|O–O homolysis TS]]
>
>
> ### Step 2: Initiation 2: loss of CO₂ gives a phenyl radical
> ![[mech-ch31-radical-polymerisation-ethene-s2-4f95d4dfd7.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the unpaired O electron pairs with one electron of the C–C bond to make the second C=O π bond; the other electron stays on the ring carbon. Very stable CO₂ is lost.
>
> *3D:* [[07 Molecules/benzoyloxy radical|benzoyloxy radical]] · [[07 Molecules/phenyl radical|phenyl radical (Ph•)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 3: Initiation 3: Ph• adds to ethene
> ![[mech-ch31-radical-polymerisation-ethene-s3-70c7dc31d4.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: one π electron pairs with the radical electron to form the new C–C σ bond; the other π electron is left on the far carbon, giving a primary carbon radical.
>
> *3D:* [[07 Molecules/phenyl radical|phenyl radical]] · [[07 Molecules/ethene|ethene]] · [[07 Molecules/growing chain radical|2-phenylethyl radical]]
>
>
> ### Step 4: Propagation: the chain radical adds to another ethene
> ![[mech-ch31-radical-polymerisation-ethene-s4-6b9f331724.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement. Each addition makes a new radical two carbons longer; repeated thousands of times this builds the chain Ph–(CH₂CH₂)ₙ–CH₂CH₂•.
>
> *3D:* [[07 Molecules/growing chain radical|chain radical]] · [[07 Molecules/ethene|ethene]] · [[07 Molecules/chain radical (short model)|lengthened chain radical]]
>
>
> ### Step 5: Chain transfer (back-biting): origin of branches in LDPE
> ![[mech-ch31-radical-polymerisation-ethene-s5-7022c22376.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the chain-end radical abstracts an H atom from the carbon five atoms back through a six-membered cyclic TS, giving a more stable secondary radical in the middle of the chain. Growth from this site gives a short (butyl) branch.
>
> *3D:* [[07 Molecules/primary chain-end radical (model)|primary chain-end radical (model)]] · [[07 Molecules/secondary mid-chain radical (model)|secondary mid-chain radical (model)]] · [[07 Molecules/1,5-H shift (6-membered TS)|1,5-H shift (6-membered TS)]]
>
>
> ### Step 6: Termination: two chain radicals combine
> ![[mech-ch31-radical-polymerisation-ethene-s6-d0844b1dab.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: one electron from each radical forms a new C–C bond, so two radicals are removed and the chain stops growing (disproportionation, H-transfer giving an alkane + alkene end, also occurs).
>
> *3D:* [[07 Molecules/chain radical (model)|chain radical (model)]] · [[07 Molecules/polymer chain (short model)|dead polymer chain (model)]]


## Cationic polymerisation of 2-methylpropene (BF₃/H₂O) to polyisobutylene

<div class="mx-meta"><b>electrophilic addition, addition (other)</b> · BF₃, trace H₂O · −80 °C · §31.1</div>
<div class="mx-eq">n (CH₃)₂C=CH₂ → –[CH₂–C(CH₃)₂]ₙ– (polyisobutylene)</div>

BF₃ and water give the strong acid H⁺[BF₃OH]⁻. Protonation of 2-methylpropene gives a tertiary carbocation, which is attacked by the π bond of the next monomer (Markovnikov each time) to regenerate a 3° cation at the chain end. Only monomers with electron-donating groups give cations stable enough.

> [!why] Key points
> Book text says 'Propene (2-methylpropylene)' – the monomer is 2-methylpropene (isobutylene).
> Low temperature (−80 °C) suppresses chain transfer and gives high molar mass.
> EDG = alkyl, aryl, –OR: they stabilise the chain-carrying carbocation. CH₂=CHCO₂CH₃ (EWG) will not polymerise cationically.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-cationic-polymerisation-isobutylene"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Catalyst formation: BF₃ accepts a lone pair from water
> ![[mech-ch31-cationic-polymerisation-isobutylene-s1-7ae322e197.svg]]
> > [!step] Electrons
> > BF₃ is a Lewis acid (empty 2p orbital). Its complex with water is a very strong Brønsted acid, written H⁺[BF₃OH]⁻.
>
> *3D:* [[07 Molecules/boron trifluoride, Lewis acid|boron trifluoride]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/BF₃·OH₂ complex (H⁺ BF₃OH⁻)|BF₃·OH₂ complex (H⁺ BF₃OH⁻)]]
>
>
> ### Step 2: Initiation: protonation of the alkene
> ![[mech-ch31-cationic-polymerisation-isobutylene-s2-26796e677e.svg]]
> > [!step] Electrons
> > The π electrons attack the acidic H; the O–H bonding pair returns to O. H adds to CH₂ (Markovnikov) so the positive charge sits on the carbon with two methyl groups: a 3° carbocation.
>
> *3D:* [[07 Molecules/2-methylpropene|2-methylpropene (isobutylene)]] · [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation (3°)]] · [[07 Molecules/BF₃OH⁻ counter-ion|BF₃OH⁻ counter-ion]] · [[07 Molecules/protonation TS (3359)|protonation TS]]
>
>
> ### Step 3: Propagation: monomer π bond attacks the carbocation
> ![[mech-ch31-cationic-polymerisation-isobutylene-s3-e4522934cf.svg]]
> > [!step] Electrons
> > The π electrons of a second monomer form a bond from its CH₂ carbon to the cationic carbon, creating a new 3° carbocation at the chain end; this repeats many times (head-to-tail).
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|chain-end 3° carbocation]] · [[07 Molecules/2-methylpropene|2-methylpropene]] · [[07 Molecules/dimeric 3° carbocation|dimeric 3° carbocation]]
>
>
> ### Step 4: Termination: loss of H⁺ (E1-like) regenerates the acid
> ![[mech-ch31-cationic-polymerisation-isobutylene-s4-f1817dd6e0.svg]]
> > [!step] Electrons
> > A base (BF₃OH⁻ or monomer) removes a proton from the carbon next to C⁺; the C–H electrons form a C=C π bond, so the chain ends in an alkene and the acid catalyst is regenerated.
>
> *3D:* [[07 Molecules/alkene-terminated chain (model)|alkene-terminated chain (model)]] · [[07 Molecules/BF₃·OH₂ complex (H⁺ BF₃OH⁻)|BF₃·OH₂ complex (H⁺ BF₃OH⁻)]]


## Anionic polymerisation of styrene with butyllithium

<div class="mx-meta"><b>addition (other), organometallic</b> · butyllithium (BuLi) · inert hydrocarbon or THF solvent, dry, O₂-free; quench with H₂O or CH₃OH · §31.1</div>
<div class="mx-eq">n PhCH=CH₂ → Bu–[CH₂–CH(Ph)]ₙ–H (polystyrene)</div>

The butyl carbanion adds to the CH₂ end of styrene to give a benzylic carbanion, stabilised by delocalisation into the ring; this attacks the next styrene and so on. With no termination step the chain ends stay active ('living') until a proton source is added.

> [!why] Key points
> Monomers for anionic polymerisation need EWGs (CN, CO₂R, Ph) to stabilise the carbanion: CH₂=CHCN > CH₂=CHPh > CH₂=CHCH₃.
> Living anionic chains are used to make block copolymers.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-anionic-polymerisation-styrene"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Initiation: butyl anion adds to styrene
> ![[mech-ch31-anionic-polymerisation-styrene-s1-d94ead9a7c.svg]]
> > [!step] Electrons
> > The C–Li bond is very polar, so the butyl group behaves as a carbanion. Its lone pair forms a bond to the CH₂ of styrene and the π electrons move onto the benzylic carbon.
>
> *3D:* [[07 Molecules/butyllithium|butyllithium]] · [[07 Molecules/styrene (phenylethene)|styrene (phenylethene)]] · [[07 Molecules/benzylic carbanion|benzylic carbanion]]
>
>
> ### Step 2: Resonance stabilisation of the benzylic carbanion (not a real step)
> ![[mech-ch31-anionic-polymerisation-styrene-s2-fc2562ab67.svg]]
> > [!step] Electrons
> > The carbanion lone pair is delocalised into the ring: the negative charge is shared between the benzylic carbon and the two ortho and the para ring carbons. This is why styrene polymerises well anionically (Problem 31-3).
>
> *3D:* [[07 Molecules/benzylic carbanion|benzylic carbanion (resonance hybrid)]]
>
>
> ### Step 3: Propagation: carbanion adds to the next styrene
> ![[mech-ch31-anionic-polymerisation-styrene-s3-ee1b0253b8.svg]]
> > [!step] Electrons
> > Head-to-tail addition always puts the new negative charge on the benzylic carbon. Repeating gives Bu–(CH₂CHPh)ₙ⁻.
>
> *3D:* [[07 Molecules/styrene (phenylethene)|styrene]] · [[07 Molecules/lengthened chain carbanion|lengthened chain carbanion]]
>
>
> ### Step 4: Termination: protonation by water (quench)
> ![[mech-ch31-anionic-polymerisation-styrene-s4-07581a8d06.svg]]
> > [!step] Electrons
> > Only when a proton source is added does the carbanion pick up H⁺ and the chain stop. Before quenching, adding a second monomer grows a block copolymer.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/propylbenzene|polymer chain end (model)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion – conjugate base]]


## Anionic polymerisation of methyl 2-cyanoacrylate (super glue)

<div class="mx-meta"><b>conjugate addition</b> · trace H₂O / OH⁻ or other weak base (e.g. on skin) · room temperature, on the surface · §31.1</div>
<div class="mx-eq">n CH₂=C(CN)CO₂CH₃ → –[CH₂–C(CN)(CO₂CH₃)]ₙ–</div>

A nucleophile adds to the β-CH₂ of the α,β-unsaturated ester (conjugate addition); the negative charge is stabilised by both CN and CO₂CH₃, so even water or traces of base can start the chain. Each enolate/carbanion adds in the same way to the next monomer.

> [!why] Key points
> Two EWGs on the same carbon make the anion very stable, so initiation needs only a weak nucleophile.
> Dermabond is the 2-ethylhexyl ester; it is used to close wounds.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-anionic-polymerisation-cyanoacrylate"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Initiation: conjugate addition of HO⁻
> ![[mech-ch31-anionic-polymerisation-cyanoacrylate-s1-84d9e5d721.svg]]
> > [!step] Electrons
> > The nucleophile attacks the electron-poor β carbon (CH₂); the C=C π electrons move towards C=O and the C=O π electrons onto O, giving a resonance-stabilised enolate (charge also on the α carbon and the nitrile N).
>
> *3D:* [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion (initiator)]] · [[07 Molecules/methyl 2-cyanoacrylate (methyl 2-cyanoprop-2-enoate)|methyl 2-cyanoacrylate (methyl 2-cyanoprop-2-enoate)]] · [[07 Molecules/stabilised enolate|stabilised enolate]] · [[07 Molecules/conjugate addition TS|conjugate addition TS]]
>
>
> ### Step 2: Propagation: the anion adds to another monomer
> ![[mech-ch31-anionic-polymerisation-cyanoacrylate-s2-f3724aa2e5.svg]]
> > [!step] Electrons
> > The enolate reacts through its α carbon: it forms a C–C bond to the CH₂ of the next monomer by another conjugate addition, regenerating a stabilised anion at the chain end. Repeats rapidly to bond the surfaces together.
>
> *3D:* [[07 Molecules/methyl 2-cyanoacrylate (methyl 2-cyanoprop-2-enoate)|methyl 2-cyanoacrylate]] · [[07 Molecules/chain-end enolate (dimer)|chain-end enolate (dimer)]]


## Ziegler–Natta polymerisation (coordination–insertion at titanium)

<div class="mx-meta"><b>organometallic, addition (other)</b> · TiCl₄, Al(CH₂CH₃)₃ · low pressure, ≈ 25–100 °C, hydrocarbon solvent · §31.2</div>
<div class="mx-eq">n CH₂=CH₂ → linear HDPE; n CH₂=CHCH₃ → isotactic/syndiotactic polypropene</div>

Triethylaluminium alkylates TiCl₄ to make an alkyltitanium species with a vacant coordination site. The alkene coordinates to Ti and then inserts into the Ti–C bond through a four-centred TS; the vacant site reappears, so insertion repeats. No free radicals or carbocations are formed, so there is no branching, and the fixed geometry at the metal controls the stereochemistry.

> [!why] Key points
> Advantages: linear chains (HDPE, 4000–7000 units, Mr 100 000–200 000) and stereochemical control (isotactic, syndiotactic or atactic polypropene).
> This coordination–insertion picture is the Cossee–Arlman mechanism.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-ziegler-natta"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Catalyst activation: an ethyl group moves from Al to Ti
> ![[mech-ch31-ziegler-natta-s1-c5d2a50edc.svg]]
> > [!step] Electrons
> > Alkyl–chloride exchange (transmetallation): the Al–C bonding pair forms a Ti–C bond while a chloride moves to aluminium. Loss of a further Cl leaves a vacant site on Ti (simplified model, ligands truncated).
>
> *3D:* [[07 Molecules/triethylaluminium|triethylaluminium]] · [[07 Molecules/titanium(IV) chloride|titanium(IV) chloride]] · [[07 Molecules/ethyltitanium species (truncated model)|ethyltitanium species (truncated model)]]
>
>
> ### Step 2: Coordination and insertion of ethene into the Ti–C bond
> ![[mech-ch31-ziegler-natta-s2-4c20573ac8.svg]]
> > [!step] Electrons
> > Ethene first binds to the vacant site through its π electrons. Then, in one concerted four-centred step, the π electrons form the new Ti–C bond while the alkyl group migrates from Ti onto the other alkene carbon. The chain is two carbons longer and the site it left is now vacant.
>
> *3D:* [[07 Molecules/ethene|ethene]] · [[07 Molecules/propyltitanium (growing chain, truncated)|propyltitanium (growing chain, truncated)]] · [[07 Molecules/chain lengthened by C₂|chain lengthened by C₂]] · [[07 Molecules/four-centred insertion TS|four-centred insertion TS]]
>
>
> ### Step 3: Next insertion: propene (stereocontrolled)
> ![[mech-ch31-ziegler-natta-s3-a02b25b857.svg]]
> > [!step] Electrons
> > Propene inserts with its CH₂ bonded to Ti and the chain joined to CH(CH₃) (1,2-insertion). The new chirality centre is created while propene is held in a fixed orientation by the catalyst's ligands, so each insertion gives the same (isotactic) or alternating (syndiotactic) configuration.
>
> *3D:* [[07 Molecules/propene|propene]] · [[07 Molecules/chain with a new CH(CH₃) unit (truncated)|chain with a new CH(CH₃) unit (truncated)]]


## Step-growth formation of nylon 6,6: amide bond from hexanedioic acid and hexane-1,6-diamine

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), condensation, polymerisation (step-growth)</b> · hexanedioic (adipic) acid, hexane-1,6-diamine · heat (≈ 280 °C, via the nylon salt); water removed · §31.4</div>
<div class="mx-eq">n HO₂C(CH₂)₄CO₂H + n H₂N(CH₂)₆NH₂ → –[CO(CH₂)₄CONH(CH₂)₆NH]ₙ– + 2n H₂O</div>

Each amide link forms independently by nucleophilic addition of an amine N to a carboxylic acid carbonyl, then elimination of water. Both monomers are difunctional, so the chain grows from both ends; high molar mass needs near-complete conversion and exact 1:1 stoichiometry.

> [!why] Key points
> Nylon 6,6: both monomers have six carbons.
> In the lab, the faster route uses the diacyl chloride (hexanedioyl dichloride) + diamine, eliminating HCl.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-nylon-66-amide-formation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Nucleophilic addition of the amine to C=O
> ![[mech-ch31-nylon-66-amide-formation-s1-1a6e107676.svg]]
> > [!step] Electrons
> > The N lone pair attacks the δ+ carbonyl carbon; the C=O π electrons move onto oxygen, giving a zwitterionic tetrahedral intermediate. (At room temperature acid + amine first form the 'nylon salt'; heating drives amide formation.)
>
> *3D:* [[07 Molecules/hexanedioic acid (adipic acid)|hexanedioic acid (adipic acid)]] · [[07 Molecules/hexane-1,6-diamine|hexane-1,6-diamine]] · [[07 Molecules/tetrahedral intermediate (9d96)|tetrahedral intermediate]]
>
>
> ### Step 2: Proton transfer: N–H to the OH group
> ![[mech-ch31-nylon-66-amide-formation-s2-eb640aefa1.svg]]
> > [!step] Electrons
> > A proton moves from N⁺ to the OH (in practice via other molecules), turning –OH into –OH₂⁺, a good leaving group.
>
> *3D:* [[07 Molecules/intermediate with –OH₂⁺ leaving group|intermediate with –OH₂⁺ leaving group]]
>
>
> ### Step 3: Elimination of water: the C=O reforms
> ![[mech-ch31-nylon-66-amide-formation-s3-e9a3c41272.svg]]
> > [!step] Electrons
> > The O⁻ lone pair reforms C=O and water is expelled: overall addition–elimination (condensation). The product still has –CO₂H and –NH₂ ends, so it reacts again at both ends.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/amide-linked dimer (both ends still reactive)|amide-linked dimer (both ends still reactive)]]


## Ring-opening polymerisation of caprolactam to nylon 6

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), polymerisation (step-growth)</b> · caprolactam (azepan-2-one), a little H₂O · heat (≈ 250 °C) · §31.4</div>
<div class="mx-eq">n caprolactam → –[NH(CH₂)₅CO]ₙ– (nylon 6)</div>

Water hydrolyses a little caprolactam to 6-aminohexanoic acid. Its NH₂ group then attacks the amide carbonyl of another caprolactam; the tetrahedral intermediate collapses by breaking the ring C–N bond, adding one –NH(CH₂)₅CO– unit and creating a new terminal NH₂ that repeats the process.

> [!why] Key points
> Nylon 6 comes from a single monomer with both functional groups (in the ring).
> Each step forms one amide bond independently – a step-growth process even though no water is lost after initiation.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-nylon-6-caprolactam"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Amine attacks the lactam carbonyl
> ![[mech-ch31-nylon-6-caprolactam-s1-5f6942378d.svg]]
> > [!step] Electrons
> > The terminal NH₂ of 6-aminohexanoic acid (formed by hydrolysis of a little caprolactam) adds to the C=O of caprolactam, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/6-aminohexanoic acid|6-aminohexanoic acid]] · [[07 Molecules/caprolactam (azepan-2-one)|caprolactam (azepan-2-one)]]
>
>
> ### Step 2: Proton transfer to the ring nitrogen
> ![[mech-ch31-nylon-6-caprolactam-s2-648da6b520.svg]]
> > [!step] Electrons
> > Protonating the ring N turns it into a good leaving group (an amine rather than an amide anion).
>
> *3D:* [[07 Molecules/zwitterionic tetrahedral intermediate (9d8c)|zwitterionic tetrahedral intermediate]]
>
>
> ### Step 3: Collapse and ring opening
> ![[mech-ch31-nylon-6-caprolactam-s3-364c87f378.svg]]
> > [!step] Electrons
> > The C=O reforms and the ring C–N bond breaks: the ring opens and the chain gains one unit with a fresh NH₂ end, ready to attack the next caprolactam. No small molecule is lost in propagation.
>
> *3D:* [[07 Molecules/dimer with a new terminal NH₂|dimer with a new terminal NH₂]]


## Polycarbonate (Lexan) formation by transesterification of diphenyl carbonate with bisphenol A

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), polymerisation (step-growth)</b> · diphenyl carbonate, bisphenol A, trace base · 300 °C, phenol distilled off · §31.4</div>
<div class="mx-eq">n (PhO)₂C=O + n HO–Ar–C(CH₃)₂–Ar–OH → –[O–Ar–C(CH₃)₂–Ar–O–CO]ₙ– + 2n PhOH</div>

A phenoxide oxygen of bisphenol A attacks the carbonate carbonyl; the tetrahedral intermediate expels phenoxide, a good leaving group. Removing phenol by distillation drives the equilibrium to the polymer.

> [!why] Key points
> A carbonate has C=O bonded to two –OR groups. The alternative industrial route uses phosgene (COCl₂) + bisphenol A, eliminating HCl.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-polycarbonate-lexan"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Phenoxide adds to the carbonate C=O
> ![[mech-ch31-polycarbonate-lexan-s1-6887ab33a8.svg]]
> > [!step] Electrons
> > Model: the bisphenol A unit is truncated to a 4-methylphenyl group. Nucleophilic addition: the ArO⁻ lone pair attacks the δ+ carbon of diphenyl carbonate, forming a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/bisphenol A phenoxide|bisphenol A phenoxide]] · [[07 Molecules/diphenyl carbonate|diphenyl carbonate]]
>
>
> ### Step 2: Elimination of phenoxide
> ![[mech-ch31-polycarbonate-lexan-s2-2a77a68311.svg]]
> > [!step] Electrons
> > The C=O reforms and PhO⁻ (resonance-stabilised, a good leaving group) is expelled. PhO⁻ deprotonates the next OH group; phenol boils off at 300 °C, driving the step-growth.
>
> *3D:* [[07 Molecules/phenoxide ion|phenoxide ion]] · [[07 Molecules/aryl phenyl carbonate link (truncated model)|aryl phenyl carbonate link (truncated model)]]


## Urethane formation: alcohol + isocyanate (polyurethane step)

<div class="mx-meta"><b>nucleophilic addition, polymerisation (step-growth)</b> · alcohol (diol), isocyanate (diisocyanate) · room temperature to warm; often an amine or tin catalyst · §31.4</div>
<div class="mx-eq">R′OH + RN=C=O → RNH–CO–OR′ (a urethane / carbamate)</div>

The alcohol oxygen adds to the electrophilic central carbon of the isocyanate; a proton is then transferred from O to N. No by-product is lost, so diol + diisocyanate gives a polyurethane by step-growth.

> [!why] Key points
> Polyurethane: HO–polymer–OH + toluene-2,4-diisocyanate. Spandex: low cross-linking; foams: polyols give 3-D cross-linking.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-urethane-formation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Alcohol O attacks the isocyanate carbon
> ![[mech-ch31-urethane-formation-s1-39ce3d8d00.svg]]
> > [!step] Electrons
> > The central C of –N=C=O is bonded to two electronegative atoms and is strongly δ+. The O lone pair forms a C–O bond and the C=O π electrons move onto oxygen.
>
> *3D:* [[07 Molecules/ethanol (H₄ = pro-R hydrogen)|ethanol (model alcohol)]] · [[07 Molecules/methyl isocyanate (model isocyanate)|methyl isocyanate (model isocyanate)]] · [[07 Molecules/zwitterionic adduct (ecfe)|zwitterionic adduct]]
>
>
> ### Step 2: Proton transfer gives the urethane
> ![[mech-ch31-urethane-formation-s2-9b0f78f3ad.svg]]
> > [!step] Electrons
> > The O⁻ reforms C=O, the C=N π electrons pick up the proton from O⁺ (in practice relayed by another alcohol molecule or catalyst). The product is a urethane (carbamate), RNH–C(=O)–OR′.
>
> *3D:* [[07 Molecules/ethyl N-methylcarbamate (a urethane)|ethyl N-methylcarbamate (a urethane)]]


## Isocyanate + water: carbamic acid and loss of CO₂ (polyurethane foaming)

<div class="mx-meta"><b>nucleophilic addition, elimination (other)</b> · H₂O · small amount of water added during polymerisation · §31.4</div>
<div class="mx-eq">RN=C=O + H₂O → RNHCO₂H (carbamic acid) → RNH₂ + CO₂(g)</div>

Water adds to the isocyanate carbon to give a carbamic acid, which spontaneously loses CO₂. The CO₂ bubbles blow the polymer into a foam (the amine formed reacts with more isocyanate to make urea links).

> [!why] Key points
> Foams for insulation use polyols (>2 OH groups) so the polymer is highly cross-linked.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-isocyanate-water-foaming"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Water adds to the isocyanate
> ![[mech-ch31-isocyanate-water-foaming-s1-5771b0f6f9.svg]]
> > [!step] Electrons
> > An O lone pair of water attacks the central carbon; the C=N π electrons move onto nitrogen, giving a zwitterion.
>
> *3D:* [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/methyl isocyanate (model isocyanate)|isocyanate (methyl model)]]
>
>
> ### Step 2: Proton transfer gives a carbamic acid
> ![[mech-ch31-isocyanate-water-foaming-s2-46b1f898c9.svg]]
> > [!step] Electrons
> > The N⁻ removes a proton from O⁺, giving the neutral carbamic acid RNH–CO₂H.
>
> *3D:* [[07 Molecules/N-methylcarbamic acid|N-methylcarbamic acid]]
>
>
> ### Step 3: Proton transfer to N (zwitterion)
> ![[mech-ch31-isocyanate-water-foaming-s3-5bd522c38e.svg]]
> > [!step] Electrons
> > The acidic O–H proton moves to nitrogen, giving an ammonium carboxylate zwitterion.
>
> *3D:* [[07 Molecules/carbamate zwitterion|carbamate zwitterion]]
>
>
> ### Step 4: Decarboxylation
> ![[mech-ch31-isocyanate-water-foaming-s4-a44c95fc92.svg]]
> > [!step] Electrons
> > The O⁻ lone pair forms a second C=O bond and the C–N bond breaks, releasing CO₂ gas (entropy-driven) and the amine.
>
> *3D:* [[07 Molecules/carbon dioxide|carbon dioxide (foams the polymer)]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|amine (methylamine model)]]


## Olefin metathesis (Chauvin mechanism) with a Grubbs-type ruthenium carbene

<div class="mx-meta"><b>organometallic, pericyclic</b> · Grubbs catalyst, Cl₂(PCy₃)₂Ru=CHPh · CH₂Cl₂, room temperature; catalytic Ru · §31.5</div>
<div class="mx-eq">R′CH=CHR′ + R″CH=CHR″ ⇌ 2 R′CH=CHR″ (alkenes exchange their ends)</div>

The metal carbene and an alkene undergo a [2+2] cycloaddition to give a four-membered metallacyclobutane, which splits the other way to give a new alkene and a new metal carbene. Repeating the ring-forming/ring-opening steps exchanges the substituents between alkenes.

> [!why] Key points
> All steps are reversible; product mixtures are driven by strain release (ROMP) or loss of ethene gas (ADMET, RCM).
> Chauvin, Grubbs and Schrock shared the 2005 Nobel Prize.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-olefin-metathesis"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Initiation 1: [2+2] cycloaddition gives a metallacycle
> ![[mech-ch31-olefin-metathesis-s1-f1fc1084f1.svg]]
> > [!step] Electrons
> > The Ru=C π bond and the C=C π bond combine in a cyclic movement: C2–C3 and Ru–C4 σ bonds form, giving a ruthenacyclobutane (phosphine ligands omitted: truncated model).
>
> *3D:* [[07 Molecules/Grubbs-type Ru carbene (truncated, PCy₃ omitted)|Grubbs-type Ru carbene (truncated, PCy₃ omitted)]] · [[07 Molecules/but-2-ene (olefin 1, R′ = CH₃)|but-2-ene (olefin 1, R′ = CH₃)]] · [[07 Molecules/metallacyclobutane|metallacyclobutane]] · [[07 Molecules/[2+2] TS (129b)|[2+2] TS]]
>
>
> ### Step 2: Initiation 2: retro-[2+2] gives a new carbene and alkene
> ![[mech-ch31-olefin-metathesis-s2-1618fe6dc0.svg]]
> > [!step] Electrons
> > The ring opens across the other pair of bonds: Ru–C2 and C3–C4 break, making the C2=C3 alkene (1-phenylpropene) and a new carbene Ru=CHR′ carrying part of olefin 1.
>
> *3D:* [[07 Molecules/ethylidene carbene Ru=CHR′|ethylidene carbene Ru=CHR′]] · [[07 Molecules/1-phenylprop-1-ene|1-phenylprop-1-ene]]
>
>
> ### Step 3: Propagation 3: new carbene + olefin 2 → metallacycle
> ![[mech-ch31-olefin-metathesis-s3-1ca60960da.svg]]
> > [!step] Electrons
> > The Ru=CHCH₃ carbene undergoes [2+2] cycloaddition with olefin 2 (hex-3-ene, R″ = CH₂CH₃).
>
> *3D:* [[07 Molecules/hex-3-ene (olefin 2)|hex-3-ene (olefin 2)]] · [[07 Molecules/second metallacycle|second metallacycle]]
>
>
> ### Step 4: Propagation 4: ring opening gives the cross product
> ![[mech-ch31-olefin-metathesis-s4-ac90d6a604.svg]]
> > [!step] Electrons
> > Retro-[2+2] releases pent-2-ene (R′CH=CHR″, the metathesis product) and Ru=CHR″, which reacts with olefin 1 to continue the cycle (steps 5, 6).
>
> *3D:* [[07 Molecules/pent-2-ene (detected as its radical cation, m-z 70)|pent-2-ene (metathesis product)]] · [[07 Molecules/Ru=CHR″ carbene|Ru=CHR″ carbene]]


## Ring-opening metathesis polymerisation (ROMP) of cyclopentene

<div class="mx-meta"><b>organometallic, pericyclic, addition (other)</b> · Ru carbene (Grubbs catalyst) · room temperature, solvent or neat · §31.5</div>
<div class="mx-eq">n cyclopentene → –[CH=CH–CH₂CH₂CH₂]ₙ– (polypentenamer)</div>

The metal carbene adds across the strained ring C=C to give a fused metallacycle; opening it the 'other way' breaks the ring and leaves a new carbene at the chain end, which repeats with the next monomer. Release of ring strain drives the polymerisation; the polymer keeps one C=C per repeat unit.

> [!why] Key points
> Norsorex = ROMP of norbornene (very strained); Vestenamer = ROMP of cyclooctene.
> The C=C bonds left in the chain can be hydrogenated or functionalised.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-romp-cyclopentene"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: [2+2]: carbene adds to the ring C=C
> ![[mech-ch31-romp-cyclopentene-s1-eff2262a03.svg]]
> > [!step] Electrons
> > Cycloaddition of Ru=CHR with the cyclopentene double bond gives a bicyclic metallacyclobutane (R = CH₃ model).
>
> *3D:* [[07 Molecules/ethylidene carbene Ru=CHR′|Ru carbene (truncated model)]] · [[07 Molecules/cyclopentene|cyclopentene]] · [[07 Molecules/fused metallacycle|fused metallacycle]] · [[07 Molecules/[2+2] TS (7dff)|[2+2] TS]]
>
>
> ### Step 2: Ring opening: the cyclopentene ring is cut
> ![[mech-ch31-romp-cyclopentene-s2-5ec1eb366d.svg]]
> > [!step] Electrons
> > Ru–C2 and the old ring bond C3–C4 break; C2=C3 and Ru=C4 form. The five-membered ring is now an open chain with a carbene at one end and R–CH=CH– at the other.
>
> *3D:* [[07 Molecules/ring-opened chain carbene|ring-opened chain carbene]]
>
>
> ### Step 3: Propagation: next cyclopentene adds
> ![[mech-ch31-romp-cyclopentene-s3-28c011bca0.svg]]
> > [!step] Electrons
> > The chain-end carbene undergoes [2+2] with another monomer.
>
> *3D:* [[07 Molecules/cyclopentene|cyclopentene]]
>
>
> ### Step 4: Ring opening extends the chain by C₅
> ![[mech-ch31-romp-cyclopentene-s4-787cb49c83.svg]]
> > [!step] Electrons
> > Each cycle adds –CH=CH–CH₂CH₂CH₂– and regenerates a chain-end Ru carbene: a chain-growth polymerisation that keeps the C=C bonds.
>
> *3D:* [[07 Molecules/growing polymer carbene|growing polymer carbene]]


## Acyclic diene metathesis (ADMET) polymerisation of nona-1,8-diene

<div class="mx-meta"><b>organometallic, polymerisation (step-growth)</b> · Ru carbene (Grubbs catalyst) · neat or concentrated, vacuum/open system so ethene escapes · §31.5</div>
<div class="mx-eq">n CH₂=CH(CH₂)₅CH=CH₂ → =[CH(CH₂)₅CH=]ₙ + n CH₂=CH₂(g)</div>

Terminal alkenes of different monomers are joined by metathesis into internal C=C bonds; each coupling releases ethene. Loss of gaseous ethene pulls the equilibria towards high-molar-mass polymer (Mr up to ≈ 80 000).

> [!why] Key points
> ADMET is step-growth: any two chain ends can couple. Ring-closing metathesis (RCM) is the intramolecular version.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-admet-nonadiene"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Chain carbene + terminal alkene of another monomer → metallacycle
> ![[mech-ch31-admet-nonadiene-s1-8f1d105c88.svg]]
> > [!step] Electrons
> > [2+2] cycloaddition oriented so that the two substituted carbons (C2, C4) become bonded and Ru bonds to the CH₂.
>
> *3D:* [[07 Molecules/nona-1,8-diene|nona-1,8-diene]] · [[07 Molecules/alkylidene from a monomer (truncated)|alkylidene from a monomer (truncated)]]
>
>
> ### Step 2: Ring opening joins two monomers
> ![[mech-ch31-admet-nonadiene-s2-30f560cd93.svg]]
> > [!step] Electrons
> > Breaking Ru–C2 and C3–C4 gives the internal alkene linking the two units, plus the methylidene Ru=CH₂.
>
> *3D:* [[07 Molecules/linked diene (dimer)|linked diene (dimer)]] · [[07 Molecules/Ru methylidene|Ru methylidene]]
>
>
> ### Step 3: Ru=CH₂ adds to a chain-end alkene
> ![[mech-ch31-admet-nonadiene-s3-5ca283940d.svg]]
> > [!step] Electrons
> > The methylidene reacts with the terminal alkene of a chain end (chain truncated to hexyl).
>
> *3D:* [[07 Molecules/oct-1-ene|chain end (truncated model)]]
>
>
> ### Step 4: Ethene is released
> ![[mech-ch31-admet-nonadiene-s4-c9520f346f.svg]]
> > [!step] Electrons
> > Retro-[2+2] gives ethene gas, which escapes, and regenerates a chain-end carbene for the next coupling.
>
> *3D:* [[07 Molecules/ethene|ethene (escapes)]] · [[07 Molecules/chain-end carbene|chain-end carbene]]


## Ring-closing metathesis (RCM) of N-Boc-diallylamine to N-Boc-2,5-dihydropyrrole

<div class="mx-meta"><b>organometallic, pericyclic</b> · Ru(II) carbene (Hoveyda–Grubbs type), 0.05 mol% · neat, room temperature; ethene escapes · §31.6</div>
<div class="mx-eq">(CH₂=CHCH₂)₂N–CO₂C(CH₃)₃ → 2,5-dihydro-1H-pyrrole (Boc) + CH₂=CH₂</div>

The Ru carbene reacts with one terminal alkene, losing ethene to give a chain carbene; this then reacts with the second alkene in the same molecule, closing the ring and regenerating Ru=CH₂.

> [!why] Key points
> RCM works for rings from 5 to about 30 atoms; loss of ethene and use of dilute conditions (to avoid ADMET) favour ring closure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-ring-closing-metathesis"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Ru=CH₂ + first alkene → metallacycle
> ![[mech-ch31-ring-closing-metathesis-s1-d714000e3e.svg]]
> > [!step] Electrons
> > [2+2] cycloaddition between the Ru methylidene and one allyl C=C.
>
> *3D:* [[07 Molecules/N-Boc-diallylamine (tert-butyl diallylcarbamate)|N-Boc-diallylamine (tert-butyl diallylcarbamate)]] · [[07 Molecules/Ru methylidene|Ru methylidene (truncated)]]
>
>
> ### Step 2: Retro-[2+2] loses ethene
> ![[mech-ch31-ring-closing-metathesis-s2-6870d275ef.svg]]
> > [!step] Electrons
> > Opening the other way releases ethene and leaves the substrate attached as a Ru alkylidene.
>
> *3D:* [[07 Molecules/ethene|ethene]]
>
>
> ### Step 3: Intramolecular [2+2] with the second alkene
> ![[mech-ch31-ring-closing-metathesis-s3-fa2d53b185.svg]]
> > [!step] Electrons
> > The carbene and the remaining C=C in the same molecule form a bicyclic metallacycle; the five-membered ring is now set up.
>
> *3D:* [[07 Molecules/Ru alkylidene of the substrate|Ru alkylidene of the substrate]]
>
>
> ### Step 4: Ring opening releases the cyclic alkene
> ![[mech-ch31-ring-closing-metathesis-s4-8cbab8bc5e.svg]]
> > [!step] Electrons
> > Ru–C4 and C5–C6 break: the ring C4=C5 alkene forms and Ru=CH₂ is regenerated. Overall one ethene is lost per ring closed.
>
> *3D:* [[07 Molecules/tert-butyl 2,5-dihydro-1H-pyrrole-1-carboxylate|tert-butyl 2,5-dihydro-1H-pyrrole-1-carboxylate]] · [[07 Molecules/Ru methylidene|Ru methylidene]]


## Acid-catalysed phenol–methanal condensation (Bakelite)

<div class="mx-meta"><b>electrophilic aromatic substitution, condensation, polymerisation (step-growth)</b> · phenol, methanal (formaldehyde), H⁺ catalyst · heat; water eliminated · §31.7</div>
<div class="mx-eq">phenol + HCHO → hydroxymethylphenol → (HOC₆H₄)₂CH₂ + H₂O → 3-D cross-linked resin</div>

Protonated methanal is attacked by the activated ortho/para positions of phenol (EAS) to give a hydroxymethylphenol. Protonation of its CH₂OH makes water a leaving group, and a second phenol ring attacks the CH₂ to form a –CH₂– bridge. Repeating at the 2-, 4- and 6-positions of every phenol gives a three-dimensional network.

> [!why] Key points
> Bakelite is a thermosetting resin: once cross-linked it cannot be melted and remoulded.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-bakelite-phenol-formaldehyde"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Protonation of methanal
> ![[mech-ch31-bakelite-phenol-formaldehyde-s1-35e21e07d4.svg]]
> > [!step] Electrons
> > Protonating the carbonyl O makes the carbon much more electrophilic.
>
> *3D:* [[07 Molecules/methanal (formaldehyde)|methanal (formaldehyde)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion (acid catalyst)]] · [[07 Molecules/hydroxymethylidene oxonium ion, m-z 31|protonated methanal]]
>
>
> ### Step 2: Electrophilic attack by the phenol ring (ortho)
> ![[mech-ch31-bakelite-phenol-formaldehyde-s2-8f9f4ab7a7.svg]]
> > [!step] Electrons
> > Pushed by an OH lone pair, the ring π electrons at the ortho carbon attack CH₂; the C=O π electrons go to oxygen. The arenium ion is extra-stabilised as an oxonium ion (–OH is strongly activating, 2,4-directing).
>
> *3D:* [[07 Molecules/phenol|phenol]] · [[07 Molecules/arenium (oxonium) intermediate|arenium (oxonium) intermediate]] · [[07 Molecules/EAS TS|EAS TS]]
>
>
> ### Step 3: Loss of H⁺ restores aromaticity
> ![[mech-ch31-bakelite-phenol-formaldehyde-s3-a800c95c69.svg]]
> > [!step] Electrons
> > Water removes the ring H; the C–H electrons re-form the aromatic π system, giving 2-(hydroxymethyl)phenol and regenerating the acid.
>
> *3D:* [[07 Molecules/2-(hydroxymethyl)phenol|2-(hydroxymethyl)phenol]]
>
>
> ### Step 4: Protonation of the CH₂OH group
> ![[mech-ch31-bakelite-phenol-formaldehyde-s4-cffd129d9e.svg]]
> > [!step] Electrons
> > –OH is converted into –OH₂⁺, so water can leave.
>
> *3D:* [[07 Molecules/protonated hydroxymethylphenol|protonated hydroxymethylphenol]]
>
>
> ### Step 5: Second phenol attacks the CH₂, water leaves
> ![[mech-ch31-bakelite-phenol-formaldehyde-s5-e6ecf0ed55.svg]]
> > [!step] Electrons
> > The ortho carbon of another phenol attacks the benzylic CH₂ and water departs (SN2-like, or via the resonance-stabilised benzylic cation/quinone methide), forming a –CH₂– bridge.
>
> *3D:* [[07 Molecules/phenol|phenol]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 6: Rearomatisation gives the methylene-bridged dimer
> ![[mech-ch31-bakelite-phenol-formaldehyde-s6-9141efdee5.svg]]
> > [!step] Electrons
> > Loss of H⁺ restores the aromatic ring. Each phenol has three activated positions (2, 4, 6), so the process continues in three dimensions to give the cross-linked network.
>
> *3D:* [[07 Molecules/bis(2-hydroxyphenyl)methane|bis(2-hydroxyphenyl)methane]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium (hydronium) ion – conjugate acid]]


## Graft copolymerisation: radical sites made by γ-irradiation start new branches

<div class="mx-meta"><b>radical polymerisation</b> · γ-radiation, second monomer (e.g. styrene) · irradiate the finished homopolymer in the presence of the second monomer · §31.3</div>
<div class="mx-eq">poly(buta-1,3-diene) + n styrene → polybutadiene backbone with polystyrene branches</div>

High-energy radiation knocks H atoms off the homopolymer at random points; the radical sites on the backbone then initiate radical chain-growth of the added monomer, so branches of the second homopolymer grow from the first chain.

> [!why] Key points
> Block copolymers are made differently: grow a living chain of A, then add excess monomer B.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-graft-copolymerisation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Homolysis of a backbone C–H bond
> ![[mech-ch31-graft-copolymerisation-s1-d676798eaf.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: γ-radiation breaks a C–H bond homolytically. An allylic C–H (next to the C=C) breaks most easily because the allylic radical is resonance-stabilised.
>
> *3D:* [[07 Molecules/polybutadiene segment (model)|polybutadiene segment (model)]] · [[07 Molecules/allylic radical on the backbone|allylic radical on the backbone]]
>
>
> ### Step 2: Backbone radical adds to styrene (branch starts)
> ![[mech-ch31-graft-copolymerisation-s2-d1c51292ce.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: the radical adds to the CH₂ of styrene, giving a stabilised benzylic radical that propagates to build a polystyrene graft.
>
> *3D:* [[07 Molecules/styrene (phenylethene)|styrene]] · [[07 Molecules/growing graft (benzylic radical)|growing graft (benzylic radical)]]


## Anionic ring-opening polymerisation of epoxyethane (Carbowax, PEG) – Problem 31-15

<div class="mx-meta"><b>SN2, addition (other)</b> · NaOH (catalytic) · warm, under pressure · §31.1</div>
<div class="mx-eq">n (CH₂)₂O → HO–(CH₂CH₂O)ₙ–H (poly(ethylene glycol))</div>

Hydroxide opens the strained epoxide ring by SN2 attack at carbon, giving an alkoxide; each alkoxide opens another epoxide in turn, so the chain grows one –CH₂CH₂O– unit at a time.

> [!why] Key points
> Chain-growth (each step adds one monomer to an active anionic end) even though the product is a polyether.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-anionic-ring-opening-epoxyethane"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Initiation: HO⁻ opens the epoxide (SN2)
> ![[mech-ch31-anionic-ring-opening-epoxyethane-s1-22470ffe9e.svg]]
> > [!step] Electrons
> > Backside attack on a ring carbon; ring strain (≈ 110 kJ mol⁻¹) makes the alkoxide a viable leaving group.
>
> *3D:* [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/oxirane (ethylene oxide)|epoxyethane (ethylene oxide)]] · [[07 Molecules/2-hydroxyethoxide|2-hydroxyethoxide]] · [[07 Molecules/SN2 TS (1001)|SN2 TS]]
>
>
> ### Step 2: Propagation: alkoxide opens another epoxide
> ![[mech-ch31-anionic-ring-opening-epoxyethane-s2-8c8cc3272c.svg]]
> > [!step] Electrons
> > The new alkoxide attacks the next epoxide in the same way; repeating gives the polyether. Protonation (water) at the end gives HO–(CH₂CH₂O)ₙ–H.
>
> *3D:* [[07 Molecules/chain alkoxide|chain alkoxide]]


## Base hydrolysis of a polyester link (degradable PLA/PGA)

<div class="mx-meta"><b>hydrolysis, nucleophilic acyl substitution (addition–elimination)</b> · OH⁻(aq) (or water/enzymes in soil and the body) · aqueous, warm · §31.7</div>
<div class="mx-eq">–O–CH(CH₃)–CO–O–CH(CH₃)–CO– + OH⁻ → –O–CH(CH₃)–CO₂⁻ + HO–CH(CH₃)–CO–</div>

Degradable polyesters (PGA, PLA, PHB) break down because their ester links undergo nucleophilic acyl substitution by water/hydroxide: addition to C=O, then loss of the alkoxide chain fragment.

> [!why] Key points
> 90:10 PGA–PLA copolymer sutures are hydrolysed and absorbed within ~90 days. Polyalkenes have no hydrolysable links and do not biodegrade.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch31-polyester-hydrolysis"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Hydroxide adds to the ester C=O
> ![[mech-ch31-polyester-hydrolysis-s1-7909b13647.svg]]
> > [!step] Electrons
> > Nucleophilic addition gives a tetrahedral alkoxide intermediate (PLA segment, chain ends truncated to CH₃).
>
> *3D:* [[07 Molecules/poly(lactic acid) segment (truncated)|poly(lactic acid) segment (truncated)]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Elimination breaks the chain
> ![[mech-ch31-polyester-hydrolysis-s2-f10198eb7a.svg]]
> > [!step] Electrons
> > C=O reforms and the alkoxide chain fragment leaves; it then takes the acid proton (irreversible step giving carboxylate + alcohol ends).
>
> *3D:* [[07 Molecules/carboxylic acid chain end|carboxylic acid chain end]] · [[07 Molecules/alkoxide chain end|alkoxide chain end]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
