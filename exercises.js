// Banco de exercícios com animação de 2 quadros (0,5s por quadro)
// Calibrado para Kettlebell 14kg, 2 Halteres 5kg e Tapete de Yoga (com posturas clássicas de Yoga)

const SVG_ANIMATIONS = {
  // 1. KETTLEBELL SWING (2 quadros: hinge baixo -> extensão alta)
  kb_swing: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="114" cy="48" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M108 56 L82 76 L72 113 M82 76 L98 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M103 61 L92 86" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="89" cy="95" r="8.5" fill="#fb923c"/>
      <path d="M98 94 Q126 92 142 74" stroke="#fb923c" stroke-width="1.8" stroke-dasharray="4 3"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="96" cy="34" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M96 44 L94 78 L84 113 M94 78 L106 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M96 52 L138 56" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="148" cy="56" r="8.5" fill="#fb923c"/>
    </svg>`
  ],

  // 2. GOBLET SQUAT (2 quadros: em pé -> agachado profundo)
  kb_goblet: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="28" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 38 L120 74 L108 113 M120 74 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 45 L108 55 L132 55 Z" stroke="#f1f5f9" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="120" cy="53" r="8" fill="#fb923c"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="48" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 58 L120 84 L96 94 L102 113 M120 84 L144 94 L138 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 63 L108 73 L132 73 Z" stroke="#f1f5f9" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="120" cy="71" r="8" fill="#fb923c"/>
    </svg>`
  ],

  // 3. CLEAN & PRESS (2 quadros: rack no peito -> press acima da cabeça)
  kb_press: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="36" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 46 L120 82 L108 113 M120 82 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 54 L134 62 L130 50" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M120 54 L104 72" stroke="#f1f5f9" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="132" cy="46" r="8" fill="#fb923c"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="36" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 46 L120 82 L108 113 M120 82 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 54 L136 24" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 54 L104 72" stroke="#f1f5f9" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="139" cy="16" r="8" fill="#fb923c"/>
    </svg>`
  ],

  // 4. REMADA UNILATERAL (2 quadros: braço estendido -> puxada no quadril)
  kb_row: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="146" cy="44" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M138 51 L102 72 L88 113 M102 72 L120 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M128 57 L128 88" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="128" cy="97" r="8.5" fill="#fb923c"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="146" cy="44" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M138 51 L102 72 L88 113 M102 72 L120 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M128 57 L116 48 L116 68" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="116" cy="76" r="8.5" fill="#fb923c"/>
    </svg>`
  ],

  // 5. STIFF / RDL (2 quadros: tronco inclinado -> tronco ereto)
  kb_deadlift: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="142" cy="52" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M133 58 L100 74 L92 113 M100 74 L112 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M124 62 L124 94" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="124" cy="103" r="8.5" fill="#fb923c"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="116" cy="32" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 42 L114 76 L104 113 M114 76 L124 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M116 48 L122 76" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="123" cy="84" r="8.5" fill="#fb923c"/>
    </svg>`
  ],

  // 6. KETTLEBELL HALO (2 quadros: KB à direita -> KB atrás/esquerda)
  kb_halo: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="44" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <ellipse cx="120" cy="30" rx="25" ry="7" stroke="#fb923c" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="145" cy="30" r="7.5" fill="#fb923c"/>
      <path d="M120 54 L120 86 L108 113 M120 86 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 60 L138 35" stroke="#f1f5f9" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="44" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <ellipse cx="120" cy="30" rx="25" ry="7" stroke="#fb923c" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="95" cy="30" r="7.5" fill="#fb923c"/>
      <path d="M120 54 L120 86 L108 113 M120 86 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 60 L102 35" stroke="#f1f5f9" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  ],

  // 7. MARCHA SUITCASE (2 quadros: joelho esquerdo sobe -> joelho direito sobe)
  kb_march: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="116" cy="32" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 42 L116 76 L96 86 L96 106 M116 76 L124 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M116 48 L132 76" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="134" cy="84" r="8.5" fill="#fb923c"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="116" cy="32" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 42 L116 76 L108 113 M116 76 L134 86 L134 106" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M116 48 L132 76" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="134" cy="84" r="8.5" fill="#fb923c"/>
    </svg>`
  ],

  // 8. THRUSTER COM HALTERES (2 quadros: agachado rack -> empurrando alto)
  db_press_thruster: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="48" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 58 L120 84 L98 94 L102 113 M120 84 L142 94 L138 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 63 L102 54 M120 63 L138 54" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="93" y="48" width="16" height="6" rx="2" fill="#38bdf8"/>
      <rect x="131" y="48" width="16" height="6" rx="2" fill="#38bdf8"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="34" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 44 L120 80 L108 113 M120 80 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 50 L100 24 M120 50 L140 24" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="91" y="18" width="16" height="6" rx="2" fill="#38bdf8"/>
      <rect x="133" y="18" width="16" height="6" rx="2" fill="#38bdf8"/>
    </svg>`
  ],

  // 9. PRANCHA COM REMADA ALTERNADA (REDESENHADA: corpo em prancha firme + puxada de haltere)
  db_renegade_row: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <!-- Cabeça -->
      <circle cx="62" cy="64" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <!-- Linha do tronco + pernas alinhadas em prancha alta -->
      <path d="M71 68 L132 82 L188 98" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Pé apoiado -->
      <path d="M188 98 L186 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <!-- Braço de apoio no haltere no chão -->
      <path d="M84 71 L82 103" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="73" y="102" width="18" height="6" rx="2" fill="#38bdf8"/>
      <!-- Segundo haltere no chão pronto para puxar -->
      <path d="M94 73 L96 103" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="88" y="102" width="18" height="6" rx="2" fill="#38bdf8" opacity="0.75"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <!-- Cabeça -->
      <circle cx="62" cy="64" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <!-- Tronco e pernas estáveis -->
      <path d="M71 68 L132 82 L188 98" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M188 98 L186 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <!-- Braço de apoio no chão -->
      <path d="M84 71 L82 103" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="73" y="102" width="18" height="6" rx="2" fill="#38bdf8"/>
      <!-- Cotovelo puxando o haltere para cima junto à costela -->
      <path d="M90 72 L106 58 L108 77" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="100" y="76" width="18" height="6" rx="2" fill="#38bdf8"/>
      <path d="M118 92 L118 78" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`
  ],

  // 10. AFUNDO REVERSO (2 quadros: em pé -> passo atrás com joelho dobrado)
  db_lunge: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="116" cy="32" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 42 L116 78 L110 113 M116 78 L122 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M116 50 L106 78 M116 50 L126 78" stroke="#f1f5f9" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="98" y="77" width="14" height="5.5" rx="2" fill="#38bdf8"/>
      <rect x="120" y="77" width="14" height="5.5" rx="2" fill="#38bdf8"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="112" cy="44" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M112 54 L112 82 L86 94 L86 113 M112 82 L138 102 L154 102" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M112 60 L102 84 M112 60 L122 84" stroke="#f1f5f9" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="94" y="83" width="14" height="5.5" rx="2" fill="#38bdf8"/>
      <rect x="116" y="83" width="14" height="5.5" rx="2" fill="#38bdf8"/>
    </svg>`
  ],

  // 11. FLOOR PRESS (2 quadros: cotovelos no tapete -> braços estendidos)
  db_floor_press: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="64" cy="98" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M73 102 L134 102 L156 80 L176 104" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M102 102 L90 102 L90 84" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="81" y="78" width="18" height="6" rx="2" fill="#38bdf8"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="64" cy="98" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M73 102 L134 102 L156 80 L176 104" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M102 102 L102 64" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="92" y="57" width="20" height="6.5" rx="2" fill="#38bdf8"/>
    </svg>`
  ],

  // 12. ELEVAÇÃO LATERAL (2 quadros: braços ao lado -> braços abertos em T)
  db_lateral: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="34" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 44 L120 80 L108 113 M120 80 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M112 52 L104 82 M128 52 L136 82" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="96" y="81" width="13" height="6" rx="2" fill="#38bdf8"/>
      <rect x="131" y="81" width="13" height="6" rx="2" fill="#38bdf8"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="34" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 44 L120 80 L108 113 M120 80 L132 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M84 52 L156 52" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="74" y="48" width="14" height="6.5" rx="2" fill="#38bdf8"/>
      <rect x="152" y="48" width="14" height="6.5" rx="2" fill="#38bdf8"/>
    </svg>`
  ],

  // 13. ISOMETRIA EM AGACHAMENTO (2 quadros: respiração/micro-ajuste postural)
  db_squat_hold: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="116" cy="48" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 58 L108 86 L132 88 L130 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M114 64 L136 66" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="132" y="62" width="16" height="6.5" rx="2" fill="#38bdf8"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="116" cy="50" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 60 L108 88 L132 88 L130 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M114 66 L136 68" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <rect x="132" y="64" width="16" height="6.5" rx="2" fill="#38bdf8"/>
      <path d="M98 44 Q92 50 98 56" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`
  ],

  // 14. PRANCHA ALTA COM TOQUE NO OMBRO (REDESENHADA: prancha limpa + mão tocando ombro)
  mob_plank_tap: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="62" cy="64" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M71 68 L132 82 L188 98" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M188 98 L186 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <!-- Ambos braços apoiados no tapete -->
      <path d="M84 71 L82 108 M92 73 L92 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="62" cy="64" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M71 68 L132 82 L188 98" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M188 98 L186 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <!-- Um braço firme no chão, outro tocando o ombro -->
      <path d="M84 71 L82 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M90 72 L102 82 L84 71" stroke="#a78bfa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  ],

  // 15. YOGA: CACHORRO OLHANDO PARA BAIXO -> PRANCHA (Downward Dog Flow)
  yoga_down_dog: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <!-- V invertido clássico do Downward Dog -->
      <path d="M68 107 L118 46 L172 107" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Cabeça alinhada entre os braços -->
      <circle cx="88" cy="76" r="8" stroke="#a78bfa" stroke-width="2.5"/>
      <!-- Calcanhares/pés no tapete -->
      <path d="M172 107 L180 107" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <!-- Transição para prancha alta alinhada -->
      <circle cx="62" cy="64" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M71 68 L132 82 L188 98" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M84 71 L82 108 M188 98 L186 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  ],

  // 16. YOGA: COBRA / BHUJANGASANA (2 quadros: deitado baixo -> extensão torácica)
  yoga_cobra: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="66" cy="95" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M75 100 L132 103 L188 103" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M88 101 L86 108" stroke="#f1f5f9" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="68" cy="62" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M74 70 Q94 98 134 103 L188 103" stroke="#a78bfa" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M84 82 L84 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  ],

  // 17. YOGA: GATO-VACA (Cat-Cow: coluna arredondada -> coluna estendida)
  yoga_cat_cow: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="72" cy="82" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <!-- Gato: arco alto -->
      <path d="M82 76 Q118 48 152 76" stroke="#a78bfa" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M88 77 L88 107 M148 77 L148 107 L166 107" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="70" cy="66" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <!-- Vaca: barriga desce e peito abre -->
      <path d="M80 72 Q118 92 152 74" stroke="#a78bfa" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M88 75 L88 107 M148 75 L148 107 L166 107" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  ],

  // 18. YOGA: POSTURA DO POMBO / PIGEON POSE (2 quadros: tronco alto -> tronco inclinado à frente)
  yoga_pigeon: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="96" cy="54" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <!-- Tronco ereto + perna da frente dobrada + perna de trás estendida -->
      <path d="M96 63 L98 96 L186 103" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M98 96 L74 103 L96 105" stroke="#a78bfa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M96 72 L86 106" stroke="#f1f5f9" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="62" cy="88" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <!-- Tronco alongando sobre a perna -->
      <path d="M71 91 L104 97 L186 103" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M104 97 L78 104 L98 105" stroke="#a78bfa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M76 92 L50 105" stroke="#f1f5f9" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  ],

  // 19. WORLD'S GREATEST STRETCH (2 quadros: mão no chão -> rotação com braço ao teto)
  mob_worlds_greatest: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="102" cy="66" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M108 73 L176 104 M108 73 L90 88 L94 107" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M110 74 L112 107" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="102" cy="64" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M108 72 L176 104 M108 72 L90 88 L94 107" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M110 72 L112 107 M110 72 L110 34" stroke="#a78bfa" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  ],

  // 20. TRANSIÇÃO 90/90 (2 quadros: joelhos à esquerda -> joelhos à direita)
  mob_90_90: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="120" cy="52" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 61 L120 96 L84 96 L74 107 M120 96 L146 96 L154 107" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 70 L102 86 M120 70 L138 86" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="120" cy="52" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M120 61 L120 96 L94 96 L86 107 M120 96 L156 96 L166 107" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M120 70 L102 86 M120 70 L138 86" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  ],

  // 21. BIRD-DOG / PERDIGUEIRO (2 quadros: quatro apoios -> extensão oposta)
  mob_bird_dog: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="86" cy="70" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M95 72 L148 72" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M100 73 L100 107 M146 73 L146 107 L164 107" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="86" cy="70" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M50 72 L190 72" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>
      <path d="M100 73 L100 107 M146 73 L146 107" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  ]
