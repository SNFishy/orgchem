---
cssclasses: ["oc-page", "oc-wide", "oc-site", "oc-book", "oc-mechs"]
chapter: 24
page: "mechanisms"
mechanisms: 17
tags: ["oc/ch24", "oc/mechanisms", "mech/acid-base", "mech/addition-other", "mech/biological-enzymatic", "mech/condensation", "mech/e2", "mech/electrophilic-aromatic-substitution", "mech/elimination-other", "mech/nucleophilic-acyl-substitution-addition-elimination", "mech/nucleophilic-addition", "mech/organometallic", "mech/radical-substitution", "mech/rearrangement", "mech/reduction", "mech/sn2", "mech/tautomerism"]
---

> [!site]
> [[00 Home|⌬ OrgChem]] [[Search|Search chapters, reagents, molecules…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] [[24 Simple Notes|Simple]] **Mechanisms** [[24 Flashcards|Flashcards]] [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Mechanisms|◀ 23]] [[25 Mechanisms|25 ▶]]

# 24 · Mechanisms

> [!lede]
> Every mechanism in chapter 24, step by step with curly arrows.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/model3d", {ch: 24, strip: true})
```

> [!hero] 17 mechanisms
> Open a mechanism's steps to see the curly arrows and what the electrons do. Use the **3D viewer** below to rotate any species (drag to rotate, scroll to zoom). Yellow dashed lines in a transition-state sketch are bonds forming/breaking. Full list across the book: [[Mechanism Index]].

> [!list]- Jump to a mechanism (17)
> - [[#Protonation of an amine by water (amine basicity) and lone-pair delocalisation in aniline|Protonation of an amine by water (amine basicity) and lone-pair delocalisation in aniline]]
> - [[#SN2 alkylation of ammonia by bromoethane (and over-alkylation)|SN2 alkylation of ammonia by bromoethane (and over-alkylation)]]
> - [[#Azide synthesis of a primary amine (SN2 of azide ion, then reduction)|Azide synthesis of a primary amine (SN2 of azide ion, then reduction)]]
> - [[#Gabriel amine synthesis (phthalimide → primary amine)|Gabriel amine synthesis (phthalimide → primary amine)]]
> - [[#Reductive amination of phenylpropan-2-one with ammonia (synthesis of amphetamine)|Reductive amination of phenylpropan-2-one with ammonia (synthesis of amphetamine)]]
> - [[#Biological reductive amination: glutamate 5-semialdehyde → proline (NADH)|Biological reductive amination: glutamate 5-semialdehyde → proline (NADH)]]
> - [[#Hofmann rearrangement of propanamide to ethylamine|Hofmann rearrangement of propanamide to ethylamine]]
> - [[#Curtius rearrangement: benzoyl chloride → benzoyl azide → phenyl isocyanate → aniline|Curtius rearrangement: benzoyl chloride → benzoyl azide → phenyl isocyanate → aniline]]
> - [[#Hofmann elimination of pentan-2-amine (exhaustive methylation, then E2) → pent-1-ene|Hofmann elimination of pentan-2-amine (exhaustive methylation, then E2) → pent-1-ene]]
> - [[#Biological Hofmann-type elimination: adenylosuccinate → fumarate + AMP|Biological Hofmann-type elimination: adenylosuccinate → fumarate + AMP]]
> - [[#Acylation of aniline with ethanoyl chloride (forming acetanilide)|Acylation of aniline with ethanoyl chloride (forming acetanilide)]]
> - [[#Bromination of aniline (electrophilic aromatic substitution, no catalyst)|Bromination of aniline (electrophilic aromatic substitution, no catalyst)]]
> - [[#Diazotization of aniline (formation of benzenediazonium ion with HNO2)|Diazotization of aniline (formation of benzenediazonium ion with HNO2)]]
> - [[#Sandmeyer reaction: benzenediazonium + CuBr → bromobenzene (radical pathway)|Sandmeyer reaction: benzenediazonium + CuBr → bromobenzene (radical pathway)]]
> - [[#Diazonium coupling: benzenediazonium ion + phenol (as phenoxide) → 4-hydroxyazobenzene|Diazonium coupling: benzenediazonium ion + phenol (as phenoxide) → 4-hydroxyazobenzene]]
> - [[#Nitration of pyrrole at C2 (electrophilic aromatic substitution)|Nitration of pyrrole at C2 (electrophilic aromatic substitution)]]
> - [[#α Cleavage of the N-ethylpropylamine molecular ion (mass spectrometry)|α Cleavage of the N-ethylpropylamine molecular ion (mass spectrometry)]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechpick", {"mechs": [{"id": "ch24-amine-protonation", "name": "Protonation of an amine by water (amine basicity) and lone-pair delocalisation in aniline", "mols": [{"sdf": "07 Molecules/sdf/5065f3689a.sdf", "svg": "07 Molecules/_svg/5065f3689a.svg", "name": "methylamine", "role": "reactant", "dashed": [], "note": "07 Molecules/methylamine (truncated model of the lysine side chain)"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/e86672e710.sdf", "svg": "07 Molecules/_svg/e86672e710.svg", "name": "methylammonium ion", "role": "product", "dashed": [], "note": "07 Molecules/enzyme acid H–A (modelled as methylammonium)"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide ion", "role": "product", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/9e83fe5a5d.sdf", "svg": "07 Molecules/_svg/9e83fe5a5d.svg", "name": "aniline (phenylamine)", "role": "reactant", "dashed": [], "note": "07 Molecules/phenylamine (aniline)"}, {"sdf": "07 Molecules/sdf/7ce16b52d0.sdf", "svg": "07 Molecules/_svg/7ce16b52d0.svg", "name": "anilinium ion (no delocalisation possible)", "role": "product", "dashed": [], "note": "07 Molecules/anilinium ion (no delocalisation possible)"}, {"sdf": "07 Molecules/sdf/6896a13c81.sdf", "svg": "07 Molecules/_svg/6896a13c81.svg", "name": "C6H7N", "role": "product", "dashed": [], "note": "07 Molecules/C6H7N"}]}, {"id": "ch24-ammonia-alkylation", "name": "SN2 alkylation of ammonia by bromoethane (and over-alkylation)", "mols": [{"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/6950681a7a.sdf", "svg": "07 Molecules/_svg/6950681a7a.svg", "name": "bromoethane", "role": "reactant", "dashed": [], "note": "07 Molecules/bromoethane"}, {"sdf": "07 Molecules/sdf/f2b5f46326.sdf", "svg": "07 Molecules/_svg/f2b5f46326.svg", "name": "SN2 transition state", "role": "transition state", "dashed": [[0, 1], [1, 3]], "note": "07 Molecules/SN2 transition state (f2b5)"}, {"sdf": "07 Molecules/sdf/4123940b20.sdf", "svg": "07 Molecules/_svg/4123940b20.svg", "name": "ethylammonium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethylammonium ion"}, {"sdf": "07 Molecules/sdf/495b6b53b9.sdf", "svg": "07 Molecules/_svg/495b6b53b9.svg", "name": "ethylamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethylamine"}, {"sdf": "07 Molecules/sdf/052fc5bf79.sdf", "svg": "07 Molecules/_svg/052fc5bf79.svg", "name": "diethylamine (after deprotonation)", "role": "product", "dashed": [], "note": "07 Molecules/diethylamine (after deprotonation)"}]}, {"id": "ch24-azide-synthesis", "name": "Azide synthesis of a primary amine (SN2 of azide ion, then reduction)", "mols": [{"sdf": "07 Molecules/sdf/a911d64574.sdf", "svg": "07 Molecules/_svg/a911d64574.svg", "name": "azide ion (from NaN3)", "role": "reagent", "dashed": [], "note": "07 Molecules/azide ion (from NaN3)"}, {"sdf": "07 Molecules/sdf/5e882c2448.sdf", "svg": "07 Molecules/_svg/5e882c2448.svg", "name": "1-bromobutane", "role": "reactant", "dashed": [], "note": "07 Molecules/1-bromobutane"}, {"sdf": "07 Molecules/sdf/5e9d4ece98.sdf", "svg": "07 Molecules/_svg/5e9d4ece98.svg", "name": "SN2 transition state", "role": "transition state", "dashed": [[0, 3], [3, 7]], "note": "07 Molecules/SN2 transition state (5e9d)"}, {"sdf": "07 Molecules/sdf/99f0bade4f.sdf", "svg": "07 Molecules/_svg/99f0bade4f.svg", "name": "1-azidobutane", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-azidobutane"}]}, {"id": "ch24-gabriel-synthesis", "name": "Gabriel amine synthesis (phthalimide → primary amine)", "mols": [{"sdf": "07 Molecules/sdf/0dec3ea6ad.sdf", "svg": "07 Molecules/_svg/0dec3ea6ad.svg", "name": "phthalimide", "role": "reactant", "dashed": [], "note": "07 Molecules/phthalimide"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide (from KOH)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/f136216de1.sdf", "svg": "07 Molecules/_svg/f136216de1.svg", "name": "phthalimide anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/phthalimide anion"}, {"sdf": "07 Molecules/sdf/6950681a7a.sdf", "svg": "07 Molecules/_svg/6950681a7a.svg", "name": "bromoethane", "role": "reactant", "dashed": [], "note": "07 Molecules/bromoethane"}, {"sdf": "07 Molecules/sdf/8fb587111b.sdf", "svg": "07 Molecules/_svg/8fb587111b.svg", "name": "SN2 transition state", "role": "transition state", "dashed": [[2, 3], [3, 5]], "note": "07 Molecules/SN2 transition state (8fb5)"}, {"sdf": "07 Molecules/sdf/bebc2f5984.sdf", "svg": "07 Molecules/_svg/bebc2f5984.svg", "name": "N-ethylphthalimide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-ethylphthalimide"}, {"sdf": "07 Molecules/sdf/7c47c9991b.sdf", "svg": "07 Molecules/_svg/7c47c9991b.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (7c47)"}, {"sdf": "07 Molecules/sdf/1a6018ca12.sdf", "svg": "07 Molecules/_svg/1a6018ca12.svg", "name": "ring-opened amide-carboxylate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ring-opened amide-carboxylate"}, {"sdf": "07 Molecules/sdf/6e89284e16.sdf", "svg": "07 Molecules/_svg/6e89284e16.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (6e89)"}, {"sdf": "07 Molecules/sdf/495b6b53b9.sdf", "svg": "07 Molecules/_svg/495b6b53b9.svg", "name": "ethylamine", "role": "product", "dashed": [], "note": "07 Molecules/ethylamine"}, {"sdf": "07 Molecules/sdf/32c5c860bd.sdf", "svg": "07 Molecules/_svg/32c5c860bd.svg", "name": "phthalate ion", "role": "product", "dashed": [], "note": "07 Molecules/phthalate ion"}]}, {"id": "ch24-reductive-amination", "name": "Reductive amination of phenylpropan-2-one with ammonia (synthesis of amphetamine)", "mols": [{"sdf": "07 Molecules/sdf/16c3a7b1ff.sdf", "svg": "07 Molecules/_svg/16c3a7b1ff.svg", "name": "1-phenylpropan-2-one (phenylacetone)", "role": "reactant", "dashed": [], "note": "07 Molecules/1-phenylpropan-2-one (phenylacetone)"}, {"sdf": "07 Molecules/sdf/b51a60734d.sdf", "svg": "07 Molecules/_svg/b51a60734d.svg", "name": "ammonia", "role": "reagent", "dashed": [], "note": "07 Molecules/ammonia (base)"}, {"sdf": "07 Molecules/sdf/27842c2e96.sdf", "svg": "07 Molecules/_svg/27842c2e96.svg", "name": "zwitterionic tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/zwitterionic tetrahedral intermediate (2784)"}, {"sdf": "07 Molecules/sdf/1944ff5f6e.sdf", "svg": "07 Molecules/_svg/1944ff5f6e.svg", "name": "carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/carbinolamine (1944)"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "acid catalyst (H3O⁺)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/cb80b61e33.sdf", "svg": "07 Molecules/_svg/cb80b61e33.svg", "name": "protonated carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated carbinolamine (cb80)"}, {"sdf": "07 Molecules/sdf/c2dcd17843.sdf", "svg": "07 Molecules/_svg/c2dcd17843.svg", "name": "TS: C–OH2⁺ bond breaking", "role": "transition state", "dashed": [[7, 9]], "note": "07 Molecules/TS - C–OH2⁺ bond breaking (c2dc)"}, {"sdf": "07 Molecules/sdf/16e28a6806.sdf", "svg": "07 Molecules/_svg/16e28a6806.svg", "name": "iminium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/iminium ion (16e2)"}, {"sdf": "07 Molecules/sdf/cb604580a5.sdf", "svg": "07 Molecules/_svg/cb604580a5.svg", "name": "borohydride ion (from NaBH4)", "role": "reagent", "dashed": [], "note": "07 Molecules/tetrahydridoborate ion (from NaBH4)"}, {"sdf": "07 Molecules/sdf/45cd995527.sdf", "svg": "07 Molecules/_svg/45cd995527.svg", "name": "amphetamine (1-phenylpropan-2-amine), racemic", "role": "product", "dashed": [], "note": "07 Molecules/amphetamine (1-phenylpropan-2-amine), racemic"}]}, {"id": "ch24-proline-biosynthesis", "name": "Biological reductive amination: glutamate 5-semialdehyde → proline (NADH)", "mols": [{"sdf": "07 Molecules/sdf/92a7171da2.sdf", "svg": "07 Molecules/_svg/92a7171da2.svg", "name": "glutamate 5-semialdehyde (amino group drawn neutral)", "role": "reactant", "dashed": [], "note": "07 Molecules/glutamate 5-semialdehyde (amino group drawn neutral)"}, {"sdf": "07 Molecules/sdf/37449e651a.sdf", "svg": "07 Molecules/_svg/37449e651a.svg", "name": "protonated cyclic carbinolamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated cyclic carbinolamine (3744)"}, {"sdf": "07 Molecules/sdf/1389cde6cd.sdf", "svg": "07 Molecules/_svg/1389cde6cd.svg", "name": "1-pyrrolinium 5-carboxylate", "role": "intermediate", "dashed": [], "note": "07 Molecules/1-pyrrolinium 5-carboxylate"}, {"sdf": "07 Molecules/sdf/6f99667765.sdf", "svg": "07 Molecules/_svg/6f99667765.svg", "name": "NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)", "role": "reagent", "dashed": [], "note": "07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)"}, {"sdf": "07 Molecules/sdf/2729f29ed9.sdf", "svg": "07 Molecules/_svg/2729f29ed9.svg", "name": "(S)-proline (zwitterion)", "role": "product", "dashed": [], "note": "07 Molecules/(S)-proline (zwitterion)"}, {"sdf": "07 Molecules/sdf/6151129c3c.sdf", "svg": "07 Molecules/_svg/6151129c3c.svg", "name": "NAD⁺ (truncated model)", "role": "product", "dashed": [], "note": "07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)"}]}, {"id": "ch24-hofmann-rearrangement", "name": "Hofmann rearrangement of propanamide to ethylamine", "mols": [{"sdf": "07 Molecules/sdf/e63a33331c.sdf", "svg": "07 Molecules/_svg/e63a33331c.svg", "name": "propanamide", "role": "reactant", "dashed": [], "note": "07 Molecules/propanamide"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/381f2da709.sdf", "svg": "07 Molecules/_svg/381f2da709.svg", "name": "amide anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/amide anion"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/dc21a59617.sdf", "svg": "07 Molecules/_svg/dc21a59617.svg", "name": "N-bromopropanamide", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-bromopropanamide"}, {"sdf": "07 Molecules/sdf/5781132ff7.sdf", "svg": "07 Molecules/_svg/5781132ff7.svg", "name": "bromoamide anion", "role": "intermediate", "dashed": [], "note": "07 Molecules/bromoamide anion"}, {"sdf": "07 Molecules/sdf/356ef30799.sdf", "svg": "07 Molecules/_svg/356ef30799.svg", "name": "TS of the 1,2-shift", "role": "transition state", "dashed": [[1, 2], [1, 4], [4, 5]], "note": "07 Molecules/TS of the 1,2-shift"}, {"sdf": "07 Molecules/sdf/fb30d297e0.sdf", "svg": "07 Molecules/_svg/fb30d297e0.svg", "name": "ethyl isocyanate", "role": "intermediate", "dashed": [], "note": "07 Molecules/ethyl isocyanate"}, {"sdf": "07 Molecules/sdf/c0fea91a87.sdf", "svg": "07 Molecules/_svg/c0fea91a87.svg", "name": "N-ethylcarbamate ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-ethylcarbamate ion"}, {"sdf": "07 Molecules/sdf/495b6b53b9.sdf", "svg": "07 Molecules/_svg/495b6b53b9.svg", "name": "ethylamine", "role": "product", "dashed": [], "note": "07 Molecules/ethylamine"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch24-curtius-rearrangement", "name": "Curtius rearrangement: benzoyl chloride → benzoyl azide → phenyl isocyanate → aniline", "mols": [{"sdf": "07 Molecules/sdf/a911d64574.sdf", "svg": "07 Molecules/_svg/a911d64574.svg", "name": "azide ion", "role": "reagent", "dashed": [], "note": "07 Molecules/azide ion (from NaN3)"}, {"sdf": "07 Molecules/sdf/53b666fdfb.sdf", "svg": "07 Molecules/_svg/53b666fdfb.svg", "name": "benzoyl chloride", "role": "reactant", "dashed": [], "note": "07 Molecules/benzoyl chloride"}, {"sdf": "07 Molecules/sdf/6ecb74eaa5.sdf", "svg": "07 Molecules/_svg/6ecb74eaa5.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (6ecb)"}, {"sdf": "07 Molecules/sdf/f6e383d320.sdf", "svg": "07 Molecules/_svg/f6e383d320.svg", "name": "benzoyl azide (acyl azide)", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzoyl azide (acyl azide)"}, {"sdf": "07 Molecules/sdf/994d8a0387.sdf", "svg": "07 Molecules/_svg/994d8a0387.svg", "name": "TS of the concerted 1,2-shift", "role": "transition state", "dashed": [[8, 9]], "note": "07 Molecules/TS of the concerted 1,2-shift"}, {"sdf": "07 Molecules/sdf/d99e08d728.sdf", "svg": "07 Molecules/_svg/d99e08d728.svg", "name": "phenyl isocyanate", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenyl isocyanate"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "reagent", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}, {"sdf": "07 Molecules/sdf/fa99080346.sdf", "svg": "07 Molecules/_svg/fa99080346.svg", "name": "N-phenylcarbamic acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-phenylcarbamic acid"}, {"sdf": "07 Molecules/sdf/9e83fe5a5d.sdf", "svg": "07 Molecules/_svg/9e83fe5a5d.svg", "name": "aniline", "role": "product", "dashed": [], "note": "07 Molecules/phenylamine (aniline)"}, {"sdf": "07 Molecules/sdf/17d2ab53c7.sdf", "svg": "07 Molecules/_svg/17d2ab53c7.svg", "name": "carbon dioxide", "role": "product", "dashed": [], "note": "07 Molecules/carbon dioxide"}]}, {"id": "ch24-hofmann-elimination", "name": "Hofmann elimination of pentan-2-amine (exhaustive methylation, then E2) → pent-1-ene", "mols": [{"sdf": "07 Molecules/sdf/1bc37128a2.sdf", "svg": "07 Molecules/_svg/1bc37128a2.svg", "name": "N,N-dimethylpentan-2-amine (after two methylations)", "role": "intermediate", "dashed": [], "note": "07 Molecules/N,N-dimethylpentan-2-amine (after two methylations)"}, {"sdf": "07 Molecules/sdf/13844228ea.sdf", "svg": "07 Molecules/_svg/13844228ea.svg", "name": "iodomethane", "role": "reagent", "dashed": [], "note": "07 Molecules/iodomethane"}, {"sdf": "07 Molecules/sdf/10b39e4b66.sdf", "svg": "07 Molecules/_svg/10b39e4b66.svg", "name": "SN2 transition state", "role": "transition state", "dashed": [[5, 8], [8, 9]], "note": "07 Molecules/SN2 transition state (10b3)"}, {"sdf": "07 Molecules/sdf/6e96368d6d.sdf", "svg": "07 Molecules/_svg/6e96368d6d.svg", "name": "(pentan-2-yl)trimethylammonium ion", "role": "reactant", "dashed": [], "note": "07 Molecules/(pentan-2-yl)trimethylammonium ion"}, {"sdf": "07 Molecules/sdf/5c7f96ee7e.sdf", "svg": "07 Molecules/_svg/5c7f96ee7e.svg", "name": "hydroxide (from Ag2O + H2O)", "role": "reagent", "dashed": [], "note": "07 Molecules/hydroxide ion – conjugate base"}, {"sdf": "07 Molecules/sdf/7a2319d27f.sdf", "svg": "07 Molecules/_svg/7a2319d27f.svg", "name": "E2 transition state", "role": "transition state", "dashed": [[0, 1], [1, 2], [3, 7]], "note": "07 Molecules/E2 transition state (7a23)"}, {"sdf": "07 Molecules/sdf/181359daa2.sdf", "svg": "07 Molecules/_svg/181359daa2.svg", "name": "pent-1-ene (major, Hofmann product)", "role": "product", "dashed": [], "note": "07 Molecules/pent-1-ene"}, {"sdf": "07 Molecules/sdf/7ee92e41a1.sdf", "svg": "07 Molecules/_svg/7ee92e41a1.svg", "name": "trimethylamine", "role": "product", "dashed": [], "note": "07 Molecules/trimethylamine"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch24-adenylosuccinate-elimination", "name": "Biological Hofmann-type elimination: adenylosuccinate → fumarate + AMP", "mols": [{"sdf": "07 Molecules/sdf/527048209c.sdf", "svg": "07 Molecules/_svg/527048209c.svg", "name": "imidazole (truncated model of enzyme histidine)", "role": "catalyst", "dashed": [], "note": "07 Molecules/imidazole (truncated model of enzyme histidine base)"}, {"sdf": "07 Molecules/sdf/e67f235860.sdf", "svg": "07 Molecules/_svg/e67f235860.svg", "name": "adenylosuccinate (truncated model: 9-methyladenine)", "role": "reactant", "dashed": [], "note": "07 Molecules/adenylosuccinate (truncated model - 9-methyladenine)"}, {"sdf": "07 Molecules/sdf/0082273341.sdf", "svg": "07 Molecules/_svg/0082273341.svg", "name": "fumarate", "role": "product", "dashed": [], "note": "07 Molecules/fumarate (planar, achiral, prochiral faces)"}, {"sdf": "07 Molecules/sdf/b832a2545d.sdf", "svg": "07 Molecules/_svg/b832a2545d.svg", "name": "AMP (truncated model: 9-methyladenine)", "role": "product", "dashed": [], "note": "07 Molecules/AMP (truncated model - 9-methyladenine)"}]}, {"id": "ch24-amine-acylation", "name": "Acylation of aniline with ethanoyl chloride (forming acetanilide)", "mols": [{"sdf": "07 Molecules/sdf/9e83fe5a5d.sdf", "svg": "07 Molecules/_svg/9e83fe5a5d.svg", "name": "aniline", "role": "reactant", "dashed": [], "note": "07 Molecules/phenylamine (aniline)"}, {"sdf": "07 Molecules/sdf/86fdcb62ab.sdf", "svg": "07 Molecules/_svg/86fdcb62ab.svg", "name": "ethanoyl chloride", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoyl chloride (acetyl chloride)"}, {"sdf": "07 Molecules/sdf/2f25919f5d.sdf", "svg": "07 Molecules/_svg/2f25919f5d.svg", "name": "tetrahedral intermediate", "role": "intermediate", "dashed": [], "note": "07 Molecules/tetrahedral intermediate (2f25)"}, {"sdf": "07 Molecules/sdf/11b1e9b6b7.sdf", "svg": "07 Molecules/_svg/11b1e9b6b7.svg", "name": "protonated amide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated amide"}, {"sdf": "07 Molecules/sdf/6e858b26e5.sdf", "svg": "07 Molecules/_svg/6e858b26e5.svg", "name": "pyridine", "role": "reagent", "dashed": [], "note": "07 Molecules/pyridine"}, {"sdf": "07 Molecules/sdf/cb22c32e46.sdf", "svg": "07 Molecules/_svg/cb22c32e46.svg", "name": "N-phenylethanamide (acetanilide)", "role": "product", "dashed": [], "note": "07 Molecules/N-phenylethanamide (acetanilide)"}]}, {"id": "ch24-aniline-bromination", "name": "Bromination of aniline (electrophilic aromatic substitution, no catalyst)", "mols": [{"sdf": "07 Molecules/sdf/9e83fe5a5d.sdf", "svg": "07 Molecules/_svg/9e83fe5a5d.svg", "name": "aniline", "role": "reactant", "dashed": [], "note": "07 Molecules/phenylamine (aniline)"}, {"sdf": "07 Molecules/sdf/3b7add12ce.sdf", "svg": "07 Molecules/_svg/3b7add12ce.svg", "name": "bromine", "role": "reagent", "dashed": [], "note": "07 Molecules/bromine"}, {"sdf": "07 Molecules/sdf/755aeae5fb.sdf", "svg": "07 Molecules/_svg/755aeae5fb.svg", "name": "TS for Br–Br cleavage", "role": "transition state", "dashed": [[5, 6]], "note": "07 Molecules/TS for Br–Br cleavage"}, {"sdf": "07 Molecules/sdf/b1ed747a6b.sdf", "svg": "07 Molecules/_svg/b1ed747a6b.svg", "name": "arenium (iminium) ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/arenium (iminium) ion"}, {"sdf": "07 Molecules/sdf/1c78a43145.sdf", "svg": "07 Molecules/_svg/1c78a43145.svg", "name": "4-bromoaniline (goes on to 2,4,6-tribromoaniline)", "role": "product", "dashed": [], "note": "07 Molecules/4-bromoaniline (goes on to 2,4,6-tribromoaniline)"}]}, {"id": "ch24-diazotization", "name": "Diazotization of aniline (formation of benzenediazonium ion with HNO2)", "mols": [{"sdf": "07 Molecules/sdf/87e07a682e.sdf", "svg": "07 Molecules/_svg/87e07a682e.svg", "name": "nitrous acid", "role": "reagent", "dashed": [], "note": "07 Molecules/nitrous acid"}, {"sdf": "07 Molecules/sdf/13926d5c5e.sdf", "svg": "07 Molecules/_svg/13926d5c5e.svg", "name": "H3O⁺ (from H2SO4)", "role": "catalyst", "dashed": [], "note": "07 Molecules/oxonium (hydronium) ion – conjugate acid"}, {"sdf": "07 Molecules/sdf/fa0125b2ed.sdf", "svg": "07 Molecules/_svg/fa0125b2ed.svg", "name": "protonated nitrous acid", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated nitrous acid"}, {"sdf": "07 Molecules/sdf/9e83fe5a5d.sdf", "svg": "07 Molecules/_svg/9e83fe5a5d.svg", "name": "aniline", "role": "reactant", "dashed": [], "note": "07 Molecules/phenylamine (aniline)"}, {"sdf": "07 Molecules/sdf/bc2f7b9641.sdf", "svg": "07 Molecules/_svg/bc2f7b9641.svg", "name": "nitrosonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/nitrosonium ion"}, {"sdf": "07 Molecules/sdf/f1a43cb8cd.sdf", "svg": "07 Molecules/_svg/f1a43cb8cd.svg", "name": "N-nitrosoanilinium ion", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-nitrosoanilinium ion"}, {"sdf": "07 Molecules/sdf/6e2a3a62ec.sdf", "svg": "07 Molecules/_svg/6e2a3a62ec.svg", "name": "N-nitrosoaniline (N-nitrosamine)", "role": "intermediate", "dashed": [], "note": "07 Molecules/N-nitrosoaniline (N-nitrosamine)"}, {"sdf": "07 Molecules/sdf/642eff7e17.sdf", "svg": "07 Molecules/_svg/642eff7e17.svg", "name": "O-protonated nitrosamine", "role": "intermediate", "dashed": [], "note": "07 Molecules/O-protonated nitrosamine"}, {"sdf": "07 Molecules/sdf/af0e9c2d9a.sdf", "svg": "07 Molecules/_svg/af0e9c2d9a.svg", "name": "benzenediazohydroxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/benzenediazohydroxide"}, {"sdf": "07 Molecules/sdf/497e3fa8b3.sdf", "svg": "07 Molecules/_svg/497e3fa8b3.svg", "name": "protonated diazohydroxide", "role": "intermediate", "dashed": [], "note": "07 Molecules/protonated diazohydroxide"}, {"sdf": "07 Molecules/sdf/402cb97d03.sdf", "svg": "07 Molecules/_svg/402cb97d03.svg", "name": "benzenediazonium ion", "role": "product", "dashed": [], "note": "07 Molecules/benzenediazonium ion"}, {"sdf": "07 Molecules/sdf/08a914cde0.sdf", "svg": "07 Molecules/_svg/08a914cde0.svg", "name": "water", "role": "product", "dashed": [], "note": "07 Molecules/water (Brønsted–Lowry base)"}]}, {"id": "ch24-sandmeyer-reaction", "name": "Sandmeyer reaction: benzenediazonium + CuBr → bromobenzene (radical pathway)", "mols": [{"sdf": "07 Molecules/sdf/402cb97d03.sdf", "svg": "07 Molecules/_svg/402cb97d03.svg", "name": "benzenediazonium ion", "role": "reactant", "dashed": [], "note": "07 Molecules/benzenediazonium ion"}, {"sdf": "07 Molecules/sdf/88836cd0a2.sdf", "svg": "07 Molecules/_svg/88836cd0a2.svg", "name": "copper(I) bromide", "role": "catalyst", "dashed": [], "note": "07 Molecules/copper(I) bromide"}, {"sdf": "07 Molecules/sdf/03d5e4a939.sdf", "svg": "07 Molecules/_svg/03d5e4a939.svg", "name": "phenyldiazenyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenyldiazenyl radical"}, {"sdf": "07 Molecules/sdf/1545434ad0.sdf", "svg": "07 Molecules/_svg/1545434ad0.svg", "name": "phenyl radical", "role": "intermediate", "dashed": [], "note": "07 Molecules/phenyl radical"}, {"sdf": "07 Molecules/sdf/c97e33f22e.sdf", "svg": "07 Molecules/_svg/c97e33f22e.svg", "name": "copper(II) bromide", "role": "intermediate", "dashed": [], "note": "07 Molecules/copper(II) bromide"}, {"sdf": "07 Molecules/sdf/4136cfee5f.sdf", "svg": "07 Molecules/_svg/4136cfee5f.svg", "name": "bromobenzene", "role": "product", "dashed": [], "note": "07 Molecules/bromobenzene"}, {"sdf": "07 Molecules/sdf/de205a25a8.sdf", "svg": "07 Molecules/_svg/de205a25a8.svg", "name": "nitrogen", "role": "product", "dashed": [], "note": "07 Molecules/nitrogen"}]}, {"id": "ch24-azo-coupling", "name": "Diazonium coupling: benzenediazonium ion + phenol (as phenoxide) → 4-hydroxyazobenzene", "mols": [{"sdf": "07 Molecules/sdf/06f6225055.sdf", "svg": "07 Molecules/_svg/06f6225055.svg", "name": "phenoxide ion", "role": "reactant", "dashed": [], "note": "07 Molecules/phenoxide ion"}, {"sdf": "07 Molecules/sdf/402cb97d03.sdf", "svg": "07 Molecules/_svg/402cb97d03.svg", "name": "benzenediazonium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/benzenediazonium ion"}, {"sdf": "07 Molecules/sdf/03068e3b3f.sdf", "svg": "07 Molecules/_svg/03068e3b3f.svg", "name": "non-aromatic intermediate (cyclohexadienone)", "role": "intermediate", "dashed": [], "note": "07 Molecules/non-aromatic intermediate (cyclohexadienone)"}, {"sdf": "07 Molecules/sdf/a1ad879ffb.sdf", "svg": "07 Molecules/_svg/a1ad879ffb.svg", "name": "4-hydroxyazobenzene (E)", "role": "product", "dashed": [], "note": "07 Molecules/4-hydroxyazobenzene (E)"}]}, {"id": "ch24-pyrrole-nitration", "name": "Nitration of pyrrole at C2 (electrophilic aromatic substitution)", "mols": [{"sdf": "07 Molecules/sdf/6ab8cb142c.sdf", "svg": "07 Molecules/_svg/6ab8cb142c.svg", "name": "pyrrole", "role": "reactant", "dashed": [], "note": "07 Molecules/pyrrole"}, {"sdf": "07 Molecules/sdf/b15d7d6154.sdf", "svg": "07 Molecules/_svg/b15d7d6154.svg", "name": "nitronium ion", "role": "reagent", "dashed": [], "note": "07 Molecules/nitronium ion (electrophile)"}, {"sdf": "07 Molecules/sdf/b1f4a5450c.sdf", "svg": "07 Molecules/_svg/b1f4a5450c.svg", "name": "C2-attack cation", "role": "intermediate", "dashed": [], "note": "07 Molecules/C2-attack cation"}, {"sdf": "07 Molecules/sdf/5b6dfadb14.sdf", "svg": "07 Molecules/_svg/5b6dfadb14.svg", "name": "ethanoate", "role": "reagent", "dashed": [], "note": "07 Molecules/ethanoate (acetate) ion"}, {"sdf": "07 Molecules/sdf/56970bd7e5.sdf", "svg": "07 Molecules/_svg/56970bd7e5.svg", "name": "2-nitropyrrole", "role": "product", "dashed": [], "note": "07 Molecules/2-nitropyrrole"}]}, {"id": "ch24-amine-alpha-cleavage", "name": "α Cleavage of the N-ethylpropylamine molecular ion (mass spectrometry)", "mols": [{"sdf": "07 Molecules/sdf/0180055862.sdf", "svg": "07 Molecules/_svg/0180055862.svg", "name": "N-ethylpropylamine molecular ion (radical cation), m/z 87", "role": "reactant", "dashed": [], "note": "07 Molecules/N-ethylpropylamine molecular ion (radical cation), m-z 87"}, {"sdf": "07 Molecules/sdf/16ac7398ac.sdf", "svg": "07 Molecules/_svg/16ac7398ac.svg", "name": "N-ethylmethaniminium ion, m/z 58", "role": "product", "dashed": [], "note": "07 Molecules/N-ethylmethaniminium ion, m-z 58"}, {"sdf": "07 Molecules/sdf/95a095a864.sdf", "svg": "07 Molecules/_svg/95a095a864.svg", "name": "ethyl radical (neutral, not detected)", "role": "product", "dashed": [], "note": "07 Molecules/ethyl radical"}]}]})
```


