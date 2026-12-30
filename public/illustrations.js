// Ilustraciones SVG vectoriales ligeras (100% offline) para cada ejercicio PPL
const EXERCISE_SVGS = {
  // PUSH 1: Press inclinado con mancuernas
  push_1: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="16" y1="62" x2="54" y2="38" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <line x1="22" y1="60" x2="22" y2="70" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <line x1="48" y1="43" x2="48" y2="70" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <circle cx="54" cy="30" r="5" fill="#e2e8f0"/>
      <line x1="50" y1="36" x2="32" y2="50" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="32" y1="50" x2="22" y2="62" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="44" y1="40" x2="44" y2="20" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="37" y="15" width="14" height="5" rx="2" fill="#f59e0b"/>
      <path d="M30 24 L30 14 M27 17 L30 14 L33 17" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PUSH 2: Press de pecho en máquina
  push_2: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="24" width="6" height="34" rx="2" fill="#475569"/>
      <line x1="18" y1="58" x2="38" y2="58" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <circle cx="29" cy="24" r="5" fill="#e2e8f0"/>
      <line x1="29" y1="30" x2="29" y2="52" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="29" y1="52" x2="42" y2="52" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="42" y1="52" x2="44" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="31" y1="36" x2="54" y2="36" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="56" y1="26" x2="56" y2="46" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <path d="M59 36 L69 36 M66 33 L69 36 L66 39" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PUSH 3: Press militar sentado con mancuernas
  push_3: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="37" y="34" width="6" height="32" rx="2" fill="#475569"/>
      <circle cx="40" cy="26" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="32" x2="40" y2="56" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
      <path d="M26 36 L34 36 L46 36 L54 36" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/>
      <line x1="26" y1="36" x2="24" y2="18" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="54" y1="36" x2="56" y2="18" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="18" y="13" width="12" height="5" rx="2" fill="#f59e0b"/>
      <rect x="50" y="13" width="12" height="5" rx="2" fill="#f59e0b"/>
      <path d="M40 16 L40 8 M37 11 L40 8 L43 11" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PUSH 4: Elevaciones laterales con mancuernas
  push_4: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="18" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="24" x2="40" y2="48" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="34" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="46" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="29" x2="16" y2="29" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="29" x2="64" y2="29" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <rect x="10" y="25" width="7" height="8" rx="2" fill="#f59e0b"/>
      <rect x="63" y="25" width="7" height="8" rx="2" fill="#f59e0b"/>
      <path d="M18 42 Q14 36 16 33" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M62 42 Q66 36 64 33" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PUSH 5: Extensión de tríceps en polea con cuerda
  push_5: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="56" y1="10" x2="56" y2="44" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2"/>
      <rect x="50" y="8" width="12" height="5" rx="2" fill="#475569"/>
      <circle cx="32" cy="20" r="5" fill="#e2e8f0"/>
      <line x1="32" y1="26" x2="32" y2="50" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="32" y1="50" x2="28" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="32" y1="50" x2="38" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="30" x2="38" y2="42" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <line x1="38" y1="42" x2="54" y2="46" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="56" cy="46" r="3.5" fill="#f59e0b"/>
      <path d="M64 40 L64 54 M61 51 L64 54 L67 51" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PUSH 6: Plancha abdominal
  push_6: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="60" x2="70" y2="60" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
      <circle cx="20" cy="40" r="5" fill="#e2e8f0"/>
      <line x1="25" y1="44" x2="54" y2="46" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="54" y1="46" x2="66" y2="58" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="26" y1="45" x2="24" y2="58" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="24" y1="58" x2="15" y2="58" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <text x="40" y="34" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="800" font-family="sans-serif">CORE</text>
    </svg>`,

  // PULL 1: Jalón al pecho
  pull_1: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="6" x2="40" y2="18" stroke="#64748b" stroke-width="2"/>
      <line x1="16" y1="18" x2="64" y2="18" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="40" cy="34" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="40" x2="40" y2="64" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
      <line x1="40" y1="42" x2="24" y2="30" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="24" y1="30" x2="22" y2="19" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="40" y1="42" x2="56" y2="30" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="56" y1="30" x2="58" y2="19" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M12 24 L12 36 M9 33 L12 36 L15 33" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M68 24 L68 36 M65 33 L68 36 L71 33" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PULL 2: Remo en máquina con apoyo en pecho
  pull_2: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="46" y1="26" x2="42" y2="56" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="42" cy="24" r="5" fill="#e2e8f0"/>
      <line x1="39" y1="30" x2="34" y2="52" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="34" y1="52" x2="48" y2="66" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="38" y1="36" x2="22" y2="40" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="22" y1="40" x2="56" y2="38" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 28 L16 28 M19 25 L16 28 L19 31" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PULL 3: Remo en polea baja (Gironda)
  pull_3: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="62" x2="68" y2="62" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
      <circle cx="26" cy="26" r="5" fill="#e2e8f0"/>
      <line x1="26" y1="32" x2="26" y2="56" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="26" y1="56" x2="54" y2="56" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="26" y1="40" x2="44" y2="44" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="46" y1="44" x2="66" y2="46" stroke="#f59e0b" stroke-width="2.5"/>
      <rect x="64" y="40" width="6" height="14" rx="2" fill="#475569"/>
      <path d="M44 34 L32 34 M35 31 L32 34 L35 37" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PULL 4: Facepull en polea alta
  pull_4: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="62" y="16" width="6" height="14" rx="2" fill="#475569"/>
      <line x1="40" y1="24" x2="62" y2="23" stroke="#f59e0b" stroke-width="2.5"/>
      <circle cx="28" cy="24" r="5" fill="#e2e8f0"/>
      <line x1="28" y1="30" x2="28" y2="54" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="28" y1="54" x2="22" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="28" y1="54" x2="34" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="30" y1="32" x2="40" y2="24" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <path d="M48 16 L36 16 M39 13 L36 16 L39 19" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PULL 5: Curl de bíceps con mancuernas
  pull_5: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="34" cy="18" r="5" fill="#e2e8f0"/>
      <line x1="34" y1="24" x2="34" y2="50" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="34" y1="50" x2="30" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="50" x2="40" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="29" x2="38" y2="44" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="38" y1="44" x2="52" y2="32" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="49" y="25" width="10" height="6" rx="2" fill="#f59e0b"/>
      <path d="M56 44 Q60 36 55 32" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // PULL 6: Curl martillo con mancuernas
  pull_6: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="34" cy="18" r="5" fill="#e2e8f0"/>
      <line x1="34" y1="24" x2="34" y2="50" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="34" y1="50" x2="30" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="50" x2="40" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="29" x2="38" y2="44" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="38" y1="44" x2="52" y2="34" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="51" y="26" width="6" height="12" rx="2" fill="#f59e0b"/>
      <path d="M62 42 L62 30 M59 33 L62 30 L65 33" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // LEGS 1: Prensa de piernas 45°
  legs_1: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="14" y1="46" x2="30" y2="62" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="18" cy="38" r="5" fill="#e2e8f0"/>
      <line x1="21" y1="44" x2="34" y2="56" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="34" y1="56" x2="44" y2="42" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="44" y1="42" x2="58" y2="28" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="54" y1="18" x2="66" y2="34" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <path d="M52 16 L62 10 M58 9 L62 10 L61 14" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // LEGS 2: Peso muerto rumano con mancuernas
  legs_2: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="56" cy="28" r="5" fill="#e2e8f0"/>
      <line x1="51" y1="32" x2="30" y2="38" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="30" y1="38" x2="34" y2="68" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="46" y1="35" x2="46" y2="56" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="40" y="56" width="12" height="6" rx="2" fill="#f59e0b"/>
      <path d="M22 44 L22 32 M19 35 L22 32 L25 35" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // LEGS 3: Curl femoral sentado/tumbado
  legs_3: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="16" y1="46" x2="48" y2="46" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="22" r="5" fill="#e2e8f0"/>
      <line x1="24" y1="28" x2="24" y2="44" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="24" y1="44" x2="46" y2="44" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="46" y1="44" x2="42" y2="64" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="48" cy="60" r="4" fill="#f59e0b"/>
      <path d="M56 54 Q52 64 46 66" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // LEGS 4: Extensión de cuádriceps en máquina
  legs_4: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="18" y1="46" x2="44" y2="46" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="22" r="5" fill="#e2e8f0"/>
      <line x1="24" y1="28" x2="24" y2="44" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="24" y1="44" x2="46" y2="44" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="46" y1="44" x2="64" y2="40" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="62" cy="44" r="4" fill="#f59e0b"/>
      <path d="M56 58 Q64 52 66 44" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // LEGS 5: Elevación de gemelos
  legs_5: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="64" width="28" height="8" rx="2" fill="#475569"/>
      <circle cx="40" cy="14" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="20" x2="40" y2="42" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="42" x2="36" y2="60" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="40" y1="42" x2="44" y2="60" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="36" y1="60" x2="48" y2="64" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M58 58 L58 44 M55 47 L58 44 L61 47" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // LEGS 6: Abducción de cadera (glúteo medio)
  legs_6: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="18" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="24" x2="40" y2="44" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="44" x2="24" y2="66" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="40" y1="44" x2="56" y2="66" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="28" y1="58" x2="52" y2="58" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 2"/>
      <path d="M22 50 L12 50 M15 47 L12 50 L15 53" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M58 50 L68 50 M65 47 L68 50 L65 53" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Press de banca plano (barra o mancuernas)
  bench_flat: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="56" x2="64" y2="56" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <line x1="20" y1="56" x2="20" y2="68" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <line x1="56" y1="56" x2="56" y2="68" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <circle cx="22" cy="48" r="5" fill="#e2e8f0"/>
      <line x1="28" y1="50" x2="54" y2="50" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="54" y1="50" x2="64" y2="66" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="38" y1="48" x2="38" y2="24" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="24" y1="22" x2="52" y2="22" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M38 18 L38 10 M35 13 L38 10 L41 13" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Aperturas / Peck Deck / Cruces en polea
  peck_deck: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="37" y="28" width="6" height="36" rx="2" fill="#475569"/>
      <circle cx="40" cy="20" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="26" x2="40" y2="54" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 34 Q22 34 18 46" stroke="#e2e8f0" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M40 34 Q58 34 62 46" stroke="#e2e8f0" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <rect x="14" y="42" width="5" height="14" rx="2" fill="#f59e0b"/>
      <rect x="61" y="42" width="5" height="14" rx="2" fill="#f59e0b"/>
      <path d="M22 54 Q30 58 36 54" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M58 54 Q50 58 44 54" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Flexiones (suelo o inclinadas)
  pushups: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="64" x2="70" y2="64" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
      <circle cx="20" cy="30" r="5" fill="#e2e8f0"/>
      <line x1="24" y1="36" x2="54" y2="50" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="54" y1="50" x2="66" y2="62" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="28" y1="38" x2="26" y2="62" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M42 28 L42 18 M39 21 L42 18 L45 21" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Fondos en máquina / paralelas
  dips: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="42" x2="20" y2="70" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <line x1="60" y1="42" x2="60" y2="70" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <line x1="16" y1="42" x2="28" y2="42" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <line x1="52" y1="42" x2="64" y2="42" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="40" cy="18" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="24" x2="40" y2="48" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="36" y2="64" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="44" y2="64" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="28" x2="24" y2="42" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="44" y1="28" x2="56" y2="42" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M40 12 L40 6 M37 9 L40 6 L43 9" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Press francés / Extensión de tríceps sobre cabeza
  triceps_overhead: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="14" y1="58" x2="64" y2="58" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="50" r="5" fill="#e2e8f0"/>
      <line x1="30" y1="52" x2="56" y2="52" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="36" y1="50" x2="34" y2="30" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="30" x2="20" y2="26" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="14" y="21" width="10" height="6" rx="2" fill="#f59e0b"/>
      <path d="M22 16 Q32 14 38 22" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Dominadas / Dominadas asistidas
  pullups: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="14" x2="68" y2="14" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="40" cy="28" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="34" x2="40" y2="56" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
      <line x1="40" y1="56" x2="36" y2="72" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="56" x2="44" y2="72" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="36" y1="36" x2="24" y2="15" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="44" y1="36" x2="56" y2="15" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M12 38 L12 24 M9 27 L12 24 L15 27" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Remo con mancuerna a una mano en banco
  row_db: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="14" y1="54" x2="56" y2="54" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="30" r="5" fill="#e2e8f0"/>
      <line x1="29" y1="34" x2="54" y2="38" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="52" y1="40" x2="50" y2="54" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="56" y1="40" x2="64" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="30" y1="36" x2="24" y2="54" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="38" y1="36" x2="38" y2="60" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="32" y="60" width="12" height="5" rx="2" fill="#f59e0b"/>
      <path d="M48 60 L48 46 M45 49 L48 46 L51 49" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Remo con barra / Barra T
  row_bar: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="56" cy="24" r="5" fill="#e2e8f0"/>
      <line x1="51" y1="28" x2="28" y2="42" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="28" y1="42" x2="34" y2="68" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="46" y1="33" x2="46" y2="54" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="34" y1="54" x2="58" y2="54" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M62 52 L62 38 M59 41 L62 38 L65 41" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Pullover en polea alta
  pullover: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="58" y="10" width="10" height="5" rx="2" fill="#475569"/>
      <line x1="63" y1="15" x2="50" y2="42" stroke="#f59e0b" stroke-width="2.5"/>
      <circle cx="24" cy="26" r="5" fill="#e2e8f0"/>
      <line x1="26" y1="32" x2="32" y2="52" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="32" y1="52" x2="28" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="28" y1="34" x2="50" y2="42" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M56 30 Q52 46 42 54" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Pájaros / Peck Deck inverso (deltoides posterior)
  reverse_fly: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="20" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="26" x2="40" y2="52" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="40" y1="32" x2="16" y2="38" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="32" x2="64" y2="38" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <circle cx="14" cy="39" r="3.5" fill="#f59e0b"/>
      <circle cx="66" cy="39" r="3.5" fill="#f59e0b"/>
      <path d="M26 24 L14 28 M17 24 L14 28 L18 30" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M54 24 L66 28 M63 24 L66 28 L62 30" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Elevaciones laterales en polea baja
  lat_cable: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="58" width="8" height="12" rx="2" fill="#475569"/>
      <line x1="18" y1="64" x2="62" y2="32" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 2"/>
      <circle cx="40" cy="18" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="24" x2="40" y2="48" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="35" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="45" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="30" x2="62" y2="30" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <circle cx="64" cy="30" r="3.5" fill="#f59e0b"/>
      <path d="M64 42 L64 35" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  // Curl en barra Z / Predicador
  curl_bar: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="16" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="22" x2="40" y2="48" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="34" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="40" y1="48" x2="46" y2="70" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="28" x2="30" y2="42" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <line x1="46" y1="28" x2="50" y2="42" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <line x1="20" y1="40" x2="60" y2="40" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M16 48 L16 34 M13 37 L16 34 L19 37" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Sentadilla (Goblet / Hack / Barra)
  squat: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="20" r="5" fill="#e2e8f0"/>
      <line x1="38" y1="26" x2="34" y2="46" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="34" y1="46" x2="52" y2="50" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="52" y1="50" x2="46" y2="68" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="44" y="28" width="9" height="10" rx="2" fill="#f59e0b"/>
      <line x1="38" y1="30" x2="46" y2="34" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M20 34 L20 50 M17 47 L20 50 L23 47" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Zancada atrás / Búlgara / Subida a cajón
  lunge: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="16" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="22" x2="40" y2="44" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="40" y1="44" x2="56" y2="48" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="56" y1="48" x2="56" y2="68" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="40" y1="44" x2="28" y2="60" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="28" y1="60" x2="18" y2="66" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <rect x="35" y="34" width="10" height="5" rx="2" fill="#f59e0b"/>
      <path d="M64 30 L64 46 M61 43 L64 46 L67 43" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Hip Thrust / Puente de glúteo
  hip_thrust: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="42" width="14" height="22" rx="2" fill="#475569"/>
      <circle cx="20" cy="34" r="5" fill="#e2e8f0"/>
      <line x1="24" y1="40" x2="46" y2="40" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
      <line x1="46" y1="40" x2="60" y2="44" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <line x1="60" y1="44" x2="60" y2="66" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="44" cy="36" r="5" fill="#f59e0b"/>
      <path d="M44 28 L44 16 M41 19 L44 16 L47 19" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Gemelos sentado en máquina
  calf_seated: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="16" y1="48" x2="44" y2="48" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="22" r="5" fill="#e2e8f0"/>
      <line x1="24" y1="28" x2="24" y2="46" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="24" y1="46" x2="48" y2="46" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="48" y1="46" x2="48" y2="66" stroke="#22c55e" stroke-width="5" stroke-linecap="round"/>
      <rect x="40" y="38" width="16" height="5" rx="2" fill="#f59e0b"/>
      <path d="M60 62 L60 48 M57 51 L60 48 L63 51" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Dead bug / Crunch / Core suelo
  dead_bug: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="62" x2="70" y2="62" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
      <circle cx="20" cy="54" r="5" fill="#e2e8f0"/>
      <line x1="25" y1="56" x2="48" y2="56" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="30" y1="54" x2="24" y2="32" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="48" y1="56" x2="54" y2="38" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="54" y1="38" x2="66" y2="38" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
      <text x="44" y="24" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="800" font-family="sans-serif">CORE</text>
    </svg>`,

  // Pallof Press (antirotación en polea)
  pallof: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="30" width="6" height="14" rx="2" fill="#475569"/>
      <line x1="16" y1="37" x2="46" y2="37" stroke="#f59e0b" stroke-width="2.5"/>
      <circle cx="44" cy="18" r="5" fill="#e2e8f0"/>
      <line x1="44" y1="24" x2="44" y2="48" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="44" y1="48" x2="38" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="44" y1="48" x2="50" y2="68" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="44" y1="34" x2="62" y2="37" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M54 28 L66 28 M63 25 L66 28 L63 31" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Plancha lateral
  side_plank: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="62" x2="70" y2="62" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
      <circle cx="22" cy="34" r="5" fill="#e2e8f0"/>
      <line x1="26" y1="38" x2="56" y2="54" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="56" y1="54" x2="66" y2="60" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="28" y1="40" x2="26" y2="60" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="50" y1="50" x2="64" y2="38" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M62 32 L62 22 M59 25 L62 22 L65 25" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Extensión lumbar 45° / Bird-Dog (Espalda baja + glúteo)
  back_ext: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="18" y1="66" x2="48" y2="44" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="50" x2="40" y2="68" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="20" y1="64" x2="42" y2="48" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="42" y1="48" x2="62" y2="28" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="66" cy="22" r="5" fill="#e2e8f0"/>
      <line x1="52" y1="38" x2="56" y2="48" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M56 16 Q64 12 70 18" stroke="#f59e0b" stroke-width="2" fill="none" stroke-linecap="round"/>
      <text x="26" y="26" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="800" font-family="sans-serif">LUMBAR</text>
    </svg>`,

  // Paseo del granjero / Curl de muñeca (Antebrazos + agarre)
  forearm_carry: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="15" r="5" fill="#e2e8f0"/>
      <line x1="40" y1="21" x2="40" y2="46" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="40" y1="46" x2="33" y2="68" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="40" y1="46" x2="48" y2="68" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="34" y1="26" x2="24" y2="48" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="46" y1="26" x2="56" y2="48" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="16" y="48" width="14" height="6" rx="2.5" fill="#f59e0b"/>
      <rect x="50" y="48" width="14" height="6" rx="2.5" fill="#f59e0b"/>
      <path d="M12 36 L12 24 M9 27 L12 24 L15 27" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M68 36 L68 24 M65 27 L68 24 L71 27" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  // Curl de muñeca en banco (Antebrazo flexores)
  wrist_curl: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="54" x2="54" y2="54" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <line x1="18" y1="54" x2="18" y2="70" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <line x1="48" y1="54" x2="48" y2="70" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <line x1="18" y1="48" x2="48" y2="48" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
      <line x1="48" y1="48" x2="60" y2="42" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="62" cy="40" r="6" fill="#f59e0b"/>
      <path d="M56 28 Q64 26 67 33" stroke="#22c55e" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M65 30 L67 34 L63 34" stroke="#22c55e" stroke-width="2" fill="none" stroke-linecap="round"/>
      <text x="34" y="30" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="800" font-family="sans-serif">MUÑECA</text>
    </svg>`,

  // Bicicleta estática Zona 2 (Cardio aeróbico sin impacto)
  bike_z2: `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="68" x2="68" y2="68" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24" cy="54" r="11" fill="none" stroke="#475569" stroke-width="3.5"/>
      <circle cx="56" cy="54" r="11" fill="none" stroke="#22c55e" stroke-width="3.5"/>
      <circle cx="56" cy="54" r="3" fill="#f59e0b"/>
      <path d="M24 54 L40 54 L52 34 L30 34 Z" stroke="#94a3b8" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <line x1="28" y1="34" x2="22" y2="26" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="17" y1="26" x2="27" y2="26" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <line x1="52" y1="34" x2="57" y2="22" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="53" y1="22" x2="64" y2="22" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
      <text x="40" y="16" text-anchor="middle" fill="#22c55e" font-size="9.5" font-weight="800" font-family="sans-serif">ZONA 2 · 20m</text>
    </svg>`
};