,// 22. KETTLEBELL TURKISH GET-UP (2 quadros: apoio de cotovelo/mão -> posição de ponte/sustentação com KB alto)
  kb_tgu_step: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="88" cy="84" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M96 88 L138 103 L178 103" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M106 91 L106 108 M142 103 L126 84 L126 52" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="126" cy="43" r="8" fill="#fb923c"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="114" cy="54" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M114 63 L114 94 L94 107 M114 94 L138 86 L138 107" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M114 69 L114 30" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <circle cx="114" cy="21" r="8" fill="#fb923c"/>
    </svg>`
  ],

  // 23. KETTLEBELL FIGURE 8 (2 quadros: passagem entre as pernas à esquerda -> passagem à direita)
  kb_figure_eight: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="46" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M114 54 L94 74 L92 113 M126 54 L146 74 L148 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M104 64 L106 92" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="106" cy="100" r="8" fill="#fb923c"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="120" cy="46" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M114 54 L94 74 L92 113 M126 54 L146 74 L148 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M136 64 L134 92" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="134" cy="100" r="8" fill="#fb923c"/>
    </svg>`
  ],

  // 24. HALTERES: RDL / STIFF + REMADA (2 quadros: dobrar quadril com halteres -> puxar remada no fundo)
  db_rdl_row: [
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="142" cy="52" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M133 58 L100 74 L92 113 M100 74 L112 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M124 62 L124 94" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="115" y="93" width="18" height="6" rx="2" fill="#38bdf8"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#263554" stroke-width="2"/>
      <circle cx="142" cy="52" r="9.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M133 58 L100 74 L92 113 M100 74 L112 113" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M124 62 L112 54 L112 72" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="103" y="71" width="18" height="6" rx="2" fill="#38bdf8"/>
    </svg>`
  ],

  // 25. HALTERES: PRANCHA LATERAL / SIDE PLANK COM ELEVAÇÃO (2 quadros: prancha lateral -> elevação de quadril/braço)
  db_side_plank: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="72" cy="74" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M81 78 L136 90 L186 105" stroke="#f1f5f9" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M96 81 L94 108 M116 86 L96 64" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="88" y="58" width="16" height="6" rx="2" fill="#38bdf8"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="32" y="109" width="176" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="72" cy="62" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M81 66 L136 74 L186 105" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M96 68 L94 108 M116 71 L116 36" stroke="#f1f5f9" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="108" y="30" width="16" height="6" rx="2" fill="#38bdf8"/>
    </svg>`
  ],

  // 26. YOGA: GUERREIRO II / VIRABHADRASANA II (2 quadros: base aberta -> abertura dos braços e olhar)
  yoga_warrior_two: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="116" cy="40" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 49 L116 80 L86 92 L84 108 M116 80 L158 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M116 56 L104 78 M116 56 L128 78" stroke="#f1f5f9" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="116" cy="40" r="8.5" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M116 49 L116 80 L84 94 L84 108 M116 80 L160 108" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M68 56 L166 56" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  ],

  // 27. YOGA: POSTURA DA CRIANÇA / BALASANA -> ALONGAMENTO LATERAL (2 quadros: criança central -> inclinação lateral)
  yoga_child_pose: [
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="88" cy="92" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M96 90 Q124 82 146 106 L168 106" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M80 94 L56 107" stroke="#a78bfa" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
    `<svg viewBox="0 0 240 130" fill="none">
      <rect x="28" y="109" width="184" height="6" rx="3" fill="#a78bfa" opacity="0.45"/>
      <circle cx="86" cy="88" r="8" stroke="#f1f5f9" stroke-width="2.5"/>
      <path d="M94 86 Q124 78 146 106 L168 106" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 88 L50 98" stroke="#a78bfa" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M108 78 Q122 68 136 78" stroke="#a78bfa" stroke-width="1.8" stroke-dasharray="3 3" stroke-linecap="round"/>
    </svg>`
  ]

};

