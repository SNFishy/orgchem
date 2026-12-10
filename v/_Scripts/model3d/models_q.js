// Explain-it-back questions for the 3D models: Q({ modelId: [[question, model answer, [mark points]], ...] })
// Every answer is taken from the OpenStax chapters (1-31) that the model belongs to.
Q({
  // ---------------------------------------------------------------- stereochemistry
  mirror: [
    ["Why can't a chiral molecule be superimposed on its mirror image?", "A chiral molecule has no plane of symmetry. Usually it has a carbon bonded to four different groups (a chirality centre), so turning the mirror image any way never lines up all four groups at once.", ["no plane of symmetry", "four different groups", "chirality centre"]],
    ["How do two enantiomers differ in their physical properties?", "Enantiomers have identical melting points, boiling points, solubilities and densities. They differ only in the direction they rotate plane-polarised light: equal amounts in opposite directions.", ["same melting and boiling point", "rotate plane-polarised light", "opposite directions"]]
  ],
  rs: [
    ["Describe how you assign R or S to a chirality centre.", "Rank the four groups by the Cahn-Ingold-Prelog rules (higher atomic number first). Turn the molecule so the lowest-priority group (4) points away from you. If 1→2→3 runs clockwise the centre is R; anticlockwise it is S.", ["rank by atomic number", "lowest priority points away", "clockwise is R", "anticlockwise is S"]],
    ["Two groups both start with carbon. How do you decide which has higher priority?", "Look at the next atoms out: list the three atoms attached to each carbon in order and compare them at the first point of difference. A double bond counts its atom twice.", ["next atoms out", "first point of difference", "double bond counts twice"]]
  ],
  ez: [
    ["Why can't the two ends of a C=C double bond rotate freely?", "Rotation would twist the two p orbitals out of line and break the π bond, which costs about 350 kJ/mol. That is far more than is available at room temperature, so cis and trans (E and Z) isomers do not interconvert.", ["break the pi bond", "p orbitals out of line", "350 kJ/mol"]],
    ["How do you decide whether an alkene is E or Z?", "On each carbon rank the two groups by the Cahn-Ingold-Prelog rules. If the two higher-priority groups are on the same side the alkene is Z (zusammen); on opposite sides it is E (entgegen).", ["higher priority groups", "same side Z", "opposite sides E"]]
  ],
  meso: [
    ["Why is meso-tartaric acid not optically active even though it has two chirality centres?", "It has an internal plane of symmetry: one half is the mirror image of the other (one centre R, the other S). The molecule is superimposable on its mirror image, so it is achiral and does not rotate plane-polarised light.", ["plane of symmetry", "R and S", "achiral", "superimposable"]],
    ["How many stereoisomers does tartaric acid have, and why not four?", "Three: the (R,R) and (S,S) enantiomers and the meso form. The (R,S) and (S,R) forms are the same compound because the molecule is symmetrical, so 2² = 4 drops to 3.", ["three", "R,R and S,S enantiomers", "meso", "R,S same as S,R"]]
  ],
  ringstereo: [
    ["Is cis-1,2-dimethylcyclohexane chiral?", "No. It has a plane of symmetry (or its two chair forms are mirror images that interconvert by ring flipping), so it is a meso-type, achiral compound. trans-1,2-Dimethylcyclohexane is chiral and exists as a pair of enantiomers.", ["achiral", "plane of symmetry", "trans is chiral"]]
  ],
  faces: [
    ["What are the Re and Si faces of a carbonyl group?", "A trigonal carbonyl carbon with three different groups is prochiral. Rank the three groups by the CIP rules and look at one face: if 1→2→3 runs clockwise you are looking at the Re face, anticlockwise is the Si face.", ["prochiral", "rank the three groups", "clockwise Re", "anticlockwise Si"]],
    ["Why does adding a nucleophile to butan-2-one in a test tube give a racemic product?", "The two faces of the flat carbonyl are equally open to attack, so attack from the Re face and the Si face happens equally often, giving equal amounts of the two enantiomers. Enzymes give one enantiomer because they hold the substrate so only one face is reached.", ["planar carbonyl", "both faces equally", "equal amounts", "racemic"]]
  ],
  amineinv: [
    ["Why can't most amines with three different groups be separated into enantiomers?", "The nitrogen turns inside out (pyramidal inversion) through a flat sp² transition state with a low barrier of about 25 kJ/mol. This happens very rapidly at room temperature, so the two enantiomers interconvert.", ["pyramidal inversion", "planar sp2 transition state", "low barrier", "rapid interconversion"]]
  ],
  // ---------------------------------------------------------------- conformations
  ethane: [
    ["Why is the staggered conformation of ethane lower in energy than the eclipsed one?", "In the eclipsed conformation the C–H bonds on the two carbons line up, giving torsional strain (12 kJ/mol in total, 4 kJ/mol per H/H eclipsing). In the staggered conformation the bonds are as far apart as possible (60°).", ["torsional strain", "12 kJ/mol", "bonds as far apart as possible"]]
  ],
  butane: [
    ["Put the conformations of butane in order of energy and explain why.", "Anti (CH₃ groups 180° apart) is lowest. Gauche (60°) is 3.8 kJ/mol higher because of steric strain between the methyls. Eclipsed with CH₃/H eclipsing is 16 kJ/mol, and the fully eclipsed conformation with CH₃/CH₃ eclipsed is highest at 19 kJ/mol.", ["anti lowest", "gauche 3.8 kJ/mol steric strain", "methyls eclipsed highest 19 kJ/mol"]]
  ],
  chairflip: [
    ["What happens to axial and equatorial positions during a ring flip?", "Every axial position becomes equatorial and every equatorial position becomes axial. Groups that were up stay up. The flip passes through the higher-energy half-chair and twist-boat forms.", ["axial becomes equatorial", "equatorial becomes axial", "up stays up", "twist-boat"]],
    ["Why does methylcyclohexane prefer the methyl group equatorial?", "An axial methyl has 1,3-diaxial interactions (steric strain) with the two axial hydrogens on the same side of the ring, costing 7.6 kJ/mol. At room temperature this gives about 95% equatorial and 5% axial.", ["1,3-diaxial interactions", "steric strain", "7.6 kJ/mol", "95% equatorial"]]
  ],
  chairs: [
    ["Why is cyclohexane free of angle strain in the chair conformation?", "In the chair all C–C–C angles are close to the tetrahedral 109.5° and all neighbouring C–H bonds are staggered, so there is neither angle strain nor torsional strain.", ["109.5°", "staggered", "no angle strain", "no torsional strain"]]
  ],
  glucosechair: [
    ["Why is β-D-glucopyranose the most abundant form of glucose in solution?", "In the chair of β-D-glucopyranose every substituent, including the anomeric OH, is equatorial, so it has the least steric strain. The α and β anomers interconvert by mutarotation and reach about 37% α : 63% β.", ["all substituents equatorial", "anomeric OH", "mutarotation", "37 : 63"]]
  ],
  // ---------------------------------------------------------------- orbitals
  ao: [
    ["Describe the shapes of s and p orbitals.", "An s orbital is spherical with the nucleus at its centre. A p orbital is dumbbell-shaped: two lobes of opposite phase on either side of the nucleus with a node between them. The three 2p orbitals point along the x, y and z axes at 90° to each other.", ["s spherical", "p dumbbell two lobes", "node", "90°"]]
  ],
  hybrid: [
    ["How are sp³, sp² and sp hybrid orbitals arranged, and why?", "sp³: four hybrids pointing to the corners of a tetrahedron (109.5°). sp²: three hybrids in a plane at 120°, with one unhybridised p orbital at right angles. sp: two hybrids at 180°, with two p orbitals left over. The hybrids point as far apart as possible.", ["sp3 109.5° tetrahedral", "sp2 120° trigonal planar", "sp 180° linear", "unhybridised p orbital"]]
  ],
  pibond: [
    ["How is the π bond in ethene formed, and where is its electron density?", "Each carbon is sp² hybridised. The unhybridised p orbitals on the two carbons overlap sideways, giving a π bond with electron density above and below the plane of the molecule, not between the nuclei.", ["sp2", "sideways overlap of p orbitals", "above and below the plane"]]
  ],
  ethyne: [
    ["Describe the bonding in ethyne.", "Each carbon is sp hybridised, giving a linear molecule (180°). One σ bond comes from sp–sp overlap; two π bonds come from two pairs of p orbitals at right angles, making a cylinder of electron density. C≡C is short (120 pm) and strong.", ["sp hybridised", "linear 180°", "one sigma two pi", "120 pm"]]
  ],
  polyene: [
    ["What happens to the HOMO–LUMO gap as a conjugated polyene gets longer?", "Each extra double bond adds more molecular orbitals and the HOMO and LUMO move closer together. A smaller gap means longer-wavelength light is absorbed, which is why long conjugated systems such as β-carotene are coloured.", ["HOMO-LUMO gap gets smaller", "longer wavelength absorbed", "coloured"]],
    ["Which molecular orbital is the HOMO of buta-1,3-diene, and how many nodes does it have?", "Four p orbitals give four π MOs, ψ1 to ψ4, holding four electrons. ψ1 and ψ2 are filled, so ψ2 is the HOMO. It has one node between C2 and C3.", ["four MOs", "psi2 is the HOMO", "one node"]]
  ],
  benzene: [
    ["Why is benzene unusually stable?", "Its six p orbitals overlap all the way round the ring, so the six π electrons are delocalised over all six carbons. All the bonding MOs are filled (a closed shell). It is planar, cyclic, fully conjugated and has 4n + 2 π electrons (n = 1), so it is aromatic by Hückel's rule.", ["delocalised", "six pi electrons", "4n+2 Hückel", "planar cyclic conjugated"]]
  ],
  fmo: [
    ["Why is the Diels-Alder reaction allowed under heating?", "The HOMO of the diene and the LUMO of the dienophile have lobes of the same phase at both ends. They overlap in phase at both new bonding sites at the same time, so the reaction is suprafacial and thermally allowed.", ["HOMO of diene", "LUMO of dienophile", "same phase both ends", "suprafacial"]]
  ],
  carbonyl: [
    ["Why does a nucleophile attack the carbon of a carbonyl group, and from what direction?", "Oxygen is more electronegative, so the C=O bond is polarised Cδ+–Oδ−. The nucleophile attacks the electrophilic carbon from above or below the plane at about 105° to the C=O bond, into the π* orbital, and the carbon rehybridises from sp² to sp³.", ["polarised C delta+", "electrophilic carbon", "about 105°", "sp2 to sp3"]]
  ],
  sn2orb: [
    ["Why must the nucleophile in an SN2 reaction attack from the back?", "It pushes electrons into the empty σ* antibonding orbital of the C–X bond. The large lobe of σ* is on the side opposite the leaving group, so backside attack gives the best overlap and breaks the C–X bond.", ["sigma* antibonding orbital", "opposite the leaving group", "backside"]]
  ],
  // ---------------------------------------------------------------- biomolecules
  aa: [
    ["What configuration do the α-carbons of the common amino acids have?", "They are L amino acids. In CIP terms all except cysteine are S. Glycine has two H atoms on the α-carbon so it is achiral.", ["L", "S configuration", "cysteine is R", "glycine achiral"]]
  ],
  peptide: [
    ["Why is there no free rotation about the C–N bond of an amide (peptide) bond?", "The nitrogen lone pair is delocalised into the carbonyl, so the C–N bond has partial double-bond character. The six atoms of the amide group lie in one plane and rotation about C–N is restricted.", ["lone pair delocalised", "partial double bond character", "planar", "restricted rotation"]]
  ],
  helix: [
    ["What holds the α-helix together?", "Hydrogen bonds between the C=O of one amino acid and the N–H four residues further along the chain. The coil is right-handed with 3.6 residues per turn, and the side chains point outwards.", ["hydrogen bonds C=O to N-H", "four residues along", "3.6 residues per turn", "right-handed"]]
  ],
  sheet: [
    ["How is a β-pleated sheet held together?", "Extended chains lie side by side, running parallel or antiparallel, and are held by hydrogen bonds between the C=O of one strand and the N–H of the next. Side chains alternate above and below the sheet.", ["chains side by side", "hydrogen bonds between strands", "parallel or antiparallel"]]
  ],
  basepair: [
    ["Why does G pair with C and A pair with T in DNA?", "Their hydrogen-bond donors and acceptors line up exactly: G and C form three hydrogen bonds, A and T form two. Each pair is one purine with one pyrimidine, so every pair has the same width and fits inside the helix.", ["G-C three hydrogen bonds", "A-T two hydrogen bonds", "purine with pyrimidine", "same width"]]
  ],
  dna: [
    ["Describe the shape of the DNA double helix.", "Two antiparallel strands wind into a right-handed double helix. The sugar-phosphate backbone is outside and the hydrogen-bonded base pairs are stacked inside. There are 10 base pairs per turn (34 Å), the helix is 20 Å wide, and there is a major groove (12 Å) and a minor groove (6 Å).", ["antiparallel", "backbone outside bases inside", "10 base pairs per turn", "major and minor groove"]]
  ],
  micelle: [
    ["How does soap remove grease?", "Soap is a long hydrocarbon tail with an ionic carboxylate head. In water the molecules cluster into micelles: tails point inward, dissolving grease in the non-polar centre, and the ionic heads face the water, so the grease can be washed away.", ["hydrocarbon tail", "ionic head", "micelle", "grease dissolves in the centre"]]
  ],
  // ---------------------------------------------------------------- polymers and transition states
  pe: [
    ["Describe the radical chain polymerisation of ethene.", "Initiation: an initiator such as benzoyl peroxide breaks to give radicals, which add to ethene. Propagation: the new carbon radical adds to another ethene, again and again, so the chain grows. Termination: two radicals combine.", ["initiation radical", "propagation adds to ethene", "termination radicals combine"]]
  ],
  tactic: [
    ["What is the difference between isotactic, syndiotactic and atactic polypropylene?", "Isotactic: all methyl groups on the same side of the chain. Syndiotactic: methyls alternate regularly. Atactic: random. Regular chains pack well and are more crystalline; Ziegler-Natta catalysts make isotactic polymer.", ["isotactic same side", "syndiotactic alternate", "atactic random", "Ziegler-Natta"]]
  ],
  crystal: [
    ["What are Tg and Tm for a polymer?", "Below the glass transition temperature Tg the amorphous polymer is hard and glassy; above Tg it becomes soft and flexible. At the melt transition temperature Tm the crystalline regions melt.", ["Tg glass transition", "hard glassy below Tg", "Tm crystallites melt"]]
  ],
  hammond: [
    ["State the Hammond postulate and use it to explain why tertiary carbocations form faster.", "The transition state of a step resembles the species nearest to it in energy. For an endergonic step that is the product, so the transition state looks like the carbocation. Anything that stabilises the carbocation, such as more alkyl groups, also lowers the transition state, so more stable carbocations form faster.", ["structure resembles nearest species in energy", "endergonic", "looks like the carbocation", "more stable forms faster"]]
  ],
  ts_gallery: [
    ["Why can't a transition state be isolated?", "It is an energy maximum on the reaction path with bonds partly formed and partly broken. It lasts only about one molecular vibration, so it cannot be isolated, unlike an intermediate, which sits in an energy well.", ["energy maximum", "partly formed partly broken", "intermediate in an energy well"]]
  ],
  // ---------------------------------------------------------------- mechanisms in 3D
  m_sn2: [
    ["Explain the stereochemistry of an SN2 reaction.", "The nucleophile attacks from the side opposite the leaving group (backside attack). At the transition state the three other groups are flat; as the leaving group goes they flip over like an umbrella, so the configuration is inverted (Walden inversion): (S)-2-bromobutane gives (R)-butan-2-ol.", ["backside attack", "inversion of configuration", "Walden inversion"]],
    ["Why is SN2 fastest for methyl halides and does not happen with tertiary halides?", "The nucleophile must reach the back of the carbon. Each extra alkyl group crowds that face (steric hindrance) and raises the transition state, so the order is methyl > primary > secondary, and tertiary halides do not react by SN2.", ["steric hindrance", "methyl > primary > secondary", "tertiary does not react"]]
  ],
  m_sn1: [
    ["Why does an SN1 reaction of a chiral halide give a racemic mixture?", "The slow step forms a planar carbocation. The nucleophile can attack either face of the flat carbocation equally, giving both enantiomers. (In practice there is often slightly more inversion because the leaving group still partly shields one face.)", ["planar carbocation", "attack either face", "both enantiomers racemic"]],
    ["What is the rate equation for SN1 and why?", "rate = k[RX]. The slow, rate-determining step is the ionisation of the alkyl halide to the carbocation, and the nucleophile is not involved in that step.", ["rate = k[RX]", "rate-determining step", "nucleophile not involved"]]
  ],
  m_e2: [
    ["Why must the H and the leaving group be anti-periplanar in an E2 reaction?", "In the anti-periplanar arrangement the C–H and C–X bonds lie in one plane on opposite sides, so the orbitals overlap as they turn into the new π bond, and the base and leaving group are kept apart in a staggered conformation.", ["same plane opposite sides", "orbitals overlap to form pi bond", "staggered"]],
    ["What is the rate equation for E2 and what does it tell you?", "rate = k[RX][base]. Both the alkyl halide and the base take part in the single step, in which the C–H bond breaks, the C=C forms and the leaving group goes at the same time.", ["rate = k[RX][base]", "one step", "concerted"]]
  ],
  m_e1: [
    ["Explain the two steps of an E1 reaction.", "Step 1 (slow): the C–X bond breaks to give a carbocation, as in SN1. Step 2 (fast): a base (often the solvent) removes a proton from a neighbouring carbon and the C–H electrons form the C=C bond. rate = k[RX].", ["carbocation", "rate-determining step", "deprotonation", "rate = k[RX]"]]
  ],
  m_hbr: [
    ["Explain Markovnikov's rule using the HBr + propene mechanism.", "The π electrons attack H to form a carbocation. Adding H to C1 gives the more stable secondary carbocation on C2, and because its transition state is lower (Hammond postulate) it forms faster. Br⁻ then bonds to C2, so the product is 2-bromopropane.", ["more stable carbocation", "secondary", "Hammond", "2-bromopropane"]]
  ],
  m_br2: [
    ["Why is the addition of Br₂ to an alkene an anti addition?", "The alkene's π electrons attack Br₂ to give a cyclic bromonium ion on one face. The bromide ion must attack from the opposite face, in an SN2-like way, so the two Br atoms end up on opposite faces: cyclopentene gives trans-1,2-dibromocyclopentane.", ["bromonium ion", "attack from the opposite face", "anti addition", "trans product"]]
  ],
  m_hb: [
    ["Why does hydroboration give the non-Markovnikov alcohol with syn stereochemistry?", "B and H add in one step through a four-centre transition state, so they add to the same face (syn). Boron bonds to the less substituted carbon for steric reasons, and because the positive charge in the transition state is better on the more substituted carbon. Oxidation replaces B by OH with the same stereochemistry.", ["four-centre transition state", "syn addition", "boron on less substituted carbon", "OH replaces B"]]
  ],
  m_h2: [
    ["Why is catalytic hydrogenation a syn addition?", "H₂ is adsorbed on the metal surface (Pd or Pt) and splits into H atoms. The alkene lies flat on the surface and both H atoms are delivered to the same face from below, so the addition is syn.", ["metal surface", "H atoms", "same face", "syn addition"]]
  ],
  m_epox: [
    ["Describe the epoxidation of an alkene with a peroxyacid.", "One concerted step: the alkene's π electrons attack the outer O of the peroxyacid, the weak O–O bond breaks and the H moves across, giving the epoxide and a carboxylic acid. Both C–O bonds form on the same face, so the stereochemistry of the alkene is kept (syn).", ["concerted one step", "O-O bond breaks", "same face", "carboxylic acid"]]
  ],
  m_shift: [
    ["Why do carbocations rearrange?", "A hydrogen or alkyl group on a neighbouring carbon moves across with its bonding electron pair (a 1,2-hydride or 1,2-alkyl shift) when this turns a less stable carbocation into a more stable one, for example secondary into tertiary.", ["1,2 shift", "with its electron pair", "more stable carbocation", "secondary to tertiary"]]
  ],
  m_rad: [
    ["Write the two propagation steps of the chlorination of methane.", "Cl• + CH₄ → HCl + •CH₃, then •CH₃ + Cl₂ → CH₃Cl + Cl•. The Cl• made in the second step starts the cycle again, so one initiation can lead to many products: a chain reaction.", ["Cl radical takes H", "methyl radical with Cl2", "Cl radical regenerated", "chain reaction"]]
  ],
  m_da: [
    ["Why must the diene be s-cis in a Diels-Alder reaction?", "Both ends of the diene must reach the dienophile at the same time to form the two new σ bonds in one cyclic transition state. Only in the s-cis conformation are C1 and C4 close enough.", ["both ends at once", "cyclic transition state", "s-cis"]],
    ["Why is the stereochemistry of the dienophile kept in the Diels-Alder product?", "Both new σ bonds form at the same time on the same face (suprafacial), so groups that were cis on the dienophile stay cis in the ring.", ["concerted", "suprafacial", "cis stays cis"]]
  ],
  m_electro: [
    ["Why does a thermal electrocyclic reaction of a triene go disrotatory, but of a diene conrotatory?", "The ends must turn so that the lobes of the HOMO meet in phase. For a triene the thermal HOMO is ψ3, whose end lobes are symmetrical, so the ends turn in opposite directions (disrotatory). For a diene the HOMO is ψ2, so the ends must turn the same way (conrotatory).", ["HOMO", "in phase", "triene psi3 disrotatory", "diene psi2 conrotatory"]]
  ],
  m_cope: [
    ["What happens in a Cope rearrangement?", "A [3,3] sigmatropic rearrangement: the σ bond between C3 and C4 of a hexa-1,5-diene breaks while a new σ bond forms between C1 and C6, and the π bonds shift. It goes through a six-membered chair-like transition state, suprafacially.", ["[3,3] sigmatropic", "C3-C4 breaks C1-C6 forms", "chair transition state"]]
  ],
  m_eas: [
    ["Explain the bromination of benzene.", "FeBr₃ polarises Br₂ to make a strong electrophile. The π electrons attack it to give a carbocation (σ complex) with the charge spread over three carbons; this slow step loses aromaticity. A base removes H⁺ from the sp³ carbon, restoring the aromatic ring, so substitution happens instead of addition.", ["FeBr3 makes electrophile", "carbocation intermediate", "loses H+", "aromaticity restored"]]
  ],
  m_snar: [
    ["Why does nucleophilic aromatic substitution need an electron-withdrawing group ortho or para to the halogen?", "The nucleophile adds to the carbon carrying the halogen, giving a negatively charged Meisenheimer complex. A nitro group ortho or para can take the negative charge onto its oxygens by resonance, stabilising the intermediate. Then the halide leaves.", ["addition then elimination", "Meisenheimer complex", "ortho or para", "nitro stabilises negative charge"]]
  ],
  m_nucadd: [
    ["Describe the reduction of propanone with NaBH₄.", "Hydride from NaBH₄ adds to the electrophilic carbonyl carbon, the π electrons move onto oxygen to give a tetrahedral alkoxide ion, and acid work-up protonates it to propan-2-ol. The carbon changes from sp² to sp³.", ["hydride attacks carbonyl carbon", "tetrahedral alkoxide", "protonated", "propan-2-ol"]]
  ],
  m_acyl: [
    ["Explain nucleophilic acyl substitution.", "The nucleophile adds to the carbonyl carbon to give a tetrahedral intermediate. The C=O reforms and the leaving group is expelled. The overall result is substitution, not addition, because acyl derivatives have a leaving group on the carbonyl carbon.", ["addition", "tetrahedral intermediate", "carbonyl reforms", "leaving group expelled"]]
  ],
  m_enol: [
    ["Why are the α hydrogens of a ketone acidic?", "When an α hydrogen is removed the negative charge of the enolate ion is delocalised onto the electronegative oxygen by resonance, which stabilises it.", ["enolate", "resonance", "negative charge on oxygen"]]
  ],
  m_epopen: [
    ["Why do epoxides react with nucleophiles much more easily than ordinary ethers?", "The three-membered ring is very strained, so opening it releases strain energy. In base the nucleophile attacks in an SN2 way at the less hindered carbon, from the back, giving a trans arrangement.", ["ring strain", "SN2", "less hindered carbon", "backside"]]
  ],
  m_wittig: [
    ["Describe the Wittig reaction.", "The nucleophilic carbon of the phosphorus ylide adds to the carbonyl carbon and the oxygen bonds to phosphorus, giving a four-membered oxaphosphetane. This breaks up into the alkene and triphenylphosphine oxide; the C=C forms exactly where the C=O was.", ["ylide", "oxaphosphetane", "alkene and Ph3P=O", "where the C=O was"]]
  ],
  m_e2ring: [
    ["Why do cyclohexyl halides only undergo E2 when the halogen is axial?", "E2 needs the H and leaving group anti-periplanar. In a chair this is only possible when both are axial on neighbouring carbons (trans-diaxial). An equatorial halogen is not anti to any ring H, so the ring must first flip to put it axial.", ["anti-periplanar", "trans-diaxial", "ring flip"]]
  ]
});


