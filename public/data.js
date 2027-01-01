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

// Horario semanal empezando HOY Viernes 1 de enero · Días de correr NUNCA seguidos: VIE (Series) · DOM (Zona 2) · MIÉ (Umbral)
const WEEKLY_SCHEDULE = [
  { dayIndex: 5, short: 'VIE', name: 'Viernes',   type: 'run',  key: 'run1', title: 'Running · ⚡ Series', subtitle: 'Series 100-200-400 m (velocidad controlada)' },
  { dayIndex: 6, short: 'SÁB', name: 'Sábado',    type: 'rest', key: 'rest', title: 'Descanso Activo & Movilidad', subtitle: 'Cero impacto · Caminata suave + rutina anti-rigidez' },
  { dayIndex: 0, short: 'DOM', name: 'Domingo',   type: 'run',  key: 'run2', title: 'Running · 🟢 Zona 2', subtitle: 'Rodaje aeróbico suave / tirada larga (< 154 ppm)' },
  { dayIndex: 1, short: 'LUN', name: 'Lunes',     type: 'gym',  key: 'legs', title: 'Gym · LEGS (Glúteo, Pierna y Lumbar)', subtitle: 'Glúteo + escudo rodilla/tobillo/espalda baja' },
  { dayIndex: 2, short: 'MAR', name: 'Martes',    type: 'gym',  key: 'push', title: 'Gym · PUSH (Empuje + Doble Tríceps)', subtitle: 'Pecho, hombro, doble tríceps y core lumbar' },
  { dayIndex: 3, short: 'MIÉ', name: 'Miércoles', type: 'run',  key: 'run3', title: 'Running · 🔥 Umbral', subtitle: 'Bloques sostenidos a ritmo umbral (~6:00-6:15/km)' },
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

// Zonas de Running personalizadas (110 kg · 2400 kcal · 3 pilares semanales: Series + Zona 2 + Umbral → 10K 17 Feb a 6:00/km)
const RUNNING_ZONES = [
  { name: '⚡ Día de Series (Viernes)', pace: '5:15 - 5:50 /km', hr: 'RPE 7-8/10', desc: '100m en 31-34s · 200m en 1:04-1:10 · 400m en 2:16-2:24. Zancada ágil y controlada, SIN sprint máximo para proteger isquios/rodillas con 110 kg.' },
  { name: '🟢 Día de Zona 2 (Domingo)', pace: '6:35 - 7:05 /km', hr: '< 154 ppm', desc: 'Rodaje suave conversacional / tirada larga: construye motor aeróbico y quema grasa con mínimo desgaste articular.' },
  { name: '🔥 Día de Umbral (Miércoles)', pace: '5:58 - 6:15 /km', hr: '160 - 168 ppm', desc: 'Ritmo «cómodamente exigente» sostenido en bloques continuos: el que te permite clavar 6:00/km en el 10K del 17 de febrero.' }
];

// Plan 10K · 17 Febrero 2027 (7 semanas exactas: Viernes 1 Ene → Miércoles 17 Feb)
// Estructura fija NO consecutiva toda la preparación:
//   - VIERNES (run1)   = ⚡ SERIES (velocidad y economía: 100m / 200m / 400m)
//   - DOMINGO (run2)   = 🟢 ZONA 2 (fondo aeróbico suave progresivo)
//   - MIÉRCOLES (run3) = 🔥 UMBRAL (ritmo sostenido 6:00-6:15/km)
const RUNNING_PLAN = [
  {
    week: 1,
    dates: 'Vie 1 – Jue 7 Ene',
    phase: 'Semana 1 · Series 100m/200m + Zona 2 + Primer Umbral',
    goal: 'Arrancar hoy 1 de enero con tus 3 pilares claros: chispa en series cortas, base cómoda en Zona 2 y primer contacto con el umbral.',
    totalEstKm: '12.5 - 13.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · HOY 1 ENE: 6×100 m + 4×200 m',
        type: '⚡ Día de Series (Viernes)',
        rpe: '100m en 31-34s (5:15-5:40/km) · 200m en 1:06-1:12 (5:30-6:00/km)',
        warmup: '4 min caminar vivo + movilidad de tobillos/cadera + 10 puentes de glúteo + 4 min trote muy suave (~7:15/km)',
        main: 'BLOQUE 1: 6 × 100 m fluidos en 31–34 seg (rápido pero SIN sprint máximo) con 60 seg caminando tras cada uno.\nPAUSA: 2 min caminando.\nBLOQUE 2: 4 × 200 m en 1:06–1:12 (pasos cortos y silenciosos) con 1:30 caminando tras cada uno.',
        cooldown: '6 min caminar suave + estirar gemelos, sóleo e isquios',
        planB: 'Si hoy molesta rodilla, espinilla o lumbar (>4/10): 25 min bici estática con 6×30s ágiles o cinta inclinada al 8-10%.',
        estMinutes: 34,
        estKm: 3.5
      },
      run2: {
        title: '🟢 ZONA 2 · Rodaje Base 4.5 km suaves',
        type: '🟢 Día de Zona 2 (Domingo)',
        rpe: '6:45 - 7:05 /km · Pulso < 154 ppm (poder hablar cómodo)',
        warmup: '5 min caminar rápido + movilidad de tobillos y 6 Bird-Dog',
        main: '4.5 km continuos en Zona 2 pura sin apretar. Si en el km 2.5 notas tensión en espinillas o lumbar, camina 1 min y termina los 2 km restantes.',
        cooldown: '5 min caminar + estirar gemelos y cadera',
        planB: 'Si notas piernas muy cargadas del sábado: 3×(8 min trote Z2 + 1:30 andar) o 35 min elíptica/bici Zona 2.',
        estMinutes: 40,
        estKm: 4.5
      },
      run3: {
        title: '🔥 UMBRAL · 3 × 1 km a ritmo crucero',
        type: '🔥 Día de Umbral (Miércoles)',
        rpe: '6:10 - 6:18 /km · 160-166 ppm · Recup 2:00 caminando/trote suave',
        warmup: '8 min trote muy suave en Zona 2 (~7:10/km)',
        main: '3 bloques de 1 km continuos a ritmo de umbral controlado (6:10–6:18/km, exigente pero sin llegar a ahogarte) con 2:00 de recuperación caminando entre cada km.',
        cooldown: '6 min caminar/trote muy suave + estirar gemelos',
        planB: 'Si notas sobrecarga articular: haz solo 2×1 km a 6:15/km o 30 min bici a ritmo constante exigente.',
        estMinutes: 39,
        estKm: 5.0
      }
    }
  },
  {
    week: 2,
    dates: 'Vie 8 – Jue 14 Ene',
    phase: 'Semana 2 · 10×200 m + Zona 2 5.5K + Umbral 2×1.5K',
    goal: 'Subir volumen en series de 200 m, alargar el fondo suave de Zona 2 y encadenar bloques de 1.5 km a ritmo umbral.',
    totalEstKm: '15 - 16 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 10 × 200 m ritmo fluido',
        type: '⚡ Día de Series (Viernes)',
        rpe: '200m en 1:04 - 1:09 (5:20 - 5:45 /km) · Recup 1:15 andando',
        warmup: '5 min caminar + movilidad tobillos + 6 min trote suave',
        main: '10 × 200 m en 1:04–1:09 manteniendo postura alta y brazada corta. Descansa 1 min 15 seg caminando entre cada 200 m.',
        cooldown: '6 min caminar + estirar gemelos e isquios',
        planB: 'Si hoy duele algo: baja a 6×200 m o cambia por 35 min bici Zona 2.',
        estMinutes: 40,
        estKm: 4.5
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Aeróbica 5.5 km',
        type: '🟢 Día de Zona 2 (Domingo)',
        rpe: '6:40 - 7:00 /km · Pulso < 154 ppm',
        warmup: '5 min caminar + 10 puentes de glúteo',
        main: '5.5 km continuos en Zona 2. Concéntrate en pasos cortos y pisada silenciosa para ahorrar impacto a rodillas y espalda baja.',
        cooldown: '5 min caminar + rutina anti-rigidez 6 min',
        planB: 'Opción conservadora: 3 km Z2 + 1 min caminar + 2.5 km Z2.',
        estMinutes: 48,
        estKm: 5.5
      },
      run3: {
        title: '🔥 UMBRAL · 2 × 1.5 km a umbral',
        type: '🔥 Día de Umbral (Miércoles)',
        rpe: '6:05 - 6:15 /km · 160-167 ppm · Recup 2:00 caminando',
        warmup: '8 min trote suave en Zona 2',
        main: '2 bloques de 1.5 km seguidos a ritmo umbral estable (6:05–6:15/km, ~9:15 por bloque) con 2:00 caminando entre bloques.',
        cooldown: '6 min caminar + estirar',
        planB: 'Si notas fatiga: haz 2×1 km a 6:15/km y termina caminando.',
        estMinutes: 40,
        estKm: 5.2
      }
    }
  },
  {
    week: 3,
    dates: 'Vie 15 – Jue 21 Ene',
    phase: 'Semana 3 · Escalera 200/400 m + Zona 2 7K + Umbral 3K',
    goal: 'Combinar series de 200 y 400 m, llegar a 7 km en Zona 2 y sostener tu primer bloque continuo de 3 km a umbral.',
    totalEstKm: '17.5 - 18.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · Escalera 4×200 m + 4×400 m',
        type: '⚡ Día de Series (Viernes)',
        rpe: '200m en 1:04-1:08 · 400m en 2:18-2:24 (5:45-6:00/km)',
        warmup: '8 min trote suave + movilidad tobillos/cadera',
        main: '4 × 200 m (1:04–1:08, recup 1:15 andando) + 2 min caminar + 4 × 400 m (2:18–2:24, recup 1:45 andando).',
        cooldown: '6 min caminar + estirar gemelos',
        planB: 'Si molesta lumbar o rodilla: 35 min elíptica/bici con 6×1 min ágil.',
        estMinutes: 44,
        estKm: 5.2
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Larga 7 km suaves',
        type: '🟢 Día de Zona 2 (Domingo)',
        rpe: '6:35 - 6:55 /km · Pulso ~152 ppm',
        warmup: '5 min caminar rápido + 10 puentes de glúteo',
        main: '7 km continuos en Zona 2 constante. Si quieres cuidar más las articulaciones, camina 45 seg al pasar el km 4 y sigue.',
        cooldown: '6 min caminar + estirar gemelos y cadera',
        planB: 'Si notas sobrecarga: 5.5 km Z2 o 45 min bici estática Zona 2.',
        estMinutes: 58,
        estKm: 7.0
      },
      run3: {
        title: '🔥 UMBRAL · 3 km continuos a umbral',
        type: '🔥 Día de Umbral (Miércoles)',
        rpe: '6:05 - 6:12 /km (~18:20 los 3 km) · 160-168 ppm',
        warmup: '1.5 km trote muy suave en Zona 2 (~7:00/km)',
        main: '3 km seguidos sin parar a ritmo umbral constante (6:05–6:12/km). Empieza el primer km controlado para no pasarte y mantén firme hasta el final.',
        cooldown: '1 km trote muy suave/caminar + estirar',
        planB: 'Si hoy hay molestias: divídelo en 3×1 km con 1:30 andando.',
        estMinutes: 41,
        estKm: 5.5
      }
    }
  },
  {
    week: 4,
    dates: 'Vie 22 – Jue 28 Ene',
    phase: 'Semana 4 · Descarga Articular + Umbral 2×2 km a 6:00/km',
    goal: 'Mantener tus 3 días (Series técnicas, Zona 2 de descarga y Umbral 2×2 km a ritmo objetivo) mientras el cuerpo asimila ya con ~3 kg menos.',
    totalEstKm: '16.5 - 17.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 8 × 200 m rápidos y limpios',
        type: '⚡ Día de Series (Viernes)',
        rpe: '200m en 1:03 - 1:07 (5:15 - 5:35 /km) · Recup 1:15 andando',
        warmup: '8 min trote suave + movilidad',
        main: '8 × 200 m muy fluidos y técnicos sin agonizar. Notarás el salto de soltura con el peso bajando.',
        cooldown: '6 min caminar + estirar',
        planB: 'Si estás cansado del gym: 30 min bici suave Zona 2.',
        estMinutes: 38,
        estKm: 4.5
      },
      run2: {
        title: '🟢 ZONA 2 · Rodaje Descarga 6 km muy suaves',
        type: '🟢 Día de Zona 2 (Domingo)',
        rpe: '6:40 - 6:55 /km · Pulso < 150 ppm',
        warmup: '5 min caminar',
        main: '6 km facilísimos en Zona 2 baja sin mirar el reloj. Esta semana blinda tendones para el empujón de febrero.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: '40 min bici estática o elíptica suave.',
        estMinutes: 50,
        estKm: 6.0
      },
      run3: {
        title: '🔥 UMBRAL · 2 × 2 km a ritmo 6:00-6:08/km',
        type: '🔥 Día de Umbral (Miércoles)',
        rpe: '6:00 - 6:08 /km (12:00-12:16 cada 2 km) · Recup 2:00 andando',
        warmup: '1.5 km trote suave en Zona 2 + 2 rectas de 60 m',
        main: '2 bloques de 2 km clavados a 6:00–6:08/km descansando 2:00 caminando entre ambos. Guarda datos Garmin aquí para medir tu progresión real.',
        cooldown: '1 km caminar/trote suave + estirar bien',
        planB: 'Si hoy hay molestias: haz 4 km en Zona 2 suave.',
        estMinutes: 46,
        estKm: 6.5
      }
    }
  },
  {
    week: 5,
    dates: 'Vie 29 Ene – Jue 4 Feb',
    phase: 'Semana 5 · Series 6×400 m + Zona 2 8.5K + Umbral 4K',
    goal: 'Empujar la velocidad en 400 m, alargar la Zona 2 hasta 8.5 km y clavar 4 km continuos de umbral a 6:00/km.',
    totalEstKm: '20.5 - 21.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 6 × 400 m controlados',
        type: '⚡ Día de Series (Viernes)',
        rpe: '400m en 2:14 - 2:20 (5:35 - 5:50 /km) · Recup 1:45 andando',
        warmup: '8 min trote muy suave + movilidad',
        main: '6 × 400 m por debajo de ritmo 10K (2:14–2:20 cada uno) con 1:45 caminando entre series. Te hará sentir que 6:00/km es un ritmo cómodo.',
        cooldown: '6 min caminar + estirar gemelos',
        planB: 'Si notas sobrecarga: haz 6×200 m o 40 min bici con cambios.',
        estMinutes: 44,
        estKm: 5.5
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Larga 8.5 km suaves',
        type: '🟢 Día de Zona 2 (Domingo)',
        rpe: '6:30 - 6:50 /km · Pulso < 154 ppm',
        warmup: '5 min caminar + 10 puentes de glúteo',
        main: '8.5 km continuos en Zona 2. Prueba ya las zapatillas, calcetines y desayuno del 17 de febrero. Puedes caminar 45 seg al km 5 si lo prefieres.',
        cooldown: '7 min caminar + rutina anti-rigidez',
        planB: 'Si aparece molestia a mitad: para en 6.5–7 km sin forzar.',
        estMinutes: 66,
        estKm: 8.5
      },
      run3: {
        title: '🔥 UMBRAL · 4 km continuos a 6:00-6:05/km',
        type: '🔥 Día de Umbral (Miércoles)',
        rpe: '6:00 - 6:05 /km (~24:10 los 4 km) · 162-168 ppm',
        warmup: '1.5 km trote suave en Zona 2',
        main: '4 km seguidos sin parar a ritmo de umbral objetivo (6:00–6:05/km). Es el entrenamiento clave para que tu cuerpo aguante el 10K a 6:00/km.',
        cooldown: '1 km trote suave/caminar + estirar',
        planB: 'Si estás cansado: haz 2×2 km a 6:05/km con 2:00 andando.',
        estMinutes: 46,
        estKm: 6.5
      }
    }
  },
  {
    week: 6,
    dates: 'Vie 5 – Jue 11 Feb',
    phase: 'Semana 6 · Pico Pre-Carrera: 8×200 m + Zona 2 9.5K + Umbral 2×2.5K',
    goal: 'Semana cumbre (ya con ~5 kg menos): chispa en 200 m, fondo de 9.5 km en Zona 2 y simulación de umbral de 5 km divididos en 2×2.5 km.',
    totalEstKm: '21.5 - 22.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 8 × 200 m chispa + 4×100 m',
        type: '⚡ Día de Series (Viernes)',
        rpe: '200m en 1:02 - 1:06 · 100m en 30 - 32s (fluido, sin forzar)',
        warmup: '8 min trote suave + movilidad',
        main: '8 × 200 m en 1:02–1:06 (recup 1:15 andando) + 2 min caminar + 4 × 100 m sueltos en 30–32s (recup 1:00).',
        cooldown: '6 min caminar + gemelos',
        planB: 'Si hoy molesta algo: solo 6×200 m cómodos.',
        estMinutes: 42,
        estKm: 5.0
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Larga Pico 9.5 km',
        type: '🟢 Día de Zona 2 (Domingo)',
        rpe: '6:30 - 6:45 /km · Pulso < 155 ppm (todo en Zona 2)',
        warmup: '5 min caminar',
        main: '9.5 km en Zona 2 pura para asegurar que tienes de sobra la distancia del 10K sin acumular fatiga de cara al umbral del miércoles.',
        cooldown: '8 min caminar + estiramiento completo',
        planB: 'Si notas piernas cargadas: haz 8 km en Zona 2.',
        estMinutes: 72,
        estKm: 9.5
      },
      run3: {
        title: '🔥 UMBRAL · 2 × 2.5 km a 5:58-6:05/km',
        type: '🔥 Día de Umbral Específico (Miércoles)',
        rpe: '5:58 - 6:05 /km (~15:00 cada 2.5 km) · Recup 2:15 andando',
        warmup: '1.5 km trote suave en Zona 2',
        main: 'Último gran umbral antes del 17 de febrero: 2 bloques de 2.5 km exactamente a 6:00/km con 2:15 caminando entre ambos. Si clavas esto, los 60 min son tuyos.',
        cooldown: '1 km caminar + estirar',
        planB: 'Si notas fatiga: haz 2×2 km a 6:05/km.',
        estMinutes: 50,
        estKm: 7.5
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
        title: '⚡ SERIES TAPERING · 2 km suaves + 5×100 m',
        type: '⚡ Activación Series (Viernes 12 Feb)',
        rpe: '2 km Z2 (6:40) + 5×100m alegres en 31-33s (recup 1:15)',
        warmup: '5 min caminar + movilidad',
        main: '2 km facilísimos en Zona 2 + 5 rectas de 100 m sueltas (sin cansar). NOTA GYM: elimina Pierna B del sábado o haz solo 20 min bici Z2 + movilidad.',
        cooldown: '5 min caminar + estirar',
        planB: '25 min caminata rápida + movilidad.',
        estMinutes: 28,
        estKm: 3.5
      },
      run2: {
        title: '🟢 ZONA 2 TAPERING · 3.5 km facilísimos',
        type: '🟢 Soltura Zona 2 (Domingo 14 Feb)',
        rpe: '6:40 - 7:00 /km · Pulso < 148 ppm · Cero desgaste',
        warmup: '5 min caminar + movilidad',
        main: 'Solo 3.5 km muy suaves en Zona 2 para soltar piernas. Lunes 15 y Martes 16: descanso de piernas, duerme 8 h, bebe 3.5-4 L de agua y sube carbohidratos el martes.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: '20 min caminata tranquila + movilidad.',
        estMinutes: 30,
        estKm: 3.5
      },
      run3: {
        title: '🏁 DÍA DE CARRERA · ¡10K 17 FEBRERO (META 6:00/km)!',
        type: '🔥 CARRERA 10K · MIÉRCOLES 17 FEB',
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
