import type { QuestionType } from "../mockData";

export type RawDiagramQuestion = Omit<QuestionType, "id" | "subject">;

export const physicsDiagramQuestions: RawDiagramQuestion[] = [
  {
    type: "MCQ",
    diagramId: "phy-diag-1",
    topic: "Laws of Motion",
    formula: "a = (m₂ - m₁)g / (m₁ + m₂), T = 2m₁m₂g / (m₁ + m₂)",
    textEn:
      "In the ideal pulley-block system shown in the diagram (g = 10 m/s²), two blocks of masses 2 kg and 6 kg are released from rest. Find the tension T in the string:",
    textHi:
      "चित्र में दिखाए गए आदर्श घिरनी-ब्लॉक निकाय में (g = 10 m/s²), 2 kg और 6 kg द्रव्यमान के दो ब्लॉक विरामावस्था से छोड़े जाते हैं। डोरी में तनाव T ज्ञात कीजिए:",
    options: [
      { id: 1, textEn: "20 N", textHi: "20 N" },
      { id: 2, textEn: "30 N", textHi: "30 N" },
      { id: 3, textEn: "40 N", textHi: "40 N" },
      { id: 4, textEn: "60 N", textHi: "60 N" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Do not take T = m₁g (20 N) or m₂g (60 N) or (m₂ - m₁)g (40 N). Because the system accelerates downward on the heavier side, tension lies strictly between m₁g and m₂g.",
    mistakeHintHi:
      "T को m₁g (20 N), m₂g (60 N) या (m₂ - m₁)g (40 N) न मानें। त्वरित गति होने के कारण डोरी में तनाव हमेशा 20 N और 60 N के बीच रहता है।",
    solutionEn:
      "Net driving force = (6 - 2)g = 40 N; total mass = 2 + 6 = 8 kg ⇒ acceleration a = 40 / 8 = 5 m/s². For the 2 kg block accelerating upward: T - 2g = 2a ⇒ T = 2(10 + 5) = 30 N. Shortcut: T = 2m₁m₂g/(m₁+m₂) = 2×2×6×10 / 8 = 30 N.",
    solutionHi:
      "कुल चालक बल = (6 - 2)g = 40 N, कुल द्रव्यमान = 8 kg ⇒ त्वरण a = 40/8 = 5 m/s²। 2 kg ब्लॉक ऊपर की ओर जाता है: T - 2g = 2a ⇒ T = 20 + 10 = 30 N।",
  },
  {
    type: "MCQ",
    diagramId: "phy-diag-2",
    topic: "Current Electricity",
    formula: "Balanced Wheatstone Bridge: R₁/R₂ = R₃/R₄ ⇒ no current in Rg",
    textEn:
      "For the resistor network shown in the diagram with R₁ = 4 Ω, R₂ = 6 Ω, R₃ = 8 Ω, R₄ = 12 Ω and central resistor Rg = 10 Ω, find the equivalent resistance between terminals X and Y:",
    textHi:
      "चित्र में दिखाए गए प्रतिरोधक नेटवर्क में R₁ = 4 Ω, R₂ = 6 Ω, R₃ = 8 Ω, R₄ = 12 Ω और केंद्रीय प्रतिरोधक Rg = 10 Ω है। टर्मिनल X और Y के बीच समतुल्य प्रतिरोध ज्ञात कीजिए:",
    options: [
      { id: 1, textEn: "10/3 Ω", textHi: "10/3 Ω" },
      { id: 2, textEn: "20/3 Ω", textHi: "20/3 Ω" },
      { id: 3, textEn: "10 Ω", textHi: "10 Ω" },
      { id: 4, textEn: "15 Ω", textHi: "15 Ω" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "If you forgot to check the Wheatstone balance condition (4/6 = 8/12) or included the central 10 Ω resistor in parallel, you will get an incorrect total.",
    mistakeHintHi:
      "व्हीटस्टोन सेतु संतुलन (4/6 = 8/12) जांचे बिना केंद्रीय 10 Ω प्रतिरोध को जोड़ने पर गलत उत्तर आता है।",
    solutionEn:
      "Check balance: R₁/R₂ = 4/6 = 2/3 and R₃/R₄ = 8/12 = 2/3. Since R₁/R₂ = R₃/R₄, the Wheatstone bridge is balanced, so the central 10 Ω branch carries zero current and can be removed. Top series branch = 4 + 6 = 10 Ω; bottom series branch = 8 + 12 = 20 Ω. In parallel: R_eq = (10 × 20)/(10 + 20) = 200/30 = 20/3 Ω.",
    solutionHi:
      "संतुलन जांच: R₁/R₂ = 4/6 = 2/3 और R₃/R₄ = 8/12 = 2/3 बराबर हैं। अतः सेतु संतुलित है और 10 Ω शाखा से धारा नहीं बहती। ऊपरी शाखा = 4 + 6 = 10 Ω, निचली शाखा = 8 + 12 = 20 Ω। समानांतर संयोजन से R_eq = (10 × 20)/(10 + 20) = 20/3 Ω।",
  },
  {
    type: "MCQ",
    diagramId: "phy-diag-3",
    topic: "Kinematics",
    formula: "Displacement Δx = Area under v-t graph",
    textEn:
      "The velocity-time (v-t) graph of a particle moving along a straight line is shown below. What is the total displacement of the particle from t = 0 to t = 8 s?",
    textHi:
      "सीधी रेखा में गतिमान एक कण का वेग-समय (v-t) ग्राफ नीचे दिखाया गया है। t = 0 से t = 8 s तक कण का कुल विस्थापन क्या है?",
    options: [
      { id: 1, textEn: "40 m", textHi: "40 m" },
      { id: 2, textEn: "50 m", textHi: "50 m" },
      { id: 3, textEn: "60 m", textHi: "60 m" },
      { id: 4, textEn: "80 m", textHi: "80 m" },
    ],
    correctOption: 3,
    mistakeHintEn:
      "Multiplying 8 × 10 = 80 m ignores the triangular acceleration/deceleration portions; omitting one of the two end triangles gives 40 m or 50 m.",
    mistakeHintHi:
      "सीधे 8 × 10 = 80 m करने पर दोनों त्रिभुजाकार भाग छूट जाते हैं; समलंब क्षेत्रफल के सही आधार (4 और 8) जोड़ें।",
    solutionEn:
      "Displacement equals the area of the trapezoid under the v-t graph: parallel sides are base t = 0 to 8 (length 8 s) and top t = 2 to 6 (length 4 s), height v = 10 m/s. Area = ½ × (8 + 4) × 10 = 60 m (or triangles 10 + rectangle 40 + triangle 10 = 60 m).",
    solutionHi:
      "कुल विस्थापन v-t समलंब चतुर्भुज के क्षेत्रफल के बराबर है: समांतर भुजाएं = 8 s तथा (6 - 2) = 4 s, ऊंचाई = 10 m/s। क्षेत्रफल = ½ × (8 + 4) × 10 = 60 m।",
  },
  {
    type: "MCQ",
    diagramId: "phy-diag-4",
    topic: "Electrostatics & Capacitance",
    formula: "Split-area dielectrics behave in parallel: C_eq = C₁ + C₂ = C₀(K₁ + K₂)/2",
    textEn:
      "A parallel-plate capacitor of plate area A and separation d (air capacitance C₀ = ε₀A/d) is filled with two dielectrics K₁ = 2 and K₂ = 4 each occupying half the plate area (A/2) as shown. Find its equivalent capacitance:",
    textHi:
      "प्लेट क्षेत्रफल A और दूरी d (वायु धारिता C₀ = ε₀A/d) वाले समांतर पट्टिका संधारित्र में K₁ = 2 और K₂ = 4 के दो परावैद्युत चित्रानुसार आधे-आधे क्षेत्रफल (A/2) में भरे गए हैं। समतुल्य धारिता है:",
    options: [
      { id: 1, textEn: "(3/2) C₀", textHi: "(3/2) C₀" },
      { id: 2, textEn: "(4/3) C₀", textHi: "(4/3) C₀" },
      { id: 3, textEn: "3 C₀", textHi: "3 C₀" },
      { id: 4, textEn: "6 C₀", textHi: "6 C₀" },
    ],
    correctOption: 3,
    mistakeHintEn:
      "Using the series formula C₁C₂/(C₁+C₂) instead of parallel gives (4/3)C₀, and forgetting to halve the plate area (A/2) gives 6 C₀.",
    mistakeHintHi:
      "जब प्लेट क्षेत्रफल बंटता है और विभवांतर समान होता है, तो दोनों भाग समानांतर (C₁+C₂) में होते हैं, श्रेणी में नहीं। प्रत्येक भाग का क्षेत्रफल A/2 लेना न भूलें।",
    solutionEn:
      "Both halves share the same potential difference across the plates, so they are in parallel. C₁ = K₁ε₀(A/2)/d = (2/2)C₀ = C₀, and C₂ = K₂ε₀(A/2)/d = (4/2)C₀ = 2C₀. Equivalent capacitance C_eq = C₁ + C₂ = C₀ + 2C₀ = 3C₀.",
    solutionHi:
      "दोनों परावैद्युत खंड समान विभवांतर पर समानांतर में जुड़े हैं। C₁ = K₁(C₀/2) = 2(C₀/2) = C₀ और C₂ = K₂(C₀/2) = 4(C₀/2) = 2C₀। अतः C_eq = C₁ + C₂ = 3C₀।",
  },
  {
    type: "MCQ",
    diagramId: "phy-diag-5",
    topic: "Thermodynamics",
    formula: "W_net = Area enclosed on P-V graph (+ clockwise, - anticlockwise)",
    textEn:
      "An ideal gas undergoes the clockwise cyclic process ABCDA shown on the P-V indicator diagram (1 atm·L = 100 J). The net work done by the gas in one complete cycle is:",
    textHi:
      "एक आदर्श गैस P-V सूचक आरेख में दिखाए गए दक्षिणावर्त चक्रीय प्रक्रम ABCDA से गुजरती है (1 atm·L = 100 J)। एक पूर्ण चक्र में गैस द्वारा किया गया शुद्ध कार्य है:",
    options: [
      { id: 1, textEn: "+600 J", textHi: "+600 J" },
      { id: 2, textEn: "+900 J", textHi: "+900 J" },
      { id: 3, textEn: "-900 J", textHi: "-900 J" },
      { id: 4, textEn: "+1200 J", textHi: "+1200 J" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Choosing -900 J reverses the clockwise sign convention (clockwise loop on P-vs-V does positive work by the gas).",
    mistakeHintHi:
      "दक्षिणावर्त (clockwise) P-V चक्र में गैस द्वारा किया गया कार्य धनात्मक (+) होता है, ऋणात्मक नहीं।",
    solutionEn:
      "For rectangle ABCDA: ΔP = 5 - 2 = 3 atm and ΔV = 4 - 1 = 3 L. Since the cycle is clockwise, work done by gas W = +ΔP · ΔV = 3 × 3 = 9 atm·L. Converting with 1 atm·L = 100 J gives W = +900 J.",
    solutionHi:
      "आयताकार चक्र के लिए ΔP = 5 - 2 = 3 atm तथा ΔV = 4 - 1 = 3 L। चक्र दक्षिणावर्त होने से कार्य W = +3 × 3 = 9 atm·L = +900 J।",
  },
  {
    type: "MCQ",
    diagramId: "phy-diag-6",
    topic: "Semiconductor Electronics",
    formula: "De Morgan's Theorem: (A̅ · B̅)̅ = A + B ⇒ OR gate",
    textEn:
      "Inputs A and B are inverted via NOT gates and fed into a 2-input NAND gate as shown in the circuit diagram. The combined logic circuit is equivalent to:",
    textHi:
      "परिपथ आरेख में दिखाए अनुसार इनपुट A और B को NOT गेट से गुजारकर 2-इनपुट NAND गेट में दिया जाता है। यह संयुक्त लॉजिक परिपथ किसके समतुल्य है?",
    options: [
      { id: 1, textEn: "AND gate", textHi: "AND गेट" },
      { id: 2, textEn: "OR gate", textHi: "OR गेट" },
      { id: 3, textEn: "NAND gate", textHi: "NAND गेट" },
      { id: 4, textEn: "XOR gate", textHi: "XOR गेट" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Double inversion changes both AND to OR AND drops the outer bar: (A̅·B̅)̅ = A̿ + B̿ = A + B, not NOR or AND.",
    mistakeHintHi:
      "डी-मॉर्गन नियम से दोनों इनपुट पर NOT के बाद NAND लगाने पर दो बार पलटाव कट जाता है और परिणाम OR गेट बनता है।",
    solutionEn:
      "Outputs of the NOT gates are A̅ and B̅. The NAND gate gives Y = (A̅ · B̅)̅. By De Morgan's law, (A̅ · B̅)̅ = A̿ + B̿ = A + B, which is the Boolean expression for an OR gate. Check truth table: only (0,0) gives Y = 0; all other inputs give Y = 1.",
    solutionHi:
      "दोनों NOT गेट A̅ और B̅ देते हैं। इसके बाद NAND गेट Y = (A̅ · B̅)̅ देता है। डी-मॉर्गन प्रमेय से Y = A + B, जो OR गेट है।",
  },
  {
    type: "MCQ",
    diagramId: "phy-diag-7",
    topic: "Ray Optics & Optical Instruments",
    formula: "μ = sin((A + δₘ)/2) / sin(A/2)",
    textEn:
      "A light ray passes symmetrically through an equilateral glass prism (A = 60°) at minimum deviation δₘ = 30° as shown. What is the refractive index (μ) of the prism?",
    textHi:
      "चित्रानुसार एक प्रकाश किरण समबाहु कांच के प्रिज्म (A = 60°) से न्यूनतम विचलन δₘ = 30° पर सममित रूप से गुजरती है। प्रिज्म का अपवर्तनांक (μ) क्या है?",
    options: [
      { id: 1, textEn: "1.5", textHi: "1.5" },
      { id: 2, textEn: "√2", textHi: "√2" },
      { id: 3, textEn: "√3", textHi: "√3" },
      { id: 4, textEn: "2/√3", textHi: "2/√3" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Forgetting the /2 in sin(A/2) or using sin(60°)/sin(30°) wrongly gives √3 or 1.5 instead of √2.",
    mistakeHintHi:
      "sin(60°)/sin(30°) = √3 लिखने की गलती न करें; प्रिज्म सूत्र में दोनों कोणों को 2 से विभाजित किया जाता है।",
    solutionEn:
      "Using the prism formula μ = sin((A + δₘ)/2) / sin(A/2) with A = 60° and δₘ = 30°: numerator = sin((60° + 30°)/2) = sin 45° = 1/√2; denominator = sin(60°/2) = sin 30° = 1/2. Therefore μ = (1/√2) / (1/2) = √2.",
    solutionHi:
      "प्रिज्म सूत्र μ = sin((A + δₘ)/2) / sin(A/2) से: μ = sin(45°) / sin(30°) = (1/√2) / (1/2) = √2।",
  },
  {
    type: "MCQ",
    diagramId: "phy-diag-8",
    topic: "Moving Charges & Magnetism",
    formula: "B_arc = (μ₀Iθ) / (4πR); straight segments through O give B = 0",
    textEn:
      "A wire carrying steady current I forms a semicircular arc of radius R with center O as shown (straight lead wires pass along the line of O). The magnetic field magnitude at O is:",
    textHi:
      "चित्र में दिखाए अनुसार स्थिर धारा I ले जाने वाला तार त्रिज्या R का एक अर्धवृत्ताकार चाप बनाता है जिसका केंद्र O है (सीधे तार O की रेखा के अनुदिश हैं)। केंद्र O पर चुंबकीय क्षेत्र का परिमाण है:",
    options: [
      { id: 1, textEn: "μ₀I / (2R)", textHi: "μ₀I / (2R)" },
      { id: 2, textEn: "μ₀I / (4R)", textHi: "μ₀I / (4R)" },
      { id: 3, textEn: "μ₀I / (2πR)", textHi: "μ₀I / (2πR)" },
      { id: 4, textEn: "μ₀I / (4πR)", textHi: "μ₀I / (4πR)" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "μ₀I/(2R) is for a full circle (θ = 2π), and μ₀I/(4πR) forgets to multiply by θ = π for a semicircle.",
    mistakeHintHi:
      "पूर्ण वृत्त का सूत्र μ₀I/(2R) होता है; अर्धवृत्त के लिए कोण θ = π होने से परिणाम इसका आधा μ₀I/(4R) होगा।",
    solutionEn:
      "Since both straight sections lie directly along the line passing through center O, dl × r̂ = 0 gives zero contribution from them. For the semicircular arc (θ = π radians): B = (μ₀Iθ)/(4πR) = (μ₀I·π)/(4πR) = μ₀I/(4R).",
    solutionHi:
      "सीधे तार बिंदु O की सीध में होने से उनका चुंबकीय क्षेत्र शून्य होगा। अर्धवृत्त (θ = π) के लिए Biot-Savart नियम से B = (μ₀Iπ)/(4πR) = μ₀I/(4R)।",
  },
  {
    type: "Numerical",
    diagramId: "phy-diag-9",
    topic: "Rotational Motion",
    formula: "f_s = [I / (I + MR²)] Mg sinθ = Mg sinθ / 3 (solid cylinder, I = ½MR²)",
    textEn:
      "A uniform solid cylinder of mass M = 3 kg rolls without slipping down a rough incline of angle 30° as shown (take g = 10 m/s²). Find the magnitude of static friction (in N) acting on it.",
    textHi:
      "चित्रानुसार M = 3 kg द्रव्यमान का एकसमान ठोस बेलन 30° झुकाव वाले खुरदुरे नत तल पर बिना फिसले लुढ़कता है (g = 10 m/s² लें)। इस पर लगने वाले स्थैतिक घर्षण बल (N में) का मान ज्ञात कीजिए।",
    correctAnswer: "5",
    mistakeHintEn:
      "Do not output Mg sinθ = 15 N (total downhill component) or a_cm = g sinθ / (3/2) = 3.33 m/s². Check that f_s = Iα/R = Ma/2.",
    mistakeHintHi:
      "Mg sinθ = 15 N (कुल ढलान बल) या त्वरण a = 3.33 न लिखें; शुद्ध लोटनिक गति में स्थैतिक घर्षण f_s = (Mg sinθ)/3 होता है।",
    solutionEn:
      "For a solid cylinder, I = ½MR². Acceleration down incline: a = g sinθ / (1 + I/MR²) = (10 × sin 30°) / (1 + 1/2) = 5 / 1.5 = 10/3 m/s². From rotational equation f_s·R = Iα = ½MR²(a/R) ⇒ f_s = Ma/2 = 3 × (10/3) / 2 = 5 N.",
    solutionHi:
      "ठोस बेलन के लिए I = ½MR², अतः त्वरण a = g sin30° / (1 + 1/2) = 5 / 1.5 = 10/3 m/s²। घूर्णन समीकरण f_s·R = (½MR²)(a/R) से f_s = Ma/2 = 3 × (10/3) / 2 = 5 N।",
  },
  {
    type: "Numerical",
    diagramId: "phy-diag-10",
    topic: "Current Electricity",
    formula: "Steady state capacitor = open circuit; V_cap = V_4Ω, Q = C·V_cap",
    textEn:
      "In the RC circuit shown, the 12 V cell has negligible internal resistance. After the switch is closed for a long time (steady state), find the charge (in μC) stored on the 6 μF capacitor.",
    textHi:
      "दिखाए गए RC परिपथ में 12 V सेल का आंतरिक प्रतिरोध नगण्य है। स्विच को लंबे समय तक बंद रखने के बाद (स्थायी अवस्था में), 6 μF संधारित्र पर संचित आवेश (μC में) ज्ञात कीजिए।",
    correctAnswer: "48",
    mistakeHintEn:
      "Multiplying full battery voltage 12 V × 6 μF = 72 μC ignores the potential drop across the 2 Ω resistor (the capacitor only sees voltage across the parallel 4 Ω branch).",
    mistakeHintHi:
      "सीधे बैटरी वोल्टेज 12 V से गुणा (12×6 = 72 μC) करना गलत है; संधारित्र 4 Ω के समानांतर जुड़ा है, इसलिए उस पर केवल 8 V आएगा।",
    solutionEn:
      "In steady state, the fully charged 6 μF capacitor acts as an open circuit, so zero current enters the right branch. Main loop current passes only through 2 Ω and 4 Ω in series: I = 12 / (2 + 4) = 2 A. Voltage across the 4 Ω resistor (and thus across the parallel capacitor) is V = I × 4 = 8 V. Stored charge Q = C·V = 6 μF × 8 V = 48 μC.",
    solutionHi:
      "स्थायी अवस्था में 6 μF संधारित्र खुला परिपथ (open circuit) बन जाता है। धारा केवल 2 Ω और 4 Ω श्रेणीक्रम से बहेगी: I = 12/(2+4) = 2 A। 4 Ω के सिरों पर विभवांतर V = 2 × 4 = 8 V। अतः आवेश Q = CV = 6 × 8 = 48 μC।",
  },
];

export const chemistryDiagramQuestions: RawDiagramQuestion[] = [
  {
    type: "MCQ",
    diagramId: "chem-diag-1",
    topic: "Chemical Bonding & VSEPR",
    formula: "Steric Number = ½(8 + 4) = 6 ⇒ sp³d² (4 bp + 2 lp = Square planar)",
    textEn:
      "Observe the molecular geometry diagram of XeF₄ showing four equatorial fluorine atoms and two axial lone pairs. What are the hybridization of Xe and molecular shape?",
    textHi:
      "चार विषुवतीय फ्लोरीन परमाणुओं और दो अक्षीय एकाकी युग्मों को दर्शाने वाले XeF₄ के आणविक ज्यामिति आरेख को देखें। Xe का संकरण और आणविक आकार क्या है?",
    options: [
      { id: 1, textEn: "sp³d, See-saw", textHi: "sp³d, ढेकुली (See-saw)" },
      {
        id: 2,
        textEn: "sp³d², Square planar",
        textHi: "sp³d², वर्ग समतलीय (Square planar)",
      },
      { id: 3, textEn: "sp³, Tetrahedral", textHi: "sp³, चतुष्फलकीय" },
      { id: 4, textEn: "sp³d², Octahedral", textHi: "sp³d², अष्टफलकीय" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Octahedral describes the electron-pair arrangement (6 pairs), whereas molecular shape ignores lone pairs and is Square planar.",
    mistakeHintHi:
      "अष्टफलकीय (Octahedral) इलेक्ट्रॉन-युग्म ज्यामिति है; 2 एकाकी युग्मों को छोड़कर वास्तविक आणविक आकार वर्ग समतलीय होता है।",
    solutionEn:
      "Xe has 8 valence electrons and forms 4 single bonds with F atoms, leaving 4 non-bonding electrons (2 lone pairs). Steric number = 4 + 2 = 6 ⇒ sp³d² hybridization. With two lone pairs opposite each other (180° trans axial), the four F atoms lie in a square planar geometry.",
    solutionHi:
      "Xe में 8 संयोजी इलेक्ट्रॉन हैं (4 बंध युग्म + 2 एकाकी युग्म = स्टेरिक संख्या 6 ⇒ sp³d² संकरण)। दोनों एकाकी युग्म अक्षीय (trans) स्थिति में रहने से आकार वर्ग समतलीय होता है।",
  },
  {
    type: "MCQ",
    diagramId: "chem-diag-2",
    topic: "Organic Chemistry Basics & IUPAC",
    formula: "Priority: Principal ketone group (-one) > alkene (=) > alkyl substituent",
    textEn:
      "What is the correct IUPAC name of the unsaturated ketone whose skeletal structure is shown in the diagram?",
    textHi:
      "आरेख में दिखाए गए असंतृप्त कीटोन की कंकाल संरचना का सही IUPAC नाम क्या है?",
    options: [
      {
        id: 1,
        textEn: "2-methylpent-2-en-4-one",
        textHi: "2-मेथिलपेंट-2-ईन-4-ऑन",
      },
      {
        id: 2,
        textEn: "4-methylpent-3-en-2-one",
        textHi: "4-मेथिलपेंट-3-ईन-2-ऑन",
      },
      {
        id: 3,
        textEn: "2-methylpent-3-en-4-one",
        textHi: "2-मेथिलपेंट-3-ईन-4-ऑन",
      },
      {
        id: 4,
        textEn: "4-methylpent-2-en-3-one",
        textHi: "4-मेथिलपेंट-2-ईन-3-ऑन",
      },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Numbering from the methyl end gives 2-methylpent-2-en-4-one, violating IUPAC's rule that the ketone group gets the lowest locant (C-2 < C-4).",
    mistakeHintHi:
      "मेथिल/द्वि-आबंध छोर से गिनती करने पर कीटोन को C-4 मिलता है जो गलत है; मुख्य क्रियात्मक समूह कीटोन को न्यूनतम अंक (C-2) मिलना चाहिए।",
    solutionEn:
      "Longest chain has 5 carbons (pent). Give lowest locant to principal functional group -C(=O)- at C-2: CH₃-CO-CH=C(CH₃)-CH₃. Double bond lies between C-3 and C-4 (pent-3-en), methyl branch is at C-4. Complete IUPAC name: 4-methylpent-3-en-2-one.",
    solutionHi:
      "मुख्य 5-कार्बन श्रृंखला में कीटोन समूह C-2 पर रखने के लिए बाएं से क्रमांक दें: C1(CH₃)-C2(=O)-C3H=C4(CH₃)-C5H₃। अतः सही नाम 4-मेथिलपेंट-3-ईन-2-ऑन है।",
  },
  {
    type: "MCQ",
    diagramId: "chem-diag-3",
    topic: "Chemical Kinetics",
    formula: "Ea,f = E_peak - E_reactants, ΔH = E_products - E_reactants",
    textEn:
      "From the reaction potential energy diagram shown (Reactants = 50 kJ, Peak = 140 kJ, Products = 20 kJ), find the forward activation energy (Ea,f) and enthalpy change (ΔH):",
    textHi:
      "दिखाए गए अभिक्रिया स्थितिज ऊर्जा आरेख (अभिकारक = 50 kJ, शिखर = 140 kJ, उत्पाद = 20 kJ) से अग्र सक्रियण ऊर्जा (Ea,f) और एन्थैल्पी परिवर्तन (ΔH) ज्ञात करें:",
    options: [
      { id: 1, textEn: "90 kJ, -30 kJ", textHi: "90 kJ, -30 kJ" },
      { id: 2, textEn: "140 kJ, +30 kJ", textHi: "140 kJ, +30 kJ" },
      { id: 3, textEn: "120 kJ, -30 kJ", textHi: "120 kJ, -30 kJ" },
      { id: 4, textEn: "90 kJ, +30 kJ", textHi: "90 kJ, +30 kJ" },
    ],
    correctOption: 1,
    mistakeHintEn:
      "120 kJ (140 - 20) is the reverse activation energy Ea,b, not forward Ea,f! Also ΔH is Products - Reactants (-30 kJ), not +30 kJ.",
    mistakeHintHi:
      "140 - 20 = 120 kJ पश्च (reverse) सक्रियण ऊर्जा है, अग्र नहीं! तथा उत्पाद कम ऊर्जा पर होने से ΔH ऋणात्मक (-30 kJ) होगा।",
    solutionEn:
      "Forward activation energy Ea,f = E_TS - E_R = 140 - 50 = 90 kJ. Enthalpy change ΔH = E_P - E_R = 20 - 50 = -30 kJ (exothermic reaction).",
    solutionHi:
      "अग्र सक्रियण ऊर्जा Ea,f = शिखर ऊर्जा - अभिकारक ऊर्जा = 140 - 50 = 90 kJ। एन्थैल्पी परिवर्तन ΔH = उत्पाद ऊर्जा - अभिकारक ऊर्जा = 20 - 50 = -30 kJ।",
  },
  {
    type: "MCQ",
    diagramId: "chem-diag-4",
    topic: "Coordination Compounds",
    formula: "Strong-field CN⁻ (Δ₀ > P) pairs Co³⁺ (3d⁶) into t₂g⁶ e_g⁰",
    textEn:
      "The octahedral crystal field splitting diagram shows a low-spin d⁶ configuration (t₂g⁶ e_g⁰, Δ₀ > P). Which complex exhibits this electronic arrangement?",
    textHi:
      "अष्टफलकीय क्रिस्टल क्षेत्र विपाटन आरेख एक निम्न-चक्रण d⁶ विन्यास (t₂g⁶ e_g⁰, Δ₀ > P) दर्शाता है। कौन सा संकुल यह व्यवस्था प्रदर्शित करता है?",
    options: [
      { id: 1, textEn: "[CoF₆]³⁻", textHi: "[CoF₆]³⁻" },
      { id: 2, textEn: "[Co(CN)₆]³⁻", textHi: "[Co(CN)₆]³⁻" },
      { id: 3, textEn: "[Fe(H₂O)₆]²⁺", textHi: "[Fe(H₂O)₆]²⁺" },
      { id: 4, textEn: "[Mn(H₂O)₆]²⁺", textHi: "[Mn(H₂O)₆]²⁺" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "[CoF₆]³⁻ and [Fe(H₂O)₆]²⁺ have weak-field ligands (Δ₀ < P), giving high-spin t₂g⁴e_g² instead of paired t₂g⁶e_g⁰.",
    mistakeHintHi:
      "F⁻ और H₂O दुर्बल क्षेत्र लिगैंड हैं जो उच्च-चक्रण (अयुग्मित) संकुल बनाते हैं; केवल CN⁻ जैसा प्रबल लिगैंड t₂g⁶ बनाता है।",
    solutionEn:
      "In [Co(CN)₆]³⁻, cobalt is in +3 oxidation state (3d⁶) surrounded by strong-field CN⁻ ligands. Because Δ₀ > P, all 6 d-electrons pair up in the lower t₂g orbitals, yielding low-spin diamagnetic t₂g⁶ e_g⁰.",
    solutionHi:
      "[Co(CN)₆]³⁻ में Co³⁺ (d⁶) प्रबल क्षेत्र लिगैंड CN⁻ से जुड़ा है। Δ₀ > P होने के कारण सभी 6 इलेक्ट्रॉन नीचे के t₂g कक्षकों में युग्मित (t₂g⁶ e_g⁰) हो जाते हैं।",
  },
  {
    type: "MCQ",
    diagramId: "chem-diag-5",
    topic: "Hydrocarbons & Reaction Mechanisms",
    formula: "Hydroboration-Oxidation: Anti-Markovnikov + Syn addition of H & OH",
    textEn:
      "Identify the major organic product formed in the hydroboration-oxidation reaction sequence of 1-methylcyclohexene shown below:",
    textHi:
      "नीचे दिखाई गई 1-मेथिलसाइक्लोहेक्सीन की हाइड्रोबोरोनीकरण-ऑक्सीकरण अभिक्रिया में बनने वाले मुख्य कार्बनिक उत्पाद की पहचान करें:",
    options: [
      {
        id: 1,
        textEn: "1-methylcyclohexanol",
        textHi: "1-मेथिलसाइक्लोहेक्सेनॉल",
      },
      {
        id: 2,
        textEn: "cis-2-methylcyclohexanol",
        textHi: "cis-2-मेथिलसाइक्लोहेक्सेनॉल",
      },
      {
        id: 3,
        textEn: "trans-2-methylcyclohexanol",
        textHi: "trans-2-मेथिलसाइक्लोहेक्सेनॉल",
      },
      {
        id: 4,
        textEn: "2-methylcyclohexanone",
        textHi: "2-मेथिलसाइक्लोहेक्सेनोन",
      },
    ],
    correctOption: 3,
    mistakeHintEn:
      "Syn addition of H and OH across the double bond places -H and -OH on the SAME face, forcing -CH₃ and -OH onto OPPOSITE faces (trans-2-methylcyclohexanol), not cis!",
    mistakeHintHi:
      "H और OH का सिन-योग (एक ही तरफ जुड़ना) होने के कारण -CH₃ समूह -OH के विपरीत (trans) चला जाता है — इसे cis समझकर गलती न करें।",
    solutionEn:
      "BH₃/THF followed by H₂O₂/OH⁻ performs anti-Markovnikov syn-addition of H and OH: -OH attaches to the less-substituted C-2 while -H attaches to C-1 from the same face, pushing the C-1 methyl group opposite to -OH. Hence the product is trans-2-methylcyclohexanol.",
    solutionHi:
      "B₂H₆/THF तथा H₂O₂/OH⁻ एंटी-मार्कोवनिकॉफ नियम से एक ही तरफ (syn) -H और -OH जोड़ते हैं। इससे C-1 का -CH₃ और C-2 का -OH विपरीत दिशा में (trans-2-मेथिलसाइक्लोहेक्सेनॉल) आ जाते हैं।",
  },
  {
    type: "MCQ",
    diagramId: "chem-diag-6",
    topic: "Electrochemistry",
    formula: "Galvanic cell: Oxidation at Anode (Zn) → Electrons flow Anode to Cathode (Cu)",
    textEn:
      "In the Zn-Cu Daniell electrochemical cell diagram shown, what is the direction of electron flow through the external wire?",
    textHi:
      "दिखाए गए Zn-Cu डेनियल विद्युत-रासायनिक सेल आरेख में बाहरी तार के माध्यम से इलेक्ट्रॉन प्रवाह की दिशा क्या है?",
    options: [
      {
        id: 1,
        textEn: "Cu cathode to Zn anode",
        textHi: "Cu कैथोड से Zn एनोड की ओर",
      },
      {
        id: 2,
        textEn: "Zn anode to Cu cathode",
        textHi: "Zn एनोड से Cu कैथोड की ओर",
      },
      {
        id: 3,
        textEn: "Salt bridge into ZnSO₄",
        textHi: "लवण सेतु से ZnSO₄ की ओर",
      },
      {
        id: 4,
        textEn: "No electron flow occurs",
        textHi: "कोई इलेक्ट्रॉन प्रवाह नहीं होता",
      },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Conventional electric current flows from Cu cathode to Zn anode, which is opposite to electron flow!",
    mistakeHintHi:
      "पारंपरिक विद्युत धारा Cu से Zn की ओर बहती है, जबकि इलेक्ट्रॉन हमेशा एनोड (Zn) से कैथोड (Cu) की ओर चलते हैं।",
    solutionEn:
      "Zn has lower standard reduction potential (-0.76 V vs +0.34 V for Cu), so Zn undergoes oxidation (Zn → Zn²⁺ + 2e⁻) at the anode, releasing electrons that flow through the external wire to the Cu cathode.",
    solutionHi:
      "Zn का मानक अपचयन विभव कम होने से Zn एनोड पर ऑक्सीकरण (Zn → Zn²⁺ + 2e⁻) होता है और मुक्त इलेक्ट्रॉन बाहरी तार से Cu कैथोड की ओर जाते हैं।",
  },
  {
    type: "MCQ",
    diagramId: "chem-diag-7",
    topic: "Solutions & Equilibrium",
    formula: "P_total > P_Raoult ⇒ Positive deviation ⇒ ΔH_mix > 0, ΔV_mix > 0",
    textEn:
      "The vapour pressure vs mole fraction plot for a binary liquid mixture bows above the ideal Raoult's law dashed line as shown. This indicates:",
    textHi:
      "एक द्विअंगी द्रव मिश्रण के लिए वाष्प दाब बनाम मोल अंश ग्राफ दिखाए अनुसार आदर्श राउल्ट नियम की रेखा से ऊपर की ओर मुड़ता है। यह दर्शाता है:",
    options: [
      {
        id: 1,
        textEn: "Negative deviation with ΔH_mix < 0",
        textHi: "ऋणात्मक विचलन (ΔH_mix < 0)",
      },
      {
        id: 2,
        textEn: "Positive deviation with ΔH_mix > 0",
        textHi: "धनात्मक विचलन (ΔH_mix > 0)",
      },
      {
        id: 3,
        textEn: "Ideal solution with ΔV_mix = 0",
        textHi: "आदर्श विलयन (ΔV_mix = 0)",
      },
      {
        id: 4,
        textEn: "Maximum boiling azeotrope",
        textHi: "अधिकतम क्वथनांक एज़ियोट्रॉप",
      },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Higher vapour pressure means weaker A-B attractions, which gives a LOWER boiling point (minimum-boiling azeotrope) and endothermic mixing (ΔH_mix > 0).",
    mistakeHintHi:
      "अधिक वाष्प दाब वाले विलयन धनात्मक विचलन, ऊष्माशोषी मिश्रण (ΔH_mix > 0) और न्यूनतम क्वथनांक एज़ियोट्रॉप दर्शाते हैं।",
    solutionEn:
      "Curves lying above the ideal linear dashed Raoult's law lines show positive deviation (A-B forces weaker than A-A and B-B). Breaking stronger A-A/B-B bonds absorbs heat, so mixing is endothermic (ΔH_mix > 0) and ΔV_mix > 0.",
    solutionHi:
      "आदर्श रेखा से ऊपर उठा वक्र राउल्ट नियम से धनात्मक विचलन दर्शाता है। इसमें विलायक-विलेय आकर्षण कमजोर होने से मिश्रण ऊष्माशोषी (ΔH_mix > 0) होता है।",
  },
  {
    type: "MCQ",
    diagramId: "chem-diag-8",
    topic: "Alcohols, Phenols & Ethers",
    formula: "Phenol + 3 Br₂(aq) → 2,4,6-tribromophenol (white ppt)",
    textEn:
      "When phenol reacts with excess aqueous bromine (Br₂/H₂O) as shown in the reaction diagram, the white precipitate obtained is:",
    textHi:
      "जब फिनॉल अभिक्रिया आरेख में दिखाए अनुसार जलीय ब्रोमीन (Br₂/H₂O) की अधिकता से अभिक्रिया करता है, तो प्राप्त सफेद अवक्षेप है:",
    options: [
      { id: 1, textEn: "2-bromophenol", textHi: "2-ब्रोमोफिनॉल" },
      { id: 2, textEn: "4-bromophenol", textHi: "4-ब्रोमोफिनॉल" },
      {
        id: 3,
        textEn: "2,4,6-tribromophenol",
        textHi: "2,4,6-ट्राइब्रोमोफिनॉल",
      },
      { id: 4, textEn: "3,5-dibromophenol", textHi: "3,5-डाइब्रोमोफिनॉल" },
    ],
    correctOption: 3,
    mistakeHintEn:
      "4-bromophenol is only the major product in low-polarity solvents like CS₂/CHCl₃ at 273 K, not in aqueous bromine water.",
    mistakeHintHi:
      "केवल मोनो-ब्रोमो उत्पाद (4-ब्रोमोफिनॉल) CS₂ जैसे अध्रुवीय विलायक में बनता है; जलीय Br₂/H₂O में सभी o/p स्थितियाँ प्रतिस्थापित हो जाती हैं।",
    solutionEn:
      "In aqueous medium, phenol partially ionizes to phenoxide ion (-O⁻), which strongly activates the ring at both ortho (2,6) and para (4) positions. Therefore electrophilic bromination yields an immediate white precipitate of 2,4,6-tribromophenol.",
    solutionHi:
      "जलीय माध्यम में फिनॉक्साइड आयन बनने से वलय अत्यधिक सक्रिय हो जाता है, जिससे 2, 4 और 6 स्थितियों पर ब्रोमीनीकरण होकर 2,4,6-ट्राइब्रोमोफिनॉल का सफेद अवक्षेप बनता है।",
  },
  {
    type: "Numerical",
    diagramId: "chem-diag-9",
    topic: "Solid State",
    formula: "Z_FCC = 8 × (1/8) + 6 × (1/2)",
    textEn:
      "The face-centered cubic (FCC) unit cell diagram shows atoms at all 8 corners and all 6 face centers. Calculate the effective number of atoms (Z) per unit cell.",
    textHi:
      "फलक-केंद्रित घनीय (FCC) एकक कोष्ठिका आरेख में सभी 8 कोनों और सभी 6 फलक केंद्रों पर परमाणु दिखाए गए हैं। प्रति एकक कोष्ठिका परमाणुओं की प्रभावी संख्या (Z) ज्ञात कीजिए।",
    correctAnswer: "4",
    mistakeHintEn:
      "Entering 14 counts 8 corners + 6 faces without dividing by shared unit cells (8 corners × 1/8 = 1; 6 faces × 1/2 = 3).",
    mistakeHintHi:
      "कुल 8 + 6 = 14 न गिनें; कोने का परमाणु 8 कोष्ठिकाओं में और फलक का परमाणु 2 कोष्ठिकाओं में साझा होता है।",
    solutionEn:
      "Contribution from 8 corners = 8 × (1/8) = 1 atom. Contribution from 6 face centers = 6 × (1/2) = 3 atoms. Effective atoms per FCC unit cell Z = 1 + 3 = 4.",
    solutionHi:
      "8 कोनों का योगदान = 8 × (1/8) = 1 तथा 6 फलक केंद्रों का योगदान = 6 × (1/2) = 3। अतः प्रति FCC एकक कोष्ठिका प्रभावी परमाणु Z = 1 + 3 = 4।",
  },
  {
    type: "Numerical",
    diagramId: "chem-diag-10",
    topic: "Chemical Bonding & VSEPR",
    formula: "Each C=C double bond contributes 1 σ and 1 π bond",
    textEn:
      "Count the total number of π (pi) bonds present in the bicyclic aromatic hydrocarbon (naphthalene) structure shown in the diagram.",
    textHi:
      "आरेख में दिखाई गई द्विचक्रीय ऐरोमैटिक हाइड्रोकार्बन (नेफ़थलीन) संरचना में उपस्थित कुल π (पाई) आबंधों की संख्या गिनें।",
    correctAnswer: "5",
    mistakeHintEn:
      "Do not write 10 (number of π electrons = 10, so number of π bonds = 10/2 = 5) or 6 (two separate benzene rings share a central C-C bond).",
    mistakeHintHi:
      "नेफ़थलीन में कुल π इलेक्ट्रॉन 10 होते हैं, जबकि π आबंधों की संख्या 5 होती है (दोनों वलय मध्य बंध साझा करते हैं)।",
    solutionEn:
      "Naphthalene (C₁₀H₈) consists of two fused aromatic rings with 5 alternating C=C double bonds (10 conjugated π-electrons satisfying Hückel's 4n+2 rule for n = 2). Each double bond contains 1 π bond ⇒ 5 π bonds total.",
    solutionHi:
      "नेफ़थलीन (C₁₀H₈) की संरचना में एकांतर क्रम से कुल 5 द्वि-आबंध (10 π-इलेक्ट्रॉन) होते हैं, इसलिए इसमें 5 π आबंध उपस्थित हैं।",
  },
];

export const mathDiagramQuestions: RawDiagramQuestion[] = [
  {
    type: "MCQ",
    diagramId: "math-diag-1",
    topic: "Application of Integrals",
    formula: "A = ∫₀² (y_line - y_parabola) dx = ∫₀² (2x - x²) dx",
    textEn:
      "Find the area of the shaded region bounded by the parabola y = x² and the line y = 2x intersecting at (0,0) and (2,4) as shown in the figure:",
    textHi:
      "चित्र में दिखाए अनुसार परवलय y = x² और रेखा y = 2x (जो (0,0) और (2,4) पर प्रतिच्छेद करते हैं) से घिरे छायांकित क्षेत्र का क्षेत्रफल ज्ञात कीजिए:",
    options: [
      { id: 1, textEn: "2/3", textHi: "2/3" },
      { id: 2, textEn: "4/3", textHi: "4/3" },
      { id: 3, textEn: "8/3", textHi: "8/3" },
      { id: 4, textEn: "4", textHi: "4" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "8/3 is ∫₀² x² dx (area below parabola up to x-axis), and 4 is the area of the full triangle below the line y = 2x. Shaded region is their difference: 4 - 8/3 = 4/3.",
    mistakeHintHi:
      "8/3 केवल परवलय के नीचे का क्षेत्रफल है और 4 पूरे त्रिभुज का क्षेत्रफल है; दोनों का अंतर 4 - 8/3 = 4/3 सही उत्तर है।",
    solutionEn:
      "Between x = 0 and x = 2, line y = 2x lies above y = x². Area = ∫₀² (2x - x²) dx = [x² - x³/3]₀² = 4 - 8/3 = 4/3 sq. units.",
    solutionHi:
      "x = 0 से x = 2 के बीच रेखा y = 2x परवलय y = x² से ऊपर है। क्षेत्रफल = ∫₀² (2x - x²) dx = [x² - x³/3]₀² = 4 - 8/3 = 4/3 वर्ग इकाई।",
  },
  {
    type: "MCQ",
    diagramId: "math-diag-2",
    topic: "Conic Sections",
    formula: "y² = 4ax ⇒ Latus rectum = 4a; Area(ΔOAB) = ½ × base(AB) × height(OS)",
    textEn:
      "In the parabola y² = 8x shown with vertex O(0,0), focus S(2,0), and latus rectum AB, find the length of AB and the area of ΔOAB respectively:",
    textHi:
      "शीर्ष O(0,0), नाभि S(2,0) और नाभिलंब AB वाले दिखाए गए परवलय y² = 8x में क्रमशः AB की लंबाई और ΔOAB का क्षेत्रफल ज्ञात कीजिए:",
    options: [
      { id: 1, textEn: "8 and 8", textHi: "8 और 8" },
      { id: 2, textEn: "4 and 8", textHi: "4 और 8" },
      { id: 3, textEn: "8 and 16", textHi: "8 और 16" },
      { id: 4, textEn: "4 and 4", textHi: "4 और 4" },
    ],
    correctOption: 1,
    mistakeHintEn:
      "Forgetting the ½ in triangle area gives 8 × 2 = 16; mistaking semilatus rectum 2a = 4 as full latus rectum gives 4.",
    mistakeHintHi:
      "नाभिलंब की पूरी लंबाई 4a = 8 होती है (2a = 4 अर्ध-नाभिलंब है) और ΔOAB में ½ लगाना न भूलें।",
    solutionEn:
      "Comparing y² = 8x with y² = 4ax gives 4a = 8 (a = 2). Length of latus rectum AB = 4a = 8. Altitude OS = a = 2, so Area(ΔOAB) = ½ × 8 × 2 = 8 sq. units.",
    solutionHi:
      "y² = 8x की तुलना y² = 4ax से करने पर 4a = 8 (अर्थात् a = 2)। नाभिलंब AB = 4a = 8 और ΔOAB का क्षेत्रफल = ½ × AB × OS = ½ × 8 × 2 = 8।",
  },
  {
    type: "MCQ",
    diagramId: "math-diag-3",
    topic: "Complex Numbers & Quadratics",
    formula: "|z|_max = |z₀| + r, |z|_min = ||z₀| - r|",
    textEn:
      "In the Argand plane diagram, complex number z lies on the circle |z - (3 + 4i)| = 2. Find the value of |z|_max + |z|_min:",
    textHi:
      "आर्गंड तल आरेख में सम्मिश्र संख्या z वृत्त |z - (3 + 4i)| = 2 पर स्थित है। |z|_max + |z|_min का मान ज्ञात कीजिए:",
    options: [
      { id: 1, textEn: "4", textHi: "4" },
      { id: 2, textEn: "7", textHi: "7" },
      { id: 3, textEn: "10", textHi: "10" },
      { id: 4, textEn: "14", textHi: "14" },
    ],
    correctOption: 3,
    mistakeHintEn:
      "7 is only |z|_max (5 + 2) alone! Wait also notice r cancels out when adding |z|_max + |z|_min = 2|z₀|.",
    mistakeHintHi:
      "7 केवल |z|_max का मान है; प्रश्न में |z|_max + |z|_min का योग (7 + 3 = 10) पूछा गया है।",
    solutionEn:
      "Center z₀ = 3 + 4i has distance from origin |z₀| = √(3² + 4²) = 5, and circle radius r = 2. Thus |z|_max = 5 + 2 = 7 and |z|_min = |5 - 2| = 3. Sum = 7 + 3 = 10.",
    solutionHi:
      "वृत्त का केंद्र z₀ = 3 + 4i की मूल बिंदु से दूरी |z₀| = √(3²+4²) = 5 तथा त्रिज्या r = 2 है। अतः |z|_max = 5+2 = 7 और |z|_min = 5-2 = 3। योग = 7 + 3 = 10।",
  },
  {
    type: "MCQ",
    diagramId: "math-diag-4",
    topic: "Conic Sections",
    formula: "PT = √S₁ = √(x₁² + y₁² - r²)",
    textEn:
      "A tangent PT is drawn from external point P(5,0) to the circle x² + y² = 9 with center O(0,0) as shown. What is the length of tangent segment PT?",
    textHi:
      "केंद्र O(0,0) वाले वृत्त x² + y² = 9 पर बाह्य बिंदु P(5,0) से चित्रानुसार स्पर्श रेखा PT खींची जाती है। स्पर्श रेखा खंड PT की लंबाई क्या है?",
    options: [
      { id: 1, textEn: "3", textHi: "3" },
      { id: 2, textEn: "4", textHi: "4" },
      { id: 3, textEn: "5", textHi: "5" },
      { id: 4, textEn: "√34", textHi: "√34" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Adding 5² + 3² = √34 misuses Pythagoras — the right angle is at contact point T (OT ⊥ PT), so OP = 5 is the hypotenuse!",
    mistakeHintHi:
      "स्पर्श बिंदु T पर समकोण होता है (OP = 5 कर्ण है), इसलिए √(5²+3²) = √34 नहीं बल्कि √(5²-3²) = 4 होगा।",
    solutionEn:
      "Radius OT = 3 is perpendicular to tangent PT at T. By Pythagoras in right ΔOTP: PT = √(OP² - OT²) = √(5² - 3²) = √(25 - 9) = 4. (Equivalently PT = √S₁ = √(25 + 0 - 9) = 4).",
    solutionHi:
      "समकोण ΔOTP में OT ⊥ PT, जहाँ OP = 5 और त्रिज्या OT = 3 है। अतः PT = √(5² - 3²) = √16 = 4।",
  },
  {
    type: "MCQ",
    diagramId: "math-diag-5",
    topic: "Continuity & Differentiability",
    formula: "LHL = RHL = L ≠ f(a) ⇒ Removable discontinuity at x = a",
    textEn:
      "From the graph of f(x) shown (with an open circle at (2,4) and a solid dot at (2,1)), which statement correctly describes f(x) at x = 2?",
    textHi:
      "दिखाए गए f(x) के ग्राफ से (जिसमें (2,4) पर खुला वृत्त और (2,1) पर ठोस बिंदु है), कौन सा कथन x = 2 पर f(x) का सही वर्णन करता है?",
    options: [
      { id: 1, textEn: "Continuous at x = 2", textHi: "x = 2 पर सतत है" },
      {
        id: 2,
        textEn: "Removable discontinuity at x = 2",
        textHi: "x = 2 पर निराकरणीय असंततता है",
      },
      {
        id: 3,
        textEn: "Limit does not exist at x = 2",
        textHi: "x = 2 पर सीमा का अस्तित्व नहीं है",
      },
      {
        id: 4,
        textEn: "Differentiable at x = 2",
        textHi: "x = 2 पर अवकलनीय है",
      },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Since both left and right branches meet at the same open circle (2, 4), the limit DOES exist (4), so option 3 is wrong!",
    mistakeHintHi:
      "ग्राफ की दोनों शाखाएं एक ही बिंदु (2,4) की ओर जाती हैं, इसलिए सीमा का अस्तित्व है (LHL = RHL = 4) — बस f(2) = 1 भिन्न होने से यह निराकरणीय असंततता है।",
    solutionEn:
      "From both left and right sides of x = 2, f(x) approaches y = 4, so lim(x→2) f(x) = 4 exists. However, the solid dot defines f(2) = 1 ≠ 4. Because limit exists but differs from f(2), f has a removable discontinuity at x = 2.",
    solutionHi:
      "x = 2 के दोनों ओर फलन मान 4 की ओर अग्रसर है (सीमा = 4), किंतु ठोस बिंदु से f(2) = 1 ≠ 4 है। अतः x = 2 पर निराकरणीय असंततता (Removable discontinuity) है।",
  },
  {
    type: "MCQ",
    diagramId: "math-diag-6",
    topic: "Straight Lines",
    formula: "θ = |θ₁ - θ₂|",
    textEn:
      "Two straight lines L₁ (inclination 60°) and L₂ (inclination 30°) intersect as shown in the coordinate diagram. Find the acute angle θ between them:",
    textHi:
      "निर्देशांक आरेख में दिखाए अनुसार दो सरल रेखाएँ L₁ (झुकाव 60°) और L₂ (झुकाव 30°) प्रतिच्छेद करती हैं। उनके बीच का न्यून कोण θ ज्ञात कीजिए:",
    options: [
      { id: 1, textEn: "15°", textHi: "15°" },
      { id: 2, textEn: "30°", textHi: "30°" },
      { id: 3, textEn: "45°", textHi: "45°" },
      { id: 4, textEn: "60°", textHi: "60°" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Do not take 60° + 30° = 90° or substitute incorrect slope values in tanθ = |(m₁-m₂)/(1+m₁m₂)|.",
    mistakeHintHi:
      "कोणों को जोड़ने के बजाय दोनों झुकाव कोणों का अंतर |60° - 30°| निकालें।",
    solutionEn:
      "Inclination angles with the positive x-axis are θ₁ = 60° and θ₂ = 30°. The acute angle between two intersecting lines is simply |θ₁ - θ₂| = |60° - 30°| = 30°. (Slope check: tan θ = |(√3 - 1/√3)/(1 + 1)| = 1/√3 ⇒ θ = 30°).",
    solutionHi:
      "x-अक्ष से झुकाव θ₁ = 60° और θ₂ = 30° हैं, अतः दोनों रेखाओं के बीच का न्यून कोण θ = |60° - 30°| = 30° होगा।",
  },
  {
    type: "MCQ",
    diagramId: "math-diag-7",
    topic: "Definite Integrals",
    formula: "∫₀⁴ |x - 2| dx = ∫₀² (2 - x)dx + ∫₂⁴ (x - 2)dx",
    textEn:
      "Using the shaded triangular regions under the graph of y = |x - 2| from x = 0 to x = 4 shown below, evaluate ∫₀⁴ |x - 2| dx:",
    textHi:
      "नीचे दिखाए गए x = 0 से x = 4 तक y = |x - 2| के ग्राफ के अंतर्गत छायांकित त्रिभुजाकार क्षेत्रों का उपयोग करके ∫₀⁴ |x - 2| dx का मान ज्ञात कीजिए:",
    options: [
      { id: 1, textEn: "2", textHi: "2" },
      { id: 2, textEn: "4", textHi: "4" },
      { id: 3, textEn: "6", textHi: "6" },
      { id: 4, textEn: "8", textHi: "8" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "Counting only one triangle gives 2, while forgetting the ½ factor in triangle area ½bh gives 8.",
    mistakeHintHi:
      "दो समकोण त्रिभुज बनते हैं (प्रत्येक का क्षेत्रफल ½×2×2 = 2); दोनों को जोड़ने पर 2 + 2 = 4 मिलता है।",
    solutionEn:
      "The graph of y = |x - 2| forms two congruent right triangles on [0,2] and [2,4], each with base 2 and height 2. Each triangle has area ½ × 2 × 2 = 2, so total integral = 2 + 2 = 4.",
    solutionHi:
      "यहाँ [0,2] और [2,4] पर आधार 2 तथा ऊंचाई 2 वाले दो समरूप त्रिभुज बनते हैं। प्रत्येक का क्षेत्रफल = ½ × 2 × 2 = 2 ⇒ कुल समाकलन = 2 + 2 = 4।",
  },
  {
    type: "MCQ",
    diagramId: "math-diag-8",
    topic: "Vector Algebra & 3D",
    formula: "Area(OACB) = |a × b| = ab sin90°; |a + b| = √(a² + b²)",
    textEn:
      "In the parallelogram OACB shown with vectors a (|a| = 3) and b (|b| = 4) perpendicular at O, find the area of OACB and length of diagonal OC = a + b:",
    textHi:
      "दिखाए गए समांतर चतुर्भुज OACB में O पर लंबवत सदिश a (|a| = 3) और b (|b| = 4) हैं। OACB का क्षेत्रफल और विकर्ण OC = a + b की लंबाई ज्ञात करें:",
    options: [
      { id: 1, textEn: "6 and 5", textHi: "6 और 5" },
      { id: 2, textEn: "12 and 5", textHi: "12 और 5" },
      { id: 3, textEn: "12 and 7", textHi: "12 और 7" },
      { id: 4, textEn: "24 and 5", textHi: "24 और 5" },
    ],
    correctOption: 2,
    mistakeHintEn:
      "6 and 5 uses ½|a×b| (triangle area instead of parallelogram area!); 12 and 7 adds scalar lengths 3+4 instead of vector sum √(3²+4²).",
    mistakeHintHi:
      "6 और 5 त्रिभुज का क्षेत्रफल है समांतर चतुर्भुज का नहीं, और लंबवत सदिशों का योग √(3²+4²) = 5 होता है (3+4 = 7 नहीं)।",
    solutionEn:
      "Since a ⊥ b (angle 90°), OACB is a rectangle. Area = |a × b| = 3 × 4 × sin 90° = 12. Diagonal length |OC| = |a + b| = √(3² + 4²) = √25 = 5.",
    solutionHi:
      "a ⊥ b होने से क्षेत्रफल = |a × b| = 3 × 4 = 12 तथा विकर्ण |OC| = √(3² + 4²) = 5।",
  },
  {
    type: "Numerical",
    diagramId: "math-diag-9",
    topic: "Application of Derivatives",
    formula: "Similar triangles: y/6 = (8-x)/8 ⇒ A(x) = x·6(1 - x/8); A_max = ½(Triangle Area)",
    textEn:
      "A rectangle of sides x and y is inscribed inside a right triangle of legs 6 and 8 as shown in the figure. Find the maximum possible area of the rectangle.",
    textHi:
      "चित्र में दिखाए अनुसार 6 और 8 भुजाओं वाले समकोण त्रिभुज के भीतर x और y भुजाओं का एक आयत अंकित है। आयत का अधिकतम संभव क्षेत्रफल ज्ञात कीजिए।",
    correctAnswer: "12",
    mistakeHintEn:
      "Do not enter 24 (that is the area of the entire right triangle ½×6×8 = 24!). The largest inscribed axis-aligned rectangle always covers half the triangle area.",
    mistakeHintHi:
      "24 पूरे त्रिभुज का क्षेत्रफल है! किसी त्रिभुज में अंकित अधिकतम आयत का क्षेत्रफल त्रिभुज के क्षेत्रफल का ठीक आधा (24/2 = 12) होता है।",
    solutionEn:
      "By triangle similarity, x/8 + y/6 = 1 ⇒ y = 6(1 - x/8). Rectangle area A(x) = 6x - (3/4)x². Setting dA/dx = 6 - (3/2)x = 0 gives x = 4, y = 3. Maximum area = 4 × 3 = 12.",
    solutionHi:
      "समरूप त्रिभुजों से x/8 + y/6 = 1 ⇒ क्षेत्रफल A(x) = 6x(1 - x/8)। dA/dx = 0 रखने पर x = 4, y = 3 प्राप्त होता है ⇒ अधिकतम क्षेत्रफल = 4 × 3 = 12।",
  },
  {
    type: "Numerical",
    diagramId: "math-diag-10",
    topic: "Conic Sections",
    formula: "Ellipse definition: PF₁ + PF₂ = 2a (major axis length)",
    textEn:
      "Point P lies on the ellipse x²/25 + y²/9 = 1 with foci F₁ and F₂ as shown. Using the geometric property of an ellipse, find the value of PF₁ + PF₂.",
    textHi:
      "बिंदु P दिखाए अनुसार नाभियों F₁ और F₂ वाले दीर्घवृत्त x²/25 + y²/9 = 1 पर स्थित है। दीर्घवृत्त के ज्यामितीय गुण का उपयोग करके PF₁ + PF₂ का मान ज्ञात कीजिए।",
    correctAnswer: "10",
    mistakeHintEn:
      "Do not enter 5 (semi-major axis a) or 25 (a²) or 8 (2ae, distance between foci).",
    mistakeHintHi:
      "केवल a = 5 या a² = 25 या 2ae = 8 न लिखें; नाभियों से दूरियों का योग दीर्घ अक्ष 2a = 10 होता है।",
    solutionEn:
      "Comparing x²/25 + y²/9 = 1 with x²/a² + y²/b² = 1 gives a² = 25 ⇒ a = 5. By the focal-sum definition of an ellipse, PF₁ + PF₂ = 2a = 2 × 5 = 10.",
    solutionHi:
      "समीकरण x²/25 + y²/9 = 1 से a² = 25 ⇒ a = 5। दीर्घवृत्त के मानक गुण से PF₁ + PF₂ = 2a = 2 × 5 = 10।",
  },
];