## Protonation of an amine by water (amine basicity) and lone-pair delocalisation in aniline

<div class="mx-meta"><b>acid–base</b> · H₂O (or any acid HA) · aqueous solution, 25 °C · §24.3–24.4</div>
<div class="mx-eq">CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻  (pKa of CH₃NH₃⁺ = 10.64; pKb = 3.36)</div>

The nitrogen lone pair accepts a proton from water to give an ammonium ion; the more available the lone pair, the stronger the base. In aniline the lone pair is delocalised into the ring, so it is far less available and aniline is ~10⁶ times weaker as a base.

> [!why] Key points
> Larger pKa of the ammonium ion = stronger base; pKa + pKb = 14.
> Amides are not basic: the N lone pair is delocalised onto the C=O oxygen.
> Pyridine (pKa 5.25) is weaker than alkylamines because its lone pair is in an sp² orbital (33% s character); pyrrole is not basic because its lone pair is part of the aromatic sextet.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-amine-protonation"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Lone pair on N takes a proton from water
> ![[mech-ch24-amine-protonation-s1-d66aec994d.svg]]
> > [!step] Electrons
> > The nitrogen lone pair forms a dative (coordinate) bond to an H of water; the O–H bonding pair stays on oxygen, giving methylammonium and hydroxide ions. The equilibrium is measured by Kb (or by Ka of CH3NH3⁺).
>
> *3D:* [[07 Molecules/methylamine (truncated model of the lysine side chain)|methylamine]] · [[07 Molecules/water (Brønsted–Lowry base)|water]] · [[07 Molecules/enzyme acid H–A (modelled as methylammonium)|methylammonium ion]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide ion]]
>
>
> ### Step 2: Why aniline is a weaker base: delocalisation of the N lone pair (resonance, not a real step)
> ![[mech-ch24-amine-protonation-s2-31701f09f4.svg]]
> > [!step] Electrons
> > Moving the N lone pair into the ring puts negative charge on the ortho (and para) carbons. Aniline is stabilised by this delocalisation, but the stabilisation is lost when N is protonated (anilinium ion), so protonation is less favourable: pKa of C6H5NH3⁺ = 4.63 vs 10.64 for CH3NH3⁺.
>
> *3D:* [[07 Molecules/phenylamine (aniline)|aniline (phenylamine)]] · [[07 Molecules/anilinium ion (no delocalisation possible)|anilinium ion (no delocalisation possible)]] · [[07 Molecules/C6H7N|C6H7N]]


