// Datos personalizados de Cristóbal · Reinicio 1 de Enero 2027 → 10K 17 Febrero (7 semanas · Meta 6:00/km)
// Peso actual: 110 kg · Calorías fijadas: 2400 kcal · Días de Running NO seguidos: Viernes, Domingo y Miércoles

const DEFAULT_PROFILE = {
  age: 33,
  heightCm: 190,
  weightKg: 110,
  startWeightKg: 110,
  targetWeightKg: 98,  // Meta -12 kg desde los 110 kg de arranque hoy 1 de enero
  sex: 'male',
  activityFactor: 1.48,
  deficitKcal: 750,
  customKcal: 2400,    // Objetivo fijado por Cristóbal en 2400 kcal/día de momento
  startDate: '2027-01-01',
  raceDate: '2027-02-17',
  currentWeek: 1,
  planVersion: '2027-01-01-10k-feb17'
};

// Horario semanal empezando HOY Viernes 1 de enero · Días de correr NUNCA seguidos: VIE · DOM · MIÉ
const WEEKLY_SCHEDULE = [
  { dayIndex: 5, short: 'VIE', name: 'Viernes',   type: 'run',  key: 'run1', title: 'Running · Series / Velocidad', subtitle: 'Series 100-200 m y chispa (48h hasta Dom)' },
  { dayIndex: 6, short: 'SÁB', name: 'Sábado',    type: 'rest', key: 'rest', title: 'Descanso Activo & Movilidad', subtitle: 'Cero impacto · Caminata suave + rutina anti-rigidez' },
  { dayIndex: 0, short: 'DOM', name: 'Domingo',   type: 'run',  key: 'run2', title: 'Running · Fondo / Tirada Larga', subtitle: 'Base aeróbica 10K (72h hasta Mié)' },
  { dayIndex: 1, short: 'LUN', name: 'Lunes',     type: 'gym',  key: 'legs', title: 'Gym · LEGS (Glúteo, Pierna y Lumbar)', subtitle: 'Glúteo + escudo rodilla/tobillo/espalda baja' },
  { dayIndex: 2, short: 'MAR', name: 'Martes',    type: 'gym',  key: 'push', title: 'Gym · PUSH (Empuje + Doble Tríceps)', subtitle: 'Pecho, hombro, doble tríceps y core lumbar' },
  { dayIndex: 3, short: 'MIÉ', name: 'Miércoles', type: 'run',  key: 'run3', title: 'Running · Ritmo 6:00 / Progresivo', subtitle: 'Bloques a ritmo objetivo 10K (48h hasta Vie)' },
  { dayIndex: 4, short: 'JUE', name: 'Jueves',    type: 'gym',  key: 'pull', title: 'Gym · PULL (Espalda, Antebrazo y Lumbar)', subtitle: 'Tirón seguro + agarre + refuerzo espalda baja' }
];