// ---------------------------------------------------------------- website additions: questions for the new models
Q({
  m_nitr: [
    ["How is the nitronium ion made, and why is the H₂SO₄ described as a catalyst?", "Concentrated nitric acid and concentrated sulfuric acid react: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻. At the end HSO₄⁻ takes the H⁺ from the σ complex, re-forming H₂SO₄, so the sulfuric acid is regenerated.", ["HNO₃ + H₂SO₄", "NO₂⁺ formed", "HSO₄⁻ removes H⁺", "H₂SO₄ regenerated"]],
    ["Why does benzene undergo substitution rather than addition with electrophiles?", "Addition would destroy the delocalised π system, losing the extra stability of the aromatic ring. Losing H⁺ from the σ complex restores the delocalised ring, so substitution products are much more stable.", ["delocalised ring", "aromatic stability", "lost in addition", "restored by losing H⁺"]]
  ],
  m_hcn: [
    ["Explain why the reaction of HCN with ethanal gives a racemic mixture.", "The C=O group is trigonal planar, so CN⁻ is equally likely to attack from either face. Attack from each face gives one of the two enantiomers, so equal amounts of both form and the mixture has no overall optical activity.", ["planar carbonyl", "attack from either side", "equal amounts of enantiomers", "optically inactive"]],
    ["Name the mechanism and describe its two steps.", "Nucleophilic addition. The cyanide ion's lone pair attacks the δ+ carbonyl carbon and the π bond breaks, putting a negative charge on oxygen. The alkoxide oxygen then takes H⁺ from HCN (or H₃O⁺), giving 2-hydroxypropanenitrile.", ["nucleophilic addition", "CN⁻ attacks δ+ C", "π electrons to O", "O⁻ protonated"]]
  ],
  m_sn2nu: [
    ["Why does iodoethane react faster than chloroethane with hydroxide ions?", "The C–I bond has a much lower bond enthalpy (about 228 kJ mol⁻¹) than C–Cl (346 kJ mol⁻¹), so it breaks more easily. Bond strength matters more than bond polarity here.", ["C–I weaker", "lower bond enthalpy", "breaks more easily", "not polarity"]],
    ["Why is excess ammonia used to make ethylamine from bromoethane?", "Ethylamine is itself a nucleophile and can react with more bromoethane to give secondary and tertiary amines. A large excess of ammonia makes it much more likely that bromoethane meets ammonia instead, and the second ammonia removes H⁺ from the ethylammonium ion.", ["ethylamine is a nucleophile", "further substitution", "excess NH₃", "removes H⁺"]]
  ],
  m_radit: [
    ["Write the initiation step for the chlorination of methane and explain what kind of bond breaking it is.", "Cl₂ → 2Cl• in UV light. The Cl–Cl bond breaks by homolytic fission: each chlorine atom takes one electron from the shared pair, giving two radicals.", ["Cl₂ → 2Cl•", "UV", "homolytic fission", "one electron each"]],
    ["Why does the reaction give a mixture of products, and what evidence shows methyl radicals are present?", "Cl• can also attack CH₃Cl, CH₂Cl₂ and so on, giving further substitution, and radicals can combine in several termination steps. Ethane is found in the products, which can only form when two •CH₃ radicals meet.", ["further substitution", "several termination steps", "ethane formed", "two methyl radicals"]]
  ],
  vsepr: [
    ["Explain why the bond angle in water is 104.5°.", "Oxygen has four electron pairs: two bonding pairs and two lone pairs. They repel to a tetrahedral arrangement, but lone pairs repel more strongly than bonding pairs, so each lone pair closes the H–O–H angle by about 2.5° from 109.5°.", ["four electron pairs", "two lone pairs", "lone pairs repel more", "2.5° each"]],
    ["Predict the shape and bond angle of a carbocation such as CH₃⁺.", "The carbon has three bonding pairs and no lone pairs, so the pairs get as far apart as possible in a plane: trigonal planar with 120° bond angles. The empty p orbital sits above and below the plane.", ["three bonding pairs", "no lone pairs", "trigonal planar", "120°"]]
  ],
  hbond: [
    ["Explain why ethanol boils at 78 °C but its isomer methoxymethane boils at −24 °C.", "Ethanol has an O–H group, so its molecules form hydrogen bonds: the δ+ H is attracted to a lone pair on the O of another molecule. Methoxymethane has no H on oxygen and cannot hydrogen bond, so only weaker London forces and dipole–dipole attractions must be overcome.", ["O–H in ethanol", "hydrogen bonds", "lone pair on O", "methoxymethane cannot"]],
    ["What conditions are needed for a hydrogen bond to form?", "A hydrogen atom bonded to a very electronegative atom (N, O or F), giving it a large δ+, and a lone pair on an N, O or F atom of another molecule.", ["H bonded to N, O or F", "large δ+", "lone pair", "on N, O or F"]]
  ],
  london: [
    ["Pentane and 2,2-dimethylpropane are both C₅H₁₂. Explain the difference in their boiling points.", "Pentane is a straight chain, so its molecules have more surface contact and can get closer, giving more London forces between them. 2,2-dimethylpropane is branched and nearly spherical, with less contact, so less energy is needed to separate its molecules.", ["same number of electrons", "more surface contact", "more London forces", "branching reduces contact"]],
    ["How does a London force arise?", "Electrons move constantly, so at any instant the electron cloud can be uneven, giving a temporary (instantaneous) dipole. This induces a dipole in a neighbouring molecule and the two dipoles attract.", ["electrons move", "temporary dipole", "induced dipole", "attraction"]]
  ],
  irvib: [
    ["How would you use an IR spectrum to tell propan-1-ol from propanal?", "Propan-1-ol shows a broad O–H absorption at about 3200–3550 cm⁻¹ and no C=O peak. Propanal shows a strong, sharp C=O absorption at about 1700 cm⁻¹ and no broad O–H peak.", ["broad O–H 3200–3550", "C=O about 1700", "sharp and strong", "absence of the other"]],
    ["Why do bonds to hydrogen absorb at higher wavenumbers than C–C or C–O bonds?", "Hydrogen is very light, so a bond to hydrogen vibrates faster, at a higher frequency, and absorbs infrared of higher wavenumber.", ["hydrogen is light", "vibrates faster", "higher frequency", "higher wavenumber"]]
  ],
  cation: [
    ["Why is a tertiary carbocation more stable than a primary one?", "A tertiary carbocation has three alkyl groups attached to the positive carbon. Each alkyl group pushes electron density towards it (positive inductive effect), spreading out the positive charge. A primary carbocation has only one alkyl group.", ["three alkyl groups", "electron releasing", "inductive effect", "charge spread"]],
    ["Use carbocation stability to explain why HBr and propene give mainly 2-bromopropane.", "Protonating propene can give a primary or a secondary carbocation. The secondary carbocation is more stable (two alkyl groups) so it forms faster and in greater amounts, and Br⁻ attacks it to give 2-bromopropane, the major product.", ["primary or secondary carbocation", "secondary more stable", "major product", "Markownikoff"]]
  ],
  optical: [
    ["How would you show that a sample is a single enantiomer and not a racemic mixture?", "Pass plane-polarised light through a solution of it. A single enantiomer rotates the plane of polarisation; a racemic mixture contains equal amounts of both enantiomers, whose rotations cancel, so there is no overall rotation.", ["plane-polarised light", "single enantiomer rotates", "racemic: equal amounts", "rotations cancel"]],
    ["In what ways are two enantiomers the same and how do they differ?", "They have the same structural formula, the same physical properties (melting point, boiling point, density) and the same reactions with achiral reagents. They rotate plane-polarised light in opposite directions, and can interact differently with other chiral molecules such as enzymes and receptors.", ["same physical properties", "opposite rotation", "plane-polarised light", "different with chiral molecules"]]
  ],
  zwitter: [
    ["What is a zwitterion? Draw or describe glycine as one.", "A zwitterion is an ion with both a positive and a negative charge but no overall charge. Glycine's zwitterion is H₃N⁺–CH₂–COO⁻: the COOH group has lost H⁺ and the NH₂ group has gained it.", ["both + and − charges", "no overall charge", "H₃N⁺", "COO⁻"]],
    ["Give the structure of glycine at high pH and at low pH.", "At high pH (in alkali) the acidic group loses H⁺ and the amine is not protonated: H₂N–CH₂–COO⁻. At low pH (in acid) the amine is protonated and the acid group is not ionised: H₃N⁺–CH₂–COOH.", ["high pH: H₂NCH₂COO⁻", "low pH: H₃N⁺CH₂COOH", "acid group loses H⁺ in alkali", "amine gains H⁺ in acid"]]
  ]
});