## SN2 alkylation of ammonia by bromoethane (and over-alkylation)

<div class="mx-meta"><b>SN2, acid–base</b> · NH₃ (excess), CH₃CH₂Br · ethanol, heat in a sealed tube · §24.6</div>
<div class="mx-eq">CH₃CH₂Br + 2 NH₃ → CH₃CH₂NH₂ + NH₄Br (plus (CH₃CH₂)₂NH, (CH₃CH₂)₃N, (CH₃CH₂)₄N⁺Br⁻)</div>

The nitrogen lone pair attacks the δ+ carbon in an SN2 step, displacing bromide; a second NH₃ removes a proton. The primary amine formed is itself a nucleophile, so further alkylation gives a mixture.

> [!why] Key points
> Using a large excess of NH₃ favours the primary amine; even so a mixture forms (1-bromooctane + 2 equiv NH₃ gives only 45% octylamine).
> Cleaner routes to primary amines: azide (NaN₃ then LiAlH₄), Gabriel synthesis, nitrile or amide reduction, reductive amination.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-ammonia-alkylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Nucleophilic attack (SN2)
> ![[mech-ch24-ammonia-alkylation-s1-f2d2724f62.svg]]
> > [!step] Electrons
> > The N lone pair attacks the δ+ carbon from the side opposite Br while the C–Br bond breaks heterolytically (one step, inversion at carbon). An ethylammonium ion and bromide form.
>
> *3D:* [[07 Molecules/ammonia (base)|ammonia]] · [[07 Molecules/bromoethane|bromoethane]] · [[07 Molecules/SN2 transition state (f2b5)|SN2 transition state]]
>
>
> ### Step 2: Deprotonation by a second ammonia
> ![[mech-ch24-ammonia-alkylation-s2-45425c59f4.svg]]
> > [!step] Electrons
> > Excess ammonia removes an N–H proton, releasing the free primary amine (ethylamine) and an ammonium ion.
>
> *3D:* [[07 Molecules/ethylammonium ion|ethylammonium ion]] · [[07 Molecules/ammonia (base)|ammonia]]
>
>
> ### Step 3: Over-alkylation: ethylamine attacks another bromoethane
> ![[mech-ch24-ammonia-alkylation-s3-5289b8c346.svg]]
> > [!step] Electrons
> > The primary amine is at least as nucleophilic as NH3, so it competes for the halide: SN2 gives the diethylammonium ion, which loses H⁺ to diethylamine. Repeats give triethylamine and finally the quaternary salt (CH3CH2)4N⁺ Br⁻.
>
> *3D:* [[07 Molecules/ethylamine|ethylamine]] · [[07 Molecules/bromoethane|bromoethane]] · [[07 Molecules/diethylamine (after deprotonation)|diethylamine (after deprotonation)]]