// Rutina PPL personalizada de Cristóbal (3 días · 50-60 min)
// Prioridades: 1) Glúteo (frec 2) · 2) Espalda baja / Lumbares seguras (frec 3) · 3) Tríceps (doble estímulo) · 4) Antebrazos (doble estímulo)
const GYM_ROUTINES = {
  legs: {
    id: 'legs',
    short: 'LEGS',
    dayShort: 'Lun',
    name: 'LEGS · Glúteo, Lumbar y Antilesiones',
    focus: 'Glúteo mayor/medio, Espalda baja segura, Isquios y Tobillos/Rodillas',
    duration: '50-55 min',
    warmup: '5 min bici suave + movilidad tobillo/cadera + 2×10 puente de glúteo en suelo + 2×8 Bird-Dog lento.',
    exercises: [
      {
        id: 'c_legs_hipthrust',
        svgKey: 'hip_thrust',
        focusTags: ['🎯 GLÚTEO'],
        name: 'Hip Thrust en máquina o banco',
        alternatives: ['Puente de glúteo con mancuerna en banco', 'Patada de glúteo en polea baja'],
        sets: 4,
        reps: '10-12',
        restSec: 90,
        defaultWeight: 50,
        tip: 'Prioridad Glúteo #1. Barbilla recogida, espinillas verticales arriba y pausa 1-2 seg apretando glúteos sin arquear la lumbar.'
      },
      {
        id: 'c_legs_prensa',
        svgKey: 'legs_1',
        focusTags: ['🎯 GLÚTEO', '🦵 RODILLA'],
        name: 'Prensa de piernas 45° (pies altos)',
        alternatives: ['Sentadilla Goblet controlada con mancuerna', 'Subida a cajón bajo controlada'],
        sets: 3,
        reps: '10-12',
        restSec: 90,
        defaultWeight: 70,
        tip: 'Coloca los pies un poco más altos en la plataforma: quita presión a la rodilla y activa mucho más el glúteo. Deja 2 reps en reserva (RIR 2).'
      },
      {
        id: 'c_legs_rdl',
        svgKey: 'legs_2',
        focusTags: ['🎯 GLÚTEO', '🛡️ LUMBAR'],
        name: 'Peso muerto rumano con mancuernas (controlado)',
        alternatives: ['Curl femoral sentado en máquina', 'Peso muerto rumano en Multipower'],
        sets: 3,
        reps: '10-12',
        restSec: 90,
        defaultWeight: 14,
        tip: 'Peso moderado y espalda 100% neutra. Empuja la cadera atrás hasta notar estiramiento en isquios/glúteo. Si hoy molesta la lumbar, cambia a Curl femoral sentado.'
      },
      {
        id: 'c_legs_abduccion',
        svgKey: 'legs_6',
        focusTags: ['🎯 GLÚTEO', '🦵 RODILLA'],
        name: 'Abducción de cadera en máquina o con banda',
        alternatives: ['Caminata lateral con minibanda (Monster walk)', 'Plancha lateral con elevación de pierna'],
        sets: 3,
        reps: '15-20',
        restSec: 45,
        defaultWeight: 35,
        tip: 'Fortalece el glúteo medio: estabiliza tu pelvis al correr y reduce muchísimo el dolor de rodillas y espalda baja.'
      },
      {
        id: 'legs_5',
        svgKey: 'legs_5',
        focusTags: ['🦶 TOBILLO / ESPINILLA'],
        name: 'Elevación de gemelos / sóleo (prensa o sentado)',
        alternatives: ['Gemelos sentado en máquina (sóleo)', 'Elevación de talones en escalón'],
        sets: 4,
        reps: '15-20',
        restSec: 60,
        defaultWeight: 40,
        tip: 'OBLIGATORIO para volver a correr sin dolor de espinillas ni tendón de Aquiles. Baja despacio, pausa 1 seg abajo y sube fuerte.'
      },
      {
        id: 'c_legs_lumbar',
        svgKey: 'back_ext',
        focusTags: ['🛡️ LUMBAR', '🎯 GLÚTEO'],
        name: 'Extensión lumbar en banco 45° (peso corporal)',
        alternatives: ['Bird-Dog en colchoneta (8 por lado · pausa 3s)', 'Superman alterno controlado en suelo'],
        sets: 3,
        reps: '12-15',
        restSec: 60,
        defaultWeight: 0,
        tip: 'Prioridad Espalda baja #1. Apoya la almohadilla justo debajo de la cadera, aprieta glúteos al subir y frena al quedar en línea recta (NO arquees hacia atrás).'
      }
    ]
  },

  push: {
    id: 'push',
    short: 'PUSH',
    dayShort: 'Mar',
    name: 'PUSH · Empuje, Doble Tríceps y Core Lumbar',
    focus: 'Pecho, Hombro, Tríceps (cabeza larga + lateral) y Escudo Lumbar',
    duration: '50-60 min',
    warmup: '5 min bici/elíptica suave + rotaciones de hombros con goma + 2×8 gato-camello lumbar.',
    exercises: [
      {
        id: 'push_1',
        svgKey: 'push_1',
        name: 'Press de banca inclinado con mancuernas',
        alternatives: ['Press inclinado en máquina / Multipower', 'Press de banca plano con mancuernas'],
        sets: 3,
        reps: '8-10',
        restSec: 90,
        defaultWeight: 18,
        tip: 'Escápulas juntas, baja controlado en 2 seg. Pies firmes en el suelo sin arquear en exceso la espalda baja.'
      },
      {
        id: 'push_2',
        svgKey: 'push_2',
        name: 'Press de pecho en máquina (convergente)',
        alternatives: ['Aperturas en máquina (Peck Deck)', 'Flexiones inclinadas en barra'],
        sets: 3,
        reps: '10-12',
        restSec: 75,
        defaultWeight: 45,
        tip: 'El respaldo protege tu lumbar mientras acumulas volumen seguro de pecho y tríceps.'
      },
      {
        id: 'push_3',
        svgKey: 'push_3',
        name: 'Press militar sentado con respaldo y mancuernas',
        alternatives: ['Press de hombro en máquina', 'Press Arnold con mancuernas'],
        sets: 3,
        reps: '10-12',
        restSec: 90,
        defaultWeight: 12,
        tip: 'Espalda completamente pegada al respaldo y abdomen firme para que no trabaje de más la lumbar.'
      },
      {
        id: 'push_4',
        svgKey: 'push_4',
        name: 'Elevaciones laterales con mancuernas',
        alternatives: ['Elevaciones laterales en polea baja', 'Elevaciones laterales en máquina'],
        sets: 3,
        reps: '12-15',
        restSec: 60,
        defaultWeight: 7,
        tip: 'Codos ligeramente flexionados, sube hasta la línea del hombro sin balancear el tronco.'
      },
      {
        id: 'c_push_triceps_long',
        svgKey: 'triceps_overhead',
        focusTags: ['💪 TRÍCEPS'],
        name: 'Extensión de tríceps sobre la cabeza en polea',
        alternatives: ['Press francés con mancuernas en banco', 'Extensión sobre cabeza con mancuerna sentado'],
        sets: 3,
        reps: '10-12',
        restSec: 60,
        defaultWeight: 18,
        tip: 'Prioridad Tríceps #1 (cabeza larga): estira bien atrás dejando los codos estables y extiende arriba sin encoger hombros.'
      },
      {
        id: 'push_5',
        svgKey: 'push_5',
        focusTags: ['💪 TRÍCEPS'],
        name: 'Extensión de tríceps en polea alta con cuerda',
        alternatives: ['Extensión de tríceps con barra V', 'Fondos en máquina de tríceps'],
        sets: 3,
        reps: '12-15',
        restSec: 60,
        defaultWeight: 20,
        tip: 'Prioridad Tríceps #2 (cabeza lateral): codos pegados a las costillas y abre la cuerda abajo aguantando 1 seg.'
      },
      {
        id: 'c_push_core_lumbar',
        svgKey: 'dead_bug',
        focusTags: ['🛡️ LUMBAR', 'CORE'],
        name: 'Dead Bug + Plancha (Escudo Lumbar)',
        alternatives: ['Plancha abdominal (35-45 seg)', 'Pallof press en polea (antirotación)'],
        sets: 3,
        reps: '10 / lado',
        restSec: 45,
        defaultWeight: 0,
        tip: 'Mantén la zona lumbar SIEMPRE pegada a la colchoneta mientras estiras brazo y pierna contrarios. Alivia y previene el dolor lumbar.'
      }
    ]
  },

  pull: {
    id: 'pull',
    short: 'PULL',
    dayShort: 'Jue',
    name: 'PULL · Espalda, Antebrazos y Refuerzo Lumbar',
    focus: 'Espalda segura, Antebrazos/Agarre (doble estímulo) y Lumbar/Glúteo Frec. 2',
    duration: '50-60 min',
    warmup: '5 min remo ergómetro muy suave + movilidad hombros/muñecas + 2 series ligeras de jalón.',
    exercises: [
      {
        id: 'pull_1',
        svgKey: 'pull_1',
        name: 'Jalón al pecho agarre neutro/ancho',
        alternatives: ['Dominadas asistidas en máquina', 'Jalón al pecho agarre supino'],
        sets: 4,
        reps: '8-10',
        restSec: 90,
        defaultWeight: 50,
        tip: 'Lleva los codos hacia las caderas, pecho alto. Descomprime la columna y trabaja dorsal + agarre.'
      },
      {
        id: 'pull_2',
        svgKey: 'pull_2',
        focusTags: ['🛡️ PROTEGE LUMBAR'],
        name: 'Remo en máquina con apoyo en pecho',
        alternatives: ['Remo con mancuerna a una mano en banco', 'Remo en polea baja (Gironda)'],
        sets: 4,
        reps: '10-12',
        restSec: 90,
        defaultWeight: 45,
        tip: 'El apoyo en el pecho quita tensión a la espalda baja mientras construyes espalda media fuerte.'
      },
      {
        id: 'pull_4',
        svgKey: 'pull_4',
        name: 'Facepull en polea alta',
        alternatives: ['Pájaros en máquina (Peck Deck inverso)', 'Pájaros con mancuernas sentado'],
        sets: 3,
        reps: '15',
        restSec: 60,
        defaultWeight: 15,
        tip: 'Tira hacia la frente separando la cuerda. Corrige hombros caídos y mejora tu postura al correr.'
      },
      {
        id: 'pull_6',
        svgKey: 'pull_6',
        focusTags: ['✊ ANTEBRAZO', 'BÍCEPS'],
        name: 'Curl martillo con mancuernas',
        alternatives: ['Curl martillo en polea con cuerda', 'Curl de bíceps con barra Z'],
        sets: 3,
        reps: '10-12',
        restSec: 60,
        defaultWeight: 10,
        tip: 'Prioridad Antebrazo #1: agarre neutro firme (pulgares arriba), sin balanceo de espalda. Dispara braquiorradial y bíceps.'
      },
      {
        id: 'c_pull_forearm',
        svgKey: 'forearm_carry',
        focusTags: ['✊ ANTEBRAZO', '🛡️ LUMBAR'],
        name: 'Paseo del granjero (Farmer\'s Walk)',
        alternatives: ['Curl de muñeca con mancuernas en banco (15-20 reps)', 'Curl inverso en barra Z o polea (12-15 reps)'],
        sets: 3,
        reps: '35-40 seg',
        restSec: 60,
        defaultWeight: 20,
        tip: 'Prioridad Antebrazo #2 + Core Lumbar: sujeta dos mancuernas exigentes, pecho alto, hombros atrás y camina lento con pasos firmes sin inclinarte.'
      },
      {
        id: 'c_pull_lumbar_glute',
        svgKey: 'back_ext',
        focusTags: ['🛡️ LUMBAR', '🎯 GLÚTEO'],
        name: 'Hiperextensión lumbar 45° (o Puente glúteo)',
        alternatives: ['Bird-Dog lento con pausa 3 seg (8/lado)', 'Puente de glúteo en suelo con pausa 2 seg (15 reps)'],
        sets: 3,
        reps: '12-15',
        restSec: 60,
        defaultWeight: 0,
        tip: 'Frecuencia 2 de Espalda baja + Glúteo. Control total, sube apretando glúteos y para al quedar alineado (nunca fuerces atrás).'
      }
    ]
  }
};

