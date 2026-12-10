---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 26
page: "mechanisms"
mechanisms: 19
tags: ["oc/ch26", "oc/mechanisms", "mech/acid-base", "mech/alpha-substitution", "mech/biological-enzymatic", "mech/condensation", "mech/e1", "mech/e1cb", "mech/electrophilic-aromatic-substitution", "mech/elimination-other", "mech/hydrolysis", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/rearrangement", "mech/reduction", "mech/sn2"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 26"]]})
```

> [!tabs]
> [[26 Source Notes|Source]] [[26 Simple Notes|Simple]] **Mechanisms** [[26 Flashcards|Flashcards]] [[26 Practice Questions|Questions]] [[26 Exam Paper|Paper]] [[26 Definitions|Defs]] [[26 Equations|Eqns]] [[25 Mechanisms|◀ 25]] [[27 Mechanisms|27 ▶]]

# 26 · Mechanisms

> [!lede]
> Every mechanism in chapter 26, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 26, strip: true})
```

> [!hero] 19 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (19)
> - [[#Amphiprotic behaviour of an amino acid zwitterion (alanine)|Amphiprotic behaviour of an amino acid zwitterion (alanine)]]
> - [[#Amino acid from an α-bromo acid: SN2 substitution by ammonia|Amino acid from an α-bromo acid: SN2 substitution by ammonia]]
> - [[#Amidomalonate synthesis of aspartic acid|Amidomalonate synthesis of aspartic acid]]
> - [[#Reductive amination of pyruvic acid to alanine (NH3, NaBH4)|Reductive amination of pyruvic acid to alanine (NH3, NaBH4)]]
> - [[#DCC coupling: forming a peptide bond between Boc-Ala and Gly-OCH3|DCC coupling: forming a peptide bond between Boc-Ala and Gly-OCH3]]
> - [[#Edman degradation: removal of the N-terminal residue with phenyl isothiocyanate|Edman degradation: removal of the N-terminal residue with phenyl isothiocyanate]]
> - [[#Rearrangement of the ATZ derivative to the phenylthiohydantoin (PTH)|Rearrangement of the ATZ derivative to the phenylthiohydantoin (PTH)]]
> - [[#Boc protection of an amino acid with di-tert-butyl dicarbonate|Boc protection of an amino acid with di-tert-butyl dicarbonate]]
> - [[#Removal of the Boc group with trifluoroacetic acid|Removal of the Boc group with trifluoroacetic acid]]
> - [[#Removal of the Fmoc group with piperidine (E1cB)|Removal of the Fmoc group with piperidine (E1cB)]]
> - [[#Attaching a Boc-amino acid to chloromethylated polystyrene (Merrifield resin)|Attaching a Boc-amino acid to chloromethylated polystyrene (Merrifield resin)]]
> - [[#Chloromethylation of polystyrene (Friedel–Crafts type)|Chloromethylation of polystyrene (Friedel–Crafts type)]]
> - [[#Capping a cysteine residue with iodoacetic acid (S-carboxymethylation)|Capping a cysteine residue with iodoacetic acid (S-carboxymethylation)]]
> - [[#Ninhydrin reaction of an α-amino acid (formation of Ruhemann's purple)|Ninhydrin reaction of an α-amino acid (formation of Ruhemann's purple)]]
> - [[#Citrate synthase: aldol-like addition of acetyl CoA to oxaloacetate|Citrate synthase: aldol-like addition of acetyl CoA to oxaloacetate]]
> - [[#Cyanogen bromide cleavage of a peptide at methionine|Cyanogen bromide cleavage of a peptide at methionine]]
> - [[#Amide formation from an α-keto acid and an N-alkylhydroxylamine (KAHA ligation)|Amide formation from an α-keto acid and an N-alkylhydroxylamine (KAHA ligation)]]
> - [[#Formation of the MIO cofactor from an Ala-Ser-Gly segment (histidine ammonia lyase)|Formation of the MIO cofactor from an Ala-Ser-Gly segment (histidine ammonia lyase)]]
> - [[#Reductive amination of α-ketoglutarate by lysine with NADPH (saccharopine formation)|Reductive amination of α-ketoglutarate by lysine with NADPH (saccharopine formation)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch26-amino-acid-acid-base", "name": "Amphiprotic behaviour of an amino acid zwitterion (alanine)", "mols": [{"sdf": "07 Molecules/sdf/e4bcdd7f08.sdf", "svg": "07 Molecules/_svg/e4bcdd7f08.svg", "name": "alanine zwitterion", "role": "reactant", "dashed": [], "note": "07 Molecules/alanine zwitterion (e4bc)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/713e32368e.sdf", "svg": "07 Molecules/_svg/713e32368e.svg", "name": "protonated alanine (cation)", "role": "product", "dashed": [], "note": "07 Molecules/protonated alanine (cation)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/cd0a31d70f.sdf", "svg": "07 Molecules/_svg/cd0a31d70f.svg", "name": "alaninate (anion)", "role": "product", "dashed": [], "note": "07 Molecules/alaninate (anion)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water (Brønsted–Lowry base)", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch26-ammonolysis-bromo-acid", "name": "Amino acid from an α-bromo acid: SN2 substitution by ammonia", "mols": [{"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/617f847148.sdf", "svg": "07 Molecules/_svg/617f847148.svg", "name": "2-bromopropanoic acid", "role": "reactant", "dashed": [], "note": "07 Molecules/2-bromopropanoic acid"}, {"sdf": "07 Molecules/sdf/af98021a13.sdf", "svg": "07 Molecules/_svg/af98021a13.svg", "name": "SN2 transition state H3N···C···Br", "role": "transition state", "dashed": [[0, 1], [1, 3]], "note": "07 Molecules/SN2 transition state H3N···C···Br"}, {"sdf": "07 Molecules/sdf/3c3a530c0e.sdf", "svg": "07 Molecules/_svg/3c3a530c0e.svg", "name": "protonated alanine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated alanine"}, {"sdf": "07 Molecules/sdf/e4bcdd7f08.sdf", "svg": "07 Molecules/_svg/e4bcdd7f08.svg", "name": "alanine (racemic; one enantiomer shown)", "role": "product", "dashed": [], "note": "07 Molecules/alanine zwitterion (e4bc)"}, {"sdf": "07 Molecules/sdf/df10cbaf2b.sdf", "svg": "07 Molecules/_svg/df10cbaf2b.svg", "name": "ammonium ion", "role": "product", "dashed": [], "note": "07 Molecules/ammonium ion – conjugate acid"}]}, {"id": "ch26-amidomalonate-synthesis", "name": "Amidomalonate synthesis of aspartic acid", "mols": [{"sdf": "07 Molecules/sdf/7d0d042d35.sdf", "svg": "07 Molecules/_svg/7d0d042d35.svg", "name": "diethyl acetamidomalonate", "role": "reactant", "dashed": [], "note": "07 Molecules/diethyl acetamidomalonate"}, {"sdf": "07 Molecules/sdf/845e661eb2.sdf", "svg": "07 Molecules/_svg/845e661eb2.svg", "name": "ethoxide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/ethoxide (zinc-bound in the enzyme)"}, {"sdf": "07 Molecules/sdf/ef7bb8f984.sdf", "svg": "07 Molecules/_svg/ef7bb8f984.svg", "name": "acetamidomalonate enolate", "role": "intermediate", "dashed": [], "note": "07 Molecules/acetamidomalonate enolate"}, {"sdf": "07 Molecules/sdf/680b25e0f9.sdf", "svg": "07 Molecules/_svg/680b25e0f9.svg", "name": "ethyl bromoacetate", "role": "reagent", "dashed": [], "note": "07 Molecules/ethyl bromoacetate"}, {"sdf": "07 Molecules/sdf/7ed8fc7c4b.sdf", "svg": "07 Molecules/_svg/7ed8fc7c4b.svg", "name": "SN2 transition state C···CH2···Br", "role": "transition state", "dashed": [[4, 15], [15, 16]], "note": "07 Molecules/SN2 transition state C···CH2···Br"}, {"sdf": "07 Molecules/sdf/32ddd2ab37.sdf", "svg": "07 Molecules/_svg/32ddd2ab37.svg", "name": "alkylated acetamidomalonate (triester)", "role": "intermediate", "dashed": [], "note": "07 Molecules/alkylated acetamidomalonate (triester)"}, {"sdf": "07 Molecules/sdf/18506d578e.sdf", "svg": "07 Molecules/_svg/18506d578e.svg", "name": "amino malonic acid (1,1-dicarboxylic acid)", "role": "intermediate", "dashed": [], "note": "07 Molecules/amino malonic acid (1,1-dicarboxylic acid)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/7206ad00d7.sdf", "svg": "07 Molecules/_svg/7206ad00d7.svg", "name": "enol (ene-diol) of the acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/enol (ene-diol) of the acid"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/f08f673f9f.sdf", "svg": "07 Molecules/_svg/f08f673f9f.svg", "name": "aspartic acid (racemic; protonated form in acid)", "role": "product", "dashed": [], "note": "07 Molecules/aspartic acid (racemic, protonated form in acid)"}]}, {"id": "ch26-reductive-amination-pyruvate", "name": "Reductive amination of pyruvic acid to alanine (NH3, NaBH4)", "mols": [{"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/5e8e4752c6.sdf", "svg": "07 Molecules/_svg/5e8e4752c6.svg", "name": "pyruvate", "role": "reactant", "dashed": [], "note": "07 Molecules/pyruvate"}, {"sdf": "07 Molecules/sdf/d3f30b3d9c.sdf", "svg": "07 Molecules/_svg/d3f30b3d9c.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (d3f3)"}, {"sdf": "07 Molecules/sdf/75134567c2.sdf", "svg": "07 Molecules/_svg/75134567c2.svg", "name": "carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbinolamine (7513)"}, {"sdf": "07 Molecules/sdf/488ffe1afa.sdf", "svg": "07 Molecules/_svg/488ffe1afa.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (488f)"}, {"sdf": "07 Molecules/sdf/a86bb7aeff.sdf", "svg": "07 Molecules/_svg/a86bb7aeff.svg", "name": "iminium ion of pyruvate", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion of pyruvate"}, {"sdf": "07 Molecules/sdf/a801359282.sdf", "svg": "07 Molecules/_svg/a801359282.svg", "name": "TS: C–OH2⁺ bond breaking", "role": "transition state", "dashed": [[1, 3]], "note": "07 Molecules/TS - C–OH2⁺ bond breaking (a801)"}, {"sdf": "07 Molecules/sdf/cb604580a5.sdf", "svg": "07 Molecules/_svg/cb604580a5.svg", "name": "borohydride ion", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoborate ion (from NaBH4)"}, {"sdf": "07 Molecules/sdf/7a7f3b584e.sdf", "svg": "07 Molecules/_svg/7a7f3b584e.svg", "name": "TS: hydride transfer B···H···C", "role": "transition state", "dashed": [[1, 3], [3, 4]], "note": "07 Molecules/TS - hydride transfer B···H···C"}, {"sdf": "07 Molecules/sdf/e4bcdd7f08.sdf", "svg": "07 Molecules/_svg/e4bcdd7f08.svg", "name": "alanine (racemic; one enantiomer shown)", "role": "product", "dashed": [], "note": "07 Molecules/alanine zwitterion (e4bc)"}]}, {"id": "ch26-dcc-peptide-coupling", "name": "DCC coupling: forming a peptide bond between Boc-Ala and Gly-OCH3", "mols": [{"sdf": "07 Molecules/sdf/7b87cfdfaf.sdf", "svg": "07 Molecules/_svg/7b87cfdfaf.svg", "name": "Boc-alanine", "role": "reactant", "dashed": [], "note": "07 Molecules/Boc-alanine"}, {"sdf": "07 Molecules/sdf/214c023d3f.sdf", "svg": "07 Molecules/_svg/214c023d3f.svg", "name": "DCC", "role": "reagent", "dashed": [], "note": "07 Molecules/DCC (dicyclohexylcarbodiimide)"}, {"sdf": "07 Molecules/sdf/c24e5954cd.sdf", "svg": "07 Molecules/_svg/c24e5954cd.svg", "name": "Boc-alaninate", "role": "intermediate", "dashed": [], "note": "07 Molecules/Boc-alaninate"}, {"sdf": "07 Molecules/sdf/053574064a.sdf", "svg": "07 Molecules/_svg/053574064a.svg", "name": "protonated DCC", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated DCC"}, {"sdf": "07 Molecules/sdf/4ae587d7b0.sdf", "svg": "07 Molecules/_svg/4ae587d7b0.svg", "name": "O-acylisourea (activated ester)", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-acylisourea (activated ester)"}, {"sdf": "07 Molecules/sdf/be6af4a1dc.sdf", "svg": "07 Molecules/_svg/be6af4a1dc.svg", "name": "glycine methyl ester", "role": "reagent", "dashed": [], "note": "07 Molecules/glycine methyl ester"}, {"sdf": "07 Molecules/sdf/2992fd20d1.sdf", "svg": "07 Molecules/_svg/2992fd20d1.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (2992)"}, {"sdf": "07 Molecules/sdf/4a4ef80f5c.sdf", "svg": "07 Molecules/_svg/4a4ef80f5c.svg", "name": "Boc-Ala-Gly-OCH3 (protected dipeptide)", "role": "product", "dashed": [], "note": "07 Molecules/Boc-Ala-Gly-OCH3 (protected dipeptide)"}, {"sdf": "07 Molecules/sdf/4fb046724b.sdf", "svg": "07 Molecules/_svg/4fb046724b.svg", "name": "dicyclohexylurea (DCU)", "role": "product", "dashed": [], "note": "07 Molecules/dicyclohexylurea (DCU)"}]}, {"id": "ch26-edman-degradation", "name": "Edman degradation: removal of the N-terminal residue with phenyl isothiocyanate", "mols": [{"sdf": "07 Molecules/sdf/f3fca5189b.sdf", "svg": "07 Molecules/_svg/f3fca5189b.svg", "name": "phenyl isothiocyanate (PITC)", "role": "reagent", "dashed": [], "note": "07 Molecules/phenyl isothiocyanate (PITC)"}, {"sdf": "07 Molecules/sdf/fc56bba076.sdf", "svg": "07 Molecules/_svg/fc56bba076.svg", "name": "Ala-Gly (model peptide)", "role": "reactant", "dashed": [], "note": "07 Molecules/Ala-Gly (model peptide)"}, {"sdf": "07 Molecules/sdf/e921a2ac0f.sdf", "svg": "07 Molecules/_svg/e921a2ac0f.svg", "name": "zwitterionic adduct", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic adduct (e921)"}, {"sdf": "07 Molecules/sdf/a25d69b7bb.sdf", "svg": "07 Molecules/_svg/a25d69b7bb.svg", "name": "phenylthiourea (PTC-peptide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenylthiourea (PTC-peptide)"}, {"sdf": "07 Molecules/sdf/978193f44e.sdf", "svg": "07 Molecules/_svg/978193f44e.svg", "name": "trifluoroacetic acid", "role": "catalyst", "dashed": [], "note": "07 Molecules/trifluoroacetic acid"}, {"sdf": "07 Molecules/sdf/a3717627b8.sdf", "svg": "07 Molecules/_svg/a3717627b8.svg", "name": "O-protonated phenylthiourea", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-protonated phenylthiourea"}, {"sdf": "07 Molecules/sdf/b41e79836b.sdf", "svg": "07 Molecules/_svg/b41e79836b.svg", "name": "cyclic sulfonium intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyclic sulfonium intermediate"}, {"sdf": "07 Molecules/sdf/0d28b5318a.sdf", "svg": "07 Molecules/_svg/0d28b5318a.svg", "name": "trifluoroacetate", "role": "reagent", "dashed": [], "note": "07 Molecules/trifluoroacetate"}, {"sdf": "07 Molecules/sdf/031a75013c.sdf", "svg": "07 Molecules/_svg/031a75013c.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (031a)"}, {"sdf": "07 Molecules/sdf/a1b9909954.sdf", "svg": "07 Molecules/_svg/a1b9909954.svg", "name": "N-protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated tetrahedral intermediate (a1b9)"}, {"sdf": "07 Molecules/sdf/16c166d23d.sdf", "svg": "07 Molecules/_svg/16c166d23d.svg", "name": "anilinothiazolinone (ATZ) of alanine", "role": "product", "dashed": [], "note": "07 Molecules/anilinothiazolinone (ATZ) of alanine"}, {"sdf": "07 Molecules/sdf/93fd644bd2.sdf", "svg": "07 Molecules/_svg/93fd644bd2.svg", "name": "chain-shortened peptide (glycine here)", "role": "product", "dashed": [], "note": "07 Molecules/chain-shortened peptide (glycine here)"}]}, {"id": "ch26-atz-to-pth", "name": "Rearrangement of the ATZ derivative to the phenylthiohydantoin (PTH)", "mols": [{"sdf": "07 Molecules/sdf/b4356a9adc.sdf", "svg": "07 Molecules/_svg/b4356a9adc.svg", "name": "O-protonated ATZ (alanine)", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-protonated ATZ (alanine)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/7b64cf7330.sdf", "svg": "07 Molecules/_svg/7b64cf7330.svg", "name": "tetrahedral intermediate (neutral)", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (neutral)"}, {"sdf": "07 Molecules/sdf/85a47f5034.sdf", "svg": "07 Molecules/_svg/85a47f5034.svg", "name": "PTC-alanine (O-protonated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/PTC-alanine (O-protonated)"}, {"sdf": "07 Molecules/sdf/e2b90897b1.sdf", "svg": "07 Molecules/_svg/e2b90897b1.svg", "name": "protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated tetrahedral intermediate (e2b9)"}, {"sdf": "07 Molecules/sdf/6efb020bef.sdf", "svg": "07 Molecules/_svg/6efb020bef.svg", "name": "PTH-alanine (N-phenylthiohydantoin)", "role": "product", "dashed": [], "note": "07 Molecules/PTH-alanine (N-phenylthiohydantoin)"}]}, {"id": "ch26-boc-protection", "name": "Boc protection of an amino acid with di-tert-butyl dicarbonate", "mols": [{"sdf": "07 Molecules/sdf/cd0a31d70f.sdf", "svg": "07 Molecules/_svg/cd0a31d70f.svg", "name": "alaninate (free amine form)", "role": "reactant", "dashed": [], "note": "07 Molecules/alaninate (anion)"}, {"sdf": "07 Molecules/sdf/9f986525fe.sdf", "svg": "07 Molecules/_svg/9f986525fe.svg", "name": "di-tert-butyl dicarbonate", "role": "reagent", "dashed": [], "note": "07 Molecules/di-tert-butyl dicarbonate"}, {"sdf": "07 Molecules/sdf/d8e8eb8b1c.sdf", "svg": "07 Molecules/_svg/d8e8eb8b1c.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (d8e8)"}, {"sdf": "07 Molecules/sdf/c02eab3f6a.sdf", "svg": "07 Molecules/_svg/c02eab3f6a.svg", "name": "tert-butyl carbonate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/tert-butyl carbonate ion"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/dd09b13122.sdf", "svg": "07 Molecules/_svg/dd09b13122.svg", "name": "N-protonated carbamate", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated carbamate"}, {"sdf": "07 Molecules/sdf/50d8c3e5e5.sdf", "svg": "07 Molecules/_svg/50d8c3e5e5.svg", "name": "tert-butoxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/tert-butoxide ion"}, {"sdf": "07 Molecules/sdf/de3621041d.sdf", "svg": "07 Molecules/_svg/de3621041d.svg", "name": "Boc-alaninate (Boc-Ala)", "role": "product", "dashed": [], "note": "07 Molecules/Boc-alaninate (Boc-Ala)"}, {"sdf": "07 Molecules/sdf/8ec5351bef.sdf", "svg": "07 Molecules/_svg/8ec5351bef.svg", "name": "2-methylpropan-2-ol", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropan-2-ol"}]}, {"id": "ch26-boc-deprotection", "name": "Removal of the Boc group with trifluoroacetic acid", "mols": [{"sdf": "07 Molecules/sdf/d66ad2ab53.sdf", "svg": "07 Molecules/_svg/d66ad2ab53.svg", "name": "Boc-Ala-OCH3", "role": "reactant", "dashed": [], "note": "07 Molecules/Boc-Ala-OCH3"}, {"sdf": "07 Molecules/sdf/978193f44e.sdf", "svg": "07 Molecules/_svg/978193f44e.svg", "name": "trifluoroacetic acid", "role": "reagent", "dashed": [], "note": "07 Molecules/trifluoroacetic acid"}, {"sdf": "07 Molecules/sdf/7a3ccd096e.sdf", "svg": "07 Molecules/_svg/7a3ccd096e.svg", "name": "protonated Boc group", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated Boc group"}, {"sdf": "07 Molecules/sdf/c0f2e6b5d4.sdf", "svg": "07 Molecules/_svg/c0f2e6b5d4.svg", "name": "tert-butyl cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-methylpropan-2-yl (tert-butyl) cation"}, {"sdf": "07 Molecules/sdf/692f62f45f.sdf", "svg": "07 Molecules/_svg/692f62f45f.svg", "name": "TS: O···C(CH3)3 ionisation", "role": "transition state", "dashed": [[5, 6]], "note": "07 Molecules/TS - O···C(CH3)3 ionisation"}, {"sdf": "07 Molecules/sdf/0d28b5318a.sdf", "svg": "07 Molecules/_svg/0d28b5318a.svg", "name": "trifluoroacetate", "role": "reagent", "dashed": [], "note": "07 Molecules/trifluoroacetate"}, {"sdf": "07 Molecules/sdf/62b5354df5.sdf", "svg": "07 Molecules/_svg/62b5354df5.svg", "name": "2-methylpropene", "role": "product", "dashed": [], "note": "07 Molecules/2-methylpropene"}, {"sdf": "07 Molecules/sdf/4b4f67991a.sdf", "svg": "07 Molecules/_svg/4b4f67991a.svg", "name": "carbamic acid (zwitterion form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbamic acid (zwitterion form)"}, {"sdf": "07 Molecules/sdf/6e0a91780c.sdf", "svg": "07 Molecules/_svg/6e0a91780c.svg", "name": "Ala-OCH3 (as its ammonium salt)", "role": "product", "dashed": [], "note": "07 Molecules/Ala-OCH3 (as its ammonium salt)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch26-fmoc-deprotection", "name": "Removal of the Fmoc group with piperidine (E1cB)", "mols": [{"sdf": "07 Molecules/sdf/61a994bb0c.sdf", "svg": "07 Molecules/_svg/61a994bb0c.svg", "name": "Fmoc-alanine", "role": "reactant", "dashed": [], "note": "07 Molecules/Fmoc-alanine"}, {"sdf": "07 Molecules/sdf/927a5aa07a.sdf", "svg": "07 Molecules/_svg/927a5aa07a.svg", "name": "piperidine", "role": "reagent", "dashed": [], "note": "07 Molecules/piperidine"}, {"sdf": "07 Molecules/sdf/f7528421c4.sdf", "svg": "07 Molecules/_svg/f7528421c4.svg", "name": "fluorenyl anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/fluorenyl anion"}, {"sdf": "07 Molecules/sdf/69d6f66df1.sdf", "svg": "07 Molecules/_svg/69d6f66df1.svg", "name": "dibenzofulvene", "role": "product", "dashed": [], "note": "07 Molecules/dibenzofulvene"}, {"sdf": "07 Molecules/sdf/81a26c0b53.sdf", "svg": "07 Molecules/_svg/81a26c0b53.svg", "name": "carbamate anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbamate anion"}, {"sdf": "07 Molecules/sdf/eb2b29c9b6.sdf", "svg": "07 Molecules/_svg/eb2b29c9b6.svg", "name": "piperidinium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/piperidinium ion"}, {"sdf": "07 Molecules/sdf/2741e3d4c7.sdf", "svg": "07 Molecules/_svg/2741e3d4c7.svg", "name": "carbamic acid zwitterion", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbamic acid zwitterion"}, {"sdf": "07 Molecules/sdf/0d034201dd.sdf", "svg": "07 Molecules/_svg/0d034201dd.svg", "name": "alanine (deprotected amine)", "role": "product", "dashed": [], "note": "07 Molecules/alanine (deprotected amine)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch26-merrifield-resin-attachment", "name": "Attaching a Boc-amino acid to chloromethylated polystyrene (Merrifield resin)", "mols": [{"sdf": "07 Molecules/sdf/de3621041d.sdf", "svg": "07 Molecules/_svg/de3621041d.svg", "name": "Boc-alaninate", "role": "reactant", "dashed": [], "note": "07 Molecules/Boc-alaninate (Boc-Ala)"}, {"sdf": "07 Molecules/sdf/934325d89d.sdf", "svg": "07 Molecules/_svg/934325d89d.svg", "name": "chloromethylated polystyrene unit (truncated model: 4-methylbenzyl chloride)", "role": "reagent", "dashed": [], "note": "07 Molecules/chloromethylated polystyrene unit (truncated model - 4-methylbenzyl ch"}, {"sdf": "07 Molecules/sdf/5432e8e567.sdf", "svg": "07 Molecules/_svg/5432e8e567.svg", "name": "SN2 transition state O···CH2···Cl", "role": "transition state", "dashed": [[12, 13], [13, 21]], "note": "07 Molecules/SN2 transition state O···CH2···Cl"}, {"sdf": "07 Molecules/sdf/81a2d98d65.sdf", "svg": "07 Molecules/_svg/81a2d98d65.svg", "name": "resin-bound Boc-Ala (benzyl ester; truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/resin-bound Boc-Ala (benzyl ester, truncated model)"}]}, {"id": "ch26-chloromethylation-polystyrene", "name": "Chloromethylation of polystyrene (Friedel–Crafts type)", "mols": [{"sdf": "07 Molecules/sdf/4687363873.sdf", "svg": "07 Molecules/_svg/4687363873.svg", "name": "chloromethyl methyl ether", "role": "reagent", "dashed": [], "note": "07 Molecules/chloromethyl methyl ether"}, {"sdf": "07 Molecules/sdf/18716a65b0.sdf", "svg": "07 Molecules/_svg/18716a65b0.svg", "name": "tin(IV) chloride", "role": "catalyst", "dashed": [], "note": "07 Molecules/tin(IV) chloride"}, {"sdf": "07 Molecules/sdf/cc62376df0.sdf", "svg": "07 Molecules/_svg/cc62376df0.svg", "name": "Lewis acid–ether complex", "role": "intermediate", "dashed": [], "note": "07 Molecules/Lewis acid–ether complex"}, {"sdf": "07 Molecules/sdf/59bf065f4f.sdf", "svg": "07 Molecules/_svg/59bf065f4f.svg", "name": "chloromethyl cation (electrophile)", "role": "intermediate", "dashed": [], "note": "07 Molecules/chloromethyl cation (electrophile)"}, {"sdf": "07 Molecules/sdf/d03bdfab44.sdf", "svg": "07 Molecules/_svg/d03bdfab44.svg", "name": "polystyrene repeat unit (truncated model: cumene)", "role": "reactant", "dashed": [], "note": "07 Molecules/(propan-2-yl)benzene (cumene)"}, {"sdf": "07 Molecules/sdf/e9cf69d1e6.sdf", "svg": "07 Molecules/_svg/e9cf69d1e6.svg", "name": "TS of ring attack (arenium-like)", "role": "transition state", "dashed": [[6, 7]], "note": "07 Molecules/TS of ring attack (arenium-like)"}, {"sdf": "07 Molecules/sdf/a94f3e5653.sdf", "svg": "07 Molecules/_svg/a94f3e5653.svg", "name": "arenium ion (σ-complex)", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium ion (σ-complex)"}, {"sdf": "07 Molecules/sdf/0f51cbdb89.sdf", "svg": "07 Molecules/_svg/0f51cbdb89.svg", "name": "methoxide (bound to SnCl4 in reality)", "role": "reagent", "dashed": [], "note": "07 Molecules/methoxide ion"}, {"sdf": "07 Molecules/sdf/b9140eecc9.sdf", "svg": "07 Molecules/_svg/b9140eecc9.svg", "name": "chloromethylated repeat unit (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/chloromethylated repeat unit (truncated model)"}]}, {"id": "ch26-cysteine-iodoacetate", "name": "Capping a cysteine residue with iodoacetic acid (S-carboxymethylation)", "mols": [{"sdf": "07 Molecules/sdf/e645a984c4.sdf", "svg": "07 Molecules/_svg/e645a984c4.svg", "name": "cysteine residue thiolate (truncated model)", "role": "reactant", "dashed": [], "note": "07 Molecules/cysteine residue thiolate (truncated model)"}, {"sdf": "07 Molecules/sdf/c4db03a442.sdf", "svg": "07 Molecules/_svg/c4db03a442.svg", "name": "iodoacetic acid", "role": "reagent", "dashed": [], "note": "07 Molecules/iodoacetic acid"}, {"sdf": "07 Molecules/sdf/c15749e4fe.sdf", "svg": "07 Molecules/_svg/c15749e4fe.svg", "name": "SN2 transition state S···CH2···I", "role": "transition state", "dashed": [[6, 7]], "note": "07 Molecules/SN2 transition state S···CH2···I"}, {"sdf": "07 Molecules/sdf/27f53af33c.sdf", "svg": "07 Molecules/_svg/27f53af33c.svg", "name": "S-carboxymethylcysteine residue", "role": "product", "dashed": [], "note": "07 Molecules/S-carboxymethylcysteine residue"}]}, {"id": "ch26-ninhydrin-reaction", "name": "Ninhydrin reaction of an α-amino acid (formation of Ruhemann's purple)", "mols": [{"sdf": "07 Molecules/sdf/3bf14a1c42.sdf", "svg": "07 Molecules/_svg/3bf14a1c42.svg", "name": "indane-1,2,3-trione (dehydrated ninhydrin)", "role": "reagent", "dashed": [], "note": "07 Molecules/indane-1,2,3-trione (dehydrated ninhydrin)"}, {"sdf": "07 Molecules/sdf/34dcd56a9a.sdf", "svg": "07 Molecules/_svg/34dcd56a9a.svg", "name": "alanine (amine form)", "role": "reactant", "dashed": [], "note": "07 Molecules/alanine (amine form)"}, {"sdf": "07 Molecules/sdf/46cd2c44e3.sdf", "svg": "07 Molecules/_svg/46cd2c44e3.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (46cd)"}, {"sdf": "07 Molecules/sdf/9acd95f85d.sdf", "svg": "07 Molecules/_svg/9acd95f85d.svg", "name": "iminium carboxylate", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium carboxylate"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/b01fda8564.sdf", "svg": "07 Molecules/_svg/b01fda8564.svg", "name": "azomethine ylide (carbanion stabilised as an enolate)", "role": "intermediate", "dashed": [], "note": "07 Molecules/azomethine ylide (carbanion stabilised as an enolate)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "oxonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/c9ff217804.sdf", "svg": "07 Molecules/_svg/c9ff217804.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (c9ff)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/fc4a62895c.sdf", "svg": "07 Molecules/_svg/fc4a62895c.svg", "name": "N-protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated carbinolamine (fc4a)"}, {"sdf": "07 Molecules/sdf/df269a697b.sdf", "svg": "07 Molecules/_svg/df269a697b.svg", "name": "ethanal (RCHO)", "role": "product", "dashed": [], "note": "07 Molecules/ethanal (acetaldehyde)"}, {"sdf": "07 Molecules/sdf/ac94a7fd24.sdf", "svg": "07 Molecules/_svg/ac94a7fd24.svg", "name": "2-aminoindane-1,3-dione", "role": "intermediate", "dashed": [], "note": "07 Molecules/2-aminoindane-1,3-dione"}, {"sdf": "07 Molecules/sdf/393fcdd8ae.sdf", "svg": "07 Molecules/_svg/393fcdd8ae.svg", "name": "neutral imine", "role": "intermediate", "dashed": [], "note": "07 Molecules/neutral imine"}, {"sdf": "07 Molecules/sdf/aa4406742a.sdf", "svg": "07 Molecules/_svg/aa4406742a.svg", "name": "Ruhemann's purple (anion)", "role": "product", "dashed": [], "note": "07 Molecules/Ruhemann's purple (anion)"}]}, {"id": "ch26-citrate-synthase", "name": "Citrate synthase: aldol-like addition of acetyl CoA to oxaloacetate", "mols": [{"sdf": "07 Molecules/sdf/01c09cde6f.sdf", "svg": "07 Molecules/_svg/01c09cde6f.svg", "name": "acetyl CoA (truncated model: S-methyl thioacetate)", "role": "reactant", "dashed": [], "note": "07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "Asp 375 side chain (truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/9b9a84ef42.sdf", "svg": "07 Molecules/_svg/9b9a84ef42.svg", "name": "His 274 imidazolium (truncated model)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 imidazolium (truncated model)"}, {"sdf": "07 Molecules/sdf/34a26a6e34.sdf", "svg": "07 Molecules/_svg/34a26a6e34.svg", "name": "enol of acetyl CoA (truncated)", "role": "intermediate", "dashed": [], "note": "07 Molecules/enol of acetyl CoA (truncated)"}, {"sdf": "07 Molecules/sdf/78df8227cb.sdf", "svg": "07 Molecules/_svg/78df8227cb.svg", "name": "oxaloacetate", "role": "reactant", "dashed": [], "note": "07 Molecules/oxaloacetate"}, {"sdf": "07 Molecules/sdf/151c8ce719.sdf", "svg": "07 Molecules/_svg/151c8ce719.svg", "name": "His 274 (neutral, base)", "role": "catalyst", "dashed": [], "note": "07 Molecules/His 274 (neutral, base)"}, {"sdf": "07 Molecules/sdf/7f236a5339.sdf", "svg": "07 Molecules/_svg/7f236a5339.svg", "name": "TS: C–C bond formation (truncated model)", "role": "transition state", "dashed": [[4, 5]], "note": "07 Molecules/TS - C–C bond formation (truncated model)"}, {"sdf": "07 Molecules/sdf/91ed586166.sdf", "svg": "07 Molecules/_svg/91ed586166.svg", "name": "(S)-citryl CoA (truncated model)", "role": "intermediate", "dashed": [], "note": "07 Molecules/(S)-citryl CoA (truncated model)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/4bffe8ada4.sdf", "svg": "07 Molecules/_svg/4bffe8ada4.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (4bff)"}, {"sdf": "07 Molecules/sdf/27005da97c.sdf", "svg": "07 Molecules/_svg/27005da97c.svg", "name": "citrate", "role": "product", "dashed": [], "note": "07 Molecules/citrate"}, {"sdf": "07 Molecules/sdf/ed40d3a2dd.sdf", "svg": "07 Molecules/_svg/ed40d3a2dd.svg", "name": "coenzyme A thiolate (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/coenzyme A thiolate (truncated model)"}]}, {"id": "ch26-cyanogen-bromide-cleavage", "name": "Cyanogen bromide cleavage of a peptide at methionine", "mols": [{"sdf": "07 Molecules/sdf/441c228582.sdf", "svg": "07 Molecules/_svg/441c228582.svg", "name": "methionine residue (truncated model Ac-Met-NHCH3)", "role": "reactant", "dashed": [], "note": "07 Molecules/methionine residue (truncated model Ac-Met-NHCH3)"}, {"sdf": "07 Molecules/sdf/966d9262a8.sdf", "svg": "07 Molecules/_svg/966d9262a8.svg", "name": "cyanogen bromide", "role": "reagent", "dashed": [], "note": "07 Molecules/cyanogen bromide"}, {"sdf": "07 Molecules/sdf/7035a34ba8.sdf", "svg": "07 Molecules/_svg/7035a34ba8.svg", "name": "cyanosulfonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/cyanosulfonium ion"}, {"sdf": "07 Molecules/sdf/4f0d6ae022.sdf", "svg": "07 Molecules/_svg/4f0d6ae022.svg", "name": "methyl thiocyanate", "role": "product", "dashed": [], "note": "07 Molecules/methyl thiocyanate"}, {"sdf": "07 Molecules/sdf/411bd9e953.sdf", "svg": "07 Molecules/_svg/411bd9e953.svg", "name": "intramolecular SN2 TS O···CH2···S⁺", "role": "transition state", "dashed": [[6, 7], [6, 11]], "note": "07 Molecules/intramolecular SN2 TS O···CH2···S⁺"}, {"sdf": "07 Molecules/sdf/538e69e004.sdf", "svg": "07 Molecules/_svg/538e69e004.svg", "name": "iminolactone (iminium form)", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminolactone (iminium form)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/1b778172eb.sdf", "svg": "07 Molecules/_svg/1b778172eb.svg", "name": "N-protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-protonated tetrahedral intermediate (1b77)"}, {"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "C-terminal fragment H2N–R′ (truncated: methylamine)", "role": "product", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/503c345ad8.sdf", "svg": "07 Molecules/_svg/503c345ad8.svg", "name": "protonated homoserine lactone", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated homoserine lactone"}, {"sdf": "07 Molecules/sdf/a1ac207969.sdf", "svg": "07 Molecules/_svg/a1ac207969.svg", "name": "ring-O-protonated tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ring-O-protonated tetrahedral intermediate"}, {"sdf": "07 Molecules/sdf/b0e06f789a.sdf", "svg": "07 Molecules/_svg/b0e06f789a.svg", "name": "homoserine residue (C-terminal)", "role": "product", "dashed": [], "note": "07 Molecules/homoserine residue (C-terminal)"}]}, {"id": "ch26-keto-acid-hydroxylamine-ligation", "name": "Amide formation from an α-keto acid and an N-alkylhydroxylamine (KAHA ligation)", "mols": [{"sdf": "07 Molecules/sdf/5e8e4752c6.sdf", "svg": "07 Molecules/_svg/5e8e4752c6.svg", "name": "pyruvate (model α-keto acid)", "role": "reactant", "dashed": [], "note": "07 Molecules/pyruvate"}, {"sdf": "07 Molecules/sdf/8b6e1a9fc4.sdf", "svg": "07 Molecules/_svg/8b6e1a9fc4.svg", "name": "N-methylhydroxylamine (model)", "role": "reagent", "dashed": [], "note": "07 Molecules/N-methylhydroxylamine (model)"}, {"sdf": "07 Molecules/sdf/c669716e49.sdf", "svg": "07 Molecules/_svg/c669716e49.svg", "name": "tetrahedral (hemiaminal) intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral (hemiaminal) intermediate"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}, {"sdf": "07 Molecules/sdf/69de5c5356.sdf", "svg": "07 Molecules/_svg/69de5c5356.svg", "name": "iminol (imidic acid) tautomer of the amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminol (imidic acid) tautomer of the amide"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/7b71475442.sdf", "svg": "07 Molecules/_svg/7b71475442.svg", "name": "protonated iminol", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated iminol"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/606a9ad9aa.sdf", "svg": "07 Molecules/_svg/606a9ad9aa.svg", "name": "N-methylethanamide (the new amide bond)", "role": "product", "dashed": [], "note": "07 Molecules/N-methylethanamide"}]}, {"id": "ch26-mio-formation", "name": "Formation of the MIO cofactor from an Ala-Ser-Gly segment (histidine ammonia lyase)", "mols": [{"sdf": "07 Molecules/sdf/b2b92a4490.sdf", "svg": "07 Molecules/_svg/b2b92a4490.svg", "name": "Ala-Ser-Gly segment (truncated model)", "role": "reactant", "dashed": [], "note": "07 Molecules/Ala-Ser-Gly segment (truncated model)"}, {"sdf": "07 Molecules/sdf/0fbccc5a24.sdf", "svg": "07 Molecules/_svg/0fbccc5a24.svg", "name": "protonated cyclic carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated cyclic carbinolamine (0fbc)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/f9e5719893.sdf", "svg": "07 Molecules/_svg/f9e5719893.svg", "name": "imidazolone", "role": "intermediate", "dashed": [], "note": "07 Molecules/imidazolone"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "base (model)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/ba59331cfa.sdf", "svg": "07 Molecules/_svg/ba59331cfa.svg", "name": "enolate with protonated CH2OH", "role": "intermediate", "dashed": [], "note": "07 Molecules/enolate with protonated CH2OH"}, {"sdf": "07 Molecules/sdf/b5103af83b.sdf", "svg": "07 Molecules/_svg/b5103af83b.svg", "name": "4-methylidene-5-imidazolone (MIO, truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/4-methylidene-5-imidazolone (MIO, truncated model)"}]}, {"id": "ch26-saccharopine-reductive-amination", "name": "Reductive amination of α-ketoglutarate by lysine with NADPH (saccharopine formation)", "mols": [{"sdf": "07 Molecules/sdf/1153dc4bf8.sdf", "svg": "07 Molecules/_svg/1153dc4bf8.svg", "name": "lysine (side-chain NH2 free)", "role": "reactant", "dashed": [], "note": "07 Molecules/lysine (side-chain NH2 free)"}, {"sdf": "07 Molecules/sdf/51c83b35b7.sdf", "svg": "07 Molecules/_svg/51c83b35b7.svg", "name": "α-ketoglutarate", "role": "reactant", "dashed": [], "note": "07 Molecules/α-ketoglutarate"}, {"sdf": "07 Molecules/sdf/e3a2777742.sdf", "svg": "07 Molecules/_svg/e3a2777742.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (e3a2)"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/baf7e5bed9.sdf", "svg": "07 Molecules/_svg/baf7e5bed9.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (baf7)"}, {"sdf": "07 Molecules/sdf/1132368782.sdf", "svg": "07 Molecules/_svg/1132368782.svg", "name": "TS: hydride transfer C4···H···C=N⁺ (truncated)", "role": "transition state", "dashed": [[4, 5], [5, 6]], "note": "07 Molecules/TS - hydride transfer C4···H···C=N⁺ (truncated)"}, {"sdf": "07 Molecules/sdf/14b83d648c.sdf", "svg": "07 Molecules/_svg/14b83d648c.svg", "name": "saccharopine", "role": "product", "dashed": [], "note": "07 Molecules/saccharopine"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NADP⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}]}]})
```


## Amphiprotic behaviour of an amino acid zwitterion (alanine)

<div class="mx-meta"><b>acid–base</b> · H₃O⁺ (aqueous acid), OH⁻ (aqueous base) · aqueous solution; low pH for step 1, high pH for step 2 · §26.1</div>
<div class="mx-eq">H₃N⁺CH(CH₃)CO₂H (cation, pH &lt; 2.3) ⇌ H₃N⁺CH(CH₃)CO₂⁻ (zwitterion, pI 6.01) ⇌ H₂NCH(CH₃)CO₂⁻ (anion, pH &gt; 9.7)</div>

The zwitterion is a base at its –CO₂⁻ end and an acid at its –NH₃⁺ end. In acid the carboxylate is protonated (pKa1 2.34 for alanine); in base the ammonium group loses H⁺ (pKa2 9.69).

> [!why] Key points
> pKa1 (–CO₂H) ≈ 2 and pKa2 (–NH₃⁺) ≈ 9–10 for every α-amino acid.
> At the isoelectric point (pI = ½(pKa1 + pKa2) = 6.01 for alanine) the zwitterion dominates and there is no net charge.
> The un-ionised form H₂N–CHR–CO₂H is never the main species in water.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-amino-acid-acid-base"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: In acid: the carboxylate accepts a proton
> ![[mech-ch26-amino-acid-acid-base-s1-8fa039bcc1.svg]]
> > [!step] Electrons
> > A lone pair on the carboxylate oxygen forms a bond to an H of H3O⁺; the O–H bonding pair stays on water. The amino acid becomes a cation (net charge +1) and moves to the cathode in electrophoresis.
>
> *3D:* [[07 Molecules/alanine zwitterion (e4bc)|alanine zwitterion]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/protonated alanine (cation)|protonated alanine (cation)]]
>
>
> ### Step 2: In base: the ammonium group loses a proton
> ![[mech-ch26-amino-acid-acid-base-s2-b103f8b595.svg]]
> > [!step] Electrons
> > Hydroxide removes an N–H proton; the N–H bonding pair becomes the amine lone pair. The amino acid becomes an anion (net charge −1) and moves to the anode.
>
> *3D:* [[07 Molecules/alanine zwitterion (e4bc)|alanine zwitterion]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]] · [[07 Molecules/alaninate (anion)|alaninate (anion)]] · [[07 Molecules/water (Brønsted–Lowry base)|water (Brønsted–Lowry base)]]


## Amino acid from an α-bromo acid: SN2 substitution by ammonia

<div class="mx-meta"><b>SN2, acid–base</b> · NH₃ (large excess) · concentrated aqueous NH₃; the α-bromo acid comes from the Hell–Volhard–Zelinskii reaction (Br₂, PBr₃; then H₂O) · §26.3</div>
<div class="mx-eq">CH₃CHBrCO₂H + 2 NH₃ → (±)-alanine + NH₄Br</div>

Ammonia's lone pair attacks the α carbon from the back side and bromide leaves in one concerted step; a second NH₃ removes H⁺. The α carbon is planar in the TS, so an achiral route gives racemic product.

> [!why] Key points
> Use a large excess of NH₃ so the amino acid product does not react again (overalkylation).
> The HVZ step: PBr₃ makes the acyl bromide, its enol is brominated at the α carbon, and water hydrolyses the acyl bromide back to the acid (Section 22.4).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-ammonolysis-bromo-acid"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Back-side attack of NH3 (SN2, one step)
> ![[mech-ch26-ammonolysis-bromo-acid-s1-cc96b52d46.svg]]
> > [!step] Electrons
> > The N lone pair forms the new C–N bond as the C–Br bonding pair leaves with bromide. The C=O group next door lowers the energy of the SN2 transition state, so the α carbon reacts readily even though it is secondary.
>
> *3D:* [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/2-bromopropanoic acid|2-bromopropanoic acid]] · [[07 Molecules/SN2 transition state H3N···C···Br|SN2 transition state H3N···C···Br]]
>
>
> ### Step 2: Proton transfer gives the zwitterion
> ![[mech-ch26-ammonolysis-bromo-acid-s2-648687bb9b.svg]]
> > [!step] Electrons
> > Excess ammonia removes the acidic CO2H proton. The product is racemic (±)-alanine as its zwitterion, plus ammonium bromide.
>
> *3D:* [[07 Molecules/protonated alanine|protonated alanine]] · [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/alanine zwitterion (e4bc)|alanine (racemic; one enantiomer shown)]] · [[07 Molecules/ammonium ion – conjugate acid|ammonium ion]]


## Amidomalonate synthesis of aspartic acid

<div class="mx-meta"><b>alpha substitution, SN2, hydrolysis</b> · NaOEt / EtOH, BrCH₂CO₂Et (ethyl bromoacetate), H₃O⁺, heat · 1. NaOEt in ethanol; 2. alkyl halide; 3. aqueous acid, heat (hydrolysis and decarboxylation) · §26.3</div>
<div class="mx-eq">diethyl acetamidomalonate + BrCH₂CO₂Et → (±)-aspartic acid + 2 EtOH (+ EtOH) + CH₃CO₂H + CO₂</div>

An extension of the malonic ester synthesis: the doubly activated C–H is removed by ethoxide, the stabilised carbanion (enolate) does an SN2 on a primary halide, then acid hydrolyses the esters and the amide and the resulting malonic acid loses CO₂ through a cyclic six-membered transition state.

> [!why] Key points
> Any primary RX gives R–CH(NH₃⁺)CO₂⁻; the side chain R comes from the halide (e.g. PhCH₂Br → phenylalanine, (CH₃)₂CHCH₂Br → leucine).
> The acetamido group is a protected amine: it stops N-alkylation and is removed in the hydrolysis step.
> Using HCHO instead of RX (aldol-type addition) gives serine (Problem 26-39).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-amidomalonate-synthesis"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Ethoxide removes the acidic α hydrogen
> ![[mech-ch26-amidomalonate-synthesis-s1-d6eba8f26b.svg]]
> > [!step] Electrons
> > The C–H is flanked by two ester C=O groups (pKa ≈ 13), so ethoxide removes it. The negative charge is delocalised onto both carbonyl oxygens (an enolate); it is drawn on carbon here for clarity.
>
> *3D:* [[07 Molecules/diethyl acetamidomalonate|diethyl acetamidomalonate]] · [[07 Molecules/ethoxide (zinc-bound in the enzyme)|ethoxide ion]]
>
>
> ### Step 2: SN2 alkylation with ethyl bromoacetate
> ![[mech-ch26-amidomalonate-synthesis-s2-3560ac79aa.svg]]
> > [!step] Electrons
> > The nucleophilic carbon attacks the CH2 of the primary halide from the back side, displacing bromide. Only primary (or methyl/allylic/benzylic) halides work well; tertiary ones eliminate.
>
> *3D:* [[07 Molecules/acetamidomalonate enolate|acetamidomalonate enolate]] · [[07 Molecules/ethyl bromoacetate|ethyl bromoacetate]] · [[07 Molecules/SN2 transition state C···CH2···Br|SN2 transition state C···CH2···Br]]
>
>
> ### Step 3: Acid hydrolysis of the three esters and the amide (summary)
> ![[mech-ch26-amidomalonate-synthesis-s3-98cc81194f.svg]]
> > [!step] Electrons
> > Heating with aqueous acid hydrolyses each ester (nucleophilic acyl substitution, Chapter 21) to CO2H and the acetamide to the free (protonated) amine, releasing ethanol and ethanoic acid. The product is a substituted malonic acid.
>
> *3D:* [[07 Molecules/alkylated acetamidomalonate (triester)|alkylated acetamidomalonate (triester)]] · [[07 Molecules/amino malonic acid (1,1-dicarboxylic acid)|amino malonic acid (1,1-dicarboxylic acid)]]
>
>
> ### Step 4: Decarboxylation through a cyclic six-membered transition state
> ![[mech-ch26-amidomalonate-synthesis-s4-52af88fa9e.svg]]
> > [!step] Electrons
> > Pericyclic: the carbonyl O of one CO2H takes the H of the other, that O–H pair becomes a C=O of CO2, the C–C bond breaks to form a C=C (an enol of the acid), and the C=O π pair returns to oxygen. Only 1,1-diacids (β-keto acids) can do this.
>
> *3D:* [[07 Molecules/amino malonic acid (1,1-dicarboxylic acid)|amino malonic acid]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 5: Tautomerisation of the enol gives aspartic acid
> ![[mech-ch26-amidomalonate-synthesis-s5-de9be95251.svg]]
> > [!step] Electrons
> > The enol C=C takes H⁺ at the α carbon (the O lone pair pushes), giving the protonated acid; loss of H⁺ from O then gives racemic aspartic acid. Protonation can occur on either face, so the product is (±).
>
> *3D:* [[07 Molecules/enol (ene-diol) of the acid|enol (ene-diol) of the acid]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]] · [[07 Molecules/aspartic acid (racemic, protonated form in acid)|aspartic acid (racemic; protonated form in acid)]]


## Reductive amination of pyruvic acid to alanine (NH3, NaBH4)

<div class="mx-meta"><b>nucleophilic addition, reduction</b> · NH₃, NaBH₄ · aqueous/alcoholic NH₃, NaBH₄, room temperature · §26.3</div>
<div class="mx-eq">CH₃COCO₂H + NH₃ + [H] → (±)-alanine + H₂O</div>

Ammonia adds to the ketone C=O to give a carbinolamine, which loses water to form an imine (as its protonated iminium ion); hydride from borohydride then adds to the C=N carbon. Both faces are attacked equally, so the product is racemic.

> [!why] Key points
> Biological version: glutamate dehydrogenase uses NH₄⁺ and NADPH to aminate α-ketoglutarate (compare Problem 26-62).
> Any α-keto acid R–CO–CO₂H gives R–CH(NH₃⁺)CO₂⁻.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-reductive-amination-pyruvate"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Nucleophilic addition of NH3 to the ketone
> ![[mech-ch26-reductive-amination-pyruvate-s1-46dfd6a5d6.svg]]
> > [!step] Electrons
> > The N lone pair attacks the electrophilic carbonyl carbon; the C=O π electrons move onto oxygen, giving a tetrahedral, zwitterionic intermediate.
>
> *3D:* [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/pyruvate|pyruvate]]
>
>
> ### Step 2: Proton transfer gives the carbinolamine
> ![[mech-ch26-reductive-amination-pyruvate-s2-9c72d81e83.svg]]
> > [!step] Electrons
> > H⁺ moves from N to O (via solvent), giving the neutral carbinolamine.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (d3f3)|tetrahedral intermediate]] · [[07 Molecules/carbinolamine (7513)|carbinolamine]]
>
>
> ### Step 3: Loss of water gives the iminium ion (after protonation of OH)
> ![[mech-ch26-reductive-amination-pyruvate-s3-1e5b99b141.svg]]
> > [!step] Electrons
> > Once the OH has been protonated (to –OH2⁺, a good leaving group), the N lone pair pushes it out as water, forming the C=N⁺ double bond.
>
> *3D:* [[07 Molecules/protonated carbinolamine (488f)|protonated carbinolamine]] · [[07 Molecules/iminium ion of pyruvate|iminium ion of pyruvate]] · [[07 Molecules/TS - C–OH2⁺ bond breaking (a801)|TS: C–OH2⁺ bond breaking]]
>
>
> ### Step 4: Hydride transfer from borohydride
> ![[mech-ch26-reductive-amination-pyruvate-s4-ea252cb644.svg]]
> > [!step] Electrons
> > The B–H bonding pair is delivered as hydride to the C=N carbon and the π electrons move onto N. Attack is equally likely from either face, giving (±)-alanine (as its zwitterion in water).
>
> *3D:* [[07 Molecules/iminium ion of pyruvate|iminium ion]] · [[07 Molecules/tetrahydridoborate ion (from NaBH4)|borohydride ion]] · [[07 Molecules/TS - hydride transfer B···H···C|TS: hydride transfer B···H···C]] · [[07 Molecules/alanine zwitterion (e4bc)|alanine (racemic; one enantiomer shown)]]


## DCC coupling: forming a peptide bond between Boc-Ala and Gly-OCH3

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), condensation</b> · DCC (dicyclohexylcarbodiimide) · dry CH₂Cl₂ or DMF, room temperature; N-protected acid + O-protected amine · §26.7</div>
<div class="mx-eq">Boc-Ala-OH + H₂N-Gly-OCH₃ + DCC → Boc-Ala-Gly-OCH₃ + dicyclohexylurea (DCU)</div>

DCC turns the poor –OH leaving group of the acid into a very good one: the carboxylate adds to the carbodiimide to give an O-acylisourea (an activated ester). The amine then attacks this acyl carbon (addition–elimination) and the stable urea DCU leaves.

> [!why] Key points
> Protecting groups are essential: without them Ala and Gly would give a random mixture (Ala-Gly, Gly-Ala, Ala-Ala, Gly-Gly, longer chains).
> EDC is a water-soluble carbodiimide that works the same way; its urea is removed by washing with water.
> Over-activation can racemise the α carbon, so additives (e.g. HOBt) are used in practice.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-dcc-peptide-coupling"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Proton transfer from the acid to DCC
> ![[mech-ch26-dcc-peptide-coupling-s1-bc6b39e238.svg]]
> > [!step] Electrons
> > The basic carbodiimide nitrogen takes the acidic proton, giving a carboxylate ion and a protonated (strongly electrophilic) carbodiimide.
>
> *3D:* [[07 Molecules/Boc-alanine|Boc-alanine]] · [[07 Molecules/DCC (dicyclohexylcarbodiimide)|DCC]]
>
>
> ### Step 2: Carboxylate adds to the carbodiimide carbon
> ![[mech-ch26-dcc-peptide-coupling-s2-336ddf094a.svg]]
> > [!step] Electrons
> > The carboxylate O attacks the central C; a C=N π pair moves onto N. After proton shuffling this gives the O-acylisourea, R–CO–O–C(=NCy)NHCy, an activated acid derivative.
>
> *3D:* [[07 Molecules/Boc-alaninate|Boc-alaninate]] · [[07 Molecules/protonated DCC|protonated DCC]]
>
>
> ### Step 3: Amine adds to the acyl carbon of the O-acylisourea
> ![[mech-ch26-dcc-peptide-coupling-s3-8ddf3570d6.svg]]
> > [!step] Electrons
> > The free NH2 of glycine methyl ester attacks the activated C=O; the π electrons move onto O giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/O-acylisourea (activated ester)|O-acylisourea (activated ester)]] · [[07 Molecules/glycine methyl ester|glycine methyl ester]]
>
>
> ### Step 4: Collapse of the tetrahedral intermediate expels dicyclohexylurea
> ![[mech-ch26-dcc-peptide-coupling-s4-3df98138eb.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the C–O bond to the isourea breaks: the leaving group becomes dicyclohexylurea (C=O formation makes it very stable). Proton transfer from N⁺ to the urea anion gives the neutral dipeptide Boc-Ala-Gly-OCH3 and DCU, which precipitates.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (2992)|tetrahedral intermediate]] · [[07 Molecules/Boc-Ala-Gly-OCH3 (protected dipeptide)|Boc-Ala-Gly-OCH3 (protected dipeptide)]] · [[07 Molecules/dicyclohexylurea (DCU)|dicyclohexylurea (DCU)]]


## Edman degradation: removal of the N-terminal residue with phenyl isothiocyanate

<div class="mx-meta"><b>nucleophilic addition, nucleophilic acyl substitution (addition–elimination)</b> · PhN=C=S (PITC), CF₃CO₂H (anhydrous) · 1. PITC, mildly basic (pH ≈ 9); 2. anhydrous CF₃CO₂H; 3. aqueous acid (ATZ → PTH) · §26.6</div>
<div class="mx-eq">Ala-Gly + PhNCS → ATZ derivative of Ala + Gly (chain shortened by one residue); ATZ → PTH-Ala in aqueous acid</div>

The N-terminal NH₂ adds to the C=N of PITC to give a phenylthiourea. In anhydrous acid the thiourea sulfur attacks the neighbouring (protonated) amide carbonyl, forming a five-membered ring; collapse of this tetrahedral intermediate cuts the first peptide bond, releasing an anilinothiazolinone (ATZ) and the shortened peptide. Only the first residue is removed because only it has an amide C=O five atoms from the thiourea S.

> [!why] Key points
> The cycle is repeated on the shortened chain; automated sequencers manage ~50 cycles from 1–5 pmol of peptide.
> The ATZ is unstable; aqueous acid rearranges it to the isomeric phenylthiohydantoin (PTH), identified by HPLC retention time.
> A peptide whose N terminus is acylated or cyclic (no free NH₂) does not react with PITC.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-edman-degradation"})
```

> [!steps]- Curly arrows · 7 steps
> ### Step 1: N-terminal amine adds to the isothiocyanate carbon
> ![[mech-ch26-edman-degradation-s1-000b2e3f3f.svg]]
> > [!step] Electrons
> > Nucleophilic addition: the amine lone pair attacks the central, electrophilic carbon of PhN=C=S; a C=N π pair moves onto nitrogen.
>
> *3D:* [[07 Molecules/phenyl isothiocyanate (PITC)|phenyl isothiocyanate (PITC)]] · [[07 Molecules/Ala-Gly (model peptide)|Ala-Gly (model peptide)]]
>
>
> ### Step 2: Proton transfer gives the phenylthiourea
> ![[mech-ch26-edman-degradation-s2-6252da299c.svg]]
> > [!step] Electrons
> > H⁺ moves from the ammonium N to the anionic N, giving the neutral N-phenylthiourea (phenylthiocarbamoyl, PTC) peptide.
>
> *3D:* [[07 Molecules/zwitterionic adduct (e921)|zwitterionic adduct]] · [[07 Molecules/phenylthiourea (PTC-peptide)|phenylthiourea (PTC-peptide)]]
>
>
> ### Step 3: Trifluoroacetic acid protonates the first amide carbonyl
> ![[mech-ch26-edman-degradation-s3-3bbd501b7e.svg]]
> > [!step] Electrons
> > Protonation makes the amide carbonyl carbon much more electrophilic (the CF3CO2H is anhydrous, so the other amide bonds are not hydrolysed).
>
> *3D:* [[07 Molecules/phenylthiourea (PTC-peptide)|phenylthiourea]] · [[07 Molecules/trifluoroacetic acid|trifluoroacetic acid]]
>
>
> ### Step 4: Thiourea sulfur attacks the carbonyl carbon (5-membered ring)
> ![[mech-ch26-edman-degradation-s4-502498bb8f.svg]]
> > [!step] Electrons
> > A sulfur lone pair (the most nucleophilic atom of the thiourea) adds to the activated C=O; the π electrons go to oxygen. The ring formed (S, C, N, Cα, C) is five-membered – only possible for the N-terminal residue.
>
> *3D:* [[07 Molecules/O-protonated phenylthiourea|O-protonated phenylthiourea]]
>
>
> ### Step 5: Loss of H⁺ from the anilino nitrogen
> ![[mech-ch26-edman-degradation-s5-512a2dad1b.svg]]
> > [!step] Electrons
> > Trifluoroacetate removes the N–H proton; the electrons form an exocyclic C=N and the C=S⁺ π pair returns to sulfur, giving a neutral tetrahedral intermediate.
>
> *3D:* [[07 Molecules/cyclic sulfonium intermediate|cyclic sulfonium intermediate]] · [[07 Molecules/trifluoroacetate|trifluoroacetate]]
>
>
> ### Step 6: Protonation of the departing peptide nitrogen
> ![[mech-ch26-edman-degradation-s6-a9a7ff2b8d.svg]]
> > [!step] Electrons
> > The amide N of the next residue is protonated, so it can leave as a neutral amine (not as the very basic amide anion).
>
> *3D:* [[07 Molecules/tetrahedral intermediate (031a)|tetrahedral intermediate]] · [[07 Molecules/trifluoroacetic acid|trifluoroacetic acid]]
>
>
> ### Step 7: Collapse of the tetrahedral intermediate releases the ATZ and the shortened peptide
> ![[mech-ch26-edman-degradation-s7-ba06c8ea25.svg]]
> > [!step] Electrons
> > As trifluoroacetate removes the O–H proton, the O–H electrons form the C=O π bond and the C–N bond breaks: the chain-shortened peptide (here glycine) leaves. The other product is the anilinothiazolinone (ATZ) of alanine, which is extracted and converted into the PTH (see ch26-atz-to-pth).
>
> *3D:* [[07 Molecules/N-protonated tetrahedral intermediate (a1b9)|N-protonated tetrahedral intermediate]] · [[07 Molecules/trifluoroacetate|trifluoroacetate]] · [[07 Molecules/anilinothiazolinone (ATZ) of alanine|anilinothiazolinone (ATZ) of alanine]] · [[07 Molecules/chain-shortened peptide (glycine here)|chain-shortened peptide (glycine here)]]


## Rearrangement of the ATZ derivative to the phenylthiohydantoin (PTH)

<div class="mx-meta"><b>hydrolysis, nucleophilic acyl substitution (addition–elimination), rearrangement</b> · H₃O⁺ (aqueous acid) · aqueous acid (e.g. 25% CF₃CO₂H in water), warm · §26.6</div>
<div class="mx-eq">anilinothiazolinone (ATZ) → N-phenylthiohydantoin (PTH), via the phenylthiocarbamoyl (PTC) amino acid</div>

Water opens the thiolactone (a thioester) by nucleophilic acyl substitution to give the PTC amino acid; the anilino N–H then attacks the protonated carboxylic acid (a second acyl substitution) and water is lost, closing the more stable five-membered thiohydantoin ring.

> [!why] Key points
> Net result: an isomerisation ATZ → PTH. The thiohydantoin (an amide/thiourea ring) is more stable than the thiolactone (a thioester).
> The stereocentre may partly racemise, but only the side chain R matters for identification.
> This is the answer to Problem 26-59.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-atz-to-pth"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Water adds to the acid-activated thiolactone C=O
> ![[mech-ch26-atz-to-pth-s1-94c3b245af.svg]]
> > [!step] Electrons
> > After protonation of the C=O, a water lone pair attacks the carbonyl carbon; the π electrons go to oxygen, giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/O-protonated ATZ (alanine)|O-protonated ATZ (alanine)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 2: Ring opening: the C–S bond breaks (after proton transfer)
> ![[mech-ch26-atz-to-pth-s2-71e032acf0.svg]]
> > [!step] Electrons
> > Water removes an O–H proton; the electrons re-form C=O and the C–S bond breaks with sulfur as the leaving group (thioester hydrolysis). The result is the phenylthiocarbamoyl (PTC) amino acid, PhNH–C(=S)–NH–CHR–CO2H, after tautomerisation of the isothiourea.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (neutral)|tetrahedral intermediate (neutral)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: The anilino N attacks the protonated carboxylic acid
> ![[mech-ch26-atz-to-pth-s3-a8ad1048ad.svg]]
> > [!step] Electrons
> > In the PTC amino acid the PhNH nitrogen is five atoms from the protonated CO2H carbon; it adds to it, closing a five-membered ring (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/PTC-alanine (O-protonated)|PTC-alanine (O-protonated)]]
>
>
> ### Step 4: Loss of water gives the PTH (after proton transfer)
> ![[mech-ch26-atz-to-pth-s4-012e8eb27e.svg]]
> > [!step] Electrons
> > With one OH protonated (–OH2⁺), water removes the other O–H proton as the C=O re-forms and H2O leaves. The product is the N-phenylthiohydantoin of alanine (PTH-Ala), identified by chromatography.
>
> *3D:* [[07 Molecules/protonated tetrahedral intermediate (e2b9)|protonated tetrahedral intermediate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/PTH-alanine (N-phenylthiohydantoin)|PTH-alanine (N-phenylthiohydantoin)]]


## Boc protection of an amino acid with di-tert-butyl dicarbonate

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · (t-BuOCO)₂O (di-tert-butyl dicarbonate, Boc₂O), (CH₃CH₂)₃N · triethylamine (base), aqueous dioxane or CH₂Cl₂, room temperature · §26.7</div>
<div class="mx-eq">alanine + Boc₂O → Boc-Ala + CO₂ + (CH₃)₃COH</div>

The free amino group (released from –NH₃⁺ by Et₃N) attacks one C=O of the anhydride-like dicarbonate. The tetrahedral intermediate expels tert-butyl carbonate, which falls apart to CO₂ and tert-butoxide; the alkoxide picks up the N–H proton. The amine becomes a carbamate, which is no longer nucleophilic.

> [!why] Key points
> This is the answer to Problem 26-16.
> Fmoc protection works the same way with Fmoc-Cl: the amine attacks the acyl chloride C=O and Cl⁻ leaves.
> The carbamate N lone pair is delocalised onto the C=O, so the protected N is not nucleophilic in the coupling step.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-boc-protection"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Amine attacks a carbonyl carbon of Boc2O
> ![[mech-ch26-boc-protection-s1-2533259136.svg]]
> > [!step] Electrons
> > The N lone pair adds to the electrophilic carbonyl carbon; the C=O π electrons go onto oxygen (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/alaninate (anion)|alaninate (free amine form)]] · [[07 Molecules/di-tert-butyl dicarbonate|di-tert-butyl dicarbonate]]
>
>
> ### Step 2: Tetrahedral intermediate expels tert-butyl carbonate
> ![[mech-ch26-boc-protection-s2-783f3f80fa.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the best leaving group, the resonance-stabilised tert-butyl carbonate ion, departs.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (d8e8)|tetrahedral intermediate]]
>
>
> ### Step 3: tert-Butyl carbonate loses CO2
> ![[mech-ch26-boc-protection-s3-f4a226fa7a.svg]]
> > [!step] Electrons
> > The carbonate monoester anion fragments: the O⁻ lone pair forms a second C=O and the C–O(t-Bu) bond breaks, releasing CO2 gas (entropy-driven, irreversible) and tert-butoxide.
>
> *3D:* [[07 Molecules/tert-butyl carbonate ion|tert-butyl carbonate ion]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 4: tert-Butoxide removes the N–H proton
> ![[mech-ch26-boc-protection-s4-011a426514.svg]]
> > [!step] Electrons
> > Proton transfer gives the neutral carbamate N (Boc-Ala, as its carboxylate; acidification gives Boc-Ala-OH) and tert-butanol (2-methylpropan-2-ol).
>
> *3D:* [[07 Molecules/N-protonated carbamate|N-protonated carbamate]] · [[07 Molecules/tert-butoxide ion|tert-butoxide]] · [[07 Molecules/Boc-alaninate (Boc-Ala)|Boc-alaninate (Boc-Ala)]] · [[07 Molecules/2-methylpropan-2-ol|2-methylpropan-2-ol]]


## Removal of the Boc group with trifluoroacetic acid

<div class="mx-meta"><b>acid–base, E1, elimination (other)</b> · CF₃CO₂H · neat or 50% CF₃CO₂H in CH₂Cl₂, room temperature, a few minutes · §26.7</div>
<div class="mx-eq">Boc-NH-peptide + CF₃CO₂H → H₃N⁺-peptide + CO₂ + (CH₃)₂C=CH₂</div>

Protonation of the carbamate C=O lets the tert-butyl–O bond ionise to the stable tertiary carbocation (SN1/E1-like); the carbamic acid left behind loses CO₂, and the tert-butyl cation loses H⁺ to give 2-methylpropene. Peptide (amide) and ester bonds survive these mild, anhydrous conditions.

> [!why] Key points
> Boc is acid-labile; Fmoc is base-labile; benzyl esters are removed by H₂/Pd; methyl esters by NaOH(aq). Choosing groups that come off under different conditions ('orthogonal protection') lets one end be freed without disturbing the other.
> In Merrifield synthesis the final cleavage from the resin uses anhydrous HF, which also removes the last Boc group.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-boc-deprotection"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Protonation of the carbamate carbonyl
> ![[mech-ch26-boc-deprotection-s1-6f536155b6.svg]]
> > [!step] Electrons
> > The carbonyl O (the most basic site, because the cation is delocalised over N, C and both O) takes H⁺ from TFA.
>
> *3D:* [[07 Molecules/Boc-Ala-OCH3|Boc-Ala-OCH3]] · [[07 Molecules/trifluoroacetic acid|trifluoroacetic acid]]
>
>
> ### Step 2: Heterolysis gives the tert-butyl cation
> ![[mech-ch26-boc-deprotection-s2-6f50664720.svg]]
> > [!step] Electrons
> > The O–C(CH3)3 bond breaks heterolytically; the electrons stay on O, giving a neutral carbamic acid and the stable tertiary carbocation (rate-determining, like SN1/E1).
>
> *3D:* [[07 Molecules/protonated Boc group|protonated Boc group]] · [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/TS - O···C(CH3)3 ionisation|TS: O···C(CH3)3 ionisation]]
>
>
> ### Step 3: The tert-butyl cation loses H⁺ (E1) to give 2-methylpropene
> ![[mech-ch26-boc-deprotection-s3-a9576b1024.svg]]
> > [!step] Electrons
> > Trifluoroacetate removes a C–H proton next to the cationic carbon; the C–H bonding pair forms the C=C. (Some cation is also trapped as tert-butyl trifluoroacetate.)
>
> *3D:* [[07 Molecules/2-methylpropan-2-yl (tert-butyl) cation|tert-butyl cation]] · [[07 Molecules/trifluoroacetate|trifluoroacetate]] · [[07 Molecules/2-methylpropene|2-methylpropene]]
>
>
> ### Step 4: The carbamic acid decarboxylates (after proton transfer to N)
> ![[mech-ch26-boc-deprotection-s4-6491d084e5.svg]]
> > [!step] Electrons
> > Carbamic acids are unstable: in the zwitterionic form the O⁻ lone pair forms a second C=O and the C–N bond breaks, releasing CO2 and the free amine (protonated by the excess TFA as the ammonium trifluoroacetate salt).
>
> *3D:* [[07 Molecules/carbamic acid (zwitterion form)|carbamic acid (zwitterion form)]] · [[07 Molecules/Ala-OCH3 (as its ammonium salt)|Ala-OCH3 (as its ammonium salt)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Removal of the Fmoc group with piperidine (E1cB)

<div class="mx-meta"><b>E1cB, acid–base</b> · piperidine (20% in DMF) · 20% piperidine in dimethylformamide, room temperature · §26.7</div>
<div class="mx-eq">Fmoc-NH-CHR-CO-resin + piperidine → dibenzofulvene + CO₂ + H2N-CHR-CO-resin</div>

The C9–H of the fluorene ring is unusually acidic (pKa ≈ 23) because its conjugate base is an aromatic cyclopentadienyl-type anion. Piperidine removes it, and the carbanion then expels the carbamate leaving group (E1cB), giving dibenzofulvene. The carbamate loses CO₂ to free the amine.

> [!why] Key points
> Excess piperidine also adds to the dibenzofulvene C=CH₂ (conjugate addition), which stops it reacting with the freed amine.
> Fmoc is stable to acid, so acid-labile side-chain protecting groups and the Wang-resin ester survive Fmoc removal.
> This is the answer to Problem 26-26.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-fmoc-deprotection"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Piperidine removes the acidic fluorenyl C9–H
> ![[mech-ch26-fmoc-deprotection-s1-3059696af3.svg]]
> > [!step] Electrons
> > The amine base takes the C9 proton; the C–H bonding pair stays on carbon. The anion is aromatic (14 π electrons over the fluorenyl system; the central five-membered ring is a cyclopentadienyl anion), which makes this proton acidic enough for an amine base.
>
> *3D:* [[07 Molecules/Fmoc-alanine|Fmoc-alanine]] · [[07 Molecules/piperidine|piperidine]]
>
>
> ### Step 2: E1cB: the carbanion expels the carbamate
> ![[mech-ch26-fmoc-deprotection-s2-852fe157ef.svg]]
> > [!step] Electrons
> > The lone pair on C9 forms a C=C to the CH2, and the C–O bond breaks, releasing the carbamate anion (a good leaving group because its charge is delocalised). The second product is dibenzofulvene.
>
> *3D:* [[07 Molecules/fluorenyl anion|fluorenyl anion]] · [[07 Molecules/dibenzofulvene|dibenzofulvene]]
>
>
> ### Step 3: Proton transfer to nitrogen
> ![[mech-ch26-fmoc-deprotection-s3-4405322486.svg]]
> > [!step] Electrons
> > The piperidinium ion returns a proton, here drawn on N to give the zwitterionic form of the carbamic acid.
>
> *3D:* [[07 Molecules/carbamate anion|carbamate anion]] · [[07 Molecules/piperidinium ion|piperidinium ion]]
>
>
> ### Step 4: Decarboxylation frees the amine
> ![[mech-ch26-fmoc-deprotection-s4-ff70dd299d.svg]]
> > [!step] Electrons
> > The O⁻ lone pair forms a second C=O and the C–N bond breaks: CO2 leaves and the free amino group of alanine (or of the resin-bound peptide) is unmasked, ready for the next coupling.
>
> *3D:* [[07 Molecules/carbamic acid zwitterion|carbamic acid zwitterion]] · [[07 Molecules/alanine (deprotected amine)|alanine (deprotected amine)]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Attaching a Boc-amino acid to chloromethylated polystyrene (Merrifield resin)

<div class="mx-meta"><b>SN2</b> · Boc-amino acid carboxylate (e.g. as Cs⁺ or Et₃NH⁺ salt) · base (Et₃N or Cs₂CO₃), DMF, warm · §26.8</div>
<div class="mx-eq">Boc-NH-CHR-CO₂⁻ + ClCH2-C6H4-polymer → Boc-NH-CHR-CO2CH2-C6H4-polymer + Cl⁻</div>

The carboxylate oxygen is the nucleophile in an SN2 reaction at the benzylic CH₂Cl carbon of the resin, forming a benzyl ester that anchors the C-terminal amino acid to the insoluble bead. Benzylic halides are excellent SN2 substrates because the π system stabilises the transition state.

> [!why] Key points
> Cycle that follows: wash → CF₃CO₂H (remove Boc) → neutralise → couple next Boc-amino acid with DCC → wash → repeat.
> Final step: anhydrous HF cleaves the benzyl ester (releasing the peptide acid) and removes the last Boc.
> Wang resin (a 4-alkoxybenzyl ester) is cleaved by milder CF₃CO₂H and is used with Fmoc chemistry.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-merrifield-resin-attachment"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Carboxylate attacks the benzylic carbon (SN2)
> ![[mech-ch26-merrifield-resin-attachment-s1-53d825acbb.svg]]
> > [!step] Electrons
> > An O lone pair of the carboxylate attacks the CH2 from the side opposite Cl; the C–Cl bonding pair leaves as chloride. The resin is modelled by a 4-methylbenzyl group.
>
> *3D:* [[07 Molecules/Boc-alaninate (Boc-Ala)|Boc-alaninate]] · [[07 Molecules/chloromethylated polystyrene unit (truncated model - 4-methylbenzyl ch|chloromethylated polystyrene unit (truncated model: 4-methylbenzyl chloride)]] · [[07 Molecules/SN2 transition state O···CH2···Cl|SN2 transition state O···CH2···Cl]] · [[07 Molecules/resin-bound Boc-Ala (benzyl ester, truncated model)|resin-bound Boc-Ala (benzyl ester; truncated model)]]


## Chloromethylation of polystyrene (Friedel–Crafts type)

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · CH₃OCH₂Cl (chloromethyl methyl ether), SnCl₄ (Lewis acid) · SnCl₄ catalyst, CH₂Cl₂ or CHCl₃, 0–25 °C; about 1 ring in 100 is substituted · §26.8</div>
<div class="mx-eq">polystyrene (Ar–H) + CH₃OCH₂Cl → polystyrene–C₆H₄–CH₂Cl (para) + CH₃OH (as its SnCl₄ complex)</div>

SnCl₄ coordinates to the ether oxygen and pulls it off, generating the chloromethyl cation (ClCH₂⁺ ↔ Cl⁺=CH₂). The alkyl-substituted ring of polystyrene attacks it, mainly para to the chain, giving an arenium ion that loses H⁺ to restore aromaticity.

> [!why] Key points
> This is the answer to Problem 26-25.
> Like Friedel–Crafts alkylation (Section 16.3): Lewis acid makes a carbocation-like electrophile; the ring attacks; H⁺ is lost.
> Only a small fraction of rings are chloromethylated so the beads stay polystyrene-like and the attached peptide chains do not crowd each other.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-chloromethylation-polystyrene"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Lewis acid coordinates to the ether oxygen
> ![[mech-ch26-chloromethylation-polystyrene-s1-037c2a34d5.svg]]
> > [!step] Electrons
> > An oxygen lone pair forms a dative bond to the electron-deficient tin, making the CH3O group a good leaving group.
>
> *3D:* [[07 Molecules/chloromethyl methyl ether|chloromethyl methyl ether]] · [[07 Molecules/tin(IV) chloride|tin(IV) chloride]]
>
>
> ### Step 2: Ionisation gives the chloromethyl cation
> ![[mech-ch26-chloromethylation-polystyrene-s2-fe79e8f20b.svg]]
> > [!step] Electrons
> > The C–O bond breaks heterolytically. The ClCH2⁺ cation is stabilised by donation from a chlorine lone pair (ClCH2⁺ ↔ Cl⁺=CH2). (An alternative view uses CH3O⁺=CH2 as the electrophile, followed by conversion of the ArCH2OCH3 into ArCH2Cl.)
>
> *3D:* [[07 Molecules/Lewis acid–ether complex|Lewis acid–ether complex]] · [[07 Molecules/chloromethyl cation (electrophile)|chloromethyl cation (electrophile)]]
>
>
> ### Step 3: The aromatic ring attacks the electrophile (para to the chain)
> ![[mech-ch26-chloromethylation-polystyrene-s3-1e31941d7b.svg]]
> > [!step] Electrons
> > A π pair of the ring forms the new C–C bond (rate-determining; aromaticity is lost). The positive charge is delocalised ortho/para to the new bond, including onto the alkyl-bearing carbon, which is why the alkyl chain directs para (and ortho).
>
> *3D:* [[07 Molecules/(propan-2-yl)benzene (cumene)|polystyrene repeat unit (truncated model: cumene)]] · [[07 Molecules/chloromethyl cation (electrophile)|chloromethyl cation]] · [[07 Molecules/TS of ring attack (arenium-like)|TS of ring attack (arenium-like)]]
>
>
> ### Step 4: Loss of H⁺ restores aromaticity
> ![[mech-ch26-chloromethylation-polystyrene-s4-e9da776b8b.svg]]
> > [!step] Electrons
> > A base (the methoxide bound to tin, drawn here as CH3O⁻) removes the H on the sp³ ring carbon; the C–H electrons re-form the aromatic π system.
>
> *3D:* [[07 Molecules/arenium ion (σ-complex)|arenium ion (σ-complex)]] · [[07 Molecules/methoxide ion|methoxide (bound to SnCl4 in reality)]] · [[07 Molecules/chloromethylated repeat unit (truncated model)|chloromethylated repeat unit (truncated model)]]


## Capping a cysteine residue with iodoacetic acid (S-carboxymethylation)

<div class="mx-meta"><b>SN2</b> · ICH₂CO₂H (iodoacetic acid) · after reduction of disulfide bonds; slightly basic buffer (pH ≈ 8) so some thiolate is present · §26.5</div>
<div class="mx-eq">peptide–CH₂SH + ICH₂CO₂H → peptide–CH₂–S–CH₂CO₂H + HI</div>

The cysteine thiolate is a very good, soft nucleophile and iodide is an excellent leaving group, so S attacks the CH₂ of iodoacetic acid in a fast SN2 reaction. The S-carboxymethylcysteine formed cannot re-form disulfide bonds and survives acid hydrolysis.

> [!why] Key points
> This is the answer to Problem 26-10.
> The α-CO₂H group makes the CH₂–I carbon especially reactive in SN2 (like an α-halo carbonyl compound).
> Without capping, free –SH groups would oxidise back to random disulfides during analysis.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-cysteine-iodoacetate"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Thiolate attacks the CH2–I carbon (SN2)
> ![[mech-ch26-cysteine-iodoacetate-s1-d425e8ffda.svg]]
> > [!step] Electrons
> > A sulfur lone pair forms the C–S bond as the C–I bonding pair leaves with iodide; back-side attack, one step. The cysteine residue is modelled as Ac-Cys-NHCH3.
>
> *3D:* [[07 Molecules/cysteine residue thiolate (truncated model)|cysteine residue thiolate (truncated model)]] · [[07 Molecules/iodoacetic acid|iodoacetic acid]] · [[07 Molecules/SN2 transition state S···CH2···I|SN2 transition state S···CH2···I]] · [[07 Molecules/S-carboxymethylcysteine residue|S-carboxymethylcysteine residue]]


## Ninhydrin reaction of an α-amino acid (formation of Ruhemann's purple)

<div class="mx-meta"><b>nucleophilic addition, condensation, hydrolysis</b> · ninhydrin (2 equiv) · warm, buffered aqueous solution (pH ≈ 5) · §26.5</div>
<div class="mx-eq">2 ninhydrin + H₂NCH(R)CO₂H → Ruhemann's purple anion + RCHO + CO₂ (+ 3 H₂O)</div>

Ninhydrin (the hydrate of indane-1,2,3-trione) condenses with the amino group to give an imine; the imine loses CO₂ (the C=N acts as an electron sink), the new imine is hydrolysed to the aldehyde RCHO and 2-aminoindane-1,3-dione, and this amine condenses with a second ninhydrin to give the intensely coloured, delocalised purple anion (λmax ≈ 570 nm).

> [!why] Key points
> Answers Problems 26-11, 26-24 and 26-41. Valine gives 2-methylpropanal, (CH₃)₂CHCHO.
> The purple intensity (Beer–Lambert) measures the amount of each amino acid leaving the column in amino acid analysis.
> Proline (a secondary amine) cannot form the neutral imine and gives a yellow product instead.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-ninhydrin-reaction"})
```

> [!steps]- Curly arrows · 8 steps
> ### Step 1: Amine adds to the central C=O of the trione
> ![[mech-ch26-ninhydrin-reaction-s1-3d181ac257.svg]]
> > [!step] Electrons
> > Ninhydrin hydrate is in equilibrium with indane-1,2,3-trione. The amino-acid N lone pair attacks the very electrophilic central carbonyl carbon (flanked by two C=O groups); the π electrons move onto O. Alanine (R = CH3) is used as the example.
>
> *3D:* [[07 Molecules/indane-1,2,3-trione (dehydrated ninhydrin)|indane-1,2,3-trione (dehydrated ninhydrin)]] · [[07 Molecules/alanine (amine form)|alanine (amine form)]]
>
>
> ### Step 2: Loss of water gives the iminium ion (after proton transfers)
> ![[mech-ch26-ninhydrin-reaction-s2-e7cbef2f3f.svg]]
> > [!step] Electrons
> > After H⁺ moves from N to O, the N lone pair expels water, forming the C=N⁺ bond (imine formation, Section 19.8).
>
> *3D:* [[07 Molecules/protonated carbinolamine (46cd)|protonated carbinolamine]]
>
>
> ### Step 3: Decarboxylation: the iminium ion acts as an electron sink
> ![[mech-ch26-ninhydrin-reaction-s3-57cbf1ec19.svg]]
> > [!step] Electrons
> > The carboxylate O⁻ forms C=O of CO2 and the C–CO2 bond electrons form a new C=N bond; the old C=N π pair moves onto the ring carbon, giving an azomethine ylide whose negative charge is delocalised onto both ketone oxygens (a stabilised enolate). This is why α-amino acids lose CO2 so easily here.
>
> *3D:* [[07 Molecules/iminium carboxylate|iminium carboxylate]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 4: Protonation of the carbanion gives the new imine
> ![[mech-ch26-ninhydrin-reaction-s4-9718989f1a.svg]]
> > [!step] Electrons
> > The ring carbon takes H⁺ (via the enolate). The species is an iminium ion of ethanal (RCH=N⁺H–), set up for hydrolysis.
>
> *3D:* [[07 Molecules/azomethine ylide (carbanion stabilised as an enolate)|azomethine ylide (carbanion stabilised as an enolate)]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|oxonium ion]]
>
>
> ### Step 5: Water adds to the iminium carbon
> ![[mech-ch26-ninhydrin-reaction-s5-dbaf511df5.svg]]
> > [!step] Electrons
> > Imine hydrolysis is imine formation in reverse: water attacks the C=N⁺ carbon and the π electrons go to N.
>
> *3D:* [[07 Molecules/iminium ion (c9ff)|iminium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 6: Carbinolamine collapses to ethanal and 2-aminoindane-1,3-dione (after proton transfer)
> ![[mech-ch26-ninhydrin-reaction-s6-d5728faba1.svg]]
> > [!step] Electrons
> > With N protonated, water removes the O–H proton; the electrons form C=O and the C–N bond breaks. Products: the aldehyde RCHO (here ethanal, one carbon shorter than the amino acid) and 2-aminoindane-1,3-dione.
>
> *3D:* [[07 Molecules/N-protonated carbinolamine (fc4a)|N-protonated carbinolamine]] · [[07 Molecules/ethanal (acetaldehyde)|ethanal (RCHO)]]
>
>
> ### Step 7: The amine condenses with a second ninhydrin (imine formation, summary)
> ![[mech-ch26-ninhydrin-reaction-s7-4dc328c29f.svg]]
> > [!step] Electrons
> > Exactly as in the first two steps: addition of NH2 to the central C=O of a second trione, proton transfers and loss of water give the imine linking two indanedione units.
>
> *3D:* [[07 Molecules/2-aminoindane-1,3-dione|2-aminoindane-1,3-dione]] · [[07 Molecules/indane-1,2,3-trione (dehydrated ninhydrin)|indane-1,2,3-trione (2nd equivalent)]]
>
>
> ### Step 8: Deprotonation gives Ruhemann's purple
> ![[mech-ch26-ninhydrin-reaction-s8-29880291d1.svg]]
> > [!step] Electrons
> > The C–H between two C=O groups and the C=N is very acidic; losing it gives an anion whose charge is delocalised over N and all four C=O oxygens (Problem 26-41). This extended conjugation absorbs yellow-green light, so the solution looks purple.
>
> *3D:* [[07 Molecules/neutral imine|neutral imine]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/Ruhemann's purple (anion)|Ruhemann's purple (anion)]]


## Citrate synthase: aldol-like addition of acetyl CoA to oxaloacetate

<div class="mx-meta"><b>biological / enzymatic, nucleophilic addition, hydrolysis</b> · acetyl CoA, oxaloacetate, H₂O · citrate synthase active site (Asp 375 base, His 274 and His 320 acid/base), pH ≈ 7.3, 37 °C · §26.11</div>
<div class="mx-eq">acetyl CoA + oxaloacetate + H₂O → citrate + HSCoA</div>

Asp 375 (carboxylate) removes an α proton of acetyl CoA while His 274 protonates the thioester C=O, giving the enol. The enol (deprotonated by His 274) adds to the ketone C=O of oxaloacetate while another His protonates that carbonyl oxygen (aldol-like addition) to give (S)-citryl CoA, whose thioester is then hydrolysed by nucleophilic acyl substitution.

> [!why] Key points
> First step of the citric acid cycle (Section 29.7).
> The enzyme binds oxaloacetate first; this closes one cleft and opens the acetyl CoA site (induced fit).
> Rate acceleration comes mainly from binding and stabilising the transition state, not the substrates.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-citrate-synthase"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Enol formation: Asp removes an α H, His protonates the C=O
> ![[mech-ch26-citrate-synthase-s1-1e2e381c8c.svg]]
> > [!step] Electrons
> > Concerted general-base/general-acid catalysis: the aspartate carboxylate takes the α proton, the C–H electrons form C=C, the C=O π pair takes H⁺ from the imidazolium N–H of histidine. Truncated model: acetyl CoA = CH3COSCH3, Asp = ethanoate, His = 4-methylimidazole.
>
> *3D:* [[07 Molecules/acetyl CoA (truncated model - S-methyl thioethanoate)|acetyl CoA (truncated model: S-methyl thioacetate)]] · [[07 Molecules/ethanoate (acetate) ion|Asp 375 side chain (truncated model)]] · [[07 Molecules/His 274 imidazolium (truncated model)|His 274 imidazolium (truncated model)]]
>
>
> ### Step 2: Aldol-like addition of the enol to oxaloacetate
> ![[mech-ch26-citrate-synthase-s2-fe4e159446.svg]]
> > [!step] Electrons
> > His 274 removes the enol O–H proton; the O lone pair re-forms C=O, pushing the C=C π electrons onto the oxaloacetate ketone carbon (new C–C bond). At the same time a second histidine (His 320) protonates the ketone oxygen. The enzyme holds the two substrates so that only (S)-citryl CoA forms.
>
> *3D:* [[07 Molecules/enol of acetyl CoA (truncated)|enol of acetyl CoA (truncated)]] · [[07 Molecules/oxaloacetate|oxaloacetate]] · [[07 Molecules/His 274 (neutral, base)|His 274 (neutral, base)]] · [[07 Molecules/His 274 imidazolium (truncated model)|His 320 imidazolium (acid)]] · [[07 Molecules/TS - C–C bond formation (truncated model)|TS: C–C bond formation (truncated model)]]
>
>
> ### Step 3: Water adds to the thioester carbonyl of citryl CoA
> ![[mech-ch26-citrate-synthase-s3-546f20a2a6.svg]]
> > [!step] Electrons
> > Nucleophilic acyl substitution begins: a water lone pair attacks the thioester carbonyl carbon (thioesters are reactive acyl donors) giving a tetrahedral intermediate.
>
> *3D:* [[07 Molecules/(S)-citryl CoA (truncated model)|(S)-citryl CoA (truncated model)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Collapse of the tetrahedral intermediate releases CoA–S⁻ (after proton transfer)
> ![[mech-ch26-citrate-synthase-s4-2a3c33193a.svg]]
> > [!step] Electrons
> > The O⁻ lone pair re-forms C=O and the C–S bond breaks, expelling the thiolate of coenzyme A (a good leaving group). Proton transfers give citrate and HSCoA.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (4bff)|tetrahedral intermediate]] · [[07 Molecules/citrate|citrate]] · [[07 Molecules/coenzyme A thiolate (truncated model)|coenzyme A thiolate (truncated model)]]


## Cyanogen bromide cleavage of a peptide at methionine

<div class="mx-meta"><b>SN2, hydrolysis, nucleophilic acyl substitution (addition–elimination)</b> · BrC≡N, H₂O (acid) · BrCN in 70% aqueous methanoic acid (or 0.1 M HCl), room temperature, dark · §26.6</div>
<div class="mx-eq">–NH–CH(CH₂CH₂SCH₃)–CO–NH–R′ + BrCN + H₂O → –NH–CH(CH₂CH₂OH)–CO₂H (homoserine) + H₂N–R′ + CH₃SCN + HBr</div>

The methionine sulfur displaces bromide from BrCN to give a cyanosulfonium ion; the neighbouring amide oxygen then displaces CH₃SCN in an intramolecular SN2, forming a five-membered iminolactone. Water hydrolyses the iminium bond, cutting the chain on the carboxyl side of Met and leaving a homoserine lactone, which is finally hydrolysed to homoserine.

> [!why] Key points
> This is the answer to Problem 26-27. BrCN cleaves only after Met because only Met has a thioether sulfur (Cys –SH reacts differently).
> In practice the lactone often survives and is seen in sequencing; step 6 is the final hydrolysis described in part (d).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-cyanogen-bromide-cleavage"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Sulfur attacks cyanogen bromide
> ![[mech-ch26-cyanogen-bromide-cleavage-s1-99957549a4.svg]]
> > [!step] Electrons
> > A sulfur lone pair attacks the cyanide carbon and bromide leaves (substitution at the nitrile carbon), giving a cyanosulfonium ion, R2S⁺–CN. The peptide is modelled as Ac-Met-NHCH3.
>
> *3D:* [[07 Molecules/methionine residue (truncated model Ac-Met-NHCH3)|methionine residue (truncated model Ac-Met-NHCH3)]] · [[07 Molecules/cyanogen bromide|cyanogen bromide]]
>
>
> ### Step 2: Intramolecular SN2 by the carbonyl oxygen forms a five-membered ring
> ![[mech-ch26-cyanogen-bromide-cleavage-s2-01a7b793b8.svg]]
> > [!step] Electrons
> > The amide carbonyl O is positioned to attack the γ-CH2 from the back side; methyl thiocyanate (CH3SCN, a neutral and very good leaving group) departs. The product is a cyclic iminium ether (iminolactone).
>
> *3D:* [[07 Molecules/cyanosulfonium ion|cyanosulfonium ion]] · [[07 Molecules/methyl thiocyanate|methyl thiocyanate]] · [[07 Molecules/intramolecular SN2 TS O···CH2···S⁺|intramolecular SN2 TS O···CH2···S⁺]]
>
>
> ### Step 3: Water adds to the iminium carbon
> ![[mech-ch26-cyanogen-bromide-cleavage-s3-fd528e8d31.svg]]
> > [!step] Electrons
> > The iminolactone is drawn in its C=N⁺H form. Water attacks the electrophilic carbon, and the C=N π electrons move onto nitrogen (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/iminolactone (iminium form)|iminolactone (iminium form)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Loss of the amine cleaves the peptide chain (after proton transfer)
> ![[mech-ch26-cyanogen-bromide-cleavage-s4-903decc7d2.svg]]
> > [!step] Electrons
> > With N protonated, water removes the O–H proton; the C=O re-forms and the C–N bond breaks. The chain is cut: H2N–R′ (the C-terminal fragment, here CH3NH2) leaves, and the former Met residue is now a homoserine lactone.
>
> *3D:* [[07 Molecules/N-protonated tetrahedral intermediate (1b77)|N-protonated tetrahedral intermediate]] · [[07 Molecules/methylamine (truncated model of the lysine side chain)|C-terminal fragment H2N–R′ (truncated: methylamine)]]
>
>
> ### Step 5: Lactone hydrolysis: water adds to the protonated lactone C=O
> ![[mech-ch26-cyanogen-bromide-cleavage-s5-bfcf3ac5d4.svg]]
> > [!step] Electrons
> > Acid-catalysed ester hydrolysis: water attacks the activated carbonyl carbon.
>
> *3D:* [[07 Molecules/protonated homoserine lactone|protonated homoserine lactone]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 6: Ring opening gives homoserine (after proton transfer)
> ![[mech-ch26-cyanogen-bromide-cleavage-s6-8d1def7ff2.svg]]
> > [!step] Electrons
> > With the ring oxygen protonated, removal of an O–H proton re-forms C=O and breaks the ring C–O bond. The product is the C-terminal homoserine residue, –NH–CH(CH2CH2OH)–CO2H.
>
> *3D:* [[07 Molecules/ring-O-protonated tetrahedral intermediate|ring-O-protonated tetrahedral intermediate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/homoserine residue (C-terminal)|homoserine residue (C-terminal)]]


## Amide formation from an α-keto acid and an N-alkylhydroxylamine (KAHA ligation)

<div class="mx-meta"><b>nucleophilic addition, condensation</b> · R′NHOH (N-alkylhydroxylamine) · DMF, 40–60 °C, no coupling reagent · §26.7</div>
<div class="mx-eq">R–CO–CO₂⁻ + HO–NH–R′ → R–CO–NH–R′ + CO₂ + OH⁻ (H₂O)</div>

The hydroxylamine nitrogen adds to the ketone C=O as in oxime formation. The tetrahedral intermediate then loses CO₂ in a concerted step in which the C–C electrons form a C=N bond and hydroxide leaves from N; tautomerisation of the resulting iminol gives the amide.

> [!why] Key points
> This is the answer to Problem 26-28 (Bode's KAHA ligation).
> No coupling reagent or protecting groups are needed because the two reactive partners (keto acid and hydroxylamine) react only with each other.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-keto-acid-hydroxylamine-ligation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Nitrogen adds to the ketone carbonyl
> ![[mech-ch26-keto-acid-hydroxylamine-ligation-s1-d59f0ec898.svg]]
> > [!step] Electrons
> > Nucleophilic addition: the N lone pair (more nucleophilic than O, alpha effect) attacks the ketone carbon of the α-keto acid (pyruvate as model, R = R′ = CH3).
>
> *3D:* [[07 Molecules/pyruvate|pyruvate (model α-keto acid)]] · [[07 Molecules/N-methylhydroxylamine (model)|N-methylhydroxylamine (model)]]
>
>
> ### Step 2: Concerted decarboxylation and loss of hydroxide (after proton transfer)
> ![[mech-ch26-keto-acid-hydroxylamine-ligation-s2-700ffeb09c.svg]]
> > [!step] Electrons
> > The carboxylate O⁻ lone pair forms CO2; the C–C bond electrons form the C=N bond and the weak N–O bond breaks, expelling hydroxide. The product is the neutral iminol, R–C(OH)=N–R′. Driving force: loss of CO2 and cleavage of the weak N–O bond.
>
> *3D:* [[07 Molecules/tetrahedral (hemiaminal) intermediate|tetrahedral (hemiaminal) intermediate]] · [[07 Molecules/carbon dioxide|carbon dioxide]]
>
>
> ### Step 3: The iminol nitrogen is protonated
> ![[mech-ch26-keto-acid-hydroxylamine-ligation-s3-ea1f9362e7.svg]]
> > [!step] Electrons
> > The basic imine-type nitrogen takes a proton from water, giving a protonated iminol (the O-protonated form of the amide).
>
> *3D:* [[07 Molecules/iminol (imidic acid) tautomer of the amide|iminol (imidic acid) tautomer of the amide]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 4: Tautomerisation of the protonated iminol gives the amide
> ![[mech-ch26-keto-acid-hydroxylamine-ligation-s4-10a432fe4b.svg]]
> > [!step] Electrons
> > Hydroxide removes the O–H proton; the electrons form C=O and the C=N π pair moves to nitrogen: the iminol tautomer becomes the much more stable amide. Products: amide + CO2 + H2O.
>
> *3D:* [[07 Molecules/protonated iminol|protonated iminol]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide]] · [[07 Molecules/N-methylethanamide|N-methylethanamide (the new amide bond)]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Formation of the MIO cofactor from an Ala-Ser-Gly segment (histidine ammonia lyase)

<div class="mx-meta"><b>biological / enzymatic, condensation, E1cB</b> · Ala-Ser-Gly segment of the enzyme's own chain · post-translational, inside the folded enzyme (pH ≈ 7) · §26.10</div>
<div class="mx-eq">–Ala-Ser-Gly– → 4-methylidene-5-imidazolone (MIO) + 2 H₂O</div>

The Gly amide nitrogen attacks the Ala carbonyl to close a five-membered ring; loss of water gives an imidazolone (C=N). The Ser α-H, now acidic (next to the ring C=O and C=N), is removed and the side-chain OH is eliminated (E1cB) to give the exocyclic C=CH₂.

> [!why] Key points
> This is the answer to Problem 26-61.
> The MIO's exocyclic C=CH₂ is a Michael acceptor; it is used by the enzyme to remove NH₃ from histidine.
> Compare the GFP chromophore, formed by a very similar cyclisation of a Ser-Tyr-Gly segment.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-mio-formation"})
```

> [!steps]- Curly arrows · 4 steps
> ### Step 1: Gly nitrogen attacks the Ala carbonyl (cyclisation)
> ![[mech-ch26-mio-formation-s1-26ca782fcd.svg]]
> > [!step] Electrons
> > Nucleophilic addition of the amide N of Gly to the carbonyl carbon of Ala (a 5-exo-trig ring closure). Amide N is a poor nucleophile, so the enzyme's folding holds the atoms in position. Truncated model: Ac-Ala-Ser-Gly-NHCH3.
>
> *3D:* [[07 Molecules/Ala-Ser-Gly segment (truncated model)|Ala-Ser-Gly segment (truncated model)]]
>
>
> ### Step 2: Loss of water gives the imidazolone (after proton transfers)
> ![[mech-ch26-mio-formation-s2-fb5c27fb6a.svg]]
> > [!step] Electrons
> > Water (or an enzyme base) removes the N–H proton; the electrons form the C=N bond and protonated OH leaves as water. The ring is now a 5-imidazolone.
>
> *3D:* [[07 Molecules/protonated cyclic carbinolamine (0fbc)|protonated cyclic carbinolamine]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 3: Removal of the acidic Ser α-H gives an enolate
> ![[mech-ch26-mio-formation-s3-cc992f7308.svg]]
> > [!step] Electrons
> > The C–H between the ring C=O and the C=N is acidic; a base removes it and the charge is delocalised onto the carbonyl oxygen (enolate). Hydroxide stands in for an enzyme base.
>
> *3D:* [[07 Molecules/imidazolone|imidazolone]] · [[07 Molecules/hydroxide ion – conjugate base|base (model)]]
>
>
> ### Step 4: E1cB elimination of the Ser OH gives the methylidene group
> ![[mech-ch26-mio-formation-s4-7f1d5de916.svg]]
> > [!step] Electrons
> > The enolate pushes electrons back to C=O, forming the exocyclic C=CH2 and expelling the (protonated) hydroxyl group as water – an E1cB elimination. The result is the electrophilic MIO cofactor.
>
> *3D:* [[07 Molecules/enolate with protonated CH2OH|enolate with protonated CH2OH]] · [[07 Molecules/4-methylidene-5-imidazolone (MIO, truncated model)|4-methylidene-5-imidazolone (MIO, truncated model)]]


## Reductive amination of α-ketoglutarate by lysine with NADPH (saccharopine formation)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic addition, reduction</b> · α-ketoglutarate, NADPH, H⁺ · saccharopine dehydrogenase, pH ≈ 7, 37 °C · §26.10</div>
<div class="mx-eq">lysine + α-ketoglutarate + NADPH + H⁺ → saccharopine + NADP⁺ + H₂O</div>

The side-chain (ε) NH₂ of lysine adds to the ketone of α-ketoglutarate, the carbinolamine loses water to give an iminium ion, and NADPH delivers hydride to the C=N⁺ carbon (as in Section 19.12's NADH reductions), giving the secondary amine saccharopine.

> [!why] Key points
> This is the answer to Problem 26-62. The enzyme delivers hydride to one face only, giving the (S) configuration at the new stereocentre.
> The same three steps (addition, dehydration, hydride reduction) are the lab reductive amination with NH₃/NaBH4 (Section 26.3).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch26-saccharopine-reductive-amination"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: ε-Amino group adds to the ketone
> ![[mech-ch26-saccharopine-reductive-amination-s1-4e8b71e5a9.svg]]
> > [!step] Electrons
> > The side-chain N lone pair attacks the ketone carbon; the π electrons move onto O (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/lysine (side-chain NH2 free)|lysine (side-chain NH2 free)]] · [[07 Molecules/α-ketoglutarate|α-ketoglutarate]]
>
>
> ### Step 2: Loss of water gives the iminium ion (after proton transfers)
> ![[mech-ch26-saccharopine-reductive-amination-s2-f8215f6215.svg]]
> > [!step] Electrons
> > After H⁺ moves from N to O, the N lone pair expels water to form the C=N⁺ iminium ion.
>
> *3D:* [[07 Molecules/protonated carbinolamine (e3a2)|protonated carbinolamine]]
>
>
> ### Step 3: Hydride transfer from NADPH to the iminium carbon
> ![[mech-ch26-saccharopine-reductive-amination-s3-1df9fc1eb8.svg]]
> > [!step] Electrons
> > The ring N lone pair pushes electrons around the dihydropyridine ring and the C4–H bond leaves as hydride, which bonds to the C=N⁺ carbon; the π electrons go to N. NADPH becomes aromatic NADP⁺. Truncated model: 1-methyl-1,4-dihydronicotinamide.
>
> *3D:* [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADPH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/iminium ion (baf7)|iminium ion]] · [[07 Molecules/TS - hydride transfer C4···H···C=N⁺ (truncated)|TS: hydride transfer C4···H···C=N⁺ (truncated)]] · [[07 Molecules/saccharopine|saccharopine]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NADP⁺ (truncated model)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