## Azide synthesis of a primary amine (SN2 of azide ion, then reduction)

<div class="mx-meta"><b>SN2, reduction</b> · NaN₃, LiAlH₄, then H₂O · 1. NaN₃ in ethanol (or DMF); 2. LiAlH₄ in dry ether, then aqueous work-up · §24.6</div>
<div class="mx-eq">CH₃CH₂CH₂CH₂Br → CH₃CH₂CH₂CH₂N₃ → CH₃CH₂CH₂CH₂NH₂ (+ N₂)</div>

Azide ion is an excellent nucleophile; the alkyl azide formed is not nucleophilic, so over-alkylation cannot happen. LiAlH₄ then reduces R–N3 to R–NH₂ with loss of N₂.

> [!why] Key points
> Step 2 (LiAlH₄, then H₂O): hydride adds to the azide, N₂ is expelled and the RNH⁻ formed is protonated in the work-up, giving butan-1-amine.
> Alkyl azides of low molar mass are explosive – handle with care.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-azide-synthesis"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: SN2 attack of azide ion on 1-bromobutane
> ![[mech-ch24-azide-synthesis-s1-2c13497921.svg]]
> > [!step] Electrons
> > A lone pair on a terminal N of the linear azide ion attacks the δ+ carbon; bromide leaves in the same step (SN2, backside attack).
>
> *3D:* [[07 Molecules/azide ion (from NaN3)|azide ion (from NaN3)]] · [[07 Molecules/1-bromobutane|1-bromobutane]] · [[07 Molecules/SN2 transition state (5e9d)|SN2 transition state]] · [[07 Molecules/1-azidobutane|1-azidobutane]]