const EXERCISE_POOL = [
  // KETTLEBELL 14KG
  {
    id: "kb-swing",
    name: "Kettlebell Swing Russo",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [15, 20, 25],
    estSeconds: 50,
    restSec: 20,
    difficulty: 3,
    frames: SVG_ANIMATIONS.kb_swing,
    cue: "Dobre o quadril mantendo coluna neutra e projete o KB até a altura do peito."
  },
  {
    id: "kb-goblet-squat",
    name: "Goblet Squat com Pausa",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [10, 12, 15],
    estSeconds: 55,
    restSec: 25,
    difficulty: 3,
    frames: SVG_ANIMATIONS.kb_goblet,
    cue: "Segure o kettlebell junto ao peito, desça profundo e faça 1s de pausa embaixo."
  },
  {
    id: "kb-clean-press",
    name: "Clean & Press Unilateral",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [6, 8],
    perSide: true,
    estSeconds: 65,
    restSec: 25,
    difficulty: 4,
    frames: SVG_ANIMATIONS.kb_press,
    cue: "Traga o KB ao rack sem bater no antebraço e empurre firme acima da cabeça."
  },
  {
    id: "kb-row",
    name: "Remada Curvada Unilateral",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [10, 12],
    perSide: true,
    estSeconds: 55,
    restSec: 20,
    difficulty: 3,
    frames: SVG_ANIMATIONS.kb_row,
    cue: "Tronco inclinado e estável; puxe o cotovelo em direção ao quadril."
  },
  {
    id: "kb-rdl",
    name: "Stiff / RDL com Kettlebell",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [12, 15],
    estSeconds: 50,
    restSec: 20,
    difficulty: 2,
    frames: SVG_ANIMATIONS.kb_deadlift,
    cue: "Joelhos destravados, empurre o quadril para trás sentindo alongar posteriores."
  },
  {
    id: "kb-halo",
    name: "Kettlebell Halo (Base Ajoelhada ou em Pé)",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [6, 8],
    perSide: true,
    estSeconds: 50,
    restSec: 15,
    difficulty: 2,
    frames: SVG_ANIMATIONS.kb_halo,
    cue: "Contorne a cabeça mantendo costelas fechadas e abdômen contraído."
  },
  {
    id: "kb-suitcase-march",
    name: "Marcha Suitcase (Carga Unilateral)",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "time",
    durationOptions: [40, 50],
    estSeconds: 50,
    restSec: 15,
    difficulty: 3,
    frames: SVG_ANIMATIONS.kb_march,
    cue: "Segure o KB de um lado (troque na metade do tempo) sem deixar o tronco tombar."
  },

  // HALTERES 2x5KG
  {
    id: "db-thruster",
    name: "Thruster com Halteres",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "reps",
    repsOptions: [12, 15],
    estSeconds: 50,
    restSec: 20,
    difficulty: 3,
    frames: SVG_ANIMATIONS.db_press_thruster,
    cue: "Agache com halteres nos ombros e aproveite o impulso da subida para desenvolver."
  },
  {
    id: "db-renegade-row",
    name: "Prancha com Remada Alternada",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "reps",
    repsOptions: [10, 12],
    estSeconds: 55,
    restSec: 20,
    difficulty: 4,
    frames: SVG_ANIMATIONS.db_renegade_row,
    cue: "Pés afastados para estabilizar o quadril enquanto puxa um haltere de cada vez."
  },
  {
    id: "db-reverse-lunge",
    name: "Afundo Reverso Alternado",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "reps",
    repsOptions: [12, 16],
    estSeconds: 55,
    restSec: 20,
    difficulty: 3,
    frames: SVG_ANIMATIONS.db_lunge,
    cue: "Passo controlado para trás, joelho de trás quase toca o tapete, tronco ereto."
  },
  {
    id: "db-floor-press",
    name: "Supino no Chão (Floor Press)",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "reps",
    repsOptions: [15, 20],
    estSeconds: 50,
    restSec: 15,
    difficulty: 2,
    frames: SVG_ANIMATIONS.db_floor_press,
    cue: "Deitado no tapete, encoste os tríceps suavemente no chão antes de empurrar."
  },
  {
    id: "db-lateral-complex",
    name: "Elevação Lateral + Frontal",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "reps",
    repsOptions: [10, 12],
    estSeconds: 50,
    restSec: 20,
    difficulty: 3,
    frames: SVG_ANIMATIONS.db_lateral,
    cue: "Controle a descida sem balançar o tronco; ombros longe das orelhas."
  },
  {
    id: "db-farmer-hold",
    name: "Isometria em Agachamento com Halteres",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "time",
    durationOptions: [30, 40],
    estSeconds: 40,
    restSec: 20,
    difficulty: 3,
    frames: SVG_ANIMATIONS.db_squat_hold,
    cue: "Segure a posição paralela do agachamento respirando fundo e mantendo postura."
  },

  // YOGA, MOBILIDADE & CORE NO TAPETE
  {
    id: "yoga-down-dog-flow",
    name: "Yoga: Cachorro Olhando p/ Baixo → Prancha",
    category: "mob",
    categoryLabel: "Yoga • Tapete",
    type: "time",
    durationOptions: [45, 60],
    estSeconds: 50,
    restSec: 10,
    difficulty: 2,
    frames: SVG_ANIMATIONS.yoga_down_dog,
    cue: "Empurre o tapete elevando os ísquios (Adho Mukha) e flua devagar para a prancha."
  },
  {
    id: "yoga-cobra",
    name: "Yoga: Postura da Cobra (Bhujangasana)",
    category: "mob",
    categoryLabel: "Yoga • Tapete",
    type: "time",
    durationOptions: [35, 45],
    estSeconds: 45,
    restSec: 10,
    difficulty: 1,
    frames: SVG_ANIMATIONS.yoga_cobra,
    cue: "Mãos ao lado do peito, abra os ombros para trás e eleve o tronco sem comprimir a lombar."
  },
  {
    id: "yoga-pigeon",
    name: "Yoga: Postura do Pombo (Pigeon Pose)",
    category: "mob",
    categoryLabel: "Yoga • Tapete",
    type: "time",
    durationOptions: [50, 60],
    estSeconds: 55,
    restSec: 10,
    difficulty: 1,
    frames: SVG_ANIMATIONS.yoga_pigeon,
    cue: "Uma perna dobrada à frente e outra estendida atrás; troque de lado na metade do tempo."
  },
  {
    id: "mob-cat-cow-thread",
    name: "Yoga: Gato-Vaca (Cat-Cow Flow)",
    category: "mob",
    categoryLabel: "Yoga • Tapete",
    type: "time",
    durationOptions: [40, 50],
    estSeconds: 45,
    restSec: 10,
    difficulty: 1,
    frames: SVG_ANIMATIONS.yoga_cat_cow,
    cue: "Arredonde a coluna expirando (Gato) e abra o peito inspirando (Vaca)."
  },
  {
    id: "mob-worlds-greatest",
    name: "World's Greatest Stretch + Rotação",
    category: "mob",
    categoryLabel: "Mobilidade • Tapete",
    type: "time",
    durationOptions: [45, 60],
    estSeconds: 55,
    restSec: 10,
    difficulty: 1,
    frames: SVG_ANIMATIONS.mob_worlds_greatest,
    cue: "Avanço baixo com mão apoiada no tapete e rotação torácica ampla (troque na metade)."
  },
  {
    id: "mob-90-90",
    name: "Transição de Quadril 90/90",
    category: "mob",
    categoryLabel: "Mobilidade • Tapete",
    type: "time",
    durationOptions: [45, 60],
    estSeconds: 50,
    restSec: 10,
    difficulty: 1,
    frames: SVG_ANIMATIONS.mob_90_90,
    cue: "Sentado no tapete, alterne os joelhos de um lado para o outro mantendo o peito aberto."
  },
  {
    id: "mob-bird-dog",
    name: "Perdigueiro (Bird-Dog) Lento",
    category: "mob",
    categoryLabel: "Mobilidade & Core",
    type: "reps",
    repsOptions: [10, 12],
    estSeconds: 45,
    restSec: 10,
    difficulty: 2,
    frames: SVG_ANIMATIONS.mob_bird_dog,
    cue: "Estenda braço e perna opostos com pausa de 2s no topo sem girar a lombar."
  },
  {
    id: "mob-plank-shoulder-tap",
    name: "Prancha Alta com Toque no Ombro",
    category: "mob",
    categoryLabel: "Core & Estabilidade",
    type: "time",
    durationOptions: [35, 45],
    estSeconds: 45,
    restSec: 15,
    difficulty: 2,
    frames: SVG_ANIMATIONS.mob_plank_tap,
    cue: "Corpo alinhado da cabeça aos calcanhares; toque o ombro oposto sem girar o quadril."
  }
  ,
  {
    id: "kb-figure-eight",
    name: "Kettlebell Figure 8 (Oito entre Pernas)",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [12, 16, 20],
    estSeconds: 50,
    restSec: 15,
    difficulty: 3,
    frames: SVG_ANIMATIONS.kb_figure_eight,
    cue: "Base ampla e agachada; passe o KB por dentro e por fora das pernas alternando as mãos."
  },
  {
    id: "kb-tgu-half",
    name: "Turkish Get-Up Parcial (Ponte & Apoio)",
    category: "kb",
    categoryLabel: "Kettlebell 14kg",
    type: "reps",
    repsOptions: [4, 6],
    perSide: true,
    estSeconds: 65,
    restSec: 20,
    difficulty: 4,
    frames: SVG_ANIMATIONS.kb_tgu_step,
    cue: "Mantenha o olhar no kettlebell no alto, suba ao apoio de mão e eleve o quadril com controle."
  },
  {
    id: "db-rdl-row",
    name: "RDL + Remada com Halteres",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "reps",
    repsOptions: [10, 12],
    estSeconds: 55,
    restSec: 20,
    difficulty: 3,
    frames: SVG_ANIMATIONS.db_rdl_row,
    cue: "Incline o tronco em stiff, faça 1 remada puxando os cotovelos atrás e retorne em pé."
  },
  {
    id: "db-side-plank-reach",
    name: "Prancha Lateral com Haltere",
    category: "db",
    categoryLabel: "Halteres 2×5kg",
    type: "time",
    durationOptions: [30, 40],
    estSeconds: 45,
    restSec: 15,
    difficulty: 3,
    frames: SVG_ANIMATIONS.db_side_plank,
    cue: "Alinhe ombro, quadril e pés; troque de lado na metade do tempo mantendo o tronco firme."
  },
  {
    id: "yoga-warrior-two",
    name: "Yoga: Guerreiro II (Virabhadrasana II)",
    category: "mob",
    categoryLabel: "Yoga • Tapete",
    type: "time",
    durationOptions: [40, 50],
    estSeconds: 50,
    restSec: 10,
    difficulty: 2,
    frames: SVG_ANIMATIONS.yoga_warrior_two,
    cue: "Joelho da frente apontando para fora, ombros relaxados e braços na linha dos ombros (troque na metade)."
  },
  {
    id: "yoga-child-side-stretch",
    name: "Yoga: Postura da Criança + Alongamento Lateral",
    category: "mob",
    categoryLabel: "Yoga • Tapete",
    type: "time",
    durationOptions: [40, 50],
    estSeconds: 45,
    restSec: 10,
    difficulty: 1,
    frames: SVG_ANIMATIONS.yoga_child_pose,
    cue: "Quadril nos calcanhares, respire profundo e caminhe com as mãos para as laterais abrindo as costelas."
  }

];
