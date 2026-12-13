import type { QuestionType } from "../mockData";

export type TopicMeta = {
  topic: string;
  formula: string;
  conceptEn: string;
  conceptHi: string;
  pitfallEn: string;
  pitfallHi: string;
};

const TOPIC_META_MAP: Record<string, TopicMeta> = {
  "Laws of Motion": {
    topic: "Laws of Motion",
    formula: "F_net = ma, T = 2m₁m₂g/(m₁+m₂), f_max = μN",
    conceptEn:
      "Draw separate Free Body Diagrams (FBDs) for each block, resolve forces along the direction of acceleration, and conserve string constraints.",
    conceptHi:
      "प्रत्येक ब्लॉक का अलग FBD बनाएं, त्वरण की दिशा में बल वियोजित करें और डोरी की लंबाई प्रतिबंध लागू करें।",
    pitfallEn:
      "Do not equate tension T to mg when blocks are accelerating; also check whether static friction or limiting friction applies.",
    pitfallHi:
      "त्वरित निकाय में तनाव T को सीधे mg के बराबर न मानें; घर्षण बल की दिशा और सीमा जरूर जांचें।",
  },
  Kinematics: {
    topic: "Kinematics",
    formula: "v = u + at, s = ut + ½at², Area(v-t) = Δx, Slope(v-t) = a",
    conceptEn:
      "On a v-t graph, slope gives instantaneous acceleration and signed area under the curve gives net displacement.",
    conceptHi:
      "v-t ग्राफ का ढलान तात्कालिक त्वरण देता है तथा वक्र के नीचे का क्षेत्रफल विस्थापन देता है।",
    pitfallEn:
      "Confusing distance with displacement or using slope instead of area under the velocity-time graph.",
    pitfallHi:
      "दूरी और विस्थापन को आपस में मिलाने या क्षेत्रफल की जगह ढलान लेने से बचें।",
  },
  "Rotational Motion": {
    topic: "Rotational Motion",
    formula: "τ = r × F = Iα, a_roll = g sinθ / (1 + I/(MR²))",
    conceptEn:
      "For pure rolling without slipping, relate linear and angular acceleration via a = αR and apply torque about the center of mass.",
    conceptHi:
      "बिना फिसले शुद्ध लोटनिक गति के लिए a = αR संबंध और द्रव्यमान केंद्र के परितः बल आघूर्ण τ = Iα लगाएं।",
    pitfallEn:
      "Using kinetic friction μN or forgetting the rotational inertia factor (1 + I/MR²) for cylinders and spheres.",
    pitfallHi:
      "शुद्ध लोटनिक गति में घर्षण को सीधे μN न मानें और जड़त्व आघूर्ण कारक (1 + I/MR²) शामिल करें।",
  },
  "Work, Energy & Power": {
    topic: "Work, Energy & Power",
    formula: "W_total = ΔK = ½mv² - ½mu², P = F·v",
    conceptEn:
      "Work done by all forces (conservative + non-conservative + external) equals the total change in kinetic energy.",
    conceptHi:
      "सभी बलों द्वारा किया गया कुल कार्य गतिज ऊर्जा में परिवर्तन (ΔK) के बराबर होता है।",
    pitfallEn:
      "Forgetting non-conservative work (like friction) or confusing change in kinetic energy with change in momentum.",
    pitfallHi:
      "कार्य-ऊर्जा प्रमेय संवेग नहीं बल्कि गतिज ऊर्जा में परिवर्तन से संबंधित है।",
  },
  Gravitation: {
    topic: "Gravitation",
    formula: "g' = g / (1 + h/R)², v_e = √(2GM/R)",
    conceptEn:
      "Gravitational acceleration drops as 1/r² from Earth's center; escape speed depends only on planet mass and launch radius, not projectile mass.",
    conceptHi:
      "पृथ्वी की सतह से ऊपर जाने पर गुरुत्वीय त्वरण 1/(R+h)² के अनुसार घटता है और पलायन वेग प्रक्षेप्य के द्रव्यमान से स्वतंत्र होता है।",
    pitfallEn:
      "Using the linear approximation g(1 - 2h/R) when h is comparable to Earth's radius R.",
    pitfallHi:
      "जब ऊंचाई h पृथ्वी की त्रिज्या R के बराबर हो तो सन्निकट सूत्र के बजाय पूर्ण सूत्र g/(1 + h/R)² उपयोग करें।",
  },
  "Properties of Solids & Liquids": {
    topic: "Properties of Solids & Liquids",
    formula: "P + ½ρv² + ρgh = const (incompressible, non-viscous flow)",
    conceptEn:
      "Bernoulli's equation represents conservation of energy per unit volume for steady, incompressible, irrotational, non-viscous streamline flow.",
    conceptHi:
      "बर्नौली का प्रमेय स्थिर, असंपीड्य और अश्यान धाराप्रवाह के लिए ऊर्जा संरक्षण दर्शाता है।",
    pitfallEn:
      "Assuming Bernoulli's equation holds for compressible or viscous fluids without energy loss terms.",
    pitfallHi:
      "बर्नौली समीकरण केवल असंपीड्य और अश्यान आदर्श तरल के लिए मान्य है।",
  },
  "Units & Measurements": {
    topic: "Units & Measurements",
    formula: "[F] = [M L T⁻²], Δ(A + B) = ΔA + ΔB",
    conceptEn:
      "Absolute errors add during addition/subtraction, while relative (percentage) errors add during multiplication/division.",
    conceptHi:
      "जोड़ व घटाव में निरपेक्ष त्रुटियाँ जुड़ती हैं, जबकि गुणा व भाग में सापेक्ष/प्रतिशत त्रुटियाँ जुड़ती हैं।",
    pitfallEn:
      "Adding percentage errors for A + B instead of adding absolute errors first.",
    pitfallHi:
      "योग (A+B) में प्रतिशत त्रुटि के बजाय निरपेक्ष त्रुटियाँ जोड़ी जाती हैं।",
  },
  Thermodynamics: {
    topic: "Thermodynamics",
    formula: "W_cycle = Signed Area(P-V), ΔG = ΔH - TΔS",
    conceptEn:
      "Clockwise cycle on a P-V diagram gives positive net work done by gas; reaction spontaneity requires ΔG < 0.",
    conceptHi:
      "P-V आरेख पर दक्षिणावर्त चक्र से धनात्मक कार्य प्राप्त होता है और स्वतः प्रक्रम के लिए ΔG = ΔH - TΔS < 0 होना आवश्यक है।",
    pitfallEn:
      "Watch unit conversions (1 atm·L ≈ 101.3 J or given 100 J) and sign conventions (+work for clockwise expansion).",
    pitfallHi:
      "इकाई रूपांतरण (atm·L से J) और दक्षिणावर्त/वामावर्त चक्र के चिह्न पर ध्यान दें।",
  },
  "Oscillations & Waves": {
    topic: "Oscillations & Waves",
    formula: "F = -kx, v = √(T/μ) or √(γRT/M)",
    conceptEn:
      "In SHM, restoring force is proportional to and opposite displacement; mechanical wave speed depends solely on properties of the medium.",
    conceptHi:
      "सरल आवर्त गति में प्रत्यानयन बल विस्थापन के समानुपाती (विपरीत दिशा में) होता है तथा तरंग चाल माध्यम के गुणों पर निर्भर करती है।",
    pitfallEn:
      "Assuming wave speed changes when frequency increases in the same medium (actually wavelength adjusts while speed stays constant).",
    pitfallHi:
      "एक ही माध्यम में आवृत्ति बदलने से तरंग चाल नहीं बदलती; चाल केवल माध्यम पर निर्भर करती है।",
  },
  "Electrostatics & Capacitance": {
    topic: "Electrostatics & Capacitance",
    formula: "C_p = C₁ + C₂, 1/C_s = 1/C₁ + 1/C₂, E_inside(shell) = 0",
    conceptEn:
      "Side-by-side dielectric slabs share the same potential difference V and act in parallel; uniform spherical shells produce zero electric field inside.",
    conceptHi:
      "समान विभवांतर वाले परावैद्युत खंड समानांतर क्रम में होते हैं (C = C₁ + C₂); गोलीय कोश के अंदर विद्युत क्षेत्र शून्य होता है।",
    pitfallEn:
      "Swapping series vs parallel formulas between resistance and capacitance combinations.",
    pitfallHi:
      "संधारित्रों के श्रेणी और समानांतर संयोजन के सूत्रों को प्रतिरोधों के सूत्र से उल्टा न करें।",
  },
  "Current Electricity": {
    topic: "Current Electricity",
    formula: "R = ρL/A, R_parallel = (R₁R₂)/(R₁+R₂), Bridge: R₁/R₂ = R₃/R₄",
    conceptEn:
      "Always check Wheatstone bridge balance (R₁R₄ = R₂R₃) before reducing circuits; if balanced, remove the central bridge branch.",
    conceptHi:
      "परिपथ हल करने से पहले व्हीटस्टोन सेतु संतुलन (R₁/R₂ = R₃/R₄) अवश्य जांचें; संतुलन पर मध्य प्रतिरोध हटा दें।",
    pitfallEn:
      "Halving radius halves diameter and reduces area by 4×, multiplying resistance by 4× (so doubling length + halving radius gives 8× or 16× carefully check r²!).",
    pitfallHi:
      "त्रिज्या आधी होने पर अनुप्रस्थ क्षेत्रफल 1/4 गुना होता है; लंबाई और क्षेत्रफल दोनों के प्रभाव का सही गुणा करें।",
  },
  "Moving Charges & Magnetism": {
    topic: "Moving Charges & Magnetism",
    formula: "B_arc = (μ₀Iθ)/(4πR), F = q(v × B)",
    conceptEn:
      "Straight wire segments collinear with the observation point contribute zero magnetic field (dl × r̂ = 0); a semicircular arc (θ = π) yields μ₀I/(4R).",
    conceptHi:
      "प्रेक्षण बिंदु की सीध में स्थित सीधे तार का चुंबकीय क्षेत्र शून्य होता है; अर्धवृत्त (θ = π) के लिए B = μ₀I/(4R) होता है।",
    pitfallEn:
      "Confusing full circular loop formula μ₀I/(2R) with semicircular loop μ₀I/(4R) or forgetting straight wire contributions.",
    pitfallHi:
      "पूर्ण वृत्त (μ₀I/2R) और अर्धवृत्त (μ₀I/4R) के सूत्र में अंतर ध्यान रखें।",
  },
  "Electromagnetic Waves": {
    topic: "Electromagnetic Waves",
    formula: "E ⊥ B ⊥ c, c = 1/√(μ₀ε₀)",
    conceptEn:
      "In electromagnetic waves, both electric field E and magnetic field B oscillate perpendicular to each other and to the propagation direction.",
    conceptHi:
      "विद्युत चुम्बकीय तरंगों में विद्युत क्षेत्र और चुम्बकीय क्षेत्र दोनों संचरण की दिशा के लंबवत अनुप्रस्थ होते हैं।",
    pitfallEn:
      "Thinking only electric or only magnetic component is transverse.",
    pitfallHi:
      "विद्युत और चुम्बकीय दोनों घटक एक साथ अनुप्रस्थ होते हैं।",
  },
  "Ray Optics & Optical Instruments": {
    topic: "Ray Optics & Optical Instruments",
    formula: "μ = sin((A + δₘ)/2) / sin(A/2), Convex mirror → Virtual & Erect",
    conceptEn:
      "At minimum deviation in a prism, angle of incidence equals emergence angle (i = e) and refracted ray travels symmetrically inside.",
    conceptHi:
      "न्यूनतम विचलन की स्थिति में प्रिज्म के भीतर किरण सममित होती है तथा μ = sin((A+δₘ)/2)/sin(A/2) लागू होता है।",
    pitfallEn:
      "Forgetting to divide (A + δₘ) by 2 inside the sine function, or forgetting convex mirrors always form virtual erect diminished images for real objects.",
    pitfallHi:
      "sin((A + δₘ)/2) में 2 से भाग देना न भूलें।",
  },
  "Dual Nature & Modern Physics": {
    topic: "Dual Nature & Modern Physics",
    formula: "K_max = eV₀ = hν - φ₀",
    conceptEn:
      "Stopping potential depends linearly on incident frequency and target work function φ₀, and is independent of light intensity.",
    conceptHi:
      "निरोधी विभव आपतित प्रकाश की आवृत्ति और धातु के कार्य फलन दोनों पर निर्भर करता है, तीव्रता पर नहीं।",
    pitfallEn:
      "Selecting only frequency when work function is also part of Einstein's photoelectric equation.",
    pitfallHi:
      "केवल आवृत्ति चुनने से बचें — कार्य फलन (φ₀) भी निरोधी विभव को प्रभावित करता है।",
  },
  "Semiconductor Electronics": {
    topic: "Semiconductor Electronics",
    formula: "De Morgan's Law: (A̅ · B̅)̅ = A + B (OR gate)",
    conceptEn:
      "Inverting inputs before a NAND gate creates a bubbled-NAND, which equals an OR gate by De Morgan's theorem; diodes allow unidirectional rectification.",
    conceptHi:
      "डी-मॉर्गन प्रमेय से (A̅ · B̅)̅ = A + B (OR गेट) होता है; डायोड दिष्टकरण (rectification) के काम आता है।",
    pitfallEn:
      "Mixing up bubbled-NAND (= OR) with bubbled-NOR (= AND) truth tables.",
    pitfallHi:
      "सत्य सारणी (Truth Table) बनाकर 0/1 इनपुट जांचना सबसे सुरक्षित तरीका है।",
  },
  "Chemical Bonding & VSEPR": {
    topic: "Chemical Bonding & VSEPR",
    formula: "Steric Number = ½(V + M - C + A), Bond Order = ½(Nb - Na)",
    conceptEn:
      "Lone pairs occupy equatorial or trans positions to minimize lp-bp repulsions; MO theory determines bond order for diatomics like NO⁺.",
    conceptHi:
      "संकरण और एकाकी युग्मों की स्थिति से ज्यामिति (जैसे XeF₄ = sp³d², वर्ग समतलीय) और आबंध कोटि तय होती है।",
    pitfallEn:
      "Confusing electron-pair geometry (octahedral) with actual molecular shape (square planar) when lone pairs are present.",
    pitfallHi:
      "इलेक्ट्रॉनिक ज्यामिति और वास्तविक आणविक आकार (जिसमें लोन पेयर नहीं गिने जाते) को अलग रखें।",
  },
  "Organic Chemistry Basics & IUPAC": {
    topic: "Organic Chemistry Basics & IUPAC",
    formula: "Principal Functional Group gets lowest locant",
    conceptEn:
      "Number the longest carbon chain containing the principal functional group (ketone -one > alkene > alkyl) from the end closest to it.",
    conceptHi:
      "मुख्य क्रियात्मक समूह (कीटोन) को न्यूनतम क्रमांक देते हुए सबसे लंबी श्रृंखला की संख्या गिनें।",
    pitfallEn:
      "Numbering from the double-bond or methyl-branch end instead of giving lowest locant to the ketone carbonyl.",
    pitfallHi:
      "द्वि-आबंध या मेथिल समूह की ओर से नंबरिंग न करें; कीटोन को प्राथमिकता दें।",
  },
  "Chemical Kinetics": {
    topic: "Chemical Kinetics",
    formula: "Ea,f = E_TS - E_reactants, ΔH = E_products - E_reactants",
    conceptEn:
      "Forward activation energy is measured from reactants to the transition-state peak; exothermic reactions have ΔH < 0.",
    conceptHi:
      "अग्र सक्रियण ऊर्जा (Ea,f) अभिकारक से शिखर ऊर्जा तक की ऊंचाई होती है, तथा ΔH = उत्पाद ऊर्जा - अभिकारक ऊर्जा।",
    pitfallEn:
      "Using total peak height directly as Ea,f without subtracting initial reactant energy.",
    pitfallHi:
      "सीधे शिखर मान को Ea,f मानने की गलती न करें; अभिकारक की प्रारंभिक ऊर्जा घटाएं।",
  },
  "Coordination Compounds": {
    topic: "Coordination Compounds",
    formula: "Strong field ligand (CN⁻, CO): Δ₀ > P → Low-spin t₂g⁶ e_g⁰",
    conceptEn:
      "Strong-field ligands like CN⁻ pair electrons in lower t₂g orbitals (dsp² / d²sp³ inner orbital), making d⁶ complexes diamagnetic.",
    conceptHi:
      "प्रबल क्षेत्र लिगैंड (CN⁻) इलेक्ट्रॉनों का युग्मन कराते हैं जिससे निम्न-चक्रण (t₂g⁶ e_g⁰) प्रतिचुंबकीय संकुल बनता है।",
    pitfallEn:
      "Confusing weak-field [CoF₆]³⁻ (high-spin paramagnetic) with strong-field [Co(CN)₆]³⁻ (low-spin diamagnetic).",
    pitfallHi:
      "F⁻/H₂O जैसे दुर्बल लिगैंड बनाम CN⁻ जैसे प्रबल लिगैंड के युग्मन प्रभाव को ध्यान में रखें।",
  },
  "Hydrocarbons & Reaction Mechanisms": {
    topic: "Hydrocarbons & Reaction Mechanisms",
    formula: "HBO: Anti-Markovnikov syn-addition of H and OH",
    conceptEn:
      "Hydroboration-oxidation (B₂H₆/THF, H₂O₂/OH⁻) places OH on the less substituted carbon via syn addition, producing trans-2-methylcyclohexanol.",
    conceptHi:
      "हाइड्रोबोरोनीकरण-ऑक्सीकरण एंटी-मार्कोवनिकॉफ नियम और सिन-योग (syn addition) द्वारा होता है।",
    pitfallEn:
      "Confusing acid-catalyzed hydration (Markovnikov) with hydroboration-oxidation (anti-Markovnikov syn addition).",
    pitfallHi:
      "अम्ल-उत्प्रेरित जलयोजन और हाइड्रोबोरोनीकरण-ऑक्सीकरण में स्थान व त्रिविम रसायन उलट जाते हैं।",
  },
  Electrochemistry: {
    topic: "Electrochemistry",
    formula: "E°_cell = E°_cathode - E°_anode, ΔG° = -nFE°_cell",
    conceptEn:
      "Oxidation occurs at the anode (Zn → Zn²⁺ + 2e⁻) and electrons travel through the external circuit from anode to cathode.",
    conceptHi:
      "एनोड (Zn) पर ऑक्सीकरण होता है और बाह्य परिपथ में इलेक्ट्रॉन हमेशा एनोड से कैथोड (Cu) की ओर बहते हैं।",
    pitfallEn:
      "Reversing electron flow direction (anode → cathode) with conventional current direction (cathode → anode).",
    pitfallHi:
      "पारंपरिक धारा की दिशा और इलेक्ट्रॉन प्रवाह की दिशा को आपस में न मिलाएं।",
  },
  "Solutions & Equilibrium": {
    topic: "Solutions & Equilibrium",
    formula: "P_total > P_ideal ⇒ Positive deviation (ΔH_mix > 0), Kp = Kc(RT)^Δng",
    conceptEn:
      "Weaker A-B interactions compared to A-A and B-B increase escaping tendency, causing positive deviation from Raoult's law with ΔH_mix > 0.",
    conceptHi:
      "जब विलेय-विलायक अंतःक्रिया कमजोर होती है, तो वाष्प दाब बढ़ता है (धनात्मक विचलन, ΔH_mix > 0)।",
    pitfallEn:
      "Confusing minimum-boiling azeotropes (positive deviation) with maximum-boiling azeotropes (negative deviation).",
    pitfallHi:
      "धनात्मक विचलन में न्यूनतम क्वथनांक एज़ियोट्रॉप बनता है, अधिकतम नहीं।",
  },
  "Alcohols, Phenols & Ethers": {
    topic: "Alcohols, Phenols & Ethers",
    formula: "Phenol + excess Br₂/H₂O → 2,4,6-tribromophenol (white ppt)",
    conceptEn:
      "In polar aqueous medium, phenoxide ion strongly activates all ortho and para positions, giving trisubstitution.",
    conceptHi:
      "जलीय माध्यम में -OH का प्रबल सक्रियण प्रभाव सभी ऑर्थो और पैरा स्थितियों पर प्रतिस्थापन कराता है।",
    pitfallEn:
      "Answering monobromophenol (which happens in non-polar CS₂/CCl₄) instead of tribromophenol in aqueous Br₂.",
    pitfallHi:
      "Br₂/H₂O (जलीय) में ट्राई-ब्रोमो उत्पाद बनता है जबकि CS₂ विलायक में मोनो-ब्रोमो उत्पाद बनता है।",
  },
  "Solid State": {
    topic: "Solid State",
    formula: "Z_FCC = 8×(1/8) + 6×(1/2) = 4",
    conceptEn:
      "Each corner atom is shared by 8 unit cells (1/8 contribution) and each face-centered atom is shared by 2 unit cells (1/2 contribution).",
    conceptHi:
      "FCC में 8 कोनों का योगदान 8 × 1/8 = 1 तथा 6 फलकों का योगदान 6 × 1/2 = 3, अतः कुल परमाणु Z = 4।",
    pitfallEn:
      "Counting corner or face atoms as full 1 instead of fractional unit-cell contributions.",
    pitfallHi:
      "कोनों (1/8) और फलक केंद्रों (1/2) के आंशिक योगदान को गुणा करना न भूलें।",
  },
  "Redox & GOC": {
    topic: "Redox & GOC",
    formula: "Eq. wt = M / n-factor, +I order: Alkyl > -OR > -OH > -NH₂",
    conceptEn:
      "Analyze oxidation-number change (n-factor), aromaticity (4n+2 π electrons), or inductive/resonance stability rules systematically.",
    conceptHi:
      "ऑक्सीकरण संख्या परिवर्तन (n-कारक), ऐरोमैटिकता (4n+2 π) और प्रेरणिक/अनुनाद प्रभाव से तुलना करें।",
    pitfallEn:
      "Double check oxidation states and medium (acidic vs neutral/basic for KMnO₄) before dividing molar mass.",
    pitfallHi:
      "अम्लीय माध्यम में MnO₄⁻ → Mn²⁺ (n-कारक = 5) होता है; माध्यम की जांच जरूर करें।",
  },
  "Application of Integrals": {
    topic: "Application of Integrals",
    formula: "Area = ∫ₐᵇ (y_upper - y_lower) dx",
    conceptEn:
      "Identify upper and lower curves between intersection points before integrating y_upper - y_lower.",
    conceptHi:
      "प्रतिच्छेदन बिंदुओं के बीच ऊपरी वक्र और निचले वक्र को पहचानकर ∫(y_ऊपरी - y_निचली) dx समाकलन करें।",
    pitfallEn:
      "Integrating in the wrong order or forgetting to square limits at upper and lower bounds.",
    pitfallHi:
      "ऊपरी वक्र में से निचला वक्र ही घटाएं ताकि क्षेत्रफल धनात्मक और सही आए।",
  },
  "Conic Sections": {
    topic: "Conic Sections",
    formula: "Latus Rectum (y² = 4ax) = 4a, Ellipse: PF₁ + PF₂ = 2a, Tangent PT = √S₁",
    conceptEn:
      "Use standard geometric invariants of parabola, circle, and ellipse (e.g., sum of focal distances = 2a, tangent length = √(x₁²+y₁²-r²)).",
    conceptHi:
      "परवलय, वृत्त और दीर्घवृत्त के मानक ज्यामितीय गुण (PF₁ + PF₂ = 2a, PT = √S₁) सीधे प्रयोग करें।",
    pitfallEn:
      "Using a = 8 instead of 4a = 8 ⇒ a = 2 in y² = 8x, or substituting a² instead of 2a for focal-sum.",
    pitfallHi:
      "y² = 8x में 4a = 8 (इसलिए a = 2) तथा दीर्घवृत्त में 2a (न कि a या a²) पर विशेष ध्यान दें।",
  },
  "Complex Numbers & Quadratics": {
    topic: "Complex Numbers & Quadratics",
    formula: "|z|max = |z₀| + r, |z|min = ||z₀| - r|",
    conceptEn:
      "Triangle inequality gives maximum and minimum distances from the origin to any circle |z - z₀| = r in the Argand plane.",
    conceptHi:
      "आर्गंड तल में वृत्त |z - z₀| = r के लिए |z|max = |z₀| + r तथा |z|min = ||z₀| - r| होता है।",
    pitfallEn:
      "Forgetting that r cancels out in |z|max + |z|min = 2|z₀| whenever |z₀| ≥ r.",
    pitfallHi:
      "यदि |z₀| ≥ r हो तो |z|max + |z|min सीधे 2|z₀| के बराबर होता है।",
  },
  "Straight Lines": {
    topic: "Straight Lines",
    formula: "θ = |θ₁ - θ₂| or tanθ = |(m₁ - m₂)/(1 + m₁m₂)|",
    conceptEn:
      "When line inclinations θ₁ and θ₂ with the positive x-axis are known, the acute angle between them is simply |θ₁ - θ₂| (or 180° - difference).",
    conceptHi:
      "जब रेखाओं के झुकाव कोण θ₁ और θ₂ दिए हों, तो उनके बीच का न्यून कोण |θ₁ - θ₂| होता है।",
    pitfallEn:
      "Adding slopes/angles instead of taking their acute difference.",
    pitfallHi:
      "झुकाव कोणों को जोड़ने के बजाय उनका अंतर निकालें।",
  },
  "Continuity & Differentiability": {
    topic: "Continuity & Differentiability",
    formula: "LHL = RHL = f(a) for continuity; LHL = RHL ≠ f(a) ⇒ Removable",
    conceptEn:
      "An open hole at (a, L) with a displaced solid point at (a, f(a)) means limit exists (LHL = RHL = L) but ≠ f(a), a removable discontinuity.",
    conceptHi:
      "जब बायाँ और दायाँ सीमांत मान बराबर हों लेकिन फलन मान f(a) भिन्न हो, तो वह निराकरणीय असंततता कहलाती है।",
    pitfallEn:
      "Claiming the limit does not exist when the two-sided approach converges to the same hole value.",
    pitfallHi:
      "यदि दोनों पक्ष एक ही बिंदु पर मिलते हैं तो सीमा का अस्तित्व होता है (भले ही फलन असंतत हो)।",
  },
  "Definite Integrals": {
    topic: "Definite Integrals",
    formula: "∫ₐᵇ |x - c| dx = Area of triangles above x-axis",
    conceptEn:
      "Split modulus integrals at x = c where the inside vanishes, or sum the geometric areas of right triangles above the x-axis.",
    conceptHi:
      "मापांक वाले निश्चित समाकलन को शून्य बिंदु (x = 2) पर विभाजित करें या बने त्रिभुजों के क्षेत्रफल जोड़ें।",
    pitfallEn:
      "Omitting the sign flip of (x - 2) for x < 2, which cancels positive and negative areas erroneously.",
    pitfallHi:
      "x < 2 पर |x - 2| = 2 - x लेना न भूलें, अन्यथा क्षेत्रफल शून्य होने की त्रुटि हो सकती है।",
  },
  "Vector Algebra & 3D": {
    topic: "Vector Algebra & 3D",
    formula: "Area = |a × b|, Diagonal = |a + b| = √(|a|² + |b|² + 2|a||b|cosθ)",
    conceptEn:
      "Area of parallelogram spanned by a and b equals |a × b| (NOT ½|a × b| which is for a triangle).",
    conceptHi:
      "समांतर चतुर्भुज का क्षेत्रफल |a × b| होता है (त्रिभुज की तरह ½ नहीं लगाया जाता) तथा विकर्ण OC = |a + b|।",
    pitfallEn:
      "Multiplying by 1/2 (confusing parallelogram area with triangle area) or adding scalar lengths 3 + 4 = 7 for perpendicular vectors.",
    pitfallHi:
      "समांतर चतुर्भुज में 1/2 न लगाएं और लंबवत सदिशों के योग में पाइथागोरस √(a² + b²) उपयोग करें।",
  },
  "Application of Derivatives": {
    topic: "Application of Derivatives",
    formula: "Maximize A = xy subject to x/b + y/h = 1 ⇒ A_max = bh/4",
    conceptEn:
      "Use triangle similarity to write y in terms of x, form A(x), and set dA/dx = 0 to locate the critical maximum.",
    conceptHi:
      "समरूप त्रिभुजों से y को x के रूप में लिखें और क्षेत्रफल A(x) का अवकलज dA/dx = 0 रखकर अधिकतम मान निकालें।",
    pitfallEn:
      "Forgetting to divide by 2 or misapplying the triangle similarity ratio y/6 = (8 - x)/8.",
    pitfallHi:
      "समरूपता संबंध y/6 = (8 - x)/8 सही लिखें और अंतिम चरण में (x_opt × y_opt) जांचें।",
  },
};