## Gabriel amine synthesis (phthalimide → primary amine)

<div class="mx-meta"><b>acid–base, SN2, nucleophilic acyl substitution (addition–elimination)</b> · phthalimide, KOH, CH₃CH₂Br, NaOH(aq) · 1. KOH, ethanol; 2. R–X in DMF; 3. NaOH, H₂O, heat · §24.6</div>
<div class="mx-eq">phthalimide + CH₃CH₂Br → N-ethylphthalimide → CH₃CH₂NH₂ + phthalate</div>

The imide N–H is acidic (pKa ≈ 9) because the anion is delocalised onto two C=O groups. The anion is alkylated once by SN2 (the product has no N–H and is not nucleophilic), then two nucleophilic acyl substitutions by hydroxide release the primary amine.

> [!why] Key points
> Works only for primary (and some secondary) alkyl halides – the key step is SN2.
> Hydrazine (N₂H₄) can be used instead of NaOH for the final cleavage (Ing–Manske).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-gabriel-synthesis"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Deprotonation of the imide
> ![[mech-ch24-gabriel-synthesis-s1-0d0ae54ab4.svg]]
> > [!step] Electrons
> > Hydroxide removes the N–H proton, which lies between two carbonyl groups; the negative charge of the phthalimide anion is delocalised onto both oxygens.
>
> *3D:* [[07 Molecules/phthalimide|phthalimide]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide (from KOH)]]
>
>
> ### Step 2: SN2 alkylation of the phthalimide anion
> ![[mech-ch24-gabriel-synthesis-s2-92a06ff9cc.svg]]
> > [!step] Electrons
> > The N anion attacks the alkyl halide carbon and displaces bromide. N-Ethylphthalimide has no N–H and its N lone pair is tied up by two C=O groups, so no second alkylation occurs.
>
> *3D:* [[07 Molecules/phthalimide anion|phthalimide anion]] · [[07 Molecules/bromoethane|bromoethane]] · [[07 Molecules/SN2 transition state (8fb5)|SN2 transition state]]
>
>
> ### Step 3: Hydroxide adds to a C=O (first acyl substitution)
> ![[mech-ch24-gabriel-synthesis-s3-86ae00ecc7.svg]]
> > [!step] Electrons
> > Hydroxide attacks one δ+ carbonyl carbon; the π electrons move onto O, giving a tetrahedral alkoxide intermediate.
>
> *3D:* [[07 Molecules/N-ethylphthalimide|N-ethylphthalimide]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide]]
>
>
> ### Step 4: Collapse of the tetrahedral intermediate opens the ring
> ![[mech-ch24-gabriel-synthesis-s4-43da9d7b46.svg]]
> > [!step] Electrons
> > The C=O re-forms and the C–N bond breaks, expelling the amide nitrogen; fast proton transfer then gives a carboxylate and a neutral N–H amide.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (7c47)|tetrahedral intermediate]]
>
>
> ### Step 5: Second hydroxide attack on the remaining amide C=O
> ![[mech-ch24-gabriel-synthesis-s5-8e3dab5eca.svg]]
> > [!step] Electrons
> > On heating, a second hydroxide adds to the amide carbonyl carbon (as in amide hydrolysis, Section 21.7).
>
> *3D:* [[07 Molecules/ring-opened amide-carboxylate|ring-opened amide-carboxylate]]
>
>
> ### Step 6: Expulsion of the amine
> ![[mech-ch24-gabriel-synthesis-s6-a59eba4e23.svg]]
> > [!step] Electrons
> > The C=O re-forms and the ethylamide ion leaves; proton transfer (from the CO2H and water) gives ethylamine and the phthalate dianion.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (6e89)|tetrahedral intermediate]] · [[07 Molecules/ethylamine|ethylamine]] · [[07 Molecules/phthalate ion|phthalate ion]]


## Reductive amination of phenylpropan-2-one with ammonia (synthesis of amphetamine)

<div class="mx-meta"><b>nucleophilic addition, condensation, reduction</b> · NH₃, NaBH₄ (or NaBH(OAc)₃, or H₂/Ni) · weakly acidic methanol/ethanol, room temperature (or H₂ over Ni) · §24.6</div>
<div class="mx-eq">C₆H₅CH₂COCH₃ + NH₃ + [H] → C₆H₅CH₂CH(NH₂)CH₃ + H₂O</div>

The amine adds to the C=O to give a carbinolamine, which loses water to form an imine (as its protonated iminium ion). The C=N is then reduced by hydride, exactly as a C=O is reduced to an alcohol.

> [!why] Key points
> NH₃ → 1° amine; RNH₂ → 2° amine; R₂NH → 3° amine.
> Choose the carbonyl + amine pair by 'cutting' one C–N bond of the target; the carbon that was the C=O carbon carries an H after reduction.
> NaBH₃CN or NaBH(OAc)₃ reduce iminium ions faster than ketones, so all reagents can be mixed together.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-reductive-amination"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Nucleophilic addition of NH3 to the C=O
> ![[mech-ch24-reductive-amination-s1-f8b604f196.svg]]
> > [!step] Electrons
> > The N lone pair attacks the δ+ carbonyl carbon; the π electrons move onto O, giving a dipolar tetrahedral intermediate.
>
> *3D:* [[07 Molecules/1-phenylpropan-2-one (phenylacetone)|1-phenylpropan-2-one (phenylacetone)]] · [[07 Molecules/ammonia (base)|ammonia]]
>
>
> ### Step 2: Proton transfer gives the carbinolamine
> ![[mech-ch24-reductive-amination-s2-c3c246e482.svg]]
> > [!step] Electrons
> > A proton moves from N⁺ to O⁻ (relayed by the solvent), giving the neutral carbinolamine (amino alcohol).
>
> *3D:* [[07 Molecules/zwitterionic tetrahedral intermediate (2784)|zwitterionic tetrahedral intermediate]]
>
>
> ### Step 3: Protonation of the OH
> ![[mech-ch24-reductive-amination-s3-139a8aca87.svg]]
> > [!step] Electrons
> > The weak acid present protonates the hydroxyl group, converting it into a good leaving group (water).
>
> *3D:* [[07 Molecules/carbinolamine (1944)|carbinolamine]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|acid catalyst (H3O⁺)]]
>
>
> ### Step 4: Loss of water gives the iminium ion
> ![[mech-ch24-reductive-amination-s4-62091aa3ca.svg]]
> > [!step] Electrons
> > The N lone pair pushes in to form C=N⁺ while water leaves. (Loss of H⁺ would give the neutral imine; under the mildly acidic conditions the iminium ion is what is reduced.)
>
> *3D:* [[07 Molecules/protonated carbinolamine (cb80)|protonated carbinolamine]] · [[07 Molecules/TS - C–OH2⁺ bond breaking (c2dc)|TS: C–OH2⁺ bond breaking]]
>
>
> ### Step 5: Hydride reduction of the C=N
> ![[mech-ch24-reductive-amination-s5-d1834d912f.svg]]
> > [!step] Electrons
> > A hydride from borohydride adds to the δ+ iminium carbon and the C=N π electrons move onto N, giving the amine.
>
> *3D:* [[07 Molecules/iminium ion (16e2)|iminium ion]] · [[07 Molecules/tetrahydridoborate ion (from NaBH4)|borohydride ion (from NaBH4)]] · [[07 Molecules/amphetamine (1-phenylpropan-2-amine), racemic|amphetamine (1-phenylpropan-2-amine), racemic]]


## Biological reductive amination: glutamate 5-semialdehyde → proline (NADH)

<div class="mx-meta"><b>biological / enzymatic, nucleophilic addition, reduction</b> · NADH (truncated model), enzyme · pH 7.3, enzyme-catalysed (pyrroline-5-carboxylate reductase) · §24.6</div>
<div class="mx-eq">glutamate 5-semialdehyde → 1-pyrrolinium 5-carboxylate (+ H₂O) → proline (NADH → NAD⁺)</div>

The α-amino group adds intramolecularly to the aldehyde to form a cyclic carbinolamine, which loses water to give a cyclic iminium ion. NADH delivers hydride to the C=N carbon, giving proline.

