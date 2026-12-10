// Auto-marking for typed answers (keyword marking, works offline).
// Other views load it with  await dv.view("_Scripts/automark")  and then use window.ocMark.
//   ocMark.mark(answer, points, {q})      -> [{ok, f, w, found:[], miss:[]}]   points: [{t: text, m: marks}]
//   ocMark.sameName(a, b)                  -> 2 same compound name, 1 same letters but different numbers, 0 different
//   ocMark.widget(el, opts)                -> textarea + "Mark my answer" + ticks you can change + self-mark + save
(() => {
  const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "-", "₊": "+", "₋": "-", "ₙ": "n", "–": "-", "—": " - ", "−": "-", "‑": "-", "’": "'", "‘": "'", "“": '"', "”": '"', "×": "x", "→": " -> ", "⟶": " -> ", "⇌": " <-> ", "≡": "#", "é": "e", "è": "e", "ü": "u", "ö": "o", "ä": "a" };
  const GREEK = { "α": " alpha ", "β": " beta ", "γ": " gamma ", "δ": " delta ", "π": " pi ", "σ": " sigma ", "λ": " lambda ", "Δ": " heat ", "ν": " nu ", "μ": " mu ", "ε": " epsilon ", "ω": " omega ", "ψ": "psi", "φ": "phi" };
  const NUMW = { one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", single: "1", double: "2", triple: "3", first: "1", second: "2", third: "3" };
  // phrases -> one token (applied to lower-case text, both to the mark scheme and to your answer)
  const PHR = [
    [/\boh\s?-(?=\s|$|[,.;)])/g, " hydroxide "], [/\bh3o\s?\+|\bh\s?\+(?=\s|$|[,.;)])/g, " h3o "],
    [/\b(aqueous|dilute|dil\.?) acid\b|\bacid(ic)? (work[ -]?up|workup)\b/g, " h3o "],
    [/\btransition[ -]states?\b/g, " ts "], [/\bleaving[ -]groups?\b/g, " lg "], [/\blone[ -]pairs?\b/g, " lonepair "],
    [/\belectron[ -]withdrawing\b|\bwithdraws? electron(s| density)?\b|\bwithdrawing\b/g, " ewg "],
    [/\belectron[ -]donating\b|\bdonates? electron(s| density)?\b|\bdonating\b/g, " edg "],
    [/\belectron[ -]rich\b/g, " erich "], [/\belectron[ -]poor\b|\belectron[ -]deficient\b/g, " epoor "],
    [/\brate[ -](determining|limiting)( step)?\b|\bslow(est)? step\b|\brds\b/g, " rds "],
    [/\bhydrogen[ -]bond\w*|\bh[ -]bond\w*/g, " hbond "], [/\banti[ -]markovnikov\b|\banti[ -]markownikoff?\b/g, " antimarkovnikov "],
    [/\bmarkownikoff?\b|\bmarkovnikoff\b/g, " markovnikov "], [/\bback[ -]?side\b|\bfrom behind\b|\bfrom the back\b|\brear\b/g, " backside "],
    [/\b4n ?\+ ?2\b/g, " 4n2 "], [/\bs\s?n\s?([12])\b/g, " sn$1 "], [/\be\s?([12])\b/g, " e$1 "], [/\bsp\s?([23])\b/g, " sp$1 "],
    [/\bc\s?-\s?h\b/g, " chbond "], [/\bo\s?-\s?h\b|\bhydroxyl\b/g, " hydroxyl "], [/\bn\s?-\s?h\b/g, " nhbond "], [/\bc\s?-\s?x\b/g, " cxbond "],
    [/\b(remov\w*|los\w*|loss of|lose|abstract\w*)( of)?( an?| the)?( acidic| alpha| α)?(-| )?(protons?|hydrogens?|h3o|h)\b|\bproton (is )?(removed|lost|abstracted)\b/g, " deprotonat "],
    [/\b(gain\w*|add\w*|accept\w*)( an?| the)? (protons?|h3o)\b/g, " protonat "],
    [/\b3\s?°(?!\s?c\b)|\b3ry\b/g, " tertiary "], [/\b2\s?°(?!\s?c\b)|\b2ry\b/g, " secondary "], [/\b1\s?°(?!\s?c\b)|\b1ry\b/g, " primary "],
    [/\bpositive(ly)?( charged)? carbon\b|\bcarbenium( ion)?\b/g, " carbocation "], [/\bnegative(ly)?( charged)? carbon\b/g, " carbanion "],
    [/\bhammond('?s)?( postulate)?\b/g, " hammond "], [/\bhuckel('?s)?( rule)?\b/g, " huckel "],
    [/\bp[ -]orbitals?\b/g, " porbital "], [/\bmolecular orbitals?\b|\bmos\b/g, " mo "], [/\batomic orbitals?\b|\baos\b/g, " ao "], [/\bc\s?=\s?o\b|\bcarbonyl\b/g, " carbonyl "], [/\bc\s?=\s?c\b|\bdouble bonds?\b/g, " alkene "],
    [/\bc\s?#\s?c\b|\btriple bonds?\b/g, " alkyne "], [/\bc\s?#\s?n\b/g, " nitrile "], 
    [/\bcurly arrows?\b/g, " arrow "],
    [/\bbr\s?-(?=\s|$|[,.;:)])|\bbromide ions?\b/g, " bromide "], [/\bcl\s?-(?=\s|$|[,.;:)])|\bchloride ions?\b/g, " chloride "], [/\bi\s?-(?=\s|$|[,.;:)])|\biodide ions?\b/g, " iodide "],
    [/\bcarbon[ -]?(\d)\b|\bc-(\d)\b/g, " c$1$2 "],
    [/\b(not|non-?|isn't|is not|no longer|loses?|lost) aromatic(ity)?\b|\bnonaromatic\b/g, " nonaromatic "],
    [/\b(sigma|σ)[ -]complex\b|\barenium( ion)?\b|\bwheland( intermediate)?\b/g, " sigmacomplex "],
    [/\b(co2|coo)\s?-(?=\s|$|[,.;:)])|\b(co2|coo)\s?(minus|anion)\b|\bcarboxylate( ion| group| anion)?s?\b/g, " carboxylate "],
    [/\bco2h\b|\bcooh\b|\bcarboxylic acid( group)?s?\b|\bcarboxyl( group)?s?\b|\bacid group\b/g, " carboxyl "],
    [/\bh3n\s?\+|\bnh3\s?\+|\b\w*nh3\+|\bammonium( ion| group)?s?\b|\bprotonated amine\b/g, " ammonium "],
    [/\b(-?nh2)\b(?!\s?-)|\bamino( group)?s?\b|\bamine( group)?s?\b/g, " amine "],
    [/\bzwitter-? ?ions?\b|\binner salts?\b|\bdipolar ions?\b/g, " zwitterion "],
    [/\bhigh(er)? (melting|boiling) points?\b|\bhigh(er)? m\.?p\.?\b/g, " highmp "], [/\bmelting points?\b|\bm\.p\.\b/g, " meltingpoint "],
    [/\b(soluble|solubility|dissolves?)\b/g, " soluble "], [/\bpartial positive|δ\s?\+|delta ?\+/g, " partialpos "], [/\bpartial negative|δ\s?-|delta ?-/g, " partialneg "],
    [/°/g, " "], [/\bring[ -]flip\w*/g, " ringflip "], [/\bdiels[ -]alder\b/g, " dielsalder "], [/\bfriedel[ -]crafts?\b/g, " friedelcrafts "],
    [/\bwolff[ -]kishner\b/g, " wolffkishner "], [/\bhell[ -]volhard[ -]zelinsk[iy]\b/g, " hvz "], [/\bwilliamson\b/g, " williamson "],
    // reagent names -> formula-like tokens
    [/\blithium alumin(i)?um hydride\b|\blah\b/g, " lialh4 "], [/\bsodium borohydride\b|\bborohydride\b/g, " nabh4 "],
    [/\bsodium cyanoborohydride\b|\bcyanoborohydride\b/g, " nabh3cn "], [/\bpyridinium chlorochromate\b/g, " pcc "],
    [/\b(potassium )?permanganate\b/g, " kmno4 "], [/\bjones( reagent)?\b|\bchromic acid\b|\b(potassium |sodium )?dichromate\b|\bk2cr2o7\b|\bna2cr2o7\b|\bh2cr2o4\b|\bh2cro4\b|\bcro3\b/g, " chromic "],
    [/\bsodium azide\b/g, " nan3 "], [/\b(sodium|potassium) cyanide\b|\bnacn\b|\bkcn\b|\bcyanide( ion)?\b|\bcn\s?-(?=\s|$)/g, " cyanide "],
    [/\bpalladium( on carbon)?\b|\bpd\s?\/\s?c\b/g, " pd "], [/\bplatinum\b/g, " pt "], [/\bhydrazine\b|\bnh2nh2\b|\bh2nnh2\b/g, " hydrazine "],
    [/\b(sodium|potassium|lithium) hydroxide\b|\bnaoh\b|\bkoh\b|\blioh\b|\bhydroxide( ion)?\b/g, " hydroxide "],
    [/\bsodium ethoxide\b|\bnaoet\b|\bnaoch2ch3\b|\beto\s?-|\bethoxide\b/g, " ethoxide "], [/\bsodium methoxide\b|\bnaome\b|\bnaoch3\b|\bmethoxide\b/g, " methoxide "],
    [/\bpotassium tert-?butoxide\b|\bkot-?bu\b|\bt-?buok\b|\bkoc\(ch3\)3\b|\btert-?butoxide\b/g, " tbuok "],
    [/\blithium di-?isopropylamide\b/g, " lda "], [/\bthionyl chloride\b/g, " socl2 "], [/\bphosphorus tribromide\b/g, " pbr3 "],
    [/\bn-?bromosuccinimide\b/g, " nbs "], [/\bm-?cpba\b|\bperoxy ?acid\b|\bper ?acid\b|\brco3h\b/g, " mcpba "],
    [/\bosmium tetr(o|ox)ide\b/g, " oso4 "], [/\bozone\b|\bozonolysis\b|\bo3\b/g, " ozone "], [/\bdimethyl sulfide\b|\b\(ch3\)2s\b|\bme2s\b|\bdms\b/g, " me2s "],
    [/\bboranes?\b|\bbh3\b|\bhydroboration\b/g, " bh3 "], [/\bhydrogen peroxide\b/g, " h2o2 "], [/\bmercuric acetate\b|\bmercury\(ii\) acetate\b|\bhg\(oac\)2\b|\boxymercuration\b/g, " hgoac2 "],
    [/\balumin(i)?um chloride\b/g, " alcl3 "], [/\biron\(iii\) bromide\b|\bferric bromide\b/g, " febr3 "], [/\biron\(iii\) chloride\b|\bferric chloride\b/g, " fecl3 "],
    [/\bnitric acid\b/g, " hno3 "], [/\bsulfuric acid\b/g, " h2so4 "], [/\bhydrochloric acid\b/g, " hcl "], [/\bhydrobromic acid\b|\bhydrogen bromide\b/g, " hbr "],
    [/\bsodium nitrite\b/g, " nano2 "], [/\b(methyl iodide|iodomethane|ch3i)\b/g, " mei "], [/\btosyl chloride\b|\bp-?toluenesulfonyl chloride\b/g, " tscl "],
    [/\bp-?toluenesulfonic acid\b|\btosic acid\b|\bp-?tsoh\b/g, " tsoh "], [/\bsodium hydride\b/g, " nah "], [/\bsodium amide\b|\bnanh2\b/g, " nanh2 "],
    [/\bdibal(-h)?\b|\bdi-?isobutylalumin(i)?um hydride\b/g, " dibal "], [/\bethylene glycol\b|\bethane-1,2-diol\b|\bhoch2ch2oh\b|\b1,2-ethanediol\b/g, " glycol "],
    [/\bgilman( reagent)?\b|\b(lithium )?(di\w+)?cuprate\b|\br2culi\b/g, " cuprate "], [/\bhydroxylamine\b|\bnh2oh\b/g, " nh2oh "],
    [/\bammonia\b/g, " nh3 "], [/\bdiazomethane\b/g, " ch2n2 "], [/\bphosphorus pentachloride\b/g, " pcl5 "], [/\btriethylamine\b|\bet3n\b/g, " et3n "],
    [/\bbromine\b/g, " br2 "], [/\bchlorine\b/g, " cl2 "], [/\biodine\b/g, " i2 "], [/\bwater\b/g, " h2o "], [/\bhydrogen gas\b|\bh2 gas\b/g, " h2 "],
    [/\bph3p\s?=\s?\w*|\bphosphorus ylide\b|\bylide\b|\bphosphorane\b/g, " wittig "], [/\bpotassium carbonate\b/g, " k2co3 "],
    [/\bdissolving metal\b|\b(li|na)\s?\/?\s?(in )?(liquid )?nh3\b/g, " dissolvingmetal "], [/\btin\b|\bsn\s?\/\s?hcl\b|\bsncl2\b|\bfe\s?\/\s?hcl\b/g, " sn "],
    [/\bprotons?\b/g, " h3o "]
  ];
  // R groups inside formulas, and simple alkyl halide names -> short formulas (EtBr, MeI ...)
  const RGRP = [[/c6h5ch2/g, "bn"], [/\(c6h5\)2/g, "ph2"], [/c6h5/g, "ph"], [/ch2\s?=\s?chch2/g, "allyl"], [/\(ch3\)3c(?=[a-z(])|c\(ch3\)3/g, "tbu"], [/\(ch3\)2ch(?=[a-z(])/g, "ipr"],
    [/\(ch3ch2ch2ch2\)2/g, "bu2"], [/ch3ch2ch2ch2/g, "bu"], [/ch3ch2ch2/g, "pr"], [/\(ch3ch2\)2/g, "et2"], [/ch3ch2/g, "et"], [/och2ch3/g, "oet"], [/\(ch3\)2(?=[a-z])/g, "me2"], [/ch3(?=[a-z(])/g, "me"], [/(?<=[a-z)])ch3\b/g, "me"],
    [/\b(bromoethane|ethyl bromide)\b/g, "etbr"], [/\b(1-bromopropane|propyl bromide|n-propyl bromide)\b/g, "prbr"], [/\b(allyl bromide|3-bromoprop-1-ene|3-bromopropene)\b/g, "allylbr"],
    [/\b(benzyl bromide|\(bromomethyl\)benzene|bromomethylbenzene)\b/g, "bnbr"], [/\bmethyl iodide\b|\biodomethane\b/g, "mei"], [/\b(\w+)magnesium (bromide|chloride|iodide)\b/g, " grignard "],
    [/\bethanol\b/g, "etoh"], [/\bmethanol\b/g, "meoh"], [/\bacetic acid\b|\bethanoic acid\b/g, "acoh"], [/\bmeco2h\b/g, "acoh"], [/\bdichloromethane\b|\bdcm\b|\bch2cl2\b/g, "ch2cl2"],
    [/\btetrahydrofuran\b/g, "thf"], [/\bdiethyl ether\b|\bet2o\b/g, "ether"], [/\bdess[ -]martin( periodinane)?\b|\bdmp\b/g, "dessmartin"], [/\bsuzuki([ -]miyaura)?\b/g, "suzuki"],
    [/\bsimmons[ -]smith\b/g, "simmonssmith"], [/\bclaisen[ -]schmidt\b/g, "claisenschmidt"], [/\bhv\b|\bh nu\b|\blight\b|\buv\b/g, "hnu"], [/\btbdmscl\b|\btbscl\b|\btbdms\b|\btbs\b/g, "tbs"],
    [/\btbaf\b|\bbu4n\+?f-?|\bfluoride\b/g, "tbaf"], [/\bnmo\b|n-methylmorpholine n-oxide/g, "nmo"], [/\bdibah\b/g, "dibal"], [/\bmvk\b|\bmethyl vinyl ketone\b|\bbut-3-en-2-one\b/g, "mvk"]];
  // whole-token synonyms (regex on a single token) -> canonical token
  const SYN = [
    [/^(pcc|dessmartin|swern|pdc)$/, "mildox"],
    [/^resonan|^delocali[sz]|^deloc$/, "deloc"], [/^(un|de)stabil|^unstabl/, "destabil"], [/^stab(le|ly|ility|ili[sz]\w*|ilit\w*)$/, "stabil"],
    [/^steric|^bulk|^hind(er|rance|red|ers)|^crowd/, "steric"], [/^nucleophil/, "nucleophile"], [/^electrophil/, "electrophile"],
    [/^carbocation|^cations?$|^carbonium/, "carbocation"], [/^carbanion|^anions?$/, "carbanion"], [/^radical/, "radical"],
    [/^acid(s|ic|ity|ities)?$/, "acid"], [/^bas(e|es|ic|icity)$/, "base"], [/^aromatic(ity)?$/, "aromatic"], [/^antiaromatic(ity)?$/, "antiaromatic"],
    [/^invert|^inversion/, "invert"], [/^retain|^retention|^retains/, "retain"], [/^racem/, "racem"], [/^planar(ity)?$|^flat$|^planes?$/, "planar"],
    [/^tert(iary)?$/, "tertiary"], [/^sec(ondary)?$/, "secondary"], [/^prim(ary)?$/, "primary"], [/^ewg$|^withdraw/, "ewg"], [/^edg$|^donat|^donor/, "edg"],
    [/^induct/, "induct"], [/^overlap/, "overlap"], [/^protonat/, "protonat"], [/^deprotonat/, "deprotonat"], [/^equilibri/, "equilibri"],
    [/^intermediat/, "intermediat"], [/^(fast|quick|rapid)/, "fast"], [/^slow/, "slow"], [/^energ/, "energ"], [/^(lower|lowers|lowered|lowest|low)$/, "low"],
    [/^(higher|raises|raised|highest|high)$/, "high"], [/^tetrahedr/, "tetrahedr"], [/^eliminat/, "eliminat"], [/^substitut/, "substitut"],
    [/^(addition|adds|added|adding|add)$/, "add"], [/^attack/, "add"], [/^(heat|heated|heating|reflux|refluxed|refluxing|warm|warmed|warming)$/, "heat"],
    [/^h2o$/, "h2o"], [/^(stereospecific|stereoselective)$/, "stereo"], [/^reduc/, "reduc"], [/^oxidi[sz]|^oxidation/, "oxidi"], [/^hydroly/, "hydroly"],
    [/^nitrat/, "nitrat"], [/^conjugat/, "conjugat"], [/^polari[sz]|^polar$|^polarity$/, "polar"], [/^electroneg/, "electroneg"],
    [/^repul|^repel/, "repel"], [/^attract/, "attract"], [/^mole?s?$/, "mol"], [/^(ketone|ketones|keto)$/, "ketone"], [/^aldehydes?$/, "aldehyde"],
    [/^(alcohols?)$/, "alcohol"], [/^esters?$/, "ester"], [/^amines?$/, "amine"], [/^amides?$/, "amide"], [/^enol(s)?$/, "enol"], [/^enolates?$/, "enolate"],
    [/^(benzene|benzenes|arene|arenes)$/, "benzene"], [/^(ring|rings)$/, "ring"], [/^mgbr$|^mgcl$|^mgi$|^grignard/, "grignard"],
    [/^(cis|z)$/, "cis"], [/^(trans|e)$/, "trans"], [/^(axial|axially)$/, "axial"], [/^(equatorial|equatorially)$/, "equatorial"]
  ];
  const LOW = /^(side|sides|end|ends|direction|towards?|mainly|mostly|exist|exists|existing|water|h2o|result|ether|thf|dmso|dmf|ch2cl2|ccl4|toluene|etoh|meoh|acoh|pyridine|cat|equiv|heat|78|0|h2o|then|reflux|conc|dilute|products?|reacts?|reaction|species|close|ability|decreases?|increases?|structure|conditions?|position|pathway|steps?|favou?red|major|overall|forms?|need|needs|occurs?|happens?|takes?|place|group|groups|molecule|molecules|compound|compounds|atom|atoms|bond|bonds|new|old|whole|part|instead|level)$/;
  const STOP = new Set(("contains contain contained containing moves move moved moving goes went comes came explains explained explaining causes caused allows allowed lets meaning become becomes became turns turned has have having also there therefore so plus puts put greatly together repeated nearer really actually basically a an the of to in on at by for with and or is are was were be been being it its this that these those which who whom whose as from into onto than then so thus therefore hence because since can could will would may might must should shall has have had do does did there their they them also very much more most less least quite rather too not nor but if when while where how what why only just even still already well both either each all any some such same other another own per via eg ie etc i e also about between through during before after above below up down out over under again further once here both few many lot lots get gets got give gives giving given form forms formed forming make makes made making use uses used using show shows shown state states explain explains called known means mean due result results resulting lead leads leading way ways case cases example one's we you your our i me my he she his her us one's just like whereas instead allow accept ecf owtte max marks mark answer answers question point points note").split(/\s+/));
  const CHEM = /(meth|eth|prop|but|pent|hex|hept|oct|non|dec|benz|phen|tolu|anil|cyclo|chlor|brom|iod|fluor|nitr|amin|amid|oxy|carbox|alde|acet|form|ol$|al$|one$|ane$|ene$|yne$|ate$|ide$|ite$|yl$)/;
  const SUF = new Set(["", "s", "es", "e", "ed", "d", "ing", "ion", "ions", "ation", "ations", "ated", "ate", "ates", "ating", "ity", "ities", "ive", "ively", "ly", "al", "ally", "ic", "ical", "ically", "ism", "ist", "ize", "ized", "izes", "izing", "ization", "ance", "ence", "ant", "ent", "ment", "ments", "able", "ably", "ability", "ness", "er", "ers", "y", "ies", "ied", "ise", "ised"]);
  const CHSUF = new Set(["ate", "ates", "ic", "al", "e", "ol", "ine", "ide", "ite", "y", "yl", "one"]);
  const clean = s => {
    s = String(s == null ? "" : s).replace(/@@img:[^|@]*\|?(.*?)@@/g, " $1 ").replace(/!\[\[.*?\]\]/g, " ").replace(/<[^>]+>/g, " ").replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2");
    s = s.replace(/[₀-₉⁰-⁹⁺⁻₊₋ₙ–—−‑’‘“”×→⟶⇌≡éèüöä]/g, c => SUB[c]).replace(/[αβγδπσλΔνμεωψφ]/g, c => GREEK[c]).replace(/✓/g, " ");
    s = s.toLowerCase().replace(/'s\b/g, "").replace(/\b(\w{3,})our/g, "$1or").replace(/sulph/g, "sulf").replace(/alumini/g, "alumin").replace(/\b(\w{3,})is(e|ed|es|ing|ation|ations)\b/g, "$1iz$2");
    for (const [re, to] of RGRP) s = s.replace(re, to);
    for (const [re, to] of PHR) s = s.replace(re, to);
    return s;
  };
  const words = s => s.split(/\s+/).map(w => w.replace(/^[^a-z0-9#(]+|[^a-z0-9)]+$/g, "")).filter(Boolean);
  // chemical names like 2,5-dimethylhex-3-yne -> one token "n:dimethylhexyne|235"
  const NAMEMORPH = /(meth|eth|prop|but|pent|hex|hept|oct|non|dec|benz|phen|cyclo|chlor|brom|iod|fluor|hydroxy|amin|amid|nitro|oxo|ol$|one$|al$|oic|oate|ene|yne|ane|anol|anal)/;
  const ALIAS = [[/isopropyl|propan-2-yl|2-propyl/g, "1-methylethyl"], [/isobutyl/g, "2-methylpropyl"], [/sec-butyl|butan-2-yl/g, "1-methylpropyl"],
    [/tert-butyl|t-butyl|tbutyl/g, "1,1-dimethylethyl"], [/neopentyl/g, "2,2-dimethylpropyl"], [/acetone/g, "propanone"], [/acetic acid/g, "ethanoic acid"],
    [/acetaldehyde/g, "ethanal"], [/formaldehyde/g, "methanal"], [/anisole/g, "methoxybenzene"], [/toluene/g, "methylbenzene"], [/acetophenone/g, "1-phenylethanone"],
    [/acetamide/g, "ethanamide"], [/acetate/g, "ethanoate"], [/acetylene/g, "ethyne"], [/acetyl/g, "ethanoyl"], [/propionic/g, "propanoic"], [/propionate/g, "propanoate"],
    [/butyric/g, "butanoic"], [/formic/g, "methanoic"], [/formate/g, "methanoate"], [/diethyl ether/g, "ethoxyethane"], [/aniline/g, "phenylamine"],
    [/phenol/g, "hydroxybenzene"], [/styrene/g, "ethenylbenzene"], [/vinyl/g, "ethenyl"], [/allyl/g, "prop-2-enyl"], [/ethylene/g, "ethene"], [/propylene/g, "propene"]];
  const nameKey = w => {
    let s = String(w).toLowerCase();
    for (const [re, to] of ALIAS) s = s.replace(re, to);
    const L = s.replace(/[^a-z]/g, "").replace(/e(?=[aeiouy])/g, ""), D = (s.match(/\d+/g) || []).sort().join(",");
    return { L, D };
  };
  const isName = w => /[a-z]/.test(w) && /[-,]/.test(w) && /\d/.test(w) && w.replace(/[^a-z]/g, "").length >= 4 && NAMEMORPH.test(w.replace(/[^a-z]/g, ""));
  const canon = w => { if (NUMW[w]) return NUMW[w]; for (const [re, to] of SYN) if (re.test(w)) return to; return w; };
  const isNum = w => /^-?\d+(\.\d+)?$/.test(w);
  const lev1 = (a, b) => { // edit distance <= 1
    if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, e = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    return e + (a.length - i) + (b.length - j) <= 1;
  };
  const wmatch = (t, w) => {
    if (t === w) return true;
    if (t.startsWith("n:") || w.startsWith("n:")) return false;
    if (isNum(t)) { if (!isNum(w)) return false; const a = parseFloat(t), b = parseFloat(w); return a === b || (a !== 0 && Math.abs(a - b) / Math.abs(a) <= 0.01); }
    if (t.length < 4 || w.length < 4) return false;
    let k = 0; while (k < t.length && k < w.length && t[k] === w[k]) k++;
    const chem = CHEM.test(t) || CHEM.test(w);
    if (k >= 5 || (k >= 4 && Math.min(t.length, w.length) <= 6)) {
      const a = t.slice(k), b = w.slice(k);
      if (SUF.has(a) && SUF.has(b) && !(chem && (CHSUF.has(a) || CHSUF.has(b)) && a !== b)) return true;
    }
    if (!chem && t.length >= 6 && lev1(t, w)) return true;
    return false;
  };
  // your answer -> the set of tokens it contains
  const bag = text => {
    const raw = clean(text), out = new Set();
    const ws = words(raw);
    ws.forEach((w, i) => {
      if (isName(w)) { const k = nameKey(w); out.add("n:" + k.L + "|" + k.D); }
      for (let p of w.split(/[^a-z0-9.]+/)) { p = p.replace(/^\.+|\.+$/g, ""); if (p) out.add(canon(p)); }
      out.add(canon(w.replace(/[()]/g, "")));
      if (/mgbr|mgcl|mgi\b/.test(w)) out.add("grignard");
      if (/culi/.test(w)) out.add("cuprate");
    });
    for (let n = 2; n <= 4; n++) for (let i = 0; i + n <= ws.length; i++) { const g = ws.slice(i, i + n).join(" "); if (isName(g.replace(/ /g, "-")) || /\d/.test(g)) { const k = nameKey(g); if (k.L.length >= 6) out.add("n:" + k.L + "|" + k.D); } }
    return [...out].filter(t => t.length > 1 || /\d/.test(t));
  };
  // mark-scheme point -> weighted key terms. **bold** = the key part; (brackets) count half; "X or Y" and "X / Y" = either.
  const terms = (pt, qbag) => {
    let s = String(pt).replace(/@@img:[^|@]*\|?(.*?)@@/g, " $1 ").replace(/!\[\[.*?\]\]/g, " ");
    const hasBold = /\*\*[^*]+\*\*/.test(s.replace(/\*\*\([a-z]\)\*\*/gi, ""));
    const segs = []; let depth = 0, bold = false, buf = "";
    const flush = () => { if (buf.trim()) segs.push({ s: buf, par: depth > 0, bold }); buf = ""; };
    for (let i = 0; i < s.length; i++) {
      if (s[i] === "*" && s[i + 1] === "*") { flush(); bold = !bold; i++; continue; }
      if (s[i] === "(" && !/[a-z0-9]/i.test(s[i - 1] || " ") && !/^\(\w{1,3}\)/.test(s.slice(i)) && !/^\([^()]*\)[\w₀-₉]/.test(s.slice(i))) { flush(); depth++; continue; }
      if (s[i] === ")" && depth > 0) { flush(); depth--; continue; }
      buf += s[i];
    }
    flush();
    const T = [];
    for (const g of segs) {
      const wt0 = (g.par ? 0.5 : 1) * (hasBold && !g.bold ? 0.35 : 1);
      const txt = clean(g.s.replace(/^\s*\(?[a-h]\)\s*/i, " "));
      const ws = words(txt);
      let orNext = false;
      ws.forEach((w, i) => {
        if (w === "or" || w === "/") { orNext = T.length > 0; return; }
        let alts = [];
        if (isName(w)) { const k = nameKey(w); alts = ["n:" + k.L + "|" + k.D]; }
        else {
          const parts = w.split(/[^a-z0-9.]+/).map(p => p.replace(/^\.+|\.+$/g, "")).filter(Boolean).map(canon).filter(p => (p.length > 1 || /\d/.test(p)) && !STOP.has(p));
          if (!parts.length) { orNext = false; return; }
          if (parts.length > 1 && w.includes("/")) alts = parts;
          else if (parts.length === 1 && /mg(br|cl|i)/.test(parts[0])) alts = [parts[0], "grignard"];
          else if (/culi/.test(w)) alts = ["cuprate", ...parts.filter(p => /culi/.test(p))];
          else { for (const p of parts.slice(0, -1)) T.push({ a: [p], w: LOW.test(p) ? wt0 * 0.5 : wt0, d: p, b: g.bold }); alts = [parts[parts.length - 1]]; }
        }
        alts = alts.filter(a => !STOP.has(a));
        if (!alts.length) return;
        const d = w.replace(/[()]/g, "").replace(/#/g, "≡");
        const wt = alts.every(a => LOW.test(a)) ? wt0 * 0.5 : wt0;
        if (orNext && T.length) { const last = T[T.length - 1]; last.a.push(...alts); last.d += " or " + d; }
        else T.push({ a: alts, w: wt, d, b: g.bold });
        orNext = false;
      });
    }
    // de-duplicate; words already in the question count half (you could copy them from the question)
    const seen = new Set(), out = [];
    for (const t of T) { const k = t.a.join("|"); if (seen.has(k)) continue; seen.add(k); if (qbag && t.a.every(a => qbag.some(w => wmatch(a, w)))) t.w *= 0.5; out.push(t); }
    return out;
  };
  const markOne = (B, pt, qbag) => {
    const alts = String(pt).split(/\s+\/\s+|\s+OR\s+/).filter(x => x.trim());
    let best = null;
    for (const alt of alts) {
      const T = terms(alt, qbag);
      if (!T.length) { const r = { ok: false, f: 0, w: 0, found: [], miss: [], none: true }; if (!best) best = r; continue; }
      let W = 0, F = 0, strong = 0, bN = 0, bF = 0; const found = [], miss = [];
      for (const t of T) { W += t.w; if (t.b) bN++; if (t.a.some(a => B.some(w => wmatch(a, w)))) { F += t.w; found.push(t.d); if (t.w >= 0.5) strong++; if (t.b) bF++; } else miss.push(t.d); }
      const S = T.filter(t => t.w >= 0.75), sF = S.filter(t => found.includes(t.d)).length, n = S.length;
      const thr = n <= 4 ? 0.5 : 0.45;
      const base = n === 0 ? F >= 0.6 * W - 1e-9 && F > 0 : n === 1 ? sF === 1 || F >= 0.75 * W - 1e-9 : n === 2 ? sF === 2 || (sF === 1 && F >= 0.5 * W - 1e-9) : F >= thr * W - 1e-9 && strong > 0;
      const r = { ok: (W > 0 && base) || (bN > 0 && bF === bN && (bN >= 2 || F >= 0.3 * W || T.length <= 6)), f: F, w: W, found, miss };
      if (!best || (r.ok && !best.ok) || (r.ok === best.ok && r.f / (r.w || 1) > best.f / (best.w || 1))) best = r;
    }
    return best || { ok: false, f: 0, w: 0, found: [], miss: [], none: true };
  };
  // split your answer into (a), (b) ... parts when you labelled them
  const parts = text => {
    const re = /(?:^|\n|\s)\(?([a-h])[).:]\s/g, idx = []; let m;
    while ((m = re.exec(text))) idx.push([m[1], m.index]);
    if (idx.length < 2) return null;
    const o = {}; idx.forEach(([k, i], j) => { o[k] = (o[k] || "") + " " + text.slice(i, j + 1 < idx.length ? idx[j + 1][1] : text.length); });
    return o;
  };
  const mark = (answer, points, opt) => {
    opt = opt || {};
    const qbag = opt.q ? bag(opt.q) : null, B = bag(answer), P = parts(answer || "");
    return points.map(p => {
      const lab = (String(p.t).match(/^\s*\*\*\(([a-h])\)\*\*|^\s*\(([a-h])\)/i) || [])[1] || (String(p.t).match(/^\s*\(([a-h])\)/i) || [])[1];
      const BB = P && p.part && P[p.part] ? bag(P[p.part]) : P && lab && P[lab.toLowerCase()] ? bag(P[lab.toLowerCase()]) : B;
      return markOne(BB, p.t, qbag);
    });
  };
  const sameName = (ans, ref) => {
    const r = nameKey(clean(ref).replace(/\s+/g, " ").trim());
    const a = clean(ans), ws = words(a);
    let best = 0;
    for (let n = 1; n <= 5; n++) for (let i = 0; i + n <= ws.length; i++) {
      const k = nameKey(ws.slice(i, i + n).join(" "));
      if (k.L === r.L && k.D === r.D) return 2;
      if (k.L === r.L || (k.L.length === r.L.length && k.L.split("").sort().join("") === r.L.split("").sort().join("") && k.D === r.D)) best = 1;
    }
    return best;
  };
  // synthesis step: reagents (solvents and temperatures count little) OR the name of the reaction
  const synthPoint = (r, name) => {
    const rr = String(r).replace(/\(\d+ equiv\)|\(cat\.?\)|\bcat\.|[−-]?\d+\s?°\s?C/gi, " ").replace(/(^|\s)\d\.\s/g, " ; ").replace(/;\s*then\s/gi, " ; ");
    return rr + " / " + String(name).replace(/[()→]/g, " ");
  };
  // chapter questions: the book answer / my solution callout -> mark points, one per lettered part
  const refPoints = mdText => {
    const lines = String(mdText).split("\n"); let i = lines.findIndex(l => /^>\s*\[!(book|mine)\]/.test(l));
    if (i < 0) return null;
    const kind = /\[!book\]/.test(lines[i]) ? "book" : "mine";
    const body = []; for (let j = i + 1; j < lines.length && /^>/.test(lines[j]); j++) body.push(lines[j].replace(/^>\s?/, ""));
    const ref = body.join("\n"), question = lines.slice(0, i).join("\n");
    const re = /\*\*\(([a-z])\)\*\*/g, idx = []; let m;
    while ((m = re.exec(ref))) idx.push([m[1], m.index]);
    let pts = [];
    if (idx.length >= 2 || (idx.length === 1 && idx[0][1] < 3)) idx.forEach(([k, at], j) => { const t = ref.slice(at, j + 1 < idx.length ? idx[j + 1][1] : ref.length).trim(); pts.push({ t, part: k, h: null }); });
    else {
      let ls = body.filter(l => l.replace(/!\[\[.*?\]\]/g, "").trim());
      if (ls.length > 4) { const g = Math.ceil(ls.length / 4), out = []; for (let k = 0; k < ls.length; k += g) out.push(ls.slice(k, k + g).join(" ")); ls = out; }
      pts = ls.map(t => ({ t }));
      if (!pts.length) pts = [{ t: "", h: "<i>The answer is a drawing: compare yours with the book's picture.</i>" }];
    }
    // merge a part that repeats the same letter
    const seen = {}; pts = pts.filter(p => { if (!p.part) return true; if (seen[p.part]) { seen[p.part].t += " " + p.t; return false; } seen[p.part] = p; return true; });
    return { kind, ref, question, points: pts };
  };
  // ---------------------------------------------------------------- widget
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+?)\*/g, "$1<i>$2</i>").replace(/\n/g, "<br>");
  const LV = [["2", "Got it", "s2"], ["1", "Partly", "s1"], ["0", "Missed it", "s0"]];
  // opts: {key, q, points:[{t, h, m, part}], total, model(html or fn(el)), extra, placeholder, rows, levels, onSave({got, of, ticks, auto, mode, level}), onSkip, hint(html), marker(text) -> custom auto result, last}
  const widget = (el, o) => {
    const pts = o.points || [], tot = o.total != null ? o.total : pts.reduce((s, p) => s + (p.m || 1), 0);
    let state = "write", mode = "auto", res = [], ticks = [], adj = 0, autoGot = null, hintOn = false;
    // o.init {ticks, adj, mode, auto}: reopen an answer that was already marked (e.g. a past-paper part)
    if (o.init && Array.isArray(o.init.ticks)) { ticks = o.init.ticks.slice(); adj = o.init.adj || 0; mode = o.init.mode || "auto"; autoGot = o.init.auto != null ? o.init.auto : null; res = pts.map(() => ({})); state = "marked"; }
    const box = el.createDiv ? el.createDiv({ cls: "am" }) : el.appendChild(Object.assign(document.createElement("div"), { className: "am" }));
    const getTxt = () => { try { return localStorage.getItem(o.key) || ""; } catch (e) { return ""; } };
    const base = () => pts.reduce((s, p, i) => s + (ticks[i] ? (p.m || 1) : 0), 0);
    const score = () => Math.max(0, Math.min(tot, base() + adj));
    const lvl = () => { const s = score(); return s >= tot ? 2 : s * 2 >= tot && s > 0 ? 1 : 0; };
    const runAuto = () => {
      const txt = getTxt();
      adj = 0;
      if (o.marker) { const r = o.marker(txt); res = r.res; ticks = res.map(x => x.ok); adj = r.adj || 0; }
      else { res = mark(txt, pts, { q: o.q }); ticks = res.map(x => x.ok); }
      autoGot = score(); mode = "auto"; state = "marked";
    };
    const draw = () => {
      const txt = getTxt();
      let h = `<div class="am-write"><textarea class="am-ta" rows="${o.rows || 5}" placeholder="${esc(o.placeholder || "Type your answer in full sentences, then press Mark my answer.")}">${esc(txt)}</textarea>`;
      if (state === "write") {
        h += `<div class="am-acts"><button class="ot-btn is-main am-go">✓ Mark my answer</button>${o.hint ? `<button class="ot-btn am-hint">Hint</button>` : ""}<button class="ot-btn am-show">Show model answer (self-mark)</button>${o.onSkip ? `<button class="ot-btn am-skip">Skip ▶</button>` : ""}${o.last ? `<span class="am-last">${o.last}</span>` : ""}</div>${o.hint ? `<div class="am-hintbox" ${hintOn ? "" : "hidden"}>${o.hint}</div>` : ""}</div>`;
      } else {
        h += `<div class="am-acts"><button class="ot-btn am-re">↻ Re-mark my edited answer</button></div></div>`;
        const s = score(), pc = tot ? s / tot : 0;
        h += `<div class="am-res ${pc >= 1 ? "s2" : pc >= 0.5 ? "s1" : "s0"}"><div class="am-score"><b>${s}</b><span>/ ${tot}</span></div><div class="am-say">${mode === "auto" ? `<b>Auto-marked${autoGot !== s ? ` (was ${autoGot}, you changed it)` : ""}.</b> Tap a point to change it, or use − / +.` : `<b>Self-marking.</b> Tap each point your answer made.`}${!getTxt().trim() && mode === "auto" ? " <i>(no answer typed)</i>" : ""}</div>
          <div class="am-mode">${mode === "auto" ? `<button class="ot-btn am-self">Self-mark instead</button>` : `<button class="ot-btn am-auto">Auto-mark instead</button>`}</div></div>`;
        h += `<div class="am-pts">${pts.map((p, i) => { const r = res[i] || {}; const tip = mode === "auto" && !r.none ? (r.ok ? (r.found.length ? "found: " + r.found.slice(0, 6).join(", ") : "") : (r.miss && r.miss.length ? "looked for: " + r.miss.slice(0, 6).join(", ") : "")) : r.none ? "drawing or structure: mark this one yourself" : "";
          return `<div class="am-pt ${ticks[i] ? "is-on" : ""}" data-i="${i}"><span class="am-box">${ticks[i] ? "✓" : ""}</span><div><div class="am-pt-t">${p.h || md(p.t)}${(p.m || 1) > 1 ? ` <small class="am-m">[${p.m}]</small>` : ""}</div>${tip ? `<div class="am-tip">${esc(tip)}</div>` : ""}</div></div>`; }).join("")}</div>`;
        h += `<div class="am-model"></div>${o.extra ? `<div class="am-extra">${o.extra}</div>` : ""}`;
        if (o.levels) h += `<div class="am-save"><span>Save as:</span>${LV.map(([v, t, c]) => `<button class="us-m ${c} am-lv ${String(lvl()) === v ? "is-sug" : ""}" data-v="${v}">${t}${String(lvl()) === v ? " (suggested)" : ""}</button>`).join("")}<span class="am-adj"><button class="ot-btn am-minus">−</button><button class="ot-btn am-plus">+</button></span></div>`;
        else h += `<div class="am-save"><span class="am-k">Your mark</span><b class="am-sc">${s} / ${tot}</b><button class="ot-btn am-minus">−</button><button class="ot-btn am-plus">+</button><button class="ot-btn is-main am-sv">${esc(o.saveLabel || "Save mark and next ▶")}</button>${o.onSkip ? `<button class="ot-btn am-skip">Skip ▶</button>` : ""}</div>`;
      }
      box.innerHTML = h;
      const ta = box.querySelector(".am-ta");
      ta.oninput = () => { try { localStorage.setItem(o.key, ta.value); } catch (e) {} };
      ta.onkeydown = e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runAuto(); draw(); } };
      const on = (c, f) => box.querySelectorAll(c).forEach(b => b.onclick = f);
      on(".am-go", () => { runAuto(); draw(); });
      on(".am-re", () => { runAuto(); draw(); });
      on(".am-hint", () => { hintOn = true; box.querySelector(".am-hintbox").hidden = false; });
      on(".am-show", () => { res = pts.map(() => ({})); ticks = pts.map(() => false); adj = 0; autoGot = 0; mode = "self"; state = "marked"; draw(); });
      on(".am-self", () => { ticks = pts.map(() => false); adj = 0; mode = "self"; draw(); });
      on(".am-auto", () => { runAuto(); draw(); });
      on(".am-skip", () => o.onSkip());
      box.querySelectorAll(".am-pt").forEach(p => p.onclick = () => { const i = Number(p.dataset.i); ticks[i] = !ticks[i]; draw(); });
      on(".am-minus", () => { adj = Math.max(-base(), adj - 1); draw(); });
      on(".am-plus", () => { adj = Math.min(tot - base(), adj + 1); draw(); });
      const done = async level => { const r = { got: score(), of: tot, ticks: ticks.slice(), auto: autoGot, mode, level: level != null ? level : lvl(), text: getTxt() }; await o.onSave(r); };
      on(".am-sv", () => done());
      box.querySelectorAll(".am-lv").forEach(b => b.onclick = () => done(Number(b.dataset.v)));
      const mEl = box.querySelector(".am-model");
      if (mEl && o.model) { const d = document.createElement("details"); d.open = true; d.className = "am-md"; d.innerHTML = `<summary>${esc(o.modelLabel || "Model answer")}</summary>`; const inner = document.createElement("div"); d.appendChild(inner); mEl.appendChild(d); if (typeof o.model === "function") o.model(inner); else inner.innerHTML = o.model; }
      if (o.after) o.after(box, state);
      if (o.onChange && state === "marked") o.onChange({ got: score(), of: tot, ticks: ticks.slice(), adj, auto: autoGot, mode, text: getTxt() });
    };
    draw();
    return { redraw: draw, remark: () => { runAuto(); draw(); } };
  };
  const M = { v: 3, synthPoint, refPoints, clean, bag, terms, mark, markOne, sameName, nameKey, wmatch, widget, esc, md };
  if (typeof window !== "undefined") window.ocMark = M;
  else if (typeof module !== "undefined") module.exports = M;
})();