// Rutina exprés diaria anti-rigidez (6 min) para quitar sobrecarga lumbar, rodillas y tobillos
const MOBILITY_ROUTINE = [
  { id: 'mob_cat',   title: 'Gato-Camello lumbar (10 reps lentas)',        detail: 'A cuatro patas, arquea y redondea despacio soltando aire. Desbloquea la espalda baja.' },
  { id: 'mob_bird',  title: 'Bird-Dog con pausa 3s (6 por lado)',          detail: 'Estira brazo y pierna contrarios sin girar la pelvis. Activa faja lumbar segura.' },
  { id: 'mob_glute', title: 'Puente de glúteo en suelo (12 reps)',         detail: 'Empuja con talones y aprieta glúteo 2 seg arriba. Quita trabajo a lumbares y rodillas.' },
  { id: 'mob_ankle', title: 'Movilidad tobillo en pared (10 por pierna)',  detail: 'Lleva rodilla hacia la pared sin levantar el talón. Clave contra dolor de espinillas.' },
  { id: 'mob_calf',  title: 'Estiramiento gemelo + sóleo (30s por lado)',  detail: 'Primero pierna estirada y luego rodilla doblada en pared. Protege Aquiles y rodillas.' }
];

// Zonas de Running personalizadas para Cristóbal (110 kg → bajando a 2400 kcal · Objetivo 10K el 17 Feb a 6:00/km)
const RUNNING_ZONES = [
  { name: 'Series Cortas 100m / 200m (Chispa segura)', pace: '5:15 - 5:50 /km', hr: 'RPE 7/10', desc: '100m en 31-34s · 200m en 1:04-1:10. Zancada ágil y controlada, NUNCA sprint al 100% para proteger isquios y rodillas con 110 kg.' },
  { name: 'Ritmo Objetivo 10K (Meta 60 min)', pace: '5:58 - 6:05 /km', hr: '158 - 168 ppm', desc: 'Ritmo clave del 17 de febrero. Bajar 5-6 kg con 2400 kcal te regala ~15-20 seg/km extra de eficiencia.' },
  { name: 'Rodaje Aeróbico / Tirada Larga (Zona 2)', pace: '6:35 - 7:05 /km', hr: '< 154 ppm', desc: 'Base aeróbica y quema de grasa sin castigar rodillas, espinillas ni espalda baja.' }
];