> [!why] Key points
> Exactly the same logic as laboratory reductive amination (Figure 24.6), with NADH playing the role of NaBH₄.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-proline-biosynthesis"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Intramolecular addition of the amino group to the aldehyde
> ![[mech-ch24-proline-biosynthesis-s1-03e3ea9a0b.svg]]
> > [!step] Electrons
> > The free amino N attacks the aldehyde carbon five atoms away, forming a five-membered ring; the C=O π electrons go onto O. Proton transfer then gives the cyclic carbinolamine.
>
> *3D:* [[07 Molecules/glutamate 5-semialdehyde (amino group drawn neutral)|glutamate 5-semialdehyde (amino group drawn neutral)]]
>
>
> ### Step 2: Loss of water gives 1-pyrrolinium 5-carboxylate
> ![[mech-ch24-proline-biosynthesis-s2-975a9bffa6.svg]]
> > [!step] Electrons
> > After protonation of OH, the ring N lone pair pushes out water, forming the cyclic iminium ion.
>
> *3D:* [[07 Molecules/protonated cyclic carbinolamine (3744)|protonated cyclic carbinolamine]]
>
>
> ### Step 3: Hydride transfer from NADH
> ![[mech-ch24-proline-biosynthesis-s3-2d8659285b.svg]]
> > [!step] Electrons
> > The C4–H of the dihydropyridine ring of NADH delivers hydride to the iminium carbon; the C=N π electrons move to N. The NADH ring becomes the aromatic pyridinium ring of NAD⁺. Protonation of N gives proline (zwitterion).
>
> *3D:* [[07 Molecules/1-pyrrolinium 5-carboxylate|1-pyrrolinium 5-carboxylate]] · [[07 Molecules/NADH (truncated model - 1-methyl-1,4-dihydronicotinamide)|NADH (truncated model: 1-methyl-1,4-dihydronicotinamide)]] · [[07 Molecules/(S)-proline (zwitterion)|(S)-proline (zwitterion)]] · [[07 Molecules/NAD⁺ (truncated model - 1-methylnicotinamide cation)|NAD⁺ (truncated model)]]


## Hofmann rearrangement of propanamide to ethylamine

<div class="mx-meta"><b>rearrangement, acid–base, nucleophilic addition</b> · Br₂, NaOH(aq) · Br₂, NaOH, H₂O, warm · §24.6</div>
<div class="mx-eq">CH₃CH₂CONH₂ + Br₂ + 4 OH⁻ → CH₃CH₂NH₂ + CO₃²⁻ + 2 Br⁻ + 2 H₂O (one carbon lost as CO₂)</div>

Base and Br₂ convert the amide into an N-bromoamide anion; the alkyl group migrates from C to N as bromide leaves, giving an isocyanate. Water adds to the isocyanate to give a carbamic acid, which loses CO₂ to give an amine with one carbon fewer.

> [!why] Key points
> Net result RCONH₂ → RNH₂: the product has one carbon FEWER than the amide.
> Steps 1–2 resemble base-promoted α-bromination of a ketone; step 4 resembles a carbocation 1,2-shift; step 5 is nucleophilic addition to C=O.
> Aryl amides work too: benzamide → aniline.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-hofmann-rearrangement"})
```

> [!steps]- Curly arrows · 6 steps
> ### Step 1: Base removes an N–H proton
> ![[mech-ch24-hofmann-rearrangement-s1-c153ca1c7a.svg]]
> > [!step] Electrons
> > The amide N–H is weakly acidic (anion delocalised onto O); hydroxide removes it to give an amide anion.
>
> *3D:* [[07 Molecules/propanamide|propanamide]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide]]
>
>
> ### Step 2: N-Bromination
> ![[mech-ch24-hofmann-rearrangement-s2-22c9e80743.svg]]
> > [!step] Electrons
> > The nitrogen anion attacks Br2 (like enolate bromination), displacing bromide and giving the N-bromoamide.
>
> *3D:* [[07 Molecules/amide anion|amide anion]] · [[07 Molecules/bromine|bromine]]
>
>
> ### Step 3: Second deprotonation
> ![[mech-ch24-hofmann-rearrangement-s3-331394ae15.svg]]
> > [!step] Electrons
> > The remaining N–H is now more acidic (electron-withdrawing Br); hydroxide removes it to give a resonance-stabilised bromoamide anion.
>
> *3D:* [[07 Molecules/N-bromopropanamide|N-bromopropanamide]]
>
>
> ### Step 4: Rearrangement: ethyl migrates C → N as Br⁻ leaves
> ![[mech-ch24-hofmann-rearrangement-s4-3eb09dc9fe.svg]]
> > [!step] Electrons
> > In one concerted step the ethyl group moves (with its bonding pair) from the carbonyl carbon to nitrogen, the N–Br bond breaks and the N lone pair forms the C=N bond: an isocyanate (R–N=C=O) forms. The migrating group keeps its configuration.
>
> *3D:* [[07 Molecules/bromoamide anion|bromoamide anion]] · [[07 Molecules/TS of the 1,2-shift|TS of the 1,2-shift]]
>
>
> ### Step 5: Hydroxide adds to the isocyanate; N is protonated
> ![[mech-ch24-hofmann-rearrangement-s5-fead617b9d.svg]]
> > [!step] Electrons
> > Hydroxide (or water) attacks the very electrophilic central carbon of the isocyanate; the C=N π electrons move to N, which picks up a proton from water. The product is a carbamic acid.
>
> *3D:* [[07 Molecules/ethyl isocyanate|ethyl isocyanate]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide]]
>
>
> ### Step 6: Decarboxylation of the carbamate
> ![[mech-ch24-hofmann-rearrangement-s6-e3b9d130b7.svg]]
> > [!step] Electrons
> > In base the carbamic acid is deprotonated to a carbamate, which spontaneously loses CO2: the C–N bond breaks and N is protonated by water, giving ethylamine. (In NaOH the CO2 ends up as carbonate.)
>
> *3D:* [[07 Molecules/N-ethylcarbamate ion|N-ethylcarbamate ion]] · [[07 Molecules/ethylamine|ethylamine]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Curtius rearrangement: benzoyl chloride → benzoyl azide → phenyl isocyanate → aniline

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination), rearrangement</b> · NaN₃, heat, H₂O · 1. NaN₃ (acetone/water, 0 °C); 2. heat (loses N₂); 3. H₂O, heat · §24.6</div>
<div class="mx-eq">C₆H₅COCl + NaN₃ → C₆H₅CON₃ → C₆H₅N=C=O + N₂ → (H₂O) C₆H₅NH₂ + CO₂</div>

Azide ion replaces chloride by addition–elimination to give an acyl azide. On heating, the R group migrates from C to N as N₂ leaves (a superb leaving group), giving an isocyanate, which water converts to the amine and CO₂.

> [!why] Key points
> Like the Hofmann rearrangement, RCOX → RNH₂ with loss of one carbon, and the migrating group keeps its configuration.
> Heating the acyl azide in an alcohol instead of water traps the isocyanate as a carbamate (urethane).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-curtius-rearrangement"})
```

> [!steps]- Curly arrows · 5 steps
> ### Step 1: Azide ion adds to the acyl chloride
> ![[mech-ch24-curtius-rearrangement-s1-d8f2a0f968.svg]]
> > [!step] Electrons
> > A terminal N lone pair of azide attacks the δ+ carbonyl carbon; the C=O π electrons go onto O (tetrahedral intermediate).
>
> *3D:* [[07 Molecules/azide ion (from NaN3)|azide ion]] · [[07 Molecules/benzoyl chloride|benzoyl chloride]]
>
>
> ### Step 2: Chloride is expelled
> ![[mech-ch24-curtius-rearrangement-s2-a07801e56f.svg]]
> > [!step] Electrons
> > The C=O re-forms and Cl⁻ (the best leaving group) departs, giving benzoyl azide.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (6ecb)|tetrahedral intermediate]]
>
>
> ### Step 3: Rearrangement with loss of N2 (on heating)
> ![[mech-ch24-curtius-rearrangement-s3-b9e930e659.svg]]
> > [!step] Electrons
> > Drawn from the N⁻/N≡N⁺ resonance form: the phenyl group migrates from C to N, the N–N bond breaks so N2 leaves, and the N lone pair forms the C=N bond – phenyl isocyanate forms.
>
> *3D:* [[07 Molecules/benzoyl azide (acyl azide)|benzoyl azide (acyl azide)]] · [[07 Molecules/TS of the concerted 1,2-shift|TS of the concerted 1,2-shift]]
>
>
> ### Step 4: Water adds to the isocyanate
> ![[mech-ch24-curtius-rearrangement-s4-5a9537b896.svg]]
> > [!step] Electrons
> > The water oxygen attacks the central carbon, the C=N π electrons move to N, and proton transfer (via solvent) from O to N gives N-phenylcarbamic acid.
>
> *3D:* [[07 Molecules/phenyl isocyanate|phenyl isocyanate]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]
>
>
> ### Step 5: Loss of CO2 from the carbamic acid
> ![[mech-ch24-curtius-rearrangement-s5-781df8062f.svg]]
> > [!step] Electrons
> > Proton transfer from O to N together with C–N bond cleavage (via a cyclic, solvent-assisted pathway) releases CO2 and aniline.
>
> *3D:* [[07 Molecules/N-phenylcarbamic acid|N-phenylcarbamic acid]] · [[07 Molecules/phenylamine (aniline)|aniline]] · [[07 Molecules/carbon dioxide|carbon dioxide]]


## Hofmann elimination of pentan-2-amine (exhaustive methylation, then E2) → pent-1-ene

<div class="mx-meta"><b>SN2, E2</b> · CH₃I (excess), Ag₂O, H₂O, heat · 1. excess CH₃I (with mild base); 2. Ag₂O in water (I⁻ → OH⁻); 3. heat (100–200 °C) · §24.7</div>
<div class="mx-eq">CH₃CH₂CH₂CH(NH₂)CH₃ → [CH₃CH₂CH₂CH(N(CH₃)₃)CH₃]⁺ OH⁻ → CH₂=CHCH₂CH₂CH₃ + N(CH₃)₃ + H₂O</div>

Excess iodomethane converts the amine (poor leaving group) into a quaternary ammonium ion (good leaving group, N(CH₃)₃). Ag₂O swaps I⁻ for OH⁻, and on heating hydroxide removes a β-H in an anti-periplanar E2 step. The bulky leaving group makes the base take the most accessible H, so the LESS substituted alkene (Hofmann product) is major.

