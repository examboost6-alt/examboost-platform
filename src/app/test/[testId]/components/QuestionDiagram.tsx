"use client";

import React from "react";

interface QuestionDiagramProps {
  diagramId?: string;
}

export default function QuestionDiagram({ diagramId }: QuestionDiagramProps) {
  if (!diagramId) return null;

  const renderSvg = () => {
    switch (diagramId) {
      /* =============================================================== */
      /* PHYSICS DIAGRAMS (1 - 10)                                       */
      /* =============================================================== */
      case "phy-diag-1":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Pulley block system diagram">
            <rect x="90" y="10" width="180" height="8" rx="2" fill="#142B50" />
            <line x1="180" y1="18" x2="180" y2="42" stroke="#142B50" strokeWidth="3" />
            <circle cx="180" cy="60" r="22" fill="#E5F3FC" stroke="#142B50" strokeWidth="2.5" />
            <circle cx="180" cy="60" r="4" fill="#142B50" />
            <line x1="158" y1="60" x2="158" y2="128" stroke="#164A83" strokeWidth="2.5" />
            <line x1="202" y1="60" x2="202" y2="142" stroke="#164A83" strokeWidth="2.5" />
            <rect x="136" y="128" width="44" height="36" rx="4" fill="#EDF7FD" stroke="#142B50" strokeWidth="2" />
            <text x="158" y="150" textAnchor="middle" fontSize="12" fontWeight="700" fill="#142B50">2 kg</text>
            <rect x="180" y="142" width="46" height="40" rx="4" fill="#FFE8D6" stroke="#FF7014" strokeWidth="2" />
            <text x="203" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="#142B50">6 kg</text>
            <text x="142" y="102" fontSize="11" fontWeight="700" fill="#164A83">T</text>
            <text x="212" y="102" fontSize="11" fontWeight="700" fill="#164A83">T</text>
            <text x="255" y="165" fontSize="11" fontWeight="600" fill="#475569">g = 10 m/s²</text>
          </svg>
        );

      case "phy-diag-2":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Wheatstone bridge circuit diagram">
            <line x1="36" y1="95" x2="86" y2="95" stroke="#142B50" strokeWidth="2.5" />
            <line x1="274" y1="95" x2="324" y2="95" stroke="#142B50" strokeWidth="2.5" />
            <circle cx="36" cy="95" r="4" fill="#FF7014" />
            <circle cx="324" cy="95" r="4" fill="#FF7014" />
            <text x="22" y="99" fontSize="12" fontWeight="700" fill="#142B50">X</text>
            <text x="333" y="99" fontSize="12" fontWeight="700" fill="#142B50">Y</text>
            {/* Diamond */}
            <polygon points="86,95 180,32 274,95 180,158" fill="none" stroke="#164A83" strokeWidth="2.5" />
            {/* Central branch */}
            <line x1="180" y1="32" x2="180" y2="158" stroke="#142B50" strokeWidth="2" />
            <rect x="164" y="76" width="32" height="36" rx="4" fill="#FFE8D6" stroke="#FF7014" strokeWidth="1.5" />
            <text x="180" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">10Ω</text>
            {/* Labels */}
            <rect x="114" y="46" width="34" height="20" rx="4" fill="#FFFFFF" stroke="#164A83" />
            <text x="131" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">4 Ω</text>
            <rect x="212" y="46" width="34" height="20" rx="4" fill="#FFFFFF" stroke="#164A83" />
            <text x="229" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">6 Ω</text>
            <rect x="114" y="122" width="34" height="20" rx="4" fill="#FFFFFF" stroke="#164A83" />
            <text x="131" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">8 Ω</text>
            <rect x="210" y="122" width="38" height="20" rx="4" fill="#FFFFFF" stroke="#164A83" />
            <text x="229" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">12 Ω</text>
          </svg>
        );

      case "phy-diag-3":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Velocity time graph">
            <line x1="56" y1="150" x2="324" y2="150" stroke="#64748B" strokeWidth="2" />
            <line x1="56" y1="22" x2="56" y2="154" stroke="#64748B" strokeWidth="2" />
            <polygon points="56,150 118,52 242,52 304,150" fill="#E5F3FC" stroke="#164A83" strokeWidth="2.5" />
            <line x1="118" y1="52" x2="118" y2="150" stroke="#94A3B8" strokeDasharray="4 3" />
            <line x1="242" y1="52" x2="242" y2="150" stroke="#94A3B8" strokeDasharray="4 3" />
            <text x="24" y="56" fontSize="11" fontWeight="700" fill="#142B50">10</text>
            <text x="20" y="28" fontSize="10" fontWeight="700" fill="#164A83">v(m/s)</text>
            <text x="54" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">0</text>
            <text x="118" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">2</text>
            <text x="242" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">6</text>
            <text x="304" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">8</text>
            <text x="328" y="154" fontSize="11" fontWeight="700" fill="#164A83">t(s)</text>
          </svg>
        );

      case "phy-diag-4":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Parallel plate capacitor with split dielectrics">
            <rect x="80" y="24" width="200" height="12" rx="2" fill="#142B50" />
            <rect x="80" y="152" width="200" height="12" rx="2" fill="#142B50" />
            <rect x="80" y="36" width="100" height="116" fill="#E5F3FC" stroke="#164A83" strokeWidth="1.5" />
            <rect x="180" y="36" width="100" height="116" fill="#FFE8D6" stroke="#FF7014" strokeWidth="1.5" />
            <text x="130" y="90" textAnchor="middle" fontSize="13" fontWeight="800" fill="#142B50">K₁ = 2</text>
            <text x="130" y="108" textAnchor="middle" fontSize="11" fontWeight="600" fill="#164A83">Area = A/2</text>
            <text x="230" y="90" textAnchor="middle" fontSize="13" fontWeight="800" fill="#142B50">K₂ = 4</text>
            <text x="230" y="108" textAnchor="middle" fontSize="11" fontWeight="600" fill="#C2410C">Area = A/2</text>
            <line x1="296" y1="36" x2="296" y2="152" stroke="#142B50" strokeWidth="1.5" />
            <text x="306" y="98" fontSize="12" fontWeight="700" fill="#142B50">d</text>
          </svg>
        );

      case "phy-diag-5":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Thermodynamic PV cyclic diagram">
            <line x1="66" y1="154" x2="314" y2="154" stroke="#64748B" strokeWidth="2" />
            <line x1="66" y1="20" x2="66" y2="158" stroke="#64748B" strokeWidth="2" />
            <rect x="122" y="44" width="136" height="72" fill="#EDF7FD" stroke="#164A83" strokeWidth="2.5" />
            {/* Clockwise Arrows */}
            <polygon points="194,44 186,39 186,49" fill="#FF7014" />
            <polygon points="258,84 253,76 263,76" fill="#FF7014" />
            <polygon points="186,116 194,111 194,121" fill="#FF7014" />
            <polygon points="122,76 117,84 127,84" fill="#FF7014" />
            <text x="112" y="38" fontSize="11" fontWeight="700" fill="#142B50">A</text>
            <text x="262" y="38" fontSize="11" fontWeight="700" fill="#142B50">B</text>
            <text x="262" y="128" fontSize="11" fontWeight="700" fill="#142B50">C</text>
            <text x="110" y="128" fontSize="11" fontWeight="700" fill="#142B50">D</text>
            <text x="24" y="48" fontSize="11" fontWeight="700" fill="#142B50">5 atm</text>
            <text x="24" y="120" fontSize="11" fontWeight="700" fill="#142B50">2 atm</text>
            <text x="122" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">1 L</text>
            <text x="258" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">4 L</text>
            <text x="320" y="158" fontSize="11" fontWeight="700" fill="#164A83">V</text>
            <text x="58" y="16" fontSize="11" fontWeight="700" fill="#164A83">P</text>
          </svg>
        );

      case "phy-diag-6":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Logic gates circuit">
            {/* Input A & B */}
            <text x="24" y="54" fontSize="13" fontWeight="800" fill="#142B50">A</text>
            <text x="24" y="138" fontSize="13" fontWeight="800" fill="#142B50">B</text>
            <line x1="42" y1="50" x2="86" y2="50" stroke="#142B50" strokeWidth="2.5" />
            <line x1="42" y1="134" x2="86" y2="134" stroke="#142B50" strokeWidth="2.5" />
            {/* NOT Gate Top */}
            <polygon points="86,32 86,68 124,50" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
            <circle cx="130" cy="50" r="5" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
            {/* NOT Gate Bottom */}
            <polygon points="86,116 86,152 124,134" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
            <circle cx="130" cy="134" r="5" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
            {/* Wires to NAND */}
            <polyline points="135,50 176,50 176,76 202,76" fill="none" stroke="#142B50" strokeWidth="2" />
            <polyline points="135,134 176,134 176,108 202,108" fill="none" stroke="#142B50" strokeWidth="2" />
            {/* NAND Gate */}
            <path d="M 202 60 L 236 60 A 32 32 0 0 1 236 124 L 202 124 Z" fill="#FFE8D6" stroke="#FF7014" strokeWidth="2.5" />
            <circle cx="274" cy="92" r="5.5" fill="#FFFFFF" stroke="#FF7014" strokeWidth="2.5" />
            <line x1="280" y1="92" x2="322" y2="92" stroke="#142B50" strokeWidth="2.5" />
            <text x="330" y="96" fontSize="13" fontWeight="800" fill="#142B50">Y</text>
          </svg>
        );

      case "phy-diag-7":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Equilateral prism ray refraction">
            <polygon points="180,26 98,162 262,162" fill="#E5F3FC" stroke="#164A83" strokeWidth="2.5" />
            <text x="180" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#142B50">A = 60°</text>
            {/* Incident, internal, emergent rays */}
            <polyline points="42,130 134,102 226,102 318,130" fill="none" stroke="#FF7014" strokeWidth="2.5" />
            {/* Extended incident ray */}
            <line x1="134" y1="102" x2="216" y2="77" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.5" />
            <line x1="226" y1="102" x2="144" y2="77" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.5" />
            <text x="180" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FF7014">δₘ = 30°</text>
            <text x="180" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="#164A83">μ = ?</text>
          </svg>
        );

      case "phy-diag-8":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Semicircular current carrying loop">
            <line x1="40" y1="132" x2="112" y2="132" stroke="#164A83" strokeWidth="3" />
            <path d="M 112 132 A 68 68 0 0 1 248 132" fill="none" stroke="#164A83" strokeWidth="3" />
            <line x1="248" y1="132" x2="320" y2="132" stroke="#164A83" strokeWidth="3" />
            {/* Current Arrows */}
            <polygon points="84,132 76,127 76,137" fill="#FF7014" />
            <polygon points="184,64 176,59 176,69" fill="#FF7014" />
            <polygon points="292,132 284,127 284,137" fill="#FF7014" />
            {/* Radius and Center O */}
            <circle cx="180" cy="132" r="4" fill="#FF7014" />
            <text x="180" y="150" textAnchor="middle" fontSize="12" fontWeight="800" fill="#142B50">O</text>
            <line x1="180" y1="132" x2="226" y2="83" stroke="#142B50" strokeDasharray="4 3" strokeWidth="1.5" />
            <text x="210" y="114" fontSize="11" fontWeight="700" fill="#142B50">R</text>
            <text x="72" y="118" fontSize="12" fontWeight="700" fill="#FF7014">I</text>
            <text x="282" y="118" fontSize="12" fontWeight="700" fill="#FF7014">I</text>
          </svg>
        );

      case "phy-diag-9":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Solid cylinder rolling down incline">
            <polygon points="56,158 308,158 56,42" fill="#F1F5F9" stroke="#142B50" strokeWidth="2.5" />
            <circle cx="136" cy="56" r="24" fill="#E5F3FC" stroke="#164A83" strokeWidth="2.5" />
            <circle cx="136" cy="56" r="3.5" fill="#142B50" />
            <text x="136" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">M = 3 kg (Solid Cylinder)</text>
            <line x1="136" y1="56" x2="188" y2="80" stroke="#FF7014" strokeWidth="2.5" />
            <polygon points="192,82 183,83 187,75" fill="#FF7014" />
            <text x="252" y="148" fontSize="12" fontWeight="800" fill="#142B50">30°</text>
          </svg>
        );

      case "phy-diag-10":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Steady state RC circuit">
            {/* Outer loop */}
            <rect x="66" y="42" width="228" height="108" fill="none" stroke="#142B50" strokeWidth="2" />
            {/* Battery on left */}
            <rect x="52" y="82" width="28" height="28" fill="#FFFFFF" />
            <line x1="52" y1="90" x2="80" y2="90" stroke="#142B50" strokeWidth="3" />
            <line x1="59" y1="100" x2="73" y2="100" stroke="#142B50" strokeWidth="2" />
            <text x="22" y="100" fontSize="11" fontWeight="800" fill="#142B50">12 V</text>
            {/* Top 2 ohm */}
            <rect x="114" y="30" width="44" height="22" rx="4" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
            <text x="136" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">2 Ω</text>
            {/* Middle 4 ohm */}
            <line x1="204" y1="42" x2="204" y2="150" stroke="#142B50" strokeWidth="2" />
            <rect x="182" y="82" width="44" height="24" rx="4" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
            <text x="204" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">4 Ω</text>
            {/* Right 6 uF Capacitor */}
            <rect x="280" y="84" width="28" height="24" fill="#FFFFFF" />
            <line x1="280" y1="91" x2="308" y2="91" stroke="#FF7014" strokeWidth="3" />
            <line x1="280" y1="101" x2="308" y2="101" stroke="#FF7014" strokeWidth="3" />
            <text x="316" y="100" fontSize="11" fontWeight="800" fill="#FF7014">6 μF</text>
          </svg>
        );

      /* =============================================================== */
      /* CHEMISTRY DIAGRAMS (1 - 10)                                     */
      /* =============================================================== */
      case "chem-diag-1":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="XeF4 molecular geometry">
            <polygon points="96,95 154,68 264,95 206,122" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
            <line x1="180" y1="42" x2="180" y2="148" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth="1.5" />
            <circle cx="180" cy="95" r="14" fill="#142B50" />
            <text x="180" y="99" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">Xe</text>
            {/* Four F atoms */}
            {[
              { x: 96, y: 95 },
              { x: 154, y: 68 },
              { x: 264, y: 95 },
              { x: 206, y: 122 },
            ].map((pt, i) => (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="10" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
                <text x={pt.x} y={pt.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#142B50">F</text>
              </g>
            ))}
            {/* Axial lone pairs */}
            <ellipse cx="180" cy="40" rx="14" ry="8" fill="#FFE8D6" stroke="#FF7014" strokeWidth="1.5" />
            <text x="202" y="44" fontSize="10" fontWeight="700" fill="#C2410C">Lone pair</text>
            <ellipse cx="180" cy="150" rx="14" ry="8" fill="#FFE8D6" stroke="#FF7014" strokeWidth="1.5" />
            <text x="202" y="154" fontSize="10" fontWeight="700" fill="#C2410C">Lone pair</text>
          </svg>
        );

      case "chem-diag-2":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Skeletal structure of 4-methylpent-3-en-2-one">
            {/* Zigzag backbone C1-C2-C3=C4-C5 */}
            <polyline points="56,120 116,80 176,120 236,80 296,120" fill="none" stroke="#142B50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {/* C=O at C2 */}
            <line x1="112" y1="80" x2="112" y2="38" stroke="#FF7014" strokeWidth="2.5" />
            <line x1="120" y1="80" x2="120" y2="38" stroke="#FF7014" strokeWidth="2.5" />
            <text x="116" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FF7014">O</text>
            {/* Double bond C3=C4 */}
            <line x1="178" y1="110" x2="230" y2="75" stroke="#164A83" strokeWidth="2.5" />
            {/* Methyl at C4 */}
            <line x1="236" y1="80" x2="236" y2="32" stroke="#142B50" strokeWidth="3" />
            <text x="48" y="138" fontSize="11" fontWeight="700" fill="#64748B">CH₃</text>
            <text x="298" y="138" fontSize="11" fontWeight="700" fill="#64748B">CH₃</text>
            <text x="244" y="36" fontSize="11" fontWeight="700" fill="#64748B">CH₃</text>
          </svg>
        );

      case "chem-diag-3":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Reaction potential energy profile">
            <line x1="56" y1="158" x2="320" y2="158" stroke="#64748B" strokeWidth="2" />
            <line x1="56" y1="18" x2="56" y2="160" stroke="#64748B" strokeWidth="2" />
            <path d="M 68 108 C 118 108, 134 30, 176 30 C 218 30, 232 136, 298 136" fill="none" stroke="#164A83" strokeWidth="3" />
            <line x1="56" y1="108" x2="112" y2="108" stroke="#94A3B8" strokeDasharray="3 3" />
            <line x1="56" y1="30" x2="176" y2="30" stroke="#FF7014" strokeDasharray="3 3" />
            <line x1="56" y1="136" x2="298" y2="136" stroke="#94A3B8" strokeDasharray="3 3" />
            <text x="20" y="112" fontSize="10" fontWeight="700" fill="#142B50">50 kJ</text>
            <text x="16" y="34" fontSize="10" fontWeight="700" fill="#FF7014">140 kJ</text>
            <text x="20" y="140" fontSize="10" fontWeight="700" fill="#142B50">20 kJ</text>
            <text x="88" y="98" fontSize="10" fontWeight="700" fill="#142B50">Reactants</text>
            <text x="242" y="126" fontSize="10" fontWeight="700" fill="#142B50">Products</text>
            <text x="180" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">Reaction Coordinate →</text>
          </svg>
        );

      case "chem-diag-4":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Octahedral crystal field splitting diagram">
            {/* eg orbitals */}
            <rect x="132" y="34" width="38" height="24" rx="4" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
            <rect x="182" y="34" width="38" height="24" rx="4" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
            <text x="234" y="50" fontSize="12" fontWeight="800" fill="#142B50">e_g (Empty)</text>
            {/* Delta_o arrow */}
            <line x1="88" y1="46" x2="88" y2="140" stroke="#FF7014" strokeWidth="2" />
            <text x="26" y="96" fontSize="12" fontWeight="800" fill="#FF7014">Δ₀ &gt; P</text>
            {/* t2g orbitals */}
            {[106, 156, 206].map((x) => (
              <g key={x}>
                <rect x={x} y="126" width="40" height="26" rx="4" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
                <text x={x + 20} y="144" textAnchor="middle" fontSize="13" fontWeight="800" fill="#142B50">↑↓</text>
              </g>
            ))}
            <text x="256" y="144" fontSize="12" fontWeight="800" fill="#142B50">t₂g⁶</text>
          </svg>
        );

      case "chem-diag-5":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Hydroboration oxidation of 1-methylcyclohexene">
            {/* Cyclohexene ring */}
            <polygon points="74,60 108,80 108,120 74,140 40,120 40,80" fill="#F8FBFF" stroke="#142B50" strokeWidth="2.5" />
            <line x1="74" y1="68" x2="101" y2="83" stroke="#164A83" strokeWidth="2.5" />
            <line x1="74" y1="60" x2="74" y2="30" stroke="#142B50" strokeWidth="2.5" />
            <text x="74" y="24" textAnchor="middle" fontSize="11" fontWeight="800" fill="#142B50">CH₃</text>
            {/* Reaction Arrow */}
            <line x1="132" y1="100" x2="246" y2="100" stroke="#FF7014" strokeWidth="2.5" />
            <polygon points="252,100 242,95 242,105" fill="#FF7014" />
            <text x="190" y="84" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#164A83">(i) BH₃·THF</text>
            <text x="190" y="120" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#142B50">(ii) H₂O₂ / OH⁻</text>
            {/* Product Box */}
            <rect x="266" y="70" width="70" height="60" rx="10" fill="#EDF7FD" stroke="#164A83" strokeWidth="2" />
            <text x="301" y="106" textAnchor="middle" fontSize="22" fontWeight="800" fill="#142B50">?</text>
          </svg>
        );

      case "chem-diag-6":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Daniell electrochemical cell">
            {/* Left Beaker (Zn) */}
            <rect x="44" y="72" width="102" height="92" rx="6" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
            <rect x="66" y="46" width="16" height="84" rx="2" fill="#64748B" />
            <text x="95" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#142B50">ZnSO₄(aq)</text>
            <text x="42" y="42" fontSize="11" fontWeight="800" fill="#142B50">Zn (−)</text>
            {/* Right Beaker (Cu) */}
            <rect x="214" y="72" width="102" height="92" rx="6" fill="#DBEAFE" stroke="#164A83" strokeWidth="2" />
            <rect x="278" y="46" width="16" height="84" rx="2" fill="#FF7014" />
            <text x="265" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#142B50">CuSO₄(aq)</text>
            <text x="274" y="42" fontSize="11" fontWeight="800" fill="#142B50">Cu (+)</text>
            {/* Salt Bridge */}
            <path d="M 118 106 L 118 56 L 242 56 L 242 106" fill="none" stroke="#142B50" strokeWidth="10" />
            <path d="M 118 106 L 118 56 L 242 56 L 242 106" fill="none" stroke="#FFFFFF" strokeWidth="6" />
            <text x="180" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#164A83">Salt Bridge (KCl)</text>
            {/* External wire */}
            <polyline points="74,46 74,18 286,18 286,46" fill="none" stroke="#142B50" strokeWidth="2" />
            <circle cx="180" cy="18" r="10" fill="#FFFFFF" stroke="#FF7014" strokeWidth="2" />
            <text x="180" y="22" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FF7014">V</text>
          </svg>
        );

      case "chem-diag-7":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Positive deviation Raoult law vapour pressure curve">
            <line x1="64" y1="152" x2="296" y2="152" stroke="#64748B" strokeWidth="2" />
            <line x1="64" y1="24" x2="64" y2="156" stroke="#64748B" strokeWidth="2" />
            <line x1="296" y1="24" x2="296" y2="156" stroke="#64748B" strokeWidth="2" />
            {/* Ideal dashed line */}
            <line x1="64" y1="108" x2="296" y2="56" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="2" />
            {/* Positive deviation curve above */}
            <path d="M 64 108 Q 180 28, 296 56" fill="none" stroke="#FF7014" strokeWidth="3" />
            <text x="180" y="40" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FF7014">Actual P_total &gt; Ideal</text>
            <text x="64" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="#142B50">x₂ = 0</text>
            <text x="296" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="#142B50">x₂ = 1</text>
            <text x="20" y="90" fontSize="10" fontWeight="700" fill="#164A83">V.P.</text>
          </svg>
        );

      case "chem-diag-8":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Phenol bromination with Br2 water">
            {/* Benzene ring */}
            <polygon points="82,60 116,80 116,120 82,140 48,120 48,80" fill="#F8FBFF" stroke="#142B50" strokeWidth="2.5" />
            <circle cx="82" cy="100" r="20" fill="none" stroke="#164A83" strokeWidth="2" />
            <line x1="82" y1="60" x2="82" y2="34" stroke="#142B50" strokeWidth="2.5" />
            <text x="82" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill="#142B50">OH</text>
            {/* Arrow */}
            <line x1="142" y1="100" x2="246" y2="100" stroke="#FF7014" strokeWidth="2.5" />
            <polygon points="252,100 242,95 242,105" fill="#FF7014" />
            <text x="196" y="84" textAnchor="middle" fontSize="11" fontWeight="800" fill="#164A83">Br₂ / H₂O</text>
            <text x="196" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">(Excess)</text>
            {/* White ppt product */}
            <rect x="264" y="68" width="76" height="64" rx="10" fill="#EDF7FD" stroke="#164A83" strokeWidth="2" />
            <text x="302" y="96" textAnchor="middle" fontSize="11" fontWeight="800" fill="#142B50">White</text>
            <text x="302" y="112" textAnchor="middle" fontSize="11" fontWeight="800" fill="#142B50">ppt (?)</text>
          </svg>
        );

      case "chem-diag-9":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="FCC unit cell">
            {/* Back cube face */}
            <rect x="148" y="26" width="104" height="104" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
            {/* Front cube face */}
            <rect x="108" y="58" width="104" height="104" fill="none" stroke="#142B50" strokeWidth="2" />
            <line x1="108" y1="58" x2="148" y2="26" stroke="#142B50" strokeWidth="1.5" />
            <line x1="212" y1="58" x2="252" y2="26" stroke="#142B50" strokeWidth="1.5" />
            <line x1="108" y1="162" x2="148" y2="130" stroke="#142B50" strokeWidth="1.5" />
            <line x1="212" y1="162" x2="252" y2="130" stroke="#142B50" strokeWidth="1.5" />
            {/* 8 corners */}
            {[
              [108, 58], [212, 58], [108, 162], [212, 162],
              [148, 26], [252, 26], [148, 130], [252, 130],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="6" fill="#164A83" />
            ))}
            {/* 6 face centers */}
            {[
              [160, 110], [200, 78], [180, 42], [180, 146], [128, 94], [232, 94],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="6" fill="#FF7014" />
            ))}
            <text x="268" y="84" fontSize="11" fontWeight="700" fill="#164A83">8 Corners</text>
            <text x="268" y="106" fontSize="11" fontWeight="700" fill="#FF7014">6 Faces</text>
          </svg>
        );

      case "chem-diag-10":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Naphthalene aromatic structure">
            {/* Left ring */}
            <polygon points="130,52 178,78 178,128 130,154 82,128 82,78" fill="#F8FBFF" stroke="#142B50" strokeWidth="2.5" />
            {/* Right ring */}
            <polygon points="226,52 274,78 274,128 226,154 178,128 178,78" fill="#F8FBFF" stroke="#142B50" strokeWidth="2.5" />
            {/* 5 double bonds */}
            <line x1="90" y1="84" x2="90" y2="122" stroke="#FF7014" strokeWidth="2.5" />
            <line x1="130" y1="62" x2="168" y2="83" stroke="#FF7014" strokeWidth="2.5" />
            <line x1="130" y1="144" x2="168" y2="123" stroke="#FF7014" strokeWidth="2.5" />
            <line x1="226" y1="62" x2="266" y2="84" stroke="#FF7014" strokeWidth="2.5" />
            <line x1="266" y1="84" x2="266" y2="122" stroke="#142B50" strokeWidth="0" />
            <line x1="226" y1="144" x2="266" y2="122" stroke="#FF7014" strokeWidth="2.5" />
            {/* Wait - let's draw central shared double bond cleanly instead of duplicate */}
            <line x1="185" y1="82" x2="185" y2="124" stroke="#FF7014" strokeWidth="2.5" />
            <text x="178" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="#164A83">Count total π bonds</text>
          </svg>
        );

      /* =============================================================== */
      /* MATHEMATICS DIAGRAMS (1 - 10)                                   */
      /* =============================================================== */
      case "math-diag-1":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Area between parabola y=x^2 and line y=2x">
            <line x1="64" y1="150" x2="310" y2="150" stroke="#64748B" strokeWidth="2" />
            <line x1="96" y1="20" x2="96" y2="164" stroke="#64748B" strokeWidth="2" />
            {/* Shaded lens between line & parabola */}
            <path d="M 96 150 Q 164 134, 216 42 L 96 150 Z" fill="#DBEAFE" />
            {/* Parabola y=x^2 */}
            <path d="M 52 106 Q 96 194, 232 24" fill="none" stroke="#164A83" strokeWidth="2.5" />
            {/* Line y=2x */}
            <line x1="80" y1="164" x2="236" y2="24" stroke="#FF7014" strokeWidth="2.5" />
            <circle cx="96" cy="150" r="3.5" fill="#142B50" />
            <circle cx="216" cy="42" r="4" fill="#FF7014" />
            <text x="224" y="42" fontSize="11" fontWeight="800" fill="#142B50">(2, 4)</text>
            <text x="130" y="76" fontSize="11" fontWeight="700" fill="#FF7014">y = 2x</text>
            <text x="224" y="114" fontSize="11" fontWeight="700" fill="#164A83">y = x²</text>
          </svg>
        );

      case "math-diag-2":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Parabola y^2 = 8x with latus rectum">
            <line x1="52" y1="95" x2="310" y2="95" stroke="#64748B" strokeWidth="1.8" />
            <line x1="100" y1="18" x2="100" y2="172" stroke="#64748B" strokeWidth="1.8" />
            {/* Triangle OAB */}
            <polygon points="100,95 186,34 186,156" fill="#E5F3FC" />
            {/* Parabola y^2=8x */}
            <path d="M 232 20 Q 100 95, 232 170" fill="none" stroke="#164A83" strokeWidth="2.5" />
            {/* Latus rectum AB */}
            <line x1="186" y1="34" x2="186" y2="156" stroke="#FF7014" strokeWidth="2.5" />
            <circle cx="186" cy="95" r="4" fill="#FF7014" />
            <text x="84" y="110" fontSize="11" fontWeight="800" fill="#142B50">O</text>
            <text x="192" y="110" fontSize="11" fontWeight="800" fill="#142B50">S(2,0)</text>
            <text x="180" y="28" fontSize="11" fontWeight="800" fill="#FF7014">A</text>
            <text x="180" y="170" fontSize="11" fontWeight="800" fill="#FF7014">B</text>
          </svg>
        );

      case "math-diag-3":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Argand plane circle |z - (3+4i)| = 2">
            <line x1="48" y1="156" x2="306" y2="156" stroke="#64748B" strokeWidth="1.8" />
            <line x1="88" y1="18" x2="88" y2="170" stroke="#64748B" strokeWidth="1.8" />
            {/* Circle center (178, 76), r = 36 */}
            <circle cx="178" cy="76" r="36" fill="#E5F3FC" stroke="#164A83" strokeWidth="2.5" />
            <line x1="88" y1="156" x2="205" y2="52" stroke="#FF7014" strokeWidth="2" />
            <circle cx="178" cy="76" r="4" fill="#142B50" />
            <text x="185" y="84" fontSize="10.5" fontWeight="800" fill="#142B50">(3, 4)</text>
            <text x="148" y="66" fontSize="10.5" fontWeight="700" fill="#164A83">r = 2</text>
            <text x="72" y="168" fontSize="11" fontWeight="800" fill="#142B50">O</text>
            <text x="292" y="170" fontSize="10" fontWeight="700" fill="#64748B">Re</text>
            <text x="94" y="28" fontSize="10" fontWeight="700" fill="#64748B">Im</text>
          </svg>
        );

      case "math-diag-4":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Tangent PT to circle x^2+y^2=9">
            <circle cx="132" cy="100" r="54" fill="#EDF7FD" stroke="#164A83" strokeWidth="2.5" />
            <line x1="132" y1="100" x2="278" y2="100" stroke="#64748B" strokeWidth="1.8" />
            {/* Tangent point T and radius OT */}
            <line x1="132" y1="100" x2="165" y2="57" stroke="#142B50" strokeWidth="2" />
            <line x1="278" y1="100" x2="165" y2="57" stroke="#FF7014" strokeWidth="2.5" />
            <circle cx="132" cy="100" r="3.5" fill="#142B50" />
            <circle cx="165" cy="57" r="4" fill="#FF7014" />
            <circle cx="278" cy="100" r="4" fill="#142B50" />
            <text x="114" y="114" fontSize="11" fontWeight="800" fill="#142B50">O(0,0)</text>
            <text x="166" y="46" fontSize="11" fontWeight="800" fill="#FF7014">T (90°)</text>
            <text x="268" y="118" fontSize="11" fontWeight="800" fill="#142B50">P(5,0)</text>
            <text x="132" y="76" fontSize="10.5" fontWeight="700" fill="#164A83">r=3</text>
          </svg>
        );

      case "math-diag-5":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Piecewise graph with removable discontinuity">
            <line x1="56" y1="154" x2="310" y2="154" stroke="#64748B" strokeWidth="1.8" />
            <line x1="88" y1="22" x2="88" y2="168" stroke="#64748B" strokeWidth="1.8" />
            <line x1="88" y1="154" x2="178" y2="56" stroke="#164A83" strokeWidth="2.5" />
            <line x1="184" y1="56" x2="292" y2="56" stroke="#164A83" strokeWidth="2.5" />
            {/* Open circle at (2,4) */}
            <circle cx="180" cy="56" r="5" fill="#FFFFFF" stroke="#164A83" strokeWidth="2.5" />
            {/* Solid dot at (2,1) */}
            <circle cx="180" cy="126" r="5" fill="#FF7014" />
            <line x1="180" y1="62" x2="180" y2="154" stroke="#94A3B8" strokeDasharray="3 3" />
            <text x="180" y="170" textAnchor="middle" fontSize="11" fontWeight="800" fill="#142B50">x = 2</text>
            <text x="66" y="60" fontSize="11" fontWeight="700" fill="#164A83">y=4</text>
            <text x="66" y="130" fontSize="11" fontWeight="700" fill="#FF7014">y=1</text>
          </svg>
        );

      case "math-diag-6":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Angle between two straight lines">
            <line x1="48" y1="146" x2="316" y2="146" stroke="#64748B" strokeWidth="1.8" />
            <line x1="92" y1="18" x2="92" y2="170" stroke="#64748B" strokeWidth="1.8" />
            {/* L1: 60 deg */}
            <line x1="110" y1="164" x2="206" y2="20" stroke="#164A83" strokeWidth="2.5" />
            {/* L2: 30 deg */}
            <line x1="92" y1="146" x2="300" y2="42" stroke="#FF7014" strokeWidth="2.5" />
            <text x="208" y="34" fontSize="11" fontWeight="800" fill="#164A83">L₁ (60°)</text>
            <text x="278" y="42" fontSize="11" fontWeight="800" fill="#FF7014">L₂ (30°)</text>
            <text x="176" y="88" fontSize="12" fontWeight="800" fill="#142B50">θ</text>
          </svg>
        );

      case "math-diag-7":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Graph of y = |x - 2|">
            <line x1="48" y1="146" x2="316" y2="146" stroke="#64748B" strokeWidth="1.8" />
            <line x1="88" y1="22" x2="88" y2="164" stroke="#64748B" strokeWidth="1.8" />
            {/* Shaded triangles */}
            <polygon points="88,146 88,62 180,146" fill="#E5F3FC" />
            <polygon points="180,146 272,62 272,146" fill="#FFE8D6" />
            {/* V-graph */}
            <polyline points="88,62 180,146 272,62" fill="none" stroke="#142B50" strokeWidth="2.5" />
            <text x="88" y="164" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">0</text>
            <text x="180" y="164" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FF7014">2</text>
            <text x="272" y="164" textAnchor="middle" fontSize="11" fontWeight="700" fill="#142B50">4</text>
            <text x="68" y="66" fontSize="11" fontWeight="700" fill="#164A83">2</text>
          </svg>
        );

      case "math-diag-8":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Parallelogram OACB vector diagram">
            <rect x="96" y="42" width="168" height="108" fill="#EDF7FD" stroke="#164A83" strokeWidth="2" />
            <line x1="96" y1="150" x2="264" y2="42" stroke="#FF7014" strokeWidth="2.5" />
            <polyline points="96,136 110,136 110,150" fill="none" stroke="#142B50" strokeWidth="1.5" />
            <text x="80" y="160" fontSize="12" fontWeight="800" fill="#142B50">O</text>
            <text x="268" y="160" fontSize="12" fontWeight="800" fill="#142B50">A</text>
            <text x="80" y="44" fontSize="12" fontWeight="800" fill="#142B50">B</text>
            <text x="268" y="44" fontSize="12" fontWeight="800" fill="#142B50">C</text>
            <text x="180" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="#164A83">|a| = 3</text>
            <text x="64" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#164A83">|b| = 4</text>
            <text x="192" y="88" fontSize="11" fontWeight="800" fill="#FF7014">a + b</text>
          </svg>
        );

      case "math-diag-9":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Rectangle inscribed inside right triangle">
            <polygon points="84,154 276,154 84,34" fill="#F8FBFF" stroke="#142B50" strokeWidth="2.5" />
            <rect x="84" y="94" width="96" height="60" fill="#E5F3FC" stroke="#FF7014" strokeWidth="2.5" />
            <text x="132" y="128" textAnchor="middle" fontSize="11" fontWeight="800" fill="#142B50">x × y</text>
            <text x="68" y="96" fontSize="11" fontWeight="800" fill="#164A83">6</text>
            <text x="180" y="172" textAnchor="middle" fontSize="11" fontWeight="800" fill="#164A83">8</text>
          </svg>
        );

      case "math-diag-10":
        return (
          <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[420px]" aria-label="Ellipse foci property diagram">
            <line x1="44" y1="95" x2="316" y2="95" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="180" y1="20" x2="180" y2="170" stroke="#94A3B8" strokeWidth="1.5" />
            <ellipse cx="180" cy="95" rx="110" ry="60" fill="#EDF7FD" stroke="#164A83" strokeWidth="2.5" />
            {/* Foci F1, F2 & point P */}
            <circle cx="102" cy="95" r="4" fill="#142B50" />
            <circle cx="258" cy="95" r="4" fill="#142B50" />
            <circle cx="222" cy="40" r="4.5" fill="#FF7014" />
            <line x1="102" y1="95" x2="222" y2="40" stroke="#FF7014" strokeWidth="2" />
            <line x1="258" y1="95" x2="222" y2="40" stroke="#FF7014" strokeWidth="2" />
            <text x="96" y="114" fontSize="11" fontWeight="800" fill="#142B50">F₁</text>
            <text x="252" y="114" fontSize="11" fontWeight="800" fill="#142B50">F₂</text>
            <text x="228" y="34" fontSize="11" fontWeight="800" fill="#FF7014">P</text>
            <text x="294" y="110" fontSize="10" fontWeight="700" fill="#164A83">a=5</text>
          </svg>
        );

      /* =============================================================== */
      /* US CPA EXHIBITS & DIAGRAMS (AICPA PROMETRIC TBS / MCQ VISUALS)  */
      /* =============================================================== */
      case "cpa-diag-taccount-ap":
        return (
          <svg viewBox="0 0 460 185" className="mx-auto h-auto w-full max-w-[520px]" aria-label="Accounts Payable T-Account Exhibit">
            <rect x="8" y="8" width="444" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="444" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT 1 — GENERAL LEDGER T-ACCOUNT: ACCOUNTS PAYABLE</text>
            <text x="230" y="54" textAnchor="middle" fontSize="12" fontWeight="800" fill="#142B50">Accounts Payable (Control #2010)</text>
            <line x1="40" y1="62" x2="420" y2="62" stroke="#142B50" strokeWidth="2.5" />
            <line x1="230" y1="62" x2="230" y2="162" stroke="#142B50" strokeWidth="2.5" />
            <text x="135" y="78" textAnchor="middle" fontSize="10" fontWeight="800" fill="#164A83">DEBIT (Payments / Returns)</text>
            <text x="325" y="78" textAnchor="middle" fontSize="10" fontWeight="800" fill="#C2410C">CREDIT (Beg. Bal &amp; Purchases)</text>
            <text x="64" y="98" fontSize="11" fontWeight="600" fill="#334155">Oct 10 Cash Paid</text>
            <text x="214" y="98" textAnchor="end" fontSize="11" fontWeight="800" fill="#142B50">$15,000</text>
            <text x="64" y="118" fontSize="11" fontWeight="600" fill="#334155">Dec 05 Return</text>
            <text x="214" y="118" textAnchor="end" fontSize="11" fontWeight="800" fill="#142B50">$5,000</text>
            <text x="246" y="98" fontSize="11" fontWeight="600" fill="#334155">Beg. Balance</text>
            <text x="406" y="98" textAnchor="end" fontSize="11" fontWeight="800" fill="#142B50">$50,000</text>
            <text x="246" y="118" fontSize="11" fontWeight="600" fill="#334155">Nov 12 Credit Inv.</text>
            <text x="406" y="118" textAnchor="end" fontSize="11" fontWeight="800" fill="#142B50">$20,000</text>
            <rect x="244" y="136" width="166" height="22" rx="4" fill="#FFF7ED" stroke="#FF7014" />
            <text x="327" y="151" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#C2410C">End. Balance = ? (Dr or Cr)</text>
          </svg>
        );

      case "cpa-diag-asc842-lease":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="ASC 842 ROU Asset Bridge Diagram">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — ASC 842 INITIAL RIGHT-OF-USE (ROU) ASSET MEASUREMENT</text>
            <rect x="20" y="54" width="102" height="58" rx="6" fill="#EDF7FD" stroke="#164A83" strokeWidth="1.5" />
            <text x="71" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#142B50">PV Lease Liability</text>
            <text x="71" y="94" textAnchor="middle" fontSize="12" fontWeight="800" fill="#164A83">$186,400</text>
            <text x="131" y="88" fontSize="15" fontWeight="800" fill="#142B50">+</text>
            <rect x="144" y="54" width="96" height="58" rx="6" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
            <text x="192" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">Initial Direct Cost</text>
            <text x="192" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">+ Prepayment</text>
            <text x="192" y="102" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#142B50">$11,600</text>
            <text x="249" y="88" fontSize="15" fontWeight="800" fill="#E11D48">−</text>
            <rect x="262" y="54" width="96" height="58" rx="6" fill="#FFF7ED" stroke="#FF7014" strokeWidth="1.5" />
            <text x="310" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9A3412">Lease Incentive</text>
            <text x="310" y="94" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FF7014">($8,000)</text>
            <text x="367" y="88" fontSize="15" fontWeight="800" fill="#142B50">=</text>
            <rect x="380" y="54" width="80" height="58" rx="6" fill="#142B50" />
            <text x="420" y="74" textAnchor="middle" fontSize="9" fontWeight="800" fill="#38BDF8">ROU ASSET</text>
            <text x="420" y="95" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">?</text>
            <rect x="20" y="128" width="440" height="36" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="32" y="144" fontSize="9.5" fontWeight="700" fill="#142B50">Additional Facts: Lessor paid $4,200 property taxes; 5-yr term, 8-yr economic life.</text>
            <text x="32" y="157" fontSize="9" fontWeight="600" fill="#64748B">Unrelated lessee legal fees already excluded from IDC above. Compute Initial ROU Asset.</text>
          </svg>
        );

      case "cpa-diag-asc606-bundle":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="ASC 606 SSP Allocation Table">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — ASC 606 MULTI-OBLIGATION CONTRACT (BUNDLED PRICE: $270,000)</text>
            <rect x="20" y="48" width="440" height="24" fill="#EDF7FD" stroke="#164A83" />
            <text x="30" y="64" fontSize="9.5" fontWeight="800" fill="#142B50">Performance Obligation</text>
            <text x="225" y="64" fontSize="9.5" fontWeight="800" fill="#142B50">Standalone SSP</text>
            <text x="345" y="64" fontSize="9.5" fontWeight="800" fill="#142B50">Transfer Timing</text>
            <line x1="20" y1="98" x2="460" y2="98" stroke="#E2E8F0" />
            <text x="30" y="89" fontSize="10" fontWeight="700" fill="#1E293B">1. Precision Hardware System</text>
            <text x="242" y="89" fontSize="10" fontWeight="800" fill="#164A83">$210,000</text>
            <text x="345" y="89" fontSize="9.5" fontWeight="600" fill="#065F46">Point in Time (Oct 1)</text>
            <line x1="20" y1="124" x2="460" y2="124" stroke="#E2E8F0" />
            <text x="30" y="115" fontSize="10" fontWeight="700" fill="#1E293B">2. Custom Calibration Setup</text>
            <text x="242" y="115" fontSize="10" fontWeight="800" fill="#164A83">$30,000</text>
            <text x="345" y="115" fontSize="9.5" fontWeight="600" fill="#065F46">Point in Time (Oct 1)</text>
            <text x="30" y="141" fontSize="10" fontWeight="700" fill="#1E293B">3. 12-Mo Cloud Telemetry</text>
            <text x="242" y="141" fontSize="10" fontWeight="800" fill="#164A83">$60,000</text>
            <text x="345" y="141" fontSize="9.5" fontWeight="600" fill="#C2410C">Over Time (Oct 1–Sep 30)</text>
            <rect x="20" y="150" width="440" height="20" rx="4" fill="#FFF7ED" />
            <text x="30" y="164" fontSize="9.5" fontWeight="800" fill="#9A3412">Total SSP = $300,000   |   Contract Cash Collected Oct 1 = $270,000 (10% Bundle Discount)</text>
          </svg>
        );

      case "cpa-diag-bond-amort":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="Effective Interest Bond Curve">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — BOND PAYABLE EFFECTIVE INTEREST SCHEDULE ($500,000 FACE)</text>
            <line x1="56" y1="95" x2="438" y2="95" stroke="#142B50" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="60" y="89" fontSize="9" fontWeight="800" fill="#142B50">Face Value ($500,000) • 6% Stated Semi-Annual Coupon ($15,000/period)</text>
            <path d="M 56 142 Q 250 132 436 96" fill="none" stroke="#FF7014" strokeWidth="3" />
            <circle cx="56" cy="142" r="4.5" fill="#FF7014" />
            <circle cx="152" cy="133" r="4.5" fill="#164A83" />
            <circle cx="436" cy="95" r="4.5" fill="#142B50" />
            <text x="58" y="159" fontSize="9.5" fontWeight="800" fill="#C2410C">Jan 1 Iss. Proceeds: $462,380 (8% Market Yield)</text>
            <text x="155" y="122" fontSize="9.5" fontWeight="800" fill="#164A83">Jun 30 End BV: ?</text>
            <text x="366" y="112" fontSize="9" fontWeight="700" fill="#142B50">Maturity = $500,000</text>
          </svg>
        );

      case "cpa-diag-cashflow-bridge":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="ASC 230 Operating Cash Flow Bridge">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — INDIRECT CASH FLOW RECONCILIATION DATA (ASC 230)</text>
            <rect x="20" y="48" width="132" height="114" rx="6" fill="#142B50" />
            <text x="86" y="74" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FF7014">GAAP NET INCOME</text>
            <text x="86" y="98" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">$240,000</text>
            <text x="86" y="122" textAnchor="middle" fontSize="8.5" fill="#CBD5E1">Includes $14k Gain</text>
            <text x="86" y="135" textAnchor="middle" fontSize="8.5" fill="#CBD5E1">&amp; $38k Depr. Exp.</text>
            <text x="86" y="148" textAnchor="middle" fontSize="8.5" fill="#CBD5E1">&amp; $6k Bond Disc.</text>

            <rect x="166" y="48" width="292" height="114" rx="6" fill="#EDF7FD" stroke="#164A83" />
            <text x="178" y="68" fontSize="10" fontWeight="800" fill="#142B50">Working Capital &amp; Non-Cash Comparative Changes:</text>
            <text x="178" y="87" fontSize="9.5" fontWeight="700" fill="#334155">• Accounts Receivable increased by $28,000</text>
            <text x="178" y="104" fontSize="9.5" fontWeight="700" fill="#334155">• Prepaid Insurance increased by $9,000</text>
            <text x="178" y="121" fontSize="9.5" fontWeight="700" fill="#334155">• Accounts Payable increased by $19,000</text>
            <text x="178" y="138" fontSize="9.5" fontWeight="700" fill="#334155">• Unearned Revenue decreased by $7,000</text>
            <text x="178" y="154" fontSize="9" fontWeight="800" fill="#C2410C">• Dividends declared &amp; paid = $30,000 (Financing check!)</text>
          </svg>
        );

      case "cpa-diag-auc705-matrix":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="AU-C 705 Audit Opinion Matrix">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">DECISION FLOW — AU-C 705 MODIFIED AUDIT OPINIONS</text>
            <rect x="20" y="52" width="210" height="52" rx="6" fill="#EDF7FD" stroke="#164A83" />
            <text x="125" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#142B50">GAAP Departure (Misstatement)</text>
            <text x="125" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#164A83">Material Only → QUALIFIED ("Except for")</text>

            <rect x="20" y="114" width="210" height="50" rx="6" fill="#FF7014" />
            <text x="125" y="134" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">GAAP Departure (Misstatement)</text>
            <text x="125" y="151" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFF7ED">Material &amp; Pervasive → ADVERSE</text>

            <rect x="248" y="52" width="212" height="52" rx="6" fill="#F8FAFC" stroke="#64748B" />
            <text x="354" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#142B50">Scope Limitation (Unable to Audit)</text>
            <text x="354" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">Material Only → QUALIFIED ("Except for")</text>

            <rect x="248" y="114" width="212" height="50" rx="6" fill="#142B50" />
            <text x="354" y="134" textAnchor="middle" fontSize="10" fontWeight="800" fill="#38BDF8">Scope Limitation (Unable to Audit)</text>
            <text x="354" y="151" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">Material &amp; Pervasive → DISCLAIMER</text>
          </svg>
        );

      case "cpa-diag-consolidation-carinbig":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="ASC 805 CAR IN BIG Acquisition Exhibit">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — ASC 805 ACQUISITION &amp; NCI CONSOLIDATION STRUCTURE</text>
            <rect x="20" y="50" width="195" height="54" rx="6" fill="#EDF7FD" stroke="#164A83" />
            <text x="117" y="69" textAnchor="middle" fontSize="10" fontWeight="800" fill="#142B50">Parent Buys 80% Control</text>
            <text x="117" y="86" textAnchor="middle" fontSize="11" fontWeight="800" fill="#164A83">Cash Paid = $960,000</text>
            <text x="117" y="99" textAnchor="middle" fontSize="8.5" fill="#475569">+ $50k Banker Advisory Fees</text>

            <rect x="265" y="50" width="195" height="54" rx="6" fill="#FFF7ED" stroke="#FF7014" />
            <text x="362" y="69" textAnchor="middle" fontSize="10" fontWeight="800" fill="#9A3412">20% Noncontrolling Int.</text>
            <text x="362" y="86" textAnchor="middle" fontSize="11" fontWeight="800" fill="#C2410C">NCI Fair Value = $240,000</text>
            <text x="362" y="99" textAnchor="middle" fontSize="8.5" fill="#9A3412">Implied 100% FV = $1,200,000</text>

            <rect x="20" y="116" width="440" height="48" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="32" y="135" fontSize="10" fontWeight="800" fill="#142B50">Subsidiary Net Assets: Book Value = $820,000  |  Identifiable PP&amp;E Step-Up = +$140,000</text>
            <text x="32" y="152" fontSize="9.5" fontWeight="700" fill="#164A83">Identifiable Intangibles (Brand, unrecorded) Fair Value = +$90,000  →  Solve for Goodwill</text>
          </svg>
        );

      case "cpa-diag-deferred-tax":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="ASC 740 Temporary Difference Matrix">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — ASC 740 BOOK-TO-TAX RECONCILIATION WORKSHEET</text>
            <text x="24" y="58" fontSize="10.5" fontWeight="800" fill="#142B50">Pre-Tax GAAP Income: $600,000</text>
            <text x="456" y="58" textAnchor="end" fontSize="10" fontWeight="800" fill="#FF7014">Enacted Rate: 21% (25% next yr)</text>
            <line x1="20" y1="67" x2="460" y2="67" stroke="#CBD5E1" />
            <text x="28" y="86" fontSize="9.5" fontWeight="700" fill="#334155">1. Tax-Exempt Municipal Bond Interest (Permanent)</text>
            <text x="448" y="86" textAnchor="end" fontSize="9.5" fontWeight="800" fill="#164A83">$30,000</text>
            <text x="28" y="106" fontSize="9.5" fontWeight="700" fill="#334155">2. MACRS Tax Depr. Exceeds Book SL Depr. (Reverses Yr 2 @ 25%)</text>
            <text x="448" y="106" textAnchor="end" fontSize="9.5" fontWeight="800" fill="#C2410C">$80,000</text>
            <text x="28" y="126" fontSize="9.5" fontWeight="700" fill="#334155">3. GAAP Warranty Expense Accrued &gt; Cash Paid (Reverses Yr 2 @ 25%)</text>
            <text x="448" y="126" textAnchor="end" fontSize="9.5" fontWeight="800" fill="#065F46">$40,000</text>
            <rect x="20" y="138" width="440" height="26" rx="5" fill="#EDF7FD" stroke="#164A83" />
            <text x="240" y="155" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#142B50">All future reversals occur in Yr 2 (25% enacted rate). No Valuation Allowance needed.</text>
          </svg>
        );

      case "cpa-diag-irc351-exchange":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="IRC 351 Corporate Formation Diagram">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — IRC §351 TRANSFER &amp; §357(c) DEBT RELIEF DIAGRAM</text>
            <rect x="20" y="52" width="160" height="72" rx="6" fill="#EDF7FD" stroke="#164A83" />
            <text x="100" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#142B50">Shareholder Transfers:</text>
            <text x="100" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#164A83">Asset FMV = $150,000</text>
            <text x="100" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">Tax Basis = $45,000</text>
            <text x="100" y="117" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#C2410C">Mortgage Assumed = $65,000</text>

            <line x1="184" y1="88" x2="278" y2="88" stroke="#142B50" strokeWidth="2.5" />
            <polygon points="278,83 288,88 278,93" fill="#142B50" />
            <text x="234" y="80" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#142B50">Receives 90%</text>
            <text x="234" y="102" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#065F46">Control ≥ 80%</text>

            <rect x="292" y="52" width="168" height="72" rx="6" fill="#FFF7ED" stroke="#FF7014" />
            <text x="376" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill="#9A3412">C-Corp Stock + Cash</text>
            <text x="376" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#142B50">Stock FMV = $75,000</text>
            <text x="376" y="104" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FF7014">Cash Boot = $10,000</text>
            <text x="376" y="118" textAnchor="middle" fontSize="8.5" fill="#9A3412">Check §357(c) excess debt!</text>

            <rect x="20" y="136" width="440" height="28" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="240" y="154" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#142B50">Total Boot = Cash Boot ($10k) + Excess Liability Over Basis ($65k − $45k = $20k)</text>
          </svg>
        );

      case "cpa-diag-gasb-funds":
        return (
          <svg viewBox="0 0 480 185" className="mx-auto h-auto w-full max-w-[540px]" aria-label="GASB Reconciliation Exhibit">
            <rect x="8" y="8" width="464" height="169" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="8" width="464" height="28" rx="8" fill="#142B50" />
            <text x="22" y="26" fontSize="10.5" fontWeight="800" fill="#FFFFFF">EXHIBIT — GASB GOVERNMENT-WIDE RECONCILIATION (CAN CPAS RIDE)</text>
            <rect x="20" y="50" width="142" height="114" rx="6" fill="#EDF7FD" stroke="#164A83" />
            <text x="91" y="74" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#142B50">Modified Accrual</text>
            <text x="91" y="92" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#164A83">Fund Balances</text>
            <text x="91" y="116" textAnchor="middle" fontSize="15" fontWeight="800" fill="#142B50">$5,400,000</text>
            <text x="91" y="142" textAnchor="middle" fontSize="8.5" fill="#475569">Governmental (GRaSPP)</text>

            <rect x="176" y="50" width="284" height="114" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="188" y="70" fontSize="9.5" fontWeight="800" fill="#142B50">Government-Wide Items Not in Fund Balance:</text>
            <text x="188" y="89" fontSize="9.5" fontWeight="700" fill="#065F46">(+) Capital Assets Net of Accum. Depr.: $8,200,000</text>
            <text x="188" y="106" fontSize="9.5" fontWeight="700" fill="#065F46">(+) Unavailable Tax Deferred Inflow (&gt;60d): $180,000</text>
            <text x="188" y="123" fontSize="9.5" fontWeight="700" fill="#065F46">(+) Internal Service Fund Net Position: $320,000</text>
            <text x="188" y="140" fontSize="9.5" fontWeight="700" fill="#C2410C">(−) General Obligation Bonds &amp; Accr. Int.: $3,900,000</text>
            <text x="188" y="156" fontSize="9.5" fontWeight="800" fill="#142B50">Note: Water Utility Enterprise Fund ($1.5M) stays separate!</text>
          </svg>
        );

      default:
        return null;
    }
  };

  const svg = renderSvg();
  if (!svg) return null;

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-[#D8E5F5] bg-[#F8FBFF] p-3 sm:p-4">
      {svg}
    </div>
  );
}