const DEFAULT_META_BY_SUBJECT: Record<string, TopicMeta> = {
  Physics: {
    topic: "General Physics & Mechanics",
    formula: "Verify SI units, free-body laws & conservation rules",
    conceptEn:
      "Identify the governing conservation principle (energy, momentum, charge, or Kirchoff's laws) and check boundary cases.",
    conceptHi:
      "संबंधित संरक्षण नियम (ऊर्जा, संवेग, आवेश या किरचॉफ नियम) पहचानें और इकाइयों की जांच करें।",
    pitfallEn:
      "Watch vector directions, factor-of-2 constants, and SI unit consistency before choosing.",
    pitfallHi:
      "विकल्प चुनने से पहले सदिश दिशा, चिह्न और इकाइयों की जांच अवश्य करें।",
  },
  Chemistry: {
    topic: "Physical & General Chemistry",
    formula: "Stoichiometry, oxidation state & functional group reactivity",
    conceptEn:
      "Check electronic configuration, reaction conditions (acidic/basic/aqueous), and stoichiometric ratios.",
    conceptHi:
      "इलेक्ट्रॉनिक विन्यास, अभिक्रिया माध्यम (अम्लीय/जलीय) और रससमीकरणमिति की जांच करें।",
    pitfallEn:
      "Pay attention to solvent effects, stereochemistry (syn vs anti), and exceptions in periodic trends.",
    pitfallHi:
      "विलायक के प्रभाव, त्रिविम रसायन और आवर्त सारणी के अपवादों पर ध्यान दें।",
  },
  Mathematics: {
    topic: "Algebra & Calculus",
    formula: "Check domain, limits, boundary points & discriminants",
    conceptEn:
      "Test boundary values, verify domain constraints (denominator ≠ 0, log > 0), and simplify algebraically.",
    conceptHi:
      "प्रांत की शर्तें जांचें, सीमांत मान परखें और बीजगणितीय गणना सावधानी से करें।",
    pitfallEn:
      "Double-check sign flips in inequalities, constants of integration, and extraneous roots.",
    pitfallHi:
      "असमिकाओं में चिह्न परिवर्तन और अतिरिक्त मूलों को जांचना न भूलें।",
  },
  Botany: {
    topic: "Plant Physiology & Genetics",
    formula: "NCERT terminology & metabolic pathways",
    conceptEn:
      "Recall exact NCERT statements, enzyme sites, and phenotypic/genotypic Mendelian ratios.",
    conceptHi:
      "NCERT की सटीक शब्दावली, एंजाइम स्थल और आनुवंशिक अनुपात याद रखें।",
    pitfallEn:
      "Watch negative qualifiers like NOT / EXCEPT / INCORRECT carefully.",
    pitfallHi:
      "'नहीं' / 'असत्य' जैसे नकारात्मक शब्दों को ध्यान से पढ़ें।",
  },
  Zoology: {
    topic: "Human Physiology & Biotech",
    formula: "Organ function, hormones & molecular biology rules",
    conceptEn:
      "Map hormone sources to target organs, verify enzyme roles, and read sequence polarity (5' → 3').",
    conceptHi:
      "हार्मोन स्रोत व लक्ष्य अंग, एंजाइम भूमिका और 5' → 3' दिशात्मकता जांचें।",
    pitfallEn:
      "Avoid confusing closely named enzymes, antibodies, or chamber valves.",
    pitfallHi:
      "मिलते-जुलते एंजाइम या हार्मोन नामों में भ्रम से बचें।",
  },
  Biology: {
    topic: "NCERT Biology Core",
    formula: "Direct NCERT concept & diagram recall",
    conceptEn:
      "Match NCERT examples, taxonomic classifications, and physiological cycles carefully.",
    conceptHi:
      "NCERT उदाहरण, वर्गीकरण और शारीरिक चक्रों का सही मिलान करें।",
    pitfallEn:
      "Re-read assertion vs reason keywords and exception examples.",
    pitfallHi:
      "अपवाद उदाहरण और कथन-कारण शब्दों को सावधानी से पढ़ें।",
  },
  FAR: {
    topic: "Financial Accounting & Reporting",
    formula: "US GAAP / FASB ASC measurement, recognition & journal mechanics",
    conceptEn:
      "Apply US GAAP accrual basis rules, verify debit/credit normal balances, and isolate operating vs. investing/financing items.",
    conceptHi:
      "Apply US GAAP accrual basis rules, verify debit/credit normal balances, and isolate operating vs. investing/financing items.",
    pitfallEn:
      "Watch contra-account normal balances, non-operating interest placement, and indirect cash flow sign reversals.",
    pitfallHi:
      "Watch contra-account normal balances, non-operating interest placement, and indirect cash flow sign reversals.",
  },
  AUD: {
    topic: "Auditing & Attestation",
    formula: "AU-C / PCAOB risk assessment, opinions & internal control",
    conceptEn:
      "Distinguish scope limitations from GAAP departures, assess materiality vs. pervasiveness, and segregate ARC duties.",
    conceptHi:
      "Distinguish scope limitations from GAAP departures, assess materiality vs. pervasiveness, and segregate ARC duties.",
    pitfallEn:
      "Do not confuse Adverse (material & pervasive GAAP departure) with Disclaimer (pervasive scope limitation).",
    pitfallHi:
      "Do not confuse Adverse (material & pervasive GAAP departure) with Disclaimer (pervasive scope limitation).",
  },
  REG: {
    topic: "Taxation & Business Law",
    formula: "IRC basis, gain recognition & Circular 230 rules",
    conceptEn:
      "Apply IRC §351 control/boot rules, differentiate realized vs. recognized gain/loss, and verify holding period/AGI limits.",
    conceptHi:
      "Apply IRC §351 control/boot rules, differentiate realized vs. recognized gain/loss, and verify holding period/AGI limits.",
    pitfallEn:
      "Check substituted basis adjustments and whether debt relief or cash boot triggers recognition.",
    pitfallHi:
      "Check substituted basis adjustments and whether debt relief or cash boot triggers recognition.",
  },
  Discipline: {
    topic: "BAR / ISC / TCP Discipline",
    formula: "WACC, governmental funds & SOC / tax planning analytics",
    conceptEn:
      "Use after-tax cost of debt for WACC, modified accrual basis for governmental funds, and AICPA Trust Services Criteria for SOC.",
    conceptHi:
      "Use after-tax cost of debt for WACC, modified accrual basis for governmental funds, and AICPA Trust Services Criteria for SOC.",
    pitfallEn:
      "Check governmental vs. enterprise fund measurement focus and tax-shield adjustments in cost of capital.",
    pitfallHi:
      "Check governmental vs. enterprise fund measurement focus and tax-shield adjustments in cost of capital.",
  },
  "T1: MCQ": {
    topic: "AICPA Blueprint Testlet 1 (Core MCQs)",
    formula: "Apply US GAAP / GAAS / IRC authoritative measurement & recognition rules",
    conceptEn:
      "Verify balance sheet classification, effective yield vs. coupon rate, and scope vs. GAAP rules before picking.",
    conceptHi:
      "Verify balance sheet classification, effective yield vs. coupon rate, and scope vs. GAAP rules before picking.",
    pitfallEn:
      "Watch distractor options that mix cash basis with accrual or omit tax shields.",
    pitfallHi:
      "Watch distractor options that mix cash basis with accrual or omit tax shields.",
  },
  "T2: MCQ": {
    topic: "AICPA Blueprint Testlet 2 (Hard Adaptable MCQs)",
    formula: "Multi-step application under FASB ASC / PCAOB / IRC",
    conceptEn:
      "Isolate enacted future tax rates, incremental diluted EPS securities, and multi-element SSP allocations carefully.",
    conceptHi:
      "Isolate enacted future tax rates, incremental diluted EPS securities, and multi-element SSP allocations carefully.",
    pitfallEn:
      "Watch multi-rate reversals, 60-day governmental cutoffs, and anti-dilution exclusions.",
    pitfallHi:
      "Watch multi-rate reversals, 60-day governmental cutoffs, and anti-dilution exclusions.",
  },
  "T3: TBS": {
    topic: "Task-Based Simulation (50% Exam Weight)",
    formula: "Exhibit & Spreadsheet quantitative reconciliation",
    conceptEn:
      "Use the built-in Excel Spreadsheet to verify present values, bond carrying schedules, and ROU asset bridges cleanly.",
    conceptHi:
      "Use the built-in Excel Spreadsheet to verify present values, bond carrying schedules, and ROU asset bridges cleanly.",
    pitfallEn:
      "Double check lease incentive subtractions and debt issuance cost contra-liability offsets.",
    pitfallHi:
      "Double check lease incentive subtractions and debt issuance cost contra-liability offsets.",
  },
  "T4: TBS": {
    topic: "Multi-Exhibit Simulation (Testlet 4)",
    formula: "Consolidated CAR IN BIG, §357(c) debt-over-basis & GASB bridges",
    conceptEn:
      "Trace every exhibit adjustment systematically without commingling Enterprise funds or financing dividends.",
    conceptHi:
      "Trace every exhibit adjustment systematically without commingling Enterprise funds or financing dividends.",
    pitfallEn:
      "Do not capitalize M&A advisory fees or exclude unavailable deferred tax inflows.",
    pitfallHi:
      "Do not capitalize M&A advisory fees or exclude unavailable deferred tax inflows.",
  },
  "T5: TBS": {
    topic: "Final Case Simulation (Testlet 5)",
    formula: "Comprehensive quantitative & authoritative evaluation",
    conceptEn:
      "Verify sign conventions and confirm ending balances tie out inside the Excel worksheet.",
    conceptHi:
      "Verify sign conventions and confirm ending balances tie out inside the Excel worksheet.",
    pitfallEn:
      "Enter exact numeric amounts cleanly without stray symbols.",
    pitfallHi:
      "Enter exact numeric amounts cleanly without stray symbols.",
  },
};