// Catálogo inteligente de dibujos y consejos específicos para cualquier alternativa o ejercicio personalizado
const EXERCISE_META_RULES = [
  // PECHO
  { match: /inclinado.*(multipower|máquina|maquina)/i, svgKey: 'push_1', tip: 'Banco a 30° dentro del raíl. Baja la barra hasta la parte alta del pecho con codos a 45° y empuja sin despegar la espalda.' },
  { match: /inclinado/i, svgKey: 'push_1', tip: 'Banco a 30°. Escápulas juntas y codos a 45°; baja controlado hasta estirar el pectoral superior.' },
  { match: /press.*banca|banca.*(barra|plano)/i, svgKey: 'bench_flat', tip: 'Pies firmes en el suelo, escápulas retraídas y ligero arco dorsal. Baja a la línea del pecho y empuja con explosividad.' },
  { match: /press.*pecho.*m[aá]quina|press en m[aá]quina/i, svgKey: 'push_2', tip: 'Ajusta el asiento para que los agarres queden a la altura media del pecho. Empuja fuerte y aguanta 2 segundos al volver.' },
  { match: /peck deck inverso|p[aá]jaros/i, svgKey: 'reverse_fly', tip: 'Pecho pegado al respaldo, codos ligeramente flexionados y abre hacia atrás pensando en juntar los omóplatos.' },
  { match: /aperturas|peck deck|cruces en polea/i, svgKey: 'peck_deck', tip: 'Mantén una ligera flexión fija en los codos como si abrazaras un árbol. Aprieta el pectoral 1 segundo al cerrar.' },
  { match: /flexiones/i, svgKey: 'pushups', tip: 'Cuerpo en línea recta con glúteo y abdomen apretados. Baja el pecho controlado hasta casi tocar la barra o el suelo.' },

  // HOMBRO
  { match: /arnold/i, svgKey: 'push_3', tip: 'Empieza con las palmas mirando hacia ti y rota suavemente al subir por encima de la cabeza sin arquear la lumbar.' },
  { match: /press.*hombro|militar/i, svgKey: 'push_3', tip: 'Abdomen firme y glúteo pegado al respaldo. Empuja vertical sin encoger los hombros hacia las orejas.' },
  { match: /laterales.*polea/i, svgKey: 'lat_cable', tip: 'Polea a la altura de la muñeca. Sube el brazo hacia un lado hasta la altura del hombro con tensión constante en todo el recorrido.' },
  { match: /laterales/i, svgKey: 'push_4', tip: 'Sube con los codos liderando el movimiento hasta la altura del hombro. Evita balancear el torso.' },
  { match: /encogimientos/i, svgKey: 'pull_6', tip: 'Sube los hombros recto hacia las orejas (sin rotarlos), aguanta 1 segundo arriba y baja estirando el trapecio.' },

  // TRÍCEPS
  { match: /fondos/i, svgKey: 'dips', tip: 'Hombros abajo y codos pegados al cuerpo (más vertical = más tríceps; ligeramente inclinado = más pecho). Baja controlado.' },
  { match: /franc[eé]s|sobre cabeza/i, svgKey: 'triceps_overhead', tip: 'Deja los codos fijos apuntando al techo y baja el peso detrás de la frente o la cabeza. Extiende sin abrir los codos.' },
  { match: /barra v/i, svgKey: 'push_5', tip: 'Codos pegados a las costillas durante toda la serie. Empuja la barra V hasta bloquear abajo y controla la subida.' },
  { match: /patada.*tr[ií]ceps/i, svgKey: 'push_5', tip: 'Torso inclinado y codo fijo pegado al costado. Extiende el antebrazo atrás apretando el tríceps 1 segundo.' },
  { match: /tr[ií]ceps|cuerda/i, svgKey: 'push_5', tip: 'Codos fijos al costado; al extender abajo separa ligeramente las manos para maximizar la contracción.' },

  // ESPALDA
  { match: /dominadas/i, svgKey: 'pullups', tip: 'Inicia el tirón bajando los hombros y llevando el pecho hacia la barra. Baja hasta estirar los brazos casi por completo.' },
  { match: /jal[oó]n.*supino/i, svgKey: 'pull_1', tip: 'Agarre con palmas hacia ti al ancho de los hombros. Tira de los codos hacia las caderas sacando pecho.' },
  { match: /jal[oó]n/i, svgKey: 'pull_1', tip: 'Tira con los codos hacia abajo y atrás sin balancearte. Aguanta 1 segundo en la parte baja.' },
  { match: /pullover/i, svgKey: 'pullover', tip: 'Brazos casi estirados, torso ligeramente inclinado. Lleva la cuerda hacia los muslos sintiendo el dorsal y controla el regreso.' },
  { match: /mancuerna.*una mano|remo unilateral|remo mancuerna/i, svgKey: 'row_db', tip: 'Espalda plana y estable. Lleva la mancuerna hacia tu cadera (no hacia el hombro) para activar bien el dorsal.' },
  { match: /remo.*barra t|remo con barra/i, svgKey: 'row_bar', tip: 'Torso firme a 45° y core bloqueado. Tira hacia el ombligo juntando escápulas sin dar tirones con la lumbar.' },
  { match: /gironda|polea baja/i, svgKey: 'pull_3', tip: 'Espalda recta sin balancearte hacia atrás. Lleva el agarre al abdomen bajo y suelta dejando estirar la espalda.' },
  { match: /remo/i, svgKey: 'pull_2', tip: 'Pecho firme contra el apoyo y hombros abajo. Tira con los codos hacia atrás apretando la espalda media.' },
  { match: /facepull/i, svgKey: 'pull_4', tip: 'Tira de la cuerda hacia la frente separando las manos y rotando los pulgares hacia atrás. Excelente para salud de hombros.' },

  // BÍCEPS
  { match: /barra z|predicador/i, svgKey: 'curl_bar', tip: 'Muñecas neutras y codos fijos a los lados. Sube sin balancear la espalda y baja en 2-3 segundos.' },
  { match: /martillo/i, svgKey: 'pull_6', tip: 'Agarre neutro (pulgares arriba) para trabajar braquial y antebrazo. Codos pegados al cuerpo sin impulso.' },
  { match: /concentrado/i, svgKey: 'pull_5', tip: 'Apoya el tríceps en la cara interna del muslo para eliminar cualquier trampa. Sube apretando 1 segundo arriba.' },
  { match: /curl.*(polea|cuerda)/i, svgKey: 'pull_5', tip: 'La polea mantiene tensión constante incluso abajo. Codos fijos y bajada controlada sin soltar el peso.' },
  { match: /curl/i, svgKey: 'pull_5', tip: 'Codos pegados al tronco, sube girando ligeramente la palma hacia arriba y controla la bajada.' },

  // PIERNA Y GLÚTEO
  { match: /hip thrust|puente.*gl[uú]teo/i, svgKey: 'hip_thrust', tip: 'Espinillas verticales arriba, barbilla recogida y mirada al frente. Aprieta el glúteo 1-2 segundos arriba sin hiperextender la lumbar.' },
  { match: /sentadilla|goblet|hack/i, svgKey: 'squat', tip: 'Pecho alto, pies firmes y rodillas alineadas con las puntas. Baja controlado hasta paralelo y sube empujando con toda la planta.' },
  { match: /zancada|b[uú]lgara|caj[oó]n/i, svgKey: 'lunge', tip: 'Paso estable y torso ligeramente inclinado hacia delante. Empuja con el talón de la pierna delantera sin que la rodilla se meta hacia dentro.' },
  { match: /prensa/i, svgKey: 'legs_1', tip: 'Pies a anchura de hombros, baja controlado sin que se levante el glúteo del respaldo y no bloquees del todo las rodillas arriba.' },
  { match: /rumano|peso muerto|buenos d[ií]as/i, svgKey: 'legs_2', tip: 'Bisagra de cadera: empuja el glúteo hacia atrás con rodillas semibloqueadas y espalda neutra. Baja hasta notar tensión en isquios.' },
  { match: /femoral/i, svgKey: 'legs_3', tip: 'Cadera bien pegada al banco/asiento. Flexiona con potencia y aguanta 2 segundos en el retorno para proteger isquios.' },
  { match: /cu[aá]driceps|extensi[oó]n/i, svgKey: 'legs_4', tip: 'Alinea la rodilla con el eje de la máquina. Sube controlado, aprieta 1 segundo arriba y baja sin golpear las placas.' },
  { match: /gemelos sentado/i, svgKey: 'calf_seated', tip: 'Trabaja el sóleo (clave para correr). Haz 1 segundo de pausa abajo estirando el talón y sube al máximo.' },
  { match: /gemelos|talones/i, svgKey: 'legs_5', tip: 'Recorrido completo: baja el talón estirando bien el gemelo, pausa 1 segundo abajo y sube explosivo.' },
  { match: /monster walk|abducci[oó]n|banda/i, svgKey: 'legs_6', tip: 'Rodillas ligeramente flexionadas y pasos laterales cortos manteniendo tensión constante en el glúteo medio.' },

  // ESPALDA BAJA / LUMBAR, ANTEBRAZO Y CARDIO ZONA 2
  { match: /bici|el[ií]ptica|caminata inclinada|zona 2/i, svgKey: 'bike_z2', tip: 'Siempre DESPUÉS de las pesas. Mantén pulso cómodo en Zona 2 (130-148 ppm), cadencia ágil (75-85 rpm) y poder hablar en frases cortas.' },
  { match: /dead hang|colgarse/i, svgKey: 'pullups', tip: 'Cuélgate de la barra con agarre firme, hombros relajados y respira hondo: dispara el agarre del antebrazo y descomprime la columna lumbar.' },
  { match: /curl de mu[ñn]eca|mu[ñn]eca/i, svgKey: 'wrist_curl', tip: 'Apoya los antebrazos en el banco (o sujeta mancuernas detrás de la espalda), baja controlado hasta los dedos y flexiona la muñeca aguantando 1 seg arriba.' },
  { match: /extensi[oó]n lumbar|hiperextensi[oó]n|bird-?dog|superman/i, svgKey: 'back_ext', tip: 'Sube apretando glúteos y abdomen, y frena al quedar en línea recta. NUNCA hiperextiendas atrás: fuerza segura para tu espalda baja.' },
  { match: /granjero|farmer|curl inverso|antebrazo/i, svgKey: 'forearm_carry', tip: 'Agarre firme, hombros atrás y abdomen activado. Controla el movimiento sin encoger el cuello para fortalecer antebrazos y estabilidad lumbar.' },
  { match: /patada.*gl[uú]teo/i, svgKey: 'hip_thrust', tip: 'Cadera estable y espalda recta sin arquear la lumbar. Empuja hacia atrás apretando el glúteo 1 segundo.' },

  // CORE
  { match: /pallof/i, svgKey: 'pallof', tip: 'Colócate de lado a la polea, empuja el agarre recto al frente y resiste la rotación 2 segundos apretando abdomen y glúteos.' },
  { match: /plancha lateral/i, svgKey: 'side_plank', tip: 'Codo justo debajo del hombro y cuerpo totalmente alineado. Mantén la cadera alta para activar oblicuos y glúteo medio.' },
  { match: /dead bug|crunch|elevaci[oó]n de piernas/i, svgKey: 'dead_bug', tip: 'Mantén la zona lumbar pegada al suelo o al respaldo en todo momento. Exhala al contraer el abdomen.' },
  { match: /plancha/i, svgKey: 'push_6', tip: 'Glúteos y abdomen apretados, espalda neutra (sin hundir la lumbar). Respira fluido durante todo el tiempo.' }
];

function getExerciseMeta(name, fallbackSvgKey, fallbackTip) {
  const cleanName = String(name || '');
  for (const rule of EXERCISE_META_RULES) {
    if (rule.match.test(cleanName)) {
      return {
        svgKey: rule.svgKey,
        tip: rule.tip
      };
    }
  }
  return {
    svgKey: fallbackSvgKey,
    tip: fallbackTip
  };
}