// Plan 10K · 17 Febrero 2027 (7 semanas exactas: Viernes 1 Ene → Miércoles 17 Feb)
// Días fijos de Running NUNCA seguidos: VIERNES (Sesión 1) · DOMINGO (Sesión 2) · MIÉRCOLES (Sesión 3)
// Empieza HOY Viernes 1 de enero con series de 100m y 200m al ritmo óptimo para 110 kg buscando 6:00/km.
const RUNNING_PLAN = [
  {
    week: 1,
    dates: 'Vie 1 – Jue 7 Ene',
    phase: 'Semana 1 · Arranque con Series 100m/200m + Base',
    goal: 'Empezar hoy 1 de enero con chispa controlada (100m/200m) y reactivar piernas y pulmones sin sobrecargar rodillas.',
    totalEstKm: '11.5 - 12.5 km',
    sessions: {
      run1: {
        title: 'HOY 1 ENE · Series 6×100 m + 4×200 m',
        type: 'Velocidad controlada (110 kg)',
        rpe: '100m en 31-34s (5:15-5:40/km) · 200m en 1:06-1:12 (5:30-6:00/km)',
        warmup: '4 min caminar vivo + movilidad de tobillos/cadera + 10 puentes de glúteo + 4 min trote muy suave (~7:15/km)',
        main: 'BLOQUE 1: 6 × 100 m fluidos en 31–34 seg (rápido pero SIN sprint máximo) con 60 seg caminando tras cada uno.\nPAUSA: 2 min caminando.\nBLOQUE 2: 4 × 200 m en 1:06–1:12 (pasos cortos y silenciosos) con 1:30 caminando tras cada uno.',
        cooldown: '6 min caminar suave + estirar gemelos, sóleo e isquios',
        planB: 'Si hoy molesta rodilla, espinilla o lumbar (>4/10): cambia las series por 25 min bici estática con 6×30s ágiles o cinta inclinada al 8-10%.',
        estMinutes: 34,
        estKm: 3.5
      },
      run2: {
        title: 'Rodaje Aeróbico Base · 4 km suaves',
        type: 'Base Zona 2 (Domingo)',
        rpe: '6:45 - 7:05 /km · Pulso < 154 ppm (RPE 5/10)',
        warmup: '5 min caminar rápido + movilidad de tobillos y 6 Bird-Dog',
        main: '4 km continuos a ritmo cómodo donde puedas hablar frases enteras. Si en el km 2 notas tensión en espinillas o lumbar, camina 1 min y completa los otros 2 km.',
        cooldown: '5 min caminar + estirar gemelos y cadera',
        planB: 'Si notas piernas muy cargadas del sábado: haz 3×(8 min trote suave + 1:30 caminar) o 35 min elíptica/bici Zona 2.',
        estMinutes: 38,
        estKm: 4.0
      },
      run3: {
        title: 'Series 8×200 m · Economía de carrera',
        type: 'Ritmo ágil (Miércoles)',
        rpe: '200m en 1:05 - 1:10 (5:25 - 5:50 /km) · RPE 7/10',
        warmup: '5 min caminar + 5 min trote muy suave (~7:15/km)',
        main: '8 × 200 m a 1:05–1:10 cada uno (controlando el ritmo desde el primero, sin ahogarte) con 1:30 caminando de recuperación entre series.',
        cooldown: '6 min caminar/trote muy suave + estirar gemelos',
        planB: 'Si notas sobrecarga articular: haz solo 5×200 m muy sueltos o 30 min cinta inclinada suave.',
        estMinutes: 36,
        estKm: 4.2
      }
    }
  },
  {
    week: 2,
    dates: 'Vie 8 – Jue 14 Ene',
    phase: 'Semana 2 · Chispa 200m + Primer Fondo 5.5K',
    goal: 'Subir a 10×200 m limpios, consolidar 5.5 km seguidos y probar los primeros 400 m exactos a 6:00/km.',
    totalEstKm: '14.5 - 15.5 km',
    sessions: {
      run1: {
        title: 'Series 10×200 m · Ritmo fluido',
        type: 'Velocidad económica (Viernes)',
        rpe: '200m en 1:04 - 1:09 (5:20 - 5:45 /km) · Recup 1:15 andando',
        warmup: '5 min caminar + movilidad tobillos + 6 min trote suave',
        main: '10 × 200 m en 1:04–1:09 manteniendo postura alta y brazada corta. Descansa 1 min 15 seg caminando entre cada 200 m.',
        cooldown: '6 min caminar + estirar gemelos e isquios',
        planB: 'Si hoy duele algo: baja a 6×200 m o cambia por 35 min bici Zona 2.',
        estMinutes: 40,
        estKm: 4.5
      },
      run2: {
        title: 'Tirada Aeróbica · 5.5 km continuos',
        type: 'Fondo 10K (Domingo)',
        rpe: '6:40 - 7:00 /km · Pulso < 154 ppm',
        warmup: '5 min caminar + 10 puentes de glúteo',
        main: '5.5 km continuos cómodos. Concéntrate en pasos cortos y pisada blanda para ahorrar impacto a rodillas y espalda baja.',
        cooldown: '5 min caminar + rutina anti-rigidez 6 min',
        planB: 'Opción conservadora: 3 km trote + 1 min caminar + 2.5 km trote.',
        estMinutes: 48,
        estKm: 5.5
      },
      run3: {
        title: 'Mixto 6:00/km · 4×400 m + 4×100 m',
        type: 'Transición a ritmo 10K (Miércoles)',
        rpe: '400m en 2:18-2:24 (5:45-6:00/km) · 100m en 31-33s',
        warmup: '8 min trote muy suave (~7:10/km)',
        main: '4 × 400 m clavando 2:18–2:24 con 2:00 caminando entre cada uno + 4 × 100 m alegres y sueltos (31–33s) con 1:00 caminando.',
        cooldown: '6 min caminar + estirar',
        planB: 'Si notas fatiga: haz solo los 4×400 m a 2:24-2:30 y termina caminando.',
        estMinutes: 42,
        estKm: 5.0
      }
    }
  },
  {
    week: 3,
    dates: 'Vie 15 – Jue 21 Ene',
    phase: 'Semana 3 · Sostener 6:00/km en Bloques',
    goal: 'Alargar las series hasta 400 m y 800 m a ritmo objetivo 6:00/km y llevar el fondo del domingo a 7 km.',
    totalEstKm: '17.5 - 18.5 km',
    sessions: {
      run1: {
        title: 'Escalera · 4×200 m + 4×400 m',
        type: 'Calidad mixta (Viernes)',
        rpe: '200m en 1:04-1:08 · 400m en 2:18-2:24 (5:45-6:00/km)',
        warmup: '8 min trote suave + movilidad tobillos/cadera',
        main: '4 × 200 m (1:04–1:08, recup 1:15 andando) + 2 min caminar + 4 × 400 m (2:18–2:24, recup 1:45 andando).',
        cooldown: '6 min caminar + estirar gemelos',
        planB: 'Si molesta lumbar o rodilla: 35 min elíptica/bici con 6×1 min ágil.',
        estMinutes: 44,
        estKm: 5.2
      },
      run2: {
        title: 'Tirada Larga · 7 km cómodos',
        type: 'Resistencia 10K (Domingo)',
        rpe: '6:35 - 6:55 /km · Pulso ~152 ppm',
        warmup: '5 min caminar rápido + 10 puentes de glúteo',
        main: '7 km continuos a ritmo tranquilo y constante. Si quieres cuidar más las articulaciones, camina 45 seg al pasar el km 4 y sigue.',
        cooldown: '6 min caminar + estirar gemelos y cadera',
        planB: 'Si notas sobrecarga: 5.5 km suaves o 45 min bici estática Zona 2.',
        estMinutes: 58,
        estKm: 7.0
      },
      run3: {
        title: 'Bloques 6:00/km · 4×800 m',
        type: 'Ritmo Objetivo 10K (Miércoles)',
        rpe: '800m en 4:45 - 4:52 (5:55 - 6:05 /km) · Recup 2:00 andando',
        warmup: '8 min trote muy suave (~7:05/km)',
        main: '4 bloques de 800 m exactamente a ritmo de 6:00/km (4:48 por bloque) con 2 min caminando entre bloques. Busca regularidad total.',
        cooldown: '6 min trote suave/caminar',
        planB: 'Si hoy hay molestias: haz 3×800 m a 6:15/km o 4.5 km suaves.',
        estMinutes: 46,
        estKm: 6.0
      }
    }
  },
  {
    week: 4,
    dates: 'Vie 22 – Jue 28 Ene',
    phase: 'Semana 4 · Asimilación Articular + Test 5K',
    goal: 'Bajar ligeramente la carga del domingo para blindar tendones y hacer un 5K progresivo controlado para medir mejoras (ya con ~3 kg menos).',
    totalEstKm: '16 - 17 km',
    sessions: {
      run1: {
        title: 'Chispa Técnica · 8×200 m',
        type: 'Descarga rápida (Viernes)',
        rpe: '200m en 1:03 - 1:07 (5:15 - 5:35 /km) · Recup 1:15 andando',
        warmup: '8 min trote suave + movilidad',
        main: '8 × 200 m muy limpios y sueltos sin forzar. Notarás mucho más fácil el ritmo con el peso ya bajando.',
        cooldown: '6 min caminar + estirar',
        planB: 'Si estás cansado del gym: 30 min bici suave Zona 2.',
        estMinutes: 38,
        estKm: 4.5
      },
      run2: {
        title: 'Rodaje Descarga · 6 km muy suaves',
        type: 'Recuperación articular (Domingo)',
        rpe: '6:40 - 6:55 /km · Pulso < 150 ppm',
        warmup: '5 min caminar',
        main: '6 km facilísimos sin mirar el reloj. Esta semana asimila el cuerpo para el empujón final hacia el 17 de febrero.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: '40 min bici estática o elíptica suave.',
        estMinutes: 50,
        estKm: 6.0
      },
      run3: {
        title: 'Test 5K Progresivo · Sensaciones 6:00/km',
        type: 'Test intermedio (Miércoles)',
        rpe: 'Km 1-2: 6:20 · Km 3-4: 6:05 · Km 5: 5:55 (sin agonizar)',
        warmup: '6 min caminar/trote suave + 2 rectas de 80m',
        main: '5 km continuos empezando conservador (6:20/km) y acabando el último km por debajo de 6:00/km. Guarda tus datos Garmin aquí para ver tu salto real.',
        cooldown: '6 min caminar + estirar bien',
        planB: 'Si hoy hay molestias: haz 5 km suaves a 6:45/km sin apretar.',
        estMinutes: 43,
        estKm: 6.2
      }
    }
  },
  {
    week: 5,
    dates: 'Vie 29 Ene – Jue 4 Feb',
    phase: 'Semana 5 · Series de 1 km a 6:00/km + Fondo 8.5K',
    goal: 'Dominar el ritmo de 6:00/km durante kilómetros completos y subir la resistencia de domingo a 8.5 km.',
    totalEstKm: '21 - 22 km',
    sessions: {
      run1: {
        title: 'Series 5×1 km · Ritmo 6:00/km',
        type: 'Específico 10K (Viernes)',
        rpe: '5:55 - 6:05 /km · Recup 2:15 andando/trote muy suave',
        warmup: '8 min trote muy suave + movilidad',
        main: '5 bloques de 1 km clavados a 6:00/km (5:55–6:05) con 2:15 caminando entre cada km. Es el entrenamiento estrella para bajar a 60 min.',
        cooldown: '6 min caminar + estirar gemelos',
        planB: 'Si notas sobrecarga: haz 4×1 km a 6:10/km o cambia por 40 min bici con cambios.',
        estMinutes: 52,
        estKm: 7.0
      },
      run2: {
        title: 'Tirada Larga · 8.5 km cómodos',
        type: 'Fondo 10K (Domingo)',
        rpe: '6:30 - 6:50 /km · Pulso < 155 ppm',
        warmup: '5 min caminar + 10 puentes de glúteo',
        main: '8.5 km constantes. Prueba ya las zapatillas, calcetines y desayuno que usarás el 17 de febrero. Puedes caminar 45 seg al km 5 si lo prefieres.',
        cooldown: '7 min caminar + rutina anti-rigidez',
        planB: 'Si aparece molestia a mitad: para en 6.5–7 km sin forzar.',
        estMinutes: 66,
        estKm: 8.5
      },
      run3: {
        title: 'Tempo 6K · 3 km seguidos a 6:00/km',
        type: 'Resistencia al ritmo (Miércoles)',
        rpe: '2 km a 6:35 + 3 km seguidos a 6:00-6:08 + 1 km suave',
        warmup: '5 min caminar + movilidad',
        main: '2 km de entrada suave (6:35/km) → enlaza 3 km seguidos en 6:00–6:08/km sin parar → 1 km final soltando piernas.',
        cooldown: '5 min caminar + estirar',
        planB: 'Si estás cansado: haz 6 km enteros suaves a 6:40/km.',
        estMinutes: 48,
        estKm: 6.0
      }
    }
  },
  {
    week: 6,
    dates: 'Vie 5 – Jue 11 Feb',
    phase: 'Semana 6 · Pico Específico Pre-Carrera',
    goal: 'Tu semana cumbre (ya con ~5 kg menos): 3×2 km a ritmo objetivo y tirada pico de 9.5 km para llegar el 17 de febrero con el 10K en el bolsillo.',
    totalEstKm: '22 - 23 km',
    sessions: {
      run1: {
        title: 'Bloques Específicos · 3×2 km a 6:00/km',
        type: 'Simulación 10K (Viernes)',
        rpe: '5:58 - 6:08 /km (12:00-12:15 cada 2 km) · Recup 2:30',
        warmup: '8 min trote suave + movilidad',
        main: '3 bloques de 2 km a ritmo exacto de carrera (6:00/km) descansando 2:30 caminando entre bloques. Si clavas esto, estás listo para luchar los 60 min.',
        cooldown: '6 min caminar + gemelos',
        planB: 'Si hoy molesta algo: haz 2×2 km + 1 km suave.',
        estMinutes: 55,
        estKm: 8.0
      },
      run2: {
        title: 'Tirada Larga Pico · 9.5 km (últimos 1.5 km a 6:05)',
        type: 'Resistencia Pico (Domingo)',
        rpe: '8 km a 6:30-6:45/km + 1.5 km finales a 6:05/km',
        warmup: '5 min caminar',
        main: '9.5 km totales: 8 km muy cómodos guardando fuerzas y acelera con control a 6:05/km en los últimos 1.5 km para enseñar al cuerpo a acabar fuerte.',
        cooldown: '8 min caminar + estiramiento completo',
        planB: 'Si notas piernas cargadas: haz 8 km suaves sin apretar al final.',
        estMinutes: 72,
        estKm: 9.5
      },
      run3: {
        title: 'Chispa Final · 6×200 m + 2 km suaves',
        type: 'Velocidad fresca (Miércoles)',
        rpe: '200m en 1:02 - 1:06 (5:10 - 5:30 /km) · Recup 1:30',
        warmup: '8 min trote suave',
        main: '6 × 200 m rápidos y súper fluidos (1:02–1:06) con 1:30 caminando + 2 km finales muy suaves a 6:35/km.',
        cooldown: '5 min caminar',
        planB: '30 min bici suave Zona 2.',
        estMinutes: 40,
        estKm: 5.2
      }
    }
  },
  {
    week: 7,
    dates: 'Vie 12 – Mié 17 Feb',
    phase: 'Semana 7 · SEMANA DE CARRERA · 10K 17 FEBRERO',
    goal: 'Descargar fatiga por completo (en gym haz piernas al 50% o descansa desde el domingo), llenar depósitos y volar el miércoles 17 de febrero a por 6:00/km.',
    totalEstKm: '17 km (incluye 10K)',
    sessions: {
      run1: {
        title: 'Tapering · 4 km suaves + 4×100 m alegres',
        type: 'Activación (Viernes 12 Feb)',
        rpe: '4 km a 6:35/km + 4×100m en 31-33s (recup 1:15)',
        warmup: '5 min caminar + movilidad',
        main: '4 km muy fáciles + 4 rectas de 100 m sueltas (sin fatigar). NOTA GYM: elimina Pierna B del sábado o haz solo 20 min bici suave + movilidad.',
        cooldown: '5 min caminar + estirar',
        planB: '25 min caminata rápida + movilidad.',
        estMinutes: 35,
        estKm: 4.5
      },
      run2: {
        title: 'Soltura Corta · 3 km facilísimos',
        type: 'Descarga final (Domingo 14 Feb)',
        rpe: '6:40 - 7:00 /km · Cero desgaste',
        warmup: '5 min caminar + movilidad',
        main: 'Solo 3 km muy suaves para soltar piernas. Lunes 15 y Martes 16: descanso de piernas, duerme 8 h, bebe 3.5-4 L de agua y sube carbohidratos el martes.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: '20 min caminata tranquila + movilidad.',
        estMinutes: 28,
        estKm: 3.0
      },
      run3: {
        title: '🏁 DÍA DE CARRERA · ¡10K 17 FEBRERO (META 6:00/km)!',
        type: 'CARRERA 10K · MIÉRCOLES 17 FEB',
        rpe: 'Km 1-3: 6:08-6:12 · Km 4-7: 5:58-6:02 · Km 8-10: 5:48-5:56',
        warmup: '8 min caminar + 4 min trote muy suave + 2 rectas de 60 m + movilidad tobillos/glúteo',
        main: 'ESTRATEGIA SUB-60 MIN (6:00/km):\n• Km 1–3: controla la adrenalina y clava 6:08–6:12/km (guardar piernas aquí vale oro).\n• Km 4–7: entra en crucero a 6:00/km exactos.\n• Km 8–10: suelta todo lo que quede (5:50–5:55/km) y cruza la meta reventando tu marca anterior de 1:10.',
        cooldown: '10 min caminar + agua/electrolitos + buena comida alta en proteína y carbohidratos',
        planB: 'Si en algún km notas fatiga extra: mantén 6:15–6:20/km, respira hondo y disfruta tu mejora enorme.',
        estMinutes: 60,
        estKm: 10.0
      }
    }
  }
];