export function getQuestionTopic(q: QuestionType): string {
  if (q.topic && q.topic.trim()) return q.topic.trim();

  const text = `${q.textEn} ${q.diagramId || ""}`.toLowerCase();
  const sub = q.subject || "Physics";

  if (sub === "Physics") {
    if (/pulley|tension|friction|centripetal|newton|inertia|block|incline/.test(text) && !/roll/.test(text)) {
      return "Laws of Motion";
    }
    if (/roll|cylinder|torque|moment of inertia|angular|rotat/.test(text)) {
      return "Rotational Motion";
    }
    if (/v-t|velocity-time|acceleration|displacement|projectile|kinematic|final velocity/.test(text)) {
      return "Kinematics";
    }
    if (/work-energy|work done.*kinetic|power|collision/.test(text) && !/gas|isothermal/.test(text)) {
      return "Work, Energy & Power";
    }
    if (/escape|gravity|gravitation|earth|satellite|height equal to the radius/.test(text)) {
      return "Gravitation";
    }
    if (/bernoulli|fluid|viscos|surface tension|young's modulus|stress|strain/.test(text)) {
      return "Properties of Solids & Liquids";
    }
    if (/dimension|percentage error|absolute error|unit/.test(text)) {
      return "Units & Measurements";
    }
    if (/carnot|isothermal|adiabatic|p-v|cyclic process|thermodynamic|conduction|heat transfer|kelvin/.test(text)) {
      return "Thermodynamics";
    }
    if (/shm|simple harmonic|restoring force|wave speed|doppler|oscillat|pendulum|resonance/.test(text)) {
      return "Oscillations & Waves";
    }
    if (/capacitor|capacitance|dielectric|spherical shell|electric field|potential|gauss|coulomb/.test(text)) {
      return "Electrostatics & Capacitance";
    }
    if (/resistor|resistance|equivalent resistance|bridge|ohm|kirchhoff|rc circuit|current|wire/.test(text)) {
      return "Current Electricity";
    }
    if (/magnetic|semicircular arc|solenoid|ampere|biot|moving charge|lorentz|faraday|induc|ac circuit/.test(text)) {
      return "Moving Charges & Magnetism";
    }
    if (/electromagnetic wave|transverse/.test(text)) {
      return "Electromagnetic Waves";
    }
    if (/prism|mirror|lens|refract|reflection|focal|optical|ydse|slit|diffraction/.test(text)) {
      return "Ray Optics & Optical Instruments";
    }
    if (/photoelectric|stopping potential|work function|photon|bohr|de broglie|nucleus|half-life/.test(text)) {
      return "Dual Nature & Modern Physics";
    }
    if (/diode|logic|nand|nor|xor|zener|semiconductor|transistor|rectification/.test(text)) {
      return "Semiconductor Electronics";
    }
  } else if (sub === "Chemistry") {
    if (/xef|hybridization|vsepr|if_5|bond order|no\^|molecular geometry|dipole|pi\)|naphthalene/.test(text)) {
      return "Chemical Bonding & VSEPR";
    }
    if (/iupac|ketone|isomer|aromatic|anti-aromatic|\+i effect|inductive|resonance|carbocation/.test(text)) {
      return "Organic Chemistry Basics & IUPAC";
    }
    if (/activation energy|enthalpy|potential energy|kinetics|rate constant|half life|first order/.test(text)) {
      return "Chemical Kinetics";
    }
    if (/crystal field|\[co|\[ni|\[fe|\[mn|ligand|coordination|diamagnetic|paramagnetic|isomers/.test(text)) {
      return "Coordination Compounds";
    }
    if (/hydroboration|alkene|alkyne|cyclohexene|benzene|toluene|ozonolysis|alc\. koh|elimination/.test(text)) {
      return "Hydrocarbons & Reaction Mechanisms";
    }
    if (/daniell|electrochemical|cathode|anode|e°|nernst|faraday|salt bridge|conductance/.test(text)) {
      return "Electrochemistry";
    }
    if (/raoult|vapour pressure|azeotrope|kp\/kc|equilibrium|kp =|endothermic|spontaneous|ph /.test(text)) {
      return "Solutions & Equilibrium";
    }
    if (/phenol|bromine|alcohol|ether|lucas|williamson|tribromophenol/.test(text)) {
      return "Alcohols, Phenols & Ethers";
    }
    if (/fcc|unit cell|bcc|lattice|packing|void|crystal/.test(text)) {
      return "Solid State";
    }
    if (/kmno|equivalent weight|redox|phosphorus|acidity|electronegativity|oxidation/.test(text)) {
      return "Redox & GOC";
    }
  } else if (sub === "Mathematics") {
    if (/bounded|shaded region|area/.test(text) && /parabola|curve|x²|y =/.test(text)) {
      return "Application of Integrals";
    }
    if (/parabola|latus rectum|ellipse|hyperbola|tangent pt|circle x² \+ y²|focus|foci|conic/.test(text)) {
      return "Conic Sections";
    }
    if (/argand|complex|quadratic|roots|discriminant|\|z/.test(text)) {
      return "Complex Numbers & Quadratics";
    }
    if (/straight line|inclination|slope|acute angle|perpendicular distance/.test(text)) {
      return "Straight Lines";
    }
    if (/continuous|discontinuity|limit|differentiable|continuity/.test(text)) {
      return "Continuity & Differentiability";
    }
    if (/evaluate ∫|integral|\|x - 2\| dx|dx/.test(text)) {
      return "Definite Integrals";
    }
    if (/vector|parallelogram|diagonal|dot product|cross product|plane|3d/.test(text)) {
      return "Vector Algebra & 3D";
    }
    if (/maximum possible area|inscribed|maxima|minima|tangent|rate of change|derivative/.test(text)) {
      return "Application of Derivatives";
    }
    if (/matrix|matrices|determinant|adjoint|inverse/.test(text)) {
      return "Matrices & Determinants";
    }
    if (/probability|bayes|permutation|combination|binomial/.test(text)) {
      return "Probability & P&C";
    }
  }

  return (DEFAULT_META_BY_SUBJECT[sub] || DEFAULT_META_BY_SUBJECT.Physics).topic;
}

export function getTopicMeta(topic: string, subject: string): TopicMeta {
  return (
    TOPIC_META_MAP[topic] ||
    DEFAULT_META_BY_SUBJECT[subject] ||
    DEFAULT_META_BY_SUBJECT.Physics
  );
}

export type QuestionInsight = {
  topic: string;
  formula: string;
  userAnswerLabelEn: string;
  userAnswerLabelHi: string;
  correctAnswerLabelEn: string;
  correctAnswerLabelHi: string;
  mistakeHeadlineEn: string;
  mistakeHeadlineHi: string;
  mistakeDetailEn: string;
  mistakeDetailHi: string;
  solutionEn: string;
  solutionHi: string;
};

export function getQuestionInsight(
  q: QuestionType,
  userAns: number | string | undefined,
  isAttempted: boolean,
  isCorrect: boolean
): QuestionInsight {
  const topic = getQuestionTopic(q);
  const meta = getTopicMeta(topic, q.subject || "Physics");
  const formula = q.formula || meta.formula;

  const letters = ["A", "B", "C", "D"];
  let userAnswerLabelEn = "Not Attempted";
  let userAnswerLabelHi = "प्रयास नहीं किया";
  let correctAnswerLabelEn = "-";
  let correctAnswerLabelHi = "-";

  if (q.type === "MCQ") {
    const correctOpt = q.options?.find((o) => o.id === q.correctOption);
    const correctIdx = q.options?.findIndex((o) => o.id === q.correctOption) ?? -1;
    const correctLetter = correctIdx >= 0 ? letters[correctIdx] : String(q.correctOption || "");
    correctAnswerLabelEn = correctOpt
      ? `Option ${correctLetter}: ${correctOpt.textEn}`
      : `Option ${correctLetter}`;
    correctAnswerLabelHi = correctOpt
      ? `विकल्प ${correctLetter}: ${correctOpt.textHi}`
      : `विकल्प ${correctLetter}`;

    if (isAttempted) {
      const pickedIdx = q.options?.findIndex((o) => o.id === Number(userAns)) ?? -1;
      const pickedOpt = pickedIdx >= 0 ? q.options?.[pickedIdx] : undefined;
      const pickedLetter = pickedIdx >= 0 ? letters[pickedIdx] : String(userAns);
      userAnswerLabelEn = pickedOpt
        ? `Option ${pickedLetter}: ${pickedOpt.textEn}`
        : `Option ${pickedLetter}`;
      userAnswerLabelHi = pickedOpt
        ? `विकल्प ${pickedLetter}: ${pickedOpt.textHi}`
        : `विकल्प ${pickedLetter}`;
    }
  } else {
    correctAnswerLabelEn = String(q.correctAnswer ?? "-");
    correctAnswerLabelHi = String(q.correctAnswer ?? "-");
    if (isAttempted) {
      userAnswerLabelEn = String(userAns);
      userAnswerLabelHi = String(userAns);
    }
  }

  let mistakeHeadlineEn = "";
  let mistakeHeadlineHi = "";
  let mistakeDetailEn = "";
  let mistakeDetailHi = "";

  const isCpaItem =
    q.subject === "FAR" ||
    q.subject === "AUD" ||
    q.subject === "REG" ||
    q.subject === "Discipline" ||
    q.subject.startsWith("T1:") ||
    q.subject.startsWith("T2:") ||
    q.subject.startsWith("T3:") ||
    q.subject.startsWith("T4:") ||
    q.subject.startsWith("T5:");

  if (isCorrect) {
    mistakeHeadlineEn = isCpaItem
      ? "Correct — Authoritative rule & computation accurate"
      : "No mistake — Concept & calculation accurate (+4 marks)";
    mistakeHeadlineHi = "कोई त्रुटि नहीं — अवधारणा और गणना बिल्कुल सही (+4 अंक)";
    mistakeDetailEn = `You correctly chose ${correctAnswerLabelEn}. Keep ${topic} strong by maintaining speed and accuracy.`;
    mistakeDetailHi = `आपने सही उत्तर (${correctAnswerLabelHi}) चुना। ${topic} में अपनी गति और सटीकता इसी तरह बनाए रखें।`;
  } else if (!isAttempted) {
    mistakeHeadlineEn = isCpaItem
      ? "Item Skipped — Review rule & earn full credit (no negative penalty)"
      : "Question Skipped — Missed +4 potential marks in this topic";
    mistakeHeadlineHi = "प्रश्न छोड़ा गया — इस टॉपिक में +4 संभावित अंक छूट गए";
    mistakeDetailEn =
      q.mistakeHintEn ||
      (isCpaItem
        ? `Never leave a CPA question blank—there is zero negative marking. Key rule (${formula}): ${meta.conceptEn}`
        : `Leaving this ${topic} question unattempted cost +4 potential marks. Use formula (${formula}): ${meta.conceptEn}`);
    mistakeDetailHi =
      q.mistakeHintHi ||
      `${topic} का यह प्रश्न छोड़ने से +4 अंक छूट गए। इस सूत्र (${formula}) को दोहराएं: ${meta.conceptHi}`;
  } else {
    mistakeHeadlineEn = isCpaItem
      ? `Incorrect (0 Penalty) — Selected ${userAnswerLabelEn}`
      : `Wrong Answer (-1 penalty, 5-mark net loss vs correct) — Selected ${userAnswerLabelEn}`;
    mistakeHeadlineHi = `गलत उत्तर (-1 नकारात्मक अंक, कुल 5 अंक का अंतर) — आपने ${userAnswerLabelHi} चुना`;

    if (q.mistakeHintEn && q.mistakeHintHi) {
      mistakeDetailEn = `You answered "${userAnswerLabelEn}" instead of "${correctAnswerLabelEn}". ${q.mistakeHintEn}`;
      mistakeDetailHi = `आपने "${userAnswerLabelHi}" चुना जबकि सही उत्तर "${correctAnswerLabelHi}" है। ${q.mistakeHintHi}`;
    } else if (q.type === "Numerical") {
      const uNum = parseFloat(String(userAns));
      const cNum = parseFloat(String(q.correctAnswer));
      if (!Number.isNaN(uNum) && !Number.isNaN(cNum)) {
        if (Math.abs(uNum + cNum) < 1e-6) {
          mistakeDetailEn = `Sign error! You entered ${uNum}, which has the opposite sign of ${cNum}. ${meta.pitfallEn}`;
          mistakeDetailHi = `चिह्न (Sign) की गलती! आपने ${uNum} लिखा जबकि सही मान ${cNum} है। ${meta.pitfallHi}`;
        } else if (cNum !== 0 && (Math.abs(uNum / cNum - 2) < 0.05 || Math.abs(cNum / uNum - 2) < 0.05)) {
          mistakeDetailEn = `Factor-of-2 mismatch (${uNum} vs ${cNum}). Double check diameter/radius, ½ coefficient, or division in ${topic}.`;
          mistakeDetailHi = `2 के गुणक (Factor of 2) की त्रुटि (${uNum} बनाम ${cNum})। ${topic} में 1/2 गुणांक या त्रिज्या की जांच करें।`;
        } else {
          mistakeDetailEn = `Your value (${uNum}) differs from the exact key (${cNum}). ${meta.pitfallEn}`;
          mistakeDetailHi = `आपका मान (${uNum}) सही उत्तर (${cNum}) से अलग है। ${meta.pitfallHi}`;
        }
      } else {
        mistakeDetailEn = `${meta.pitfallEn}`;
        mistakeDetailHi = `${meta.pitfallHi}`;
      }
    } else {
      mistakeDetailEn = `You picked "${userAnswerLabelEn}" instead of "${correctAnswerLabelEn}". Common pitfall in ${topic}: ${meta.pitfallEn}`;
      mistakeDetailHi = `आपने "${userAnswerLabelHi}" चुना जबकि सही उत्तर "${correctAnswerLabelHi}" है। ${topic} में आम गलती: ${meta.pitfallHi}`;
    }
  }

  const solutionEn =
    q.solutionEn ||
    `Concept (${topic}): ${meta.conceptEn} Applying key relation (${formula}) gives the correct answer: ${correctAnswerLabelEn}.`;
  const solutionHi =
    q.solutionHi ||
    `मुख्य अवधारणा (${topic}): ${meta.conceptHi} सूत्र (${formula}) लागू करने पर सही उत्तर प्राप्त होता है: ${correctAnswerLabelHi}।`;

  return {
    topic,
    formula,
    userAnswerLabelEn,
    userAnswerLabelHi,
    correctAnswerLabelEn,
    correctAnswerLabelHi,
    mistakeHeadlineEn,
    mistakeHeadlineHi,
    mistakeDetailEn,
    mistakeDetailHi,
    solutionEn,
    solutionHi,
  };
}
