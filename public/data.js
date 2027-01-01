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
  planVersion: '2027-01-01-10k-feb17-garmin'
};

// Horario semanal empezando HOY Viernes 1 de enero · Días de correr NUNCA seguidos: VIE (Series) · DOM (Zona 2) · MIÉ (Umbral)
const WEEKLY_SCHEDULE = [
  { dayIndex: 5, short: 'VIE', name: 'Viernes',   type: 'run',  key: 'run1', title: 'Running · ⚡ Series', subtitle: 'Series 100-200-400 m (4:30-5:15/km · calibrado Garmin)' },
  { dayIndex: 6, short: 'SÁB', name: 'Sábado',    type: 'rest', key: 'rest', title: 'Descanso Activo & Movilidad', subtitle: 'Cero impacto · Caminata suave + rutina anti-rigidez' },
  { dayIndex: 0, short: 'DOM', name: 'Domingo',   type: 'run',  key: 'run2', title: 'Running · 🟢 Zona 2', subtitle: 'Zona 2 real Garmin: 113-144 ppm (~6:25-6:45/km)' },
  { dayIndex: 1, short: 'LUN', name: 'Lunes',     type: 'gym',  key: 'legs', title: 'Gym · LEGS (Glúteo, Pierna y Lumbar)', subtitle: 'Glúteo + escudo rodilla/tobillo/espalda baja' },
  { dayIndex: 2, short: 'MAR', name: 'Martes',    type: 'gym',  key: 'push', title: 'Gym · PUSH (Empuje + Doble Tríceps)', subtitle: 'Pecho, hombro, doble tríceps y core lumbar' },
  { dayIndex: 3, short: 'MIÉ', name: 'Miércoles', type: 'run',  key: 'run3', title: 'Running · 🔥 Umbral', subtitle: 'Zona 4 real Garmin: 151-169 ppm (~5:45-6:00/km)' },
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

// Zonas de Running calibradas a tu Garmin Forerunner 55 (datos reales 1 Ene 2027 · VO2 Max 45 · 110 kg + gestión de deriva cardíaca min 10-15)
const RUNNING_ZONES = [
  { name: '⚡ Día de Series (Viernes)', pace: '4:30 - 5:15 /km', hr: 'RPE 7.5-8/10', desc: '100m en 27-30s · 200m en 54-58s · 400m en 1:58-2:06. Al ser bloques cortos no afecta la deriva; controla un punto bajo el sprint máximo para cuidar articulaciones.' },
  { name: '🟢 Día de Zona 2 (Domingo)', pace: '6:25 → 6:55 /km (manda el pulso)', hr: '113 - 144 ppm (tope deriva 149)', desc: 'Min 0–12: busca 130–142 ppm. Al llegar al min 12–15 el pulso sube solo (deriva cardíaca): afloja 15-25 s/km o camina 45–60 s para resetearlo −15 ppm. Tope máximo: 150 ppm.' },
  { name: '🔥 Día de Umbral (Miércoles)', pace: '5:50 - 6:02 /km', hr: '151 - 168 ppm (Z4 Garmin)', desc: 'Empieza el 1er km 5 s más suave (151–158 ppm) para dejar margen a la deriva del min 10–15 y cerrar el bloque en Z4 limpia (162–168 ppm) sin saltar a Z5 (>169).' }
];

// Plan 10K · 17 Febrero 2027 (7 semanas calibradas a los datos reales de Garmin del 1 Ene 2027)
// Estructura fija NO consecutiva toda la preparación:
//   - VIERNES (run1)   = ⚡ SERIES (velocidad controlada calibrada a tu nivel real: 4:30-5:15/km)
//   - DOMINGO (run2)   = 🟢 ZONA 2 (113-144 ppm reales Garmin · fondo progresivo hasta 10 km)
//   - MIÉRCOLES (run3) = 🔥 UMBRAL (151-169 ppm reales Garmin · 5:45-6:00/km)
const RUNNING_PLAN = [
  {
    week: 1,
    dates: 'Vie 1 – Jue 7 Ene',
    phase: 'Semana 1 · Series 100/200m (✓) + Zona 2 Real + Primer Umbral',
    goal: 'Arranque espectacular hoy 1 Ene (6×100m a 4:09/km + 4×200m a 4:15/km). Domingo en tu Z2 real (113-144 ppm) y miércoles primer umbral a 5:50-6:00/km.',
    totalEstKm: '13.5 - 14.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · ✓ HECHO HOY 1 ENE: 6×100 m + 4×200 m',
        type: '⚡ Día de Series (Viernes · Completado en Garmin)',
        rpe: 'Real Garmin: 100m a 4:09/km (26.8s) · 200m a 4:15/km (54.2s) · Máx 164 ppm',
        warmup: 'Realizado: 1.16 km a 6:23/km (145 ppm media · km 1 en 6:29 a 142 ppm Z2)',
        main: 'COMPLETADO EN GARMIN (11 registros · 2.65 km activos · 13:39 · media 5:09/km):\n• 6 × 100 m en 25.5–27.7 s (media 4:09/km · FC 126 ppm).\n• 4 × 200 m en 52.5–56.3 s (media 4:15/km · FC 146 ppm, máx 164).\n• TRUCO RELOJ: la próxima vez pulsa solo el botón LAP (abajo derecha) entre serie y descanso para grabarlo todo en una sola actividad.',
        cooldown: 'Estirar gemelos, sóleo e isquios · OJO: tus Novablast 5 llevan 1.136 km (valora renovarlas pronto para proteger rodillas).',
        planB: 'Sesión ya completada con nota. Si notas gemelos cargados mañana, haz 6 min de movilidad.',
        estMinutes: 30,
        estKm: 2.65
      },
      run2: {
        title: '🟢 ZONA 2 · Rodaje Base 5 km (gestión deriva min 12)',
        type: '🟢 Día de Zona 2 (Domingo 3 Ene)',
        rpe: 'Min 0-12: 130-143 ppm (~6:30) · Min 12+: afloja a 6:45-7:00 o camina 45s si sube >149 ppm',
        warmup: '400 ml agua antes de salir + 5 min caminar rápido + movilidad tobillos y 6 Bird-Dog',
        main: '5 km guiados por PULSO, no por reloj de ritmo:\n• Primeros 12-15 min: cómodo en tu Z2 (130–144 ppm, ~6:25–6:40/km).\n• Si a partir del min 12-15 sube por deriva cardíaca a >148 ppm: baja ritmo 15-20 s/km o haz 1 micro-pausa de 45–60 seg caminando para resetear el pulso y seguir.',
        cooldown: '5 min caminar + estirar gemelos y cadera',
        planB: 'Si notas piernas cargadas del sábado: 3×(10 min trote Z2 + 1:00 andar) o 35 min bici/elíptica en 125-140 ppm.',
        estMinutes: 43,
        estKm: 5.0
      },
      run3: {
        title: '🔥 UMBRAL · 3 × 1 km a 5:52–6:02/km (Z4 controlada)',
        type: '🔥 Día de Umbral (Miércoles 6 Ene)',
        rpe: '5:52 - 6:02 /km · Sal en 152-158 ppm y cierra <168 ppm · Recup 2:00 andando',
        warmup: '1.2 km trote muy suave en Zona 2 (~6:45/km · <142 ppm)',
        main: '3 bloques de 1 km continuos a 5:52–6:02/km con 2:00 caminando (la pausa de 2 min corta la deriva entre bloques). Usa el botón LAP del Forerunner 55.',
        cooldown: '800 m trote muy suave/caminar + estirar gemelos',
        planB: 'Si notas sobrecarga articular: haz 2×1 km a 6:00/km o 30 min bici a ritmo constante fuerte.',
        estMinutes: 39,
        estKm: 5.0
      }
    }
  },
  {
    week: 2,
    dates: 'Vie 8 – Jue 14 Ene',
    phase: 'Semana 2 · 8×200 m (54-58s) + Zona 2 6.5K + Umbral 2×1.5K',
    goal: 'Repetir la chispa en 200 m a ritmo controlado (sin llegar a sprint máximo), subir tu Zona 2 a 6.5 km y enlazar bloques de 1.5 km en Z4.',
    totalEstKm: '16.5 - 17.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 8 × 200 m controlados (54–58 s)',
        type: '⚡ Día de Series (Viernes 8 Ene)',
        rpe: '200m en 54 - 58s (4:30 - 4:50 /km) · Recup 1:30 andando (usar botón LAP)',
        warmup: '1.2 km trote suave en Z2 (~6:35/km) + movilidad tobillos/cadera',
        main: '8 × 200 m en 54–58 seg (un punto más regulares y controlados que el 4:06 de hoy para proteger isquios y rodillas) con 1:30 caminando tras cada serie.',
        cooldown: '6 min caminar + estirar gemelos e isquios',
        planB: 'Si hoy duele algo: baja a 5×200 m suaves o 35 min bici Z2.',
        estMinutes: 40,
        estKm: 4.6
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Aeróbica 6.5 km (control deriva)',
        type: '🟢 Día de Zona 2 (Domingo 10 Ene)',
        rpe: '113 - 144 ppm (tope deriva 149 ppm) · ~6:30 → 6:55 /km',
        warmup: '400 ml agua con pizca de sal 45 min antes + 5 min caminar + 10 puentes glúteo',
        main: '6.5 km guiados por pulso. Al pasar el min 15 (km 2.5–3) si el pulso se va a 148–150 ppm, camina 45–60 seg para resetear pulsaciones y sigue cómodo. No luches contra la deriva apretando ritmo.',
        cooldown: '5 min caminar + rutina anti-rigidez 6 min',
        planB: 'Opción estructurada anti-deriva: 3 km Z2 + 1 min caminar + 3.5 km Z2.',
        estMinutes: 53,
        estKm: 6.5
      },
      run3: {
        title: '🔥 UMBRAL · 2 × 1.5 km a 5:48–5:58/km (Z4)',
        type: '🔥 Día de Umbral (Miércoles 13 Ene)',
        rpe: '5:48 - 5:58 /km (~8:50 por bloque) · 152 - 166 ppm · Recup 2:00',
        warmup: '1.5 km trote suave en Zona 2 (<144 ppm)',
        main: '2 bloques de 1.5 km seguidos en tu Zona 4 real (5:48–5:58/km) descansando 2:00 caminando entre bloques.',
        cooldown: '1 km trote suave/caminar + estirar',
        planB: 'Si notas fatiga: haz 2×1 km a 5:55/km y termina caminando.',
        estMinutes: 41,
        estKm: 5.5
      }
    }
  },
  {
    week: 3,
    dates: 'Vie 15 – Jue 21 Ene',
    phase: 'Semana 3 · Escalera 200/400 m + Zona 2 8K + Umbral 3K continuo',
    goal: 'Subir a series de 400 m en ~2:00, consolidar 8 km en Zona 2 y sostener 3 km seguidos a ritmo umbral (<6:00/km).',
    totalEstKm: '19 - 20 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · Escalera 4×200 m + 4×400 m',
        type: '⚡ Día de Series (Viernes 15 Ene)',
        rpe: '200m en 54-58s · 400m en 1:58-2:06 (4:55-5:15/km)',
        warmup: '1.5 km trote suave Z2 + movilidad tobillos/cadera',
        main: '4 × 200 m (54–58s, recup 1:20 andando) + 2 min caminar + 4 × 400 m (1:58–2:06, recup 1:50 andando).',
        cooldown: '6 min caminar + estirar gemelos',
        planB: 'Si molesta lumbar o rodilla: 35 min elíptica/bici con 6×1 min ágil.',
        estMinutes: 44,
        estKm: 5.4
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Larga 8 km (con reset de pulso)',
        type: '🟢 Día de Zona 2 (Domingo 17 Ene)',
        rpe: '113 - 144 ppm (tope 149 ppm en deriva) · ~6:25 → 6:50 /km',
        warmup: 'Bien hidratado + 5 min caminar rápido + 10 puentes de glúteo',
        main: '8 km en Zona 2. Mete 1 micro-pausa planificada de 45–60 seg caminando en el km 4 (min ~25) para bajar el pulso −15 ppm y completar la segunda mitad en Z2 limpia.',
        cooldown: '6 min caminar + estirar gemelos y cadera',
        planB: 'Si notas sobrecarga: 6 km Z2 o 45 min bici estática Zona 2.',
        estMinutes: 62,
        estKm: 8.0
      },
      run3: {
        title: '🔥 UMBRAL · 3 km continuos (sal suave por deriva)',
        type: '🔥 Día de Umbral (Miércoles 20 Ene)',
        rpe: 'Km 1: 5:58 (152-158 ppm) · Km 2-3: 5:50-5:55 (160-168 ppm Z4)',
        warmup: '1.5 km trote suave en Zona 2 (<142 ppm)',
        main: '3 km seguidos en Zona 4 (~17:45). CLAVE ANTI-DERIVA: empieza el km 1 tranquilo a 5:58/km para que el pulso suba gradualmente a 162–168 ppm en el km 3 sin reventar en Z5 (>169).',
        cooldown: '1 km trote suave/caminar + estirar',
        planB: 'Si hoy hay molestias: divídelo en 3×1 km con 1:30 andando.',
        estMinutes: 41,
        estKm: 5.5
      }
    }
  },
  {
    week: 4,
    dates: 'Vie 22 – Jue 28 Ene',
    phase: 'Semana 4 · Descarga Articular + Umbral 2×2 km (<5:55/km)',
    goal: 'Descargar ligeramente el volumen del domingo para asimilar tendones (ya con ~3 kg menos a 2400 kcal) y clavar 2×2 km en umbral.',
    totalEstKm: '17.5 - 18.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 6 × 200 m + 4 × 100 m técnicos',
        type: '⚡ Día de Series (Viernes 22 Ene)',
        rpe: '200m en 53-57s · 100m en 26-29s (fluido, sin forzar)',
        warmup: '1.5 km trote suave Z2 + movilidad',
        main: '6 × 200 m limpios (53–57s, recup 1:20 andando) + 4 × 100 m eléctricos pero controlados (26–29s, recup 1:00).',
        cooldown: '6 min caminar + estirar',
        planB: 'Si estás cansado del gym: 30 min bici suave Zona 2.',
        estMinutes: 38,
        estKm: 4.5
      },
      run2: {
        title: '🟢 ZONA 2 · Rodaje Descarga 6.5 km suaves',
        type: '🟢 Día de Zona 2 (Domingo 24 Ene)',
        rpe: '6:25 - 6:45 /km · Pulso cómodo < 142 ppm (Z2 baja)',
        warmup: '5 min caminar',
        main: '6.5 km facilísimos en Zona 2 baja. Semana clave para que rodillas, espinillas y lumbares lleguen nuevas a febrero.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: '40 min bici estática o elíptica suave.',
        estMinutes: 52,
        estKm: 6.5
      },
      run3: {
        title: '🔥 UMBRAL · 2 × 2 km a 5:45–5:55/km (Z4)',
        type: '🔥 Día de Umbral (Miércoles 27 Ene)',
        rpe: '5:45 - 5:55 /km (11:30-11:50 cada 2 km) · 155 - 167 ppm · Recup 2:00',
        warmup: '1.5 km trote suave Z2 + 2 rectas de 60 m',
        main: '2 bloques de 2 km en tu Zona 4 real descansando 2:00 caminando entre ambos. Aquí comprobarás cuánto más fácil va el 5:50/km con menos peso.',
        cooldown: '1 km caminar/trote suave + estirar bien',
        planB: 'Si hoy hay molestias: haz 4.5 km en Zona 2 suave.',
        estMinutes: 46,
        estKm: 6.5
      }
    }
  },
  {
    week: 5,
    dates: 'Vie 29 Ene – Jue 4 Feb',
    phase: 'Semana 5 · Series 6×400 m + Zona 2 9K + Umbral 4K continuo',
    goal: 'Empujar la economía de carrera en 400 m, llegar a 9 km en Zona 2 y sostener 4 km continuos por debajo de 6:00/km.',
    totalEstKm: '21 - 22 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 6 × 400 m rápidos (1:56–2:04)',
        type: '⚡ Día de Series (Viernes 29 Ene)',
        rpe: '400m en 1:56 - 2:04 (4:50 - 5:10 /km) · Recup 1:50 andando',
        warmup: '1.5 km trote suave Z2 + movilidad',
        main: '6 × 400 m sólidos en 1:56–2:04 con 1:50 caminando entre series. Te hará sentir que el 6:00/km del 10K es un paseo controlado.',
        cooldown: '6 min caminar + estirar gemelos',
        planB: 'Si notas sobrecarga: haz 6×200 m o 40 min bici con cambios.',
        estMinutes: 44,
        estKm: 5.5
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Larga 9 km (con 1-2 resets de pulso)',
        type: '🟢 Día de Zona 2 (Domingo 31 Ene)',
        rpe: '113 - 144 ppm (tope deriva 149) · ~6:20 → 6:45 /km',
        warmup: 'Hidratación previa + 5 min caminar + 10 puentes de glúteo',
        main: '9 km en Zona 2. Notarás que con ~4 kg menos la deriva tarda mucho más en aparecer (min 20-25). Aun así, camina 45 seg en el km 4.5 para resetear pulso y cuidar articulaciones.',
        cooldown: '7 min caminar + rutina anti-rigidez',
        planB: 'Si aparece molestia a mitad: para en 7 km sin forzar.',
        estMinutes: 66,
        estKm: 9.0
      },
      run3: {
        title: '🔥 UMBRAL · 4 km continuos (progresivo anti-deriva)',
        type: '🔥 Día de Umbral (Miércoles 3 Feb)',
        rpe: 'Km 1-2: 5:56-6:00 (154-160 ppm) · Km 3-4: 5:48-5:54 (162-168 ppm)',
        warmup: '1.5 km trote suave en Zona 2 (<142 ppm)',
        main: '4 km seguidos por debajo de 6:00/km (~23:40). Arranca los primeros 2 km con reserva para absorber la deriva del min 12–15 y cerrar fuerte en Z4 limpia.',
        cooldown: '1 km trote suave/caminar + estirar',
        planB: 'Si estás cansado: haz 2×2 km a 5:55/km con 2:00 andando.',
        estMinutes: 45,
        estKm: 6.5
      }
    }
  },
  {
    week: 6,
    dates: 'Vie 5 – Jue 11 Feb',
    phase: 'Semana 6 · Pico Pre-Carrera: 8×200 m + Zona 2 10K + Umbral 2×2.5K',
    goal: 'Semana cumbre (ya con ~5 kg menos): chispa fina, completar 10 km en Zona 2 pura para quitarte cualquier duda mental y umbral de 2×2.5 km.',
    totalEstKm: '22.5 - 23.5 km',
    sessions: {
      run1: {
        title: '⚡ SERIES · 8 × 200 m chispa + 4 × 100 m',
        type: '⚡ Día de Series (Viernes 5 Feb)',
        rpe: '200m en 52 - 56s · 100m en 26 - 28s (sueltos y elásticos)',
        warmup: '1.5 km trote suave Z2 + movilidad',
        main: '8 × 200 m en 52–56s (recup 1:20 andando) + 2 min caminar + 4 × 100 m fluidos en 26–28s (recup 1:00).',
        cooldown: '6 min caminar + gemelos',
        planB: 'Si hoy molesta algo: solo 6×200 m cómodos.',
        estMinutes: 42,
        estKm: 5.0
      },
      run2: {
        title: '🟢 ZONA 2 · Tirada Pico 10 km suaves (con reset km 5)',
        type: '🟢 Día de Zona 2 (Domingo 7 Feb)',
        rpe: '113 - 144 ppm (tope 149 ppm) · ~6:20 → 6:40 /km',
        warmup: 'Hidratación + 5 min caminar',
        main: '10 km tranquilos en Zona 2 pura (mete 45-60 seg caminando en el km 5 para resetear la deriva cardíaca y beber agua). Así sabes de sobra que tienes la distancia sin quemar piernas.',
        cooldown: '8 min caminar + estiramiento completo',
        planB: 'Si notas piernas cargadas: haz 8.5 km en Zona 2.',
        estMinutes: 72,
        estKm: 10.0
      },
      run3: {
        title: '🔥 UMBRAL · 2 × 2.5 km a 5:45–5:55/km',
        type: '🔥 Día de Umbral Específico (Miércoles 10 Feb)',
        rpe: '5:45 - 5:55 /km (~14:35 cada 2.5 km) · Z4 (155-168 ppm) · Recup 2:15',
        warmup: '1.5 km trote suave en Zona 2',
        main: 'Último umbral grande antes del 17 de febrero: 2 bloques de 2.5 km clavados a 5:45–5:55/km con 2:15 caminando entre ambos.',
        cooldown: '1 km caminar + estirar',
        planB: 'Si notas fatiga: haz 2×2 km a 5:55/km.',
        estMinutes: 49,
        estKm: 7.5
      }
    }
  },
  {
    week: 7,
    dates: 'Vie 12 – Mié 17 Feb',
    phase: 'Semana 7 · SEMANA DE CARRERA · 10K 17 FEBRERO',
    goal: 'Descargar fatiga por completo (elimina Pierna B del sábado o haz solo 20 min bici Z2), llenar depósitos y atacar el sub-60 min el miércoles 17 de febrero.',
    totalEstKm: '17 km (incluye 10K)',
    sessions: {
      run1: {
        title: '⚡ SERIES TAPERING · 2 km Z2 + 5×100 m',
        type: '⚡ Activación Series (Viernes 12 Feb)',
        rpe: '2 km Z2 (6:30) + 5×100m en 27-29s (recup 1:15)',
        warmup: '5 min caminar + movilidad',
        main: '2 km facilísimos en Zona 2 + 5 rectas de 100 m ágiles (sin fatigar). NOTA GYM: elimina Pierna B del sábado o haz solo 20 min bici Z2 + movilidad.',
        cooldown: '5 min caminar + estirar',
        planB: '25 min caminata rápida + movilidad.',
        estMinutes: 28,
        estKm: 3.5
      },
      run2: {
        title: '🟢 ZONA 2 TAPERING · 3.5 km facilísimos',
        type: '🟢 Soltura Zona 2 (Domingo 14 Feb)',
        rpe: '6:30 - 6:50 /km · Pulso < 140 ppm · Cero desgaste',
        warmup: '5 min caminar + movilidad',
        main: 'Solo 3.5 km muy suaves en Zona 2. Lunes 15 y Martes 16: descanso de piernas, duerme 8 h, bebe 3.5-4 L de agua y sube carbohidratos el martes.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: '20 min caminata tranquila + movilidad.',
        estMinutes: 30,
        estKm: 3.5
      },
      run3: {
        title: '🏁 DÍA DE CARRERA · ¡10K 17 FEBRERO (SUB-60 MIN)!',
        type: '🔥 CARRERA 10K · MIÉRCOLES 17 FEB',
        rpe: 'Km 1-3: 6:00-6:05 · Km 4-7: 5:52-5:58 · Km 8-10: 5:40-5:50',
        warmup: '8 min caminar + 4 min trote Z2 + 2 rectas de 60 m + movilidad tobillos/glúteo',
        main: 'ESTRATEGIA REALISTA SUB-60 MIN (basada en tu motor de Garmin):\n• Km 1–3: sal controlado a 6:00–6:05/km en Z3/Z4 baja (150–158 ppm).\n• Km 4–7: entra en tu Z4 real clavando 5:52–5:58/km.\n• Km 8–10: vacía el tanque en 5:40–5:50/km y revienta los 60 min (¡bajarás >10 min tu marca de 1:10!).',
        cooldown: '10 min caminar + agua/electrolitos + buena comida alta en proteína y carbohidratos',
        planB: 'Si hace viento o calor: mantén 6:00–6:05/km constantes y asegura tu mejor marca personal.',
        estMinutes: 59,
        estKm: 10.0
      }
    }
  }
];