> [!why] Key points
> Non-Zaitsev (Hofmann) regiochemistry: pent-1-ene major, pent-2-ene minor – the bulky –N(CH₃)₃⁺ group makes the internal CH₂ hydrogens less accessible.
> Cyclic amines (e.g. piperidine) need two Hofmann eliminations to remove N completely.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-hofmann-elimination"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Methylation of nitrogen (SN2, shown for the last of three)
> ![[mech-ch24-hofmann-elimination-s1-9097b16d38.svg]]
> > [!step] Electrons
> > The N lone pair attacks CH3 of iodomethane, displacing iodide (SN2). The first two methylations are each followed by loss of H⁺; the third gives the quaternary ammonium iodide.
>
> *3D:* [[07 Molecules/N,N-dimethylpentan-2-amine (after two methylations)|N,N-dimethylpentan-2-amine (after two methylations)]] · [[07 Molecules/iodomethane|iodomethane]] · [[07 Molecules/SN2 transition state (10b3)|SN2 transition state]]
>
>
> ### Step 2: E2 elimination (anti-periplanar) from the terminal CH3
> ![[mech-ch24-hofmann-elimination-s2-194500a0b0.svg]]
> > [!step] Electrons
> > Hydroxide (from Ag2O/H2O) removes an H from the less hindered primary β-carbon; the C–H electrons form the C=C π bond as the C–N bond breaks and neutral trimethylamine leaves. One concerted step; H and N(CH3)3⁺ anti-periplanar.
>
> *3D:* [[07 Molecules/(pentan-2-yl)trimethylammonium ion|(pentan-2-yl)trimethylammonium ion]] · [[07 Molecules/hydroxide ion – conjugate base|hydroxide (from Ag2O + H2O)]] · [[07 Molecules/E2 transition state (7a23)|E2 transition state]] · [[07 Molecules/pent-1-ene|pent-1-ene (major, Hofmann product)]] · [[07 Molecules/trimethylamine|trimethylamine]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Biological Hofmann-type elimination: adenylosuccinate → fumarate + AMP

<div class="mx-meta"><b>biological / enzymatic, elimination (other)</b> · enzyme base (histidine, truncated as imidazole) · adenylosuccinate lyase, pH 7.3 · §24.7</div>
<div class="mx-eq">adenylosuccinate → fumarate + adenosine monophosphate (AMP)</div>

A basic enzyme residue removes the acidic H next to a carboxylate, and the positively charged (protonated) nitrogen of the adenine unit leaves, forming the C=C of fumarate – a biological version of the Hofmann elimination using a protonated ammonium ion as the leaving group.

> [!why] Key points
> In cells the leaving group is a protonated amine rather than a quaternary –N(CH₃)₃⁺.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-adenylosuccinate-elimination"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Base removes H; protonated N leaves
> ![[mech-ch24-adenylosuccinate-elimination-s1-6f74dfb6de.svg]]
> > [!step] Electrons
> > The enzyme base takes the β-H; the C–H electrons form the C=C bond and the C–N bond electrons go to nitrogen, so the adenine amine (AMP) is expelled. Fumarate (the E isomer) forms. The acidic H (next to a CO2⁻) suggests the enzyme reaction is E1cB-like.
>
> *3D:* [[07 Molecules/imidazole (truncated model of enzyme histidine base)|imidazole (truncated model of enzyme histidine)]] · [[07 Molecules/adenylosuccinate (truncated model - 9-methyladenine)|adenylosuccinate (truncated model: 9-methyladenine)]] · [[07 Molecules/fumarate (planar, achiral, prochiral faces)|fumarate]] · [[07 Molecules/AMP (truncated model - 9-methyladenine)|AMP (truncated model: 9-methyladenine)]]


## Acylation of aniline with ethanoyl chloride (forming acetanilide)

<div class="mx-meta"><b>nucleophilic acyl substitution (addition–elimination)</b> · CH₃COCl (or (CH₃CO)₂O), pyridine or a second equivalent of amine · room temperature, base to remove HCl · §24.7–24.8</div>
<div class="mx-eq">C₆H₅NH₂ + CH₃COCl → C₆H₅NHCOCH₃ + HCl</div>

The amine lone pair adds to the acyl chloride carbonyl; the tetrahedral intermediate expels Cl⁻ and loses H⁺. The amide formed is much less nucleophilic (lone pair delocalised onto O), so the reaction stops after one acylation. This is how an –NH₂ group is 'protected' before electrophilic substitution.

> [!why] Key points
> The –NHCOCH₃ group is still o,p-directing and activating, but only moderately – so bromination gives a monobromo product and Friedel–Crafts reactions work. Hydrolysis (NaOH(aq) or H₃O⁺, heat) removes the acetyl group afterwards.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-amine-acylation"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Nucleophilic addition to C=O
> ![[mech-ch24-amine-acylation-s1-fc6959de8e.svg]]
> > [!step] Electrons
> > The N lone pair attacks the δ+ carbonyl carbon; the π electrons move onto O.
>
> *3D:* [[07 Molecules/phenylamine (aniline)|aniline]] · [[07 Molecules/ethanoyl chloride (acetyl chloride)|ethanoyl chloride]]
>
>
> ### Step 2: Elimination of chloride
> ![[mech-ch24-amine-acylation-s2-ee1532d3c8.svg]]
> > [!step] Electrons
> > The C=O re-forms and Cl⁻ is expelled.
>
> *3D:* [[07 Molecules/tetrahedral intermediate (2f25)|tetrahedral intermediate]]
>
>
> ### Step 3: Deprotonation
> ![[mech-ch24-amine-acylation-s3-d7f314468d.svg]]
> > [!step] Electrons
> > Pyridine (or a second molecule of amine) removes H⁺ from N, giving the neutral amide N-phenylethanamide (acetanilide).
>
> *3D:* [[07 Molecules/protonated amide|protonated amide]] · [[07 Molecules/pyridine|pyridine]] · [[07 Molecules/N-phenylethanamide (acetanilide)|N-phenylethanamide (acetanilide)]]


## Bromination of aniline (electrophilic aromatic substitution, no catalyst)

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · Br₂ (aq) · bromine water, room temperature, no Lewis acid needed · §24.8</div>
<div class="mx-eq">C₆H₅NH₂ + 3 Br₂ → 2,4,6-tribromoaniline + 3 HBr (white precipitate)</div>

The N lone pair pushes electron density into the ring, so the ring is nucleophilic enough to polarise and attack Br₂ without a catalyst. The arenium ion is extra-stabilised by an iminium resonance form (positive charge on N) when attack is ortho or para. Substitution repeats at both ortho positions and the para position.

> [!why] Key points
> To stop at one bromine, protect the amine first: acetanilide (CH₃CONH–) is less activating, and gives mainly the para product.
> In strongly acidic solution aniline is protonated (C₆H₅NH₃⁺), which is deactivating and meta-directing.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-aniline-bromination"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Para carbon attacks Br2 (rate-determining)
> ![[mech-ch24-aniline-bromination-s1-c10635bdc2.svg]]
> > [!step] Electrons
> > Drawn with the N lone pair pushing: π electrons flow from N through the ring so that C4 (para) forms a bond to Br while the Br–Br bond breaks. The resulting arenium ion has its positive charge on N (iminium form) – an especially stable resonance form.
>
> *3D:* [[07 Molecules/phenylamine (aniline)|aniline]] · [[07 Molecules/bromine|bromine]] · [[07 Molecules/TS for Br–Br cleavage|TS for Br–Br cleavage]]
>
>
> ### Step 2: Loss of H⁺ restores aromaticity
> ![[mech-ch24-aniline-bromination-s2-03da10329a.svg]]
> > [!step] Electrons
> > Bromide (or water) removes the H from the sp³ carbon; the electrons flow back round the ring to nitrogen, restoring the aromatic ring: 4-bromoaniline. Both ortho positions then react in the same way.
>
> *3D:* [[07 Molecules/arenium (iminium) ion|arenium (iminium) ion]] · [[07 Molecules/4-bromoaniline (goes on to 2,4,6-tribromoaniline)|4-bromoaniline (goes on to 2,4,6-tribromoaniline)]]


## Diazotization of aniline (formation of benzenediazonium ion with HNO2)

<div class="mx-meta"><b>acid–base, addition (other), tautomerism</b> · NaNO₂, H₂SO₄ or HCl (aq) · 0–5 °C (diazonium salts decompose on warming) · §24.8</div>
<div class="mx-eq">C₆H₅NH₂ + HNO₂ + H⁺ → C₆H₅N₂⁺ + 2 H₂O</div>

Acid converts nitrous acid into the nitrosonium ion NO⁺. The amine nitrogen attacks NO⁺ to give an N-nitrosamine, which tautomerises (via proton transfers) to a diazohydroxide, Ar–N=N–OH. Protonation of the OH and loss of water gives the arenediazonium ion.

> [!why] Key points
> Arenediazonium ions are stabilised by conjugation with the ring and are kept at 0–5 °C; above ~10 °C they react with water to give phenol + N₂.
> Alkyl diazonium ions lose N₂ at once to give carbocations (mixtures of alcohols/alkenes).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-diazotization"})
```

> [!steps]- Curly arrows · 8 steps
> ### Step 1: Protonation of nitrous acid
> ![[mech-ch24-diazotization-s1-dce184efe6.svg]]
> > [!step] Electrons
> > The strong acid protonates the OH of HNO2 (made in situ from NaNO2 + acid).
>
> *3D:* [[07 Molecules/nitrous acid|nitrous acid]] · [[07 Molecules/oxonium (hydronium) ion – conjugate acid|H3O⁺ (from H2SO4)]]
>
>
> ### Step 2: Loss of water gives the nitrosonium ion
> ![[mech-ch24-diazotization-s2-a4bd57895d.svg]]
> > [!step] Electrons
> > An O lone pair forms a third N–O bond as water leaves, giving NO⁺ (nitrosonium), the electrophile.
>
> *3D:* [[07 Molecules/protonated nitrous acid|protonated nitrous acid]]
>
>
> ### Step 3: Aniline nitrogen attacks NO⁺
> ![[mech-ch24-diazotization-s3-603e18778d.svg]]
> > [!step] Electrons
> > The amine lone pair bonds to the N of NO⁺; one π pair moves onto O.
>
> *3D:* [[07 Molecules/phenylamine (aniline)|aniline]] · [[07 Molecules/nitrosonium ion|nitrosonium ion]]
>
>
> ### Step 4: Deprotonation gives the N-nitrosamine
> ![[mech-ch24-diazotization-s4-a8657d36e7.svg]]
> > [!step] Electrons
> > Water removes a proton from the positive nitrogen.
>
> *3D:* [[07 Molecules/N-nitrosoanilinium ion|N-nitrosoanilinium ion]]
>
>
> ### Step 5: Protonation on oxygen
> ![[mech-ch24-diazotization-s5-1c9b7d7266.svg]]
> > [!step] Electrons
> > The N=O oxygen is protonated (the first half of a tautomerisation, like keto → enol).
>
> *3D:* [[07 Molecules/N-nitrosoaniline (N-nitrosamine)|N-nitrosoaniline (N-nitrosamine)]]
>
>
> ### Step 6: Loss of N–H gives the diazohydroxide
> ![[mech-ch24-diazotization-s6-1e5d87bba7.svg]]
> > [!step] Electrons
> > Water removes the N–H proton; the electrons form the N=N double bond and the N=O π pair moves onto O, giving Ar–N=N–OH.
>
> *3D:* [[07 Molecules/O-protonated nitrosamine|O-protonated nitrosamine]]
>
>
> ### Step 7: Protonation of the OH
> ![[mech-ch24-diazotization-s7-2d2543ecee.svg]]
> > [!step] Electrons
> > Acid protonates the hydroxyl group to make a good leaving group.
>
> *3D:* [[07 Molecules/benzenediazohydroxide|benzenediazohydroxide]]
>
>
> ### Step 8: Loss of water gives the diazonium ion
> ![[mech-ch24-diazotization-s8-a339646c16.svg]]
> > [!step] Electrons
> > The lone pair on the ring-bonded N forms a third N–N bond as water leaves, giving the linear benzenediazonium ion, Ar–N⁺≡N.
>
> *3D:* [[07 Molecules/protonated diazohydroxide|protonated diazohydroxide]] · [[07 Molecules/benzenediazonium ion|benzenediazonium ion]] · [[07 Molecules/water (Brønsted–Lowry base)|water]]


## Sandmeyer reaction: benzenediazonium + CuBr → bromobenzene (radical pathway)

<div class="mx-meta"><b>radical substitution, organometallic</b> · CuBr (CuCl, CuCN analogous) · warm aqueous solution of the diazonium salt with CuBr/HBr · §24.8</div>
<div class="mx-eq">C₆H₅N₂⁺ + Br⁻ → C₆H₅Br + N₂ (Cu(I) catalyst)</div>

Copper(I) gives one electron to the diazonium ion; the aryldiazenyl radical loses N₂ to give an aryl radical, which abstracts Br from the copper(II) bromide, regenerating copper(I).

> [!why] Key points
> CuCl → ArCl; CuCN → ArCN; Cu₂O/Cu(NO₃)₂ in water → ArOH. NaI (no copper) → ArI; H₃PO₂ replaces N₂⁺ by H.
> The diazonio route lets you place groups that direct EAS could not (e.g. 3,5-dibromotoluene from p-toluidine).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-sandmeyer-reaction"})
```

> [!steps]- Curly arrows · 3 steps
> ### Step 1: Single-electron transfer from Cu(I)
> ![[mech-ch24-sandmeyer-reaction-s1-6b26751f26.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movement: one electron passes from copper(I) to the diazonium ion, giving an aryldiazenyl radical and copper(II) (which binds bromide).
>
> *3D:* [[07 Molecules/benzenediazonium ion|benzenediazonium ion]] · [[07 Molecules/copper(I) bromide|copper(I) bromide]]
>
>
> ### Step 2: Loss of N2 gives the aryl radical
> ![[mech-ch24-sandmeyer-reaction-s2-c874be2132.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movements: the C–N bond breaks homolytically – one electron stays on carbon, the other pairs with the unpaired electron on N to form the N≡N triple bond. Very stable N2 is released.
>
> *3D:* [[07 Molecules/phenyldiazenyl radical|phenyldiazenyl radical]]
>
>
> ### Step 3: Bromine atom transfer from Cu(II)
> ![[mech-ch24-sandmeyer-reaction-s3-739a26f5d7.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movements: the aryl radical's electron and one electron of the Cu–Br bond form the new C–Br bond; the other electron returns to copper, regenerating Cu(I).
>
> *3D:* [[07 Molecules/phenyl radical|phenyl radical]] · [[07 Molecules/copper(II) bromide|copper(II) bromide]] · [[07 Molecules/bromobenzene|bromobenzene]] · [[07 Molecules/nitrogen|nitrogen]]


## Diazonium coupling: benzenediazonium ion + phenol (as phenoxide) → 4-hydroxyazobenzene

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · phenol, NaOH(aq) · 0–5 °C, mildly alkaline solution · §24.8</div>
<div class="mx-eq">C₆H₅N₂⁺ + C₆H₅O⁻ → 4-HOC6H4N=NC₆H₅ (orange/yellow azo dye) after work-up</div>

The diazonium ion is a weak electrophile, so it only attacks very electron-rich rings such as phenoxide or arylamines. Attack occurs at the para position (an EAS reaction); loss of H⁺ restores aromaticity and gives the conjugated azo compound.

> [!why] Key points
> With N,N-dimethylaniline the product is p-(dimethylamino)azobenzene (butter yellow).
> The extended conjugation (two rings linked through –N=N–) makes azo compounds absorb visible light – they are dyes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-azo-coupling"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: Para carbon of phenoxide attacks the terminal N
> ![[mech-ch24-azo-coupling-s1-193b980981.svg]]
> > [!step] Electrons
> > The O⁻ lone pair pushes electron density through the ring so the para carbon bonds to the terminal N of the diazonium ion; one N≡N π pair moves onto the inner N, neutralising it.
>
> *3D:* [[07 Molecules/phenoxide ion|phenoxide ion]] · [[07 Molecules/benzenediazonium ion|benzenediazonium ion]]
>
>
> ### Step 2: Deprotonation restores the aromatic ring
> ![[mech-ch24-azo-coupling-s2-057f4a46e3.svg]]
> > [!step] Electrons
> > Hydroxide removes the H on the sp³ carbon; the electrons flow back to oxygen, re-forming the aromatic ring. Acidification gives 4-hydroxyazobenzene.
>
> *3D:* [[07 Molecules/non-aromatic intermediate (cyclohexadienone)|non-aromatic intermediate (cyclohexadienone)]] · [[07 Molecules/4-hydroxyazobenzene (E)|4-hydroxyazobenzene (E)]]


## Nitration of pyrrole at C2 (electrophilic aromatic substitution)

<div class="mx-meta"><b>electrophilic aromatic substitution</b> · HNO₃, (CH₃CO)₂O · ethanoic anhydride, 10 °C (mild – pyrrole polymerises in strong acid) · §24.9</div>
<div class="mx-eq">pyrrole + NO₂⁺ → 2-nitropyrrole + H⁺</div>

Pyrrole is much more reactive than benzene because the N lone pair is part of the π system and pushes electron density onto the ring carbons. Attack at C2 gives a cation with three resonance forms (one with + on N), more stable than the two-form cation from C3 attack.

> [!why] Key points
> Pyridine, by contrast, reacts only under drastic conditions and at C3 (the N withdraws electrons and is protonated/complexed by the electrophile).
> Indole reacts at C3 (attack there keeps the benzene ring intact).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-pyrrole-nitration"})
```

> [!steps]- Curly arrows · 2 steps
> ### Step 1: C2 attacks the nitronium ion
> ![[mech-ch24-pyrrole-nitration-s1-416dca2ba0.svg]]
> > [!step] Electrons
> > Drawn with the N lone pair pushing: electrons flow N → C5=C4 → C3=C2 so that C2 bonds to the N of NO2⁺, and one N=O π pair moves onto O. The cation shown (+ on N) is one of three resonance forms for C2 attack.
>
> *3D:* [[07 Molecules/pyrrole|pyrrole]] · [[07 Molecules/nitronium ion (electrophile)|nitronium ion]]
>
>
> ### Step 2: Loss of H⁺ from C2
> ![[mech-ch24-pyrrole-nitration-s2-4c5f739049.svg]]
> > [!step] Electrons
> > Ethanoate removes the H from C2; the electrons flow round to nitrogen and the aromatic sextet is restored: 2-nitropyrrole.
>
> *3D:* [[07 Molecules/C2-attack cation|C2-attack cation]] · [[07 Molecules/ethanoate (acetate) ion|ethanoate]] · [[07 Molecules/2-nitropyrrole|2-nitropyrrole]]


## α Cleavage of the N-ethylpropylamine molecular ion (mass spectrometry)

<div class="mx-meta"><b>elimination (other)</b> · electron impact (70 eV) · gas phase, mass spectrometer · §24.10</div>
<div class="mx-eq">[CH₃CH₂NHCH₂CH₂CH₃]•+ (m/z 87) → CH₃CH₂NH=CH₂⁺ (m/z 58) + •CH₂CH₃</div>

Ionisation removes one of the nitrogen's lone-pair electrons. The C–C bond nearest to N (the α,β bond) then breaks homolytically: an alkyl radical leaves and a resonance-stabilised iminium cation is detected.

> [!why] Key points
> Cleavage on the other side (losing •CH₃ from the ethyl group) gives CH₂=NH⁺CH₂CH₂CH₃, m/z 72.
> Nitrogen rule: one N → odd molecular mass (87).

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/mechanim", {id: "ch24-amine-alpha-cleavage"})
```

> [!steps]- Curly arrows · 1 step
> ### Step 1: Homolysis of the Cα–Cβ bond
> ![[mech-ch24-amine-alpha-cleavage-s1-fa0f9a826c.svg]]
> > [!step] Electrons
> > Single-electron (fish-hook) movements: one electron of the C–C bond leaves with the ethyl radical; the other pairs with the unpaired N electron to form a C=N π bond, giving the iminium ion CH3CH2NH⁺=CH2 (m/z 58).
>
> *3D:* [[07 Molecules/N-ethylpropylamine molecular ion (radical cation), m-z 87|N-ethylpropylamine molecular ion (radical cation), m/z 87]] · [[07 Molecules/N-ethylmethaniminium ion, m-z 58|N-ethylmethaniminium ion, m/z 58]] · [[07 Molecules/ethyl radical|ethyl radical (neutral, not detected)]]

> [!pagefoot]
> [[Chapters|← Back to Chapters]] [[00 Home|⌂ Home]]
