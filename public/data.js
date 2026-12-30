// Datos personalizados de Cristóbal · Reinicio 1 de Enero → 10K Febrero (8 semanas) + Meta -12 kg
// Enfoque Gym: PPL 3 días protegiendo lumbar/rodillas + refuerzo en Glúteo, Espalda baja/Lumbares, Tríceps y Antebrazos

const DEFAULT_PROFILE = {
  age: 33,
  heightCm: 190,
  weightKg: 112,
  startWeightKg: 112,
  targetWeightKg: 100, // Meta -12 kg desde el peso de arranque del 1 de enero
  sex: 'male',
  activityFactor: 1.48,
  deficitKcal: 600,     // Déficit sostenible (~0.5 - 0.75 kg/semana)
  raceDate: '2027-02-21',
  currentWeek: 1
};

// Horario semanal optimizado: Domingo (Gym LEGS) -> Lunes (Run 1) -> alternando hasta Sábado (Descanso Activo)
const WEEKLY_SCHEDULE = [
  { dayIndex: 0, short: 'DOM', name: 'Domingo',   type: 'gym',  key: 'legs', title: 'Gym · LEGS (Glúteo, Pierna y Lumbar)', subtitle: 'Glúteo + escudo rodilla/tobillo/espalda baja' },
  { dayIndex: 1, short: 'LUN', name: 'Lunes',     type: 'run',  key: 'run1', title: 'Running · Base Muy Suave', subtitle: 'Progresivo sin dolor · Plan B si molesta' },
  { dayIndex: 2, short: 'MAR', name: 'Martes',    type: 'gym',  key: 'push', title: 'Gym · PUSH (Empuje + Doble Tríceps)', subtitle: 'Pecho, hombro, doble tríceps y core lumbar' },
  { dayIndex: 3, short: 'MIÉ', name: 'Miércoles', type: 'run',  key: 'run2', title: 'Running · Control / Progresión', subtitle: 'Bloques cómodos para recuperar base' },
  { dayIndex: 4, short: 'JUE', name: 'Jueves',    type: 'gym',  key: 'pull', title: 'Gym · PULL (Espalda, Antebrazo y Lumbar)', subtitle: 'Tirón seguro + agarre + refuerzo espalda baja' },
  { dayIndex: 5, short: 'VIE', name: 'Viernes',   type: 'run',  key: 'run3', title: 'Running · Salida Larga Progresiva', subtitle: 'Sumar tiempo suave sin machacar articulaciones' },
  { dayIndex: 6, short: 'SÁB', name: 'Sábado',    type: 'rest', key: 'rest', title: 'Descanso Activo & Movilidad', subtitle: 'Caminata suave 30-45 min + rutina anti-rigidez' }
];

// Rutina PPL personalizada de Cristóbal (3 días · 50-60 min)
// Prioridades: 1) Glúteo (frec 2) · 2) Espalda baja / Lumbares seguras (frec 3) · 3) Tríceps (doble estímulo) · 4) Antebrazos (doble estímulo)
const GYM_ROUTINES = {
  legs: {
    id: 'legs',
    short: 'LEGS',
    dayShort: 'Dom',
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

// Zonas de Running realistas para el reinicio del 1 de enero (sin forzar articulaciones)
const RUNNING_ZONES = [
  { name: 'CaCo / Muy Suave (Z1-Z2)', pace: '7:15 - 8:00 /km', hr: '< 148 ppm', desc: 'Semanas 1-3: quema grasa, cero dolor en rodillas/espinillas y poder hablar cómodo' },
  { name: 'Rodaje Aeróbico (Zona 2)', pace: '6:45 - 7:15 /km', hr: '148 - 156 ppm', desc: 'Recuperar tu base aeróbica (tienes VO₂ 45 en memoria) sin sobrecargar lumbares' },
  { name: 'Ritmo 10K Febrero (Progresivo)', pace: '6:15 - 6:40 /km', hr: '156 - 165 ppm', desc: 'Objetivo inteligente: llegar entero y mejorar tu 1:10 con cabeza (ajustaremos al bajar peso)' }
];

// Plan 10K Febrero · Reinicio Progresivo Sin Lesiones (8 semanas exactas: 1 Ene → 21 Feb 2027)
// Diseñado tras parón de 2-3 semanas + peso extra + dolor lumbar/rodillas/espinillas.
// Incluye Plan B sin impacto en cada sesión para no perder cardio ni quema de grasa si un día duele algo.
const RUNNING_PLAN = [
  {
    week: 1,
    dates: '1 – 7 Ene',
    phase: 'Semana 1 · Desoxidar el cuerpo (cero dolor)',
    goal: 'Volver al movimiento sin impacto brusco. Quitar rigidez y avisar a rodillas, tobillos y lumbares de que volvemos.',
    totalEstKm: '8 - 9 km',
    sessions: {
      run1: {
        title: 'CaCo Muy Suave · 6× (1m trote + 2m andar)',
        type: 'Reinicio articular',
        rpe: 'Muy fácil (RPE 4/10) · Pulso < 148 ppm',
        warmup: '5 min caminar rápido + movilidad de tobillos, cadera y 6 Bird-Dog',
        main: '6 bloques de: 1 min trote MUY suave (pasos cortos y silenciosos) + 2 min caminando vivo. Aunque sientas que puedes correr más, respeta los descansos esta semana.',
        cooldown: '5 min caminar suave + estirar gemelos e isquios',
        planB: 'Si hoy duele rodilla, espinilla o lumbar (>4/10): 30 min caminata inclinada en cinta (8-10% a 4.5-5 km/h) o elíptica suave.',
        estMinutes: 28,
        estKm: 2.6
      },
      run2: {
        title: 'CaCo Suave · 6× (1:30 trote + 2m andar)',
        type: 'Adaptación tendones',
        rpe: 'Fácil (RPE 4-5/10) · Pulso < 150 ppm',
        warmup: '5 min caminar + movilidad tobillos/gemelos',
        main: '6 bloques de: 1 min 30 seg trote muy cómodo + 2 min caminar rápido. Postura alta, abdomen ligeramente activado para proteger lumbares.',
        cooldown: '5 min caminar + estiramiento suave',
        planB: 'Si notas sobrecarga: 30 min bici estática o elíptica manteniendo pulso en 130-145 ppm.',
        estMinutes: 31,
        estKm: 3.0
      },
      run3: {
        title: 'Salida Base · 7× (2m trote + 2m andar)',
        type: 'Resistencia inicial',
        rpe: 'Fácil (RPE 5/10) · Pulso < 150 ppm',
        warmup: '5 min caminar + 10 puentes de glúteo antes de salir',
        main: '7 bloques de: 2 min trote suave + 2 min caminar vivo (28 min totales). Busca pisada blanda y cadencia corta.',
        cooldown: '5 min caminar + gemelos y cadera',
        planB: 'Si hay dolor punzante: 35 min caminata rápida por terreno llano o cinta inclinada suave.',
        estMinutes: 38,
        estKm: 3.4
      }
    }
  },
  {
    week: 2,
    dates: '8 – 14 Ene',
    phase: 'Semana 2 · Despertar aeróbico',
    goal: 'Alargar los tramos de trote suave a 3-4 min mientras el cuerpo suelta la rigidez y baja el primer peso.',
    totalEstKm: '11 - 12 km',
    sessions: {
      run1: {
        title: 'CaCo Progresivo · 5× (3m trote + 2m andar)',
        type: 'Base suave',
        rpe: '7:15 - 7:45 /km · Pulso < 150 ppm',
        warmup: '5 min caminar + movilidad tobillos y cadera',
        main: '5 bloques de: 3 min trote muy tranquilo + 2 min caminar. Debes poder decir frases enteras sin ahogarte.',
        cooldown: '5 min caminar + estirar gemelos',
        planB: 'Si hoy molesta algo: 35 min elíptica o caminata inclinada (8-10%).',
        estMinutes: 35,
        estKm: 3.5
      },
      run2: {
        title: 'Bloques 4 min · 4× (4m trote + 2m andar)',
        type: 'Adaptación aeróbica',
        rpe: '7:10 - 7:40 /km · RPE 5/10',
        warmup: '5 min caminar + 2×10 elevaciones de talón suaves',
        main: '4 bloques de: 4 min trote suave continuo + 2 min caminar vivo. Mantén hombros relajados y zancada corta.',
        cooldown: '5 min caminar + estirar',
        planB: 'Si notas espinillas o lumbar cargados: cambia los 2 últimos bloques por caminar muy rápido.',
        estMinutes: 34,
        estKm: 3.6
      },
      run3: {
        title: 'Salida Larga CaCo · 5× (4m trote + 2m andar)',
        type: 'Resistencia Base',
        rpe: '7:15 - 7:45 /km · Pulso < 152 ppm',
        warmup: '5 min caminar + movilidad',
        main: '5 bloques de: 4 min trote cómodo + 2 min caminar (30 min de trabajo). Ya sumas 20 min reales corriendo sin forzar.',
        cooldown: '5 min caminar + rutina anti-rigidez en casa',
        planB: 'Si molesta rodilla: 40 min bici estática o elíptica en Zona 2.',
        estMinutes: 40,
        estKm: 4.3
      }
    }
  },
  {
    week: 3,
    dates: '15 – 21 Ene',
    phase: 'Semana 3 · Primeros bloques continuos',
    goal: 'Pasar de CaCo corto a correr 8-10-20 min seguidos muy suave, aprovechando tu memoria aeróbica.',
    totalEstKm: '13 - 14 km',
    sessions: {
      run1: {
        title: 'Bloques 7 min · 3× (7m trote + 2m andar)',
        type: 'Transición continua',
        rpe: '7:05 - 7:30 /km · Pulso < 152 ppm',
        warmup: '5 min caminar rápido + movilidad tobillos',
        main: '3 bloques de: 7 min trote suave + 2 min caminar. Frena si ves que el pulso pasa de 155.',
        cooldown: '5 min caminar + gemelos',
        planB: 'Si notas sobrecarga: haz 4×(4 min trote + 2 min andar) o 35 min elíptica.',
        estMinutes: 37,
        estKm: 4.0
      },
      run2: {
        title: 'Bloques 10 min · 2× (10m trote + 2:30 andar)',
        type: 'Control aeróbico',
        rpe: '7:00 - 7:25 /km · RPE 5/10',
        warmup: '5 min caminar + movilidad cadera',
        main: '2 bloques de 10 min de trote suave y constante con 2:30 caminando en medio. Concéntrate en no encoger el torso al cansarte.',
        cooldown: '5 min caminar + estirar',
        planB: 'Si molesta rodilla/espinilla: 35 min cinta inclinada al 10% o bici suave.',
        estMinutes: 33,
        estKm: 4.2
      },
      run3: {
        title: 'Hito · 22 min continuos suaves (+ pausa opcional)',
        type: 'Resistencia Base',
        rpe: '7:05 - 7:30 /km · Pulso ~150 ppm',
        warmup: '5 min caminar rápido',
        main: '22 min continuos a ritmo muy cómodo. Si en el minuto 12 notas cualquier tensión en lumbar o rodilla, camina 1 min y termina los 10 min restantes.',
        cooldown: '5 min caminar + estirar gemelos e isquios',
        planB: 'Opción conservadora: 12 min trote + 2 min caminar + 10 min trote.',
        estMinutes: 35,
        estKm: 5.0
      }
    }
  },
  {
    week: 4,
    dates: '22 – 28 Ene',
    phase: 'Semana 4 · Consolidar 5K + Descarga articular',
    goal: 'Asentar 5 km continuos cómodos sin subir demasiado el volumen para que tendones y rodillas asimilen el mes.',
    totalEstKm: '12.5 - 14 km',
    sessions: {
      run1: {
        title: 'Rodaje Suave · 24 min (~3.5 km)',
        type: 'Base Zona 2',
        rpe: '7:00 - 7:20 /km · Muy cómodo',
        warmup: '5 min caminar + movilidad',
        main: '24 min de trote continuo muy fácil. Notarás el pulso más bajo que en la semana 1.',
        cooldown: '5 min caminar + estirar',
        planB: 'Si estás cargado del gym: 30 min caminata inclinada o bici suave.',
        estMinutes: 34,
        estKm: 3.5
      },
      run2: {
        title: 'Progresivo Suave · 4 km',
        type: 'Control de ritmo',
        rpe: 'De 7:20 → 6:45 /km (sin apretar)',
        warmup: '5 min caminar',
        main: '2 km muy suaves (~7:20/km) + 1.5 km cómodos (~7:00/km) + últimos 500 m alegres (~6:40/km).',
        cooldown: '5 min caminar + gemelos',
        planB: 'Si hoy hay molestias: haz los 4 km enteros muy suaves o cambia a elíptica 35 min.',
        estMinutes: 38,
        estKm: 4.0
      },
      run3: {
        title: 'Tirada Continua · 5 km cómodos',
        type: 'Hito 5K',
        rpe: '6:55 - 7:15 /km · Pulso < 154 ppm',
        warmup: '5 min caminar + movilidad',
        main: '5 km seguidos disfrutando. Termina con sensación de poder haber corrido 1-2 km más.',
        cooldown: '5 min caminar + estiramientos completos',
        planB: 'Si notas fatiga articular: 2.5 km trote + 1 min andar + 2.5 km trote.',
        estMinutes: 45,
        estKm: 5.0
      }
    }
  },
  {
    week: 5,
    dates: '29 Ene – 4 Feb',
    phase: 'Semana 5 · Construir fondo + primera chispa',
    goal: 'Subir la tirada larga hacia 6.5 km y meter cambios de ritmo muy cortos para despertar zancada sin machacar.',
    totalEstKm: '16 - 17 km',
    sessions: {
      run1: {
        title: 'Rodaje Suave Zona 2 · 4.5 km',
        type: 'Base Aeróbica',
        rpe: '6:55 - 7:15 /km · Pulso < 152 ppm',
        warmup: '5 min caminar + movilidad',
        main: '4.5 km continuos muy controlados. Recupera piernas del gym del domingo.',
        cooldown: '5 min caminar + gemelos',
        planB: 'Si hoy hay sobrecarga: 35 min elíptica o bici en Zona 2.',
        estMinutes: 41,
        estKm: 4.5
      },
      run2: {
        title: 'Fartlek Suave · 5× (1m alegre + 2m muy suave)',
        type: 'Activación segura',
        rpe: 'Alegre: 6:10 - 6:25 /km · Recup: caminar/trote 7:30',
        warmup: '10 min trote muy suave (~7:20/km)',
        main: '5 bloques de: 1 min a ritmo alegre controlado (sin esprintar) + 2 min trotando muy suave o caminando.',
        cooldown: '8 min trote/caminar + estirar',
        planB: 'Si hoy duele rodilla o espinilla: salta el fartlek y haz 4 km muy suaves o 35 min bici.',
        estMinutes: 35,
        estKm: 5.0
      },
      run3: {
        title: 'Tirada Larga · 6.5 km suaves',
        type: 'Resistencia 10K',
        rpe: '6:55 - 7:15 /km · Pulso ~152 ppm',
        warmup: '5 min caminar + puentes de glúteo',
        main: '6.5 km continuos suaves. Si quieres cuidar aún más las articulaciones, camina 45 seg al llegar al km 3.5 y sigue.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: 'Opción sin impacto si duele algo: 45 min caminata rápida inclinada o elíptica.',
        estMinutes: 55,
        estKm: 6.5
      }
    }
  },
  {
    week: 6,
    dates: '5 – 11 Feb',
    phase: 'Semana 6 · Pico seguro pre-carrera',
    goal: 'Tu semana más completa: probar bloques a ritmo de carrera y llegar a 8.5 km cómodos para tener el 10K en el bolsillo.',
    totalEstKm: '19 - 20 km',
    sessions: {
      run1: {
        title: 'Rodaje Suave Zona 2 · 5 km',
        type: 'Base Aeróbica',
        rpe: '6:50 - 7:10 /km · Pulso < 152 ppm',
        warmup: '5 min caminar + movilidad',
        main: '5 km cómodos con pasos cortos y buena postura.',
        cooldown: '5 min caminar + gemelos',
        planB: 'Si notas piernas pesadas: 40 min bici estática suave.',
        estMinutes: 45,
        estKm: 5.0
      },
      run2: {
        title: 'Bloques Ritmo 10K · 3×1.5 km',
        type: 'Ritmo Carrera',
        rpe: '6:20 - 6:35 /km (o sensaciones RPE 6.5/10)',
        warmup: '8 min trote muy suave',
        main: '3 bloques de 1.5 km a tu ritmo realista de 10K + 2:30 caminando/trote muy suave entre bloques.',
        cooldown: '6 min caminar/trote suave',
        planB: 'Si hoy molesta algo: haz solo 2×1.5 km o rodaje suave de 4.5 km.',
        estMinutes: 48,
        estKm: 6.0
      },
      run3: {
        title: 'Tirada Larga Pico · 8.5 km suaves',
        type: 'Resistencia Pico',
        rpe: '6:50 - 7:10 /km · Pulso < 155 ppm',
        warmup: '5 min caminar',
        main: '8.5 km tranquilos (prueba ya zapatillas, ropa y desayuno del día 21). Puedes caminar 1 min en el km 5 para llegar fresco sin sobrecargar lumbares.',
        cooldown: '8 min caminar + estirar bien',
        planB: 'Si molesta rodilla a mitad: para en 6.5-7 km; con eso ya tienes fondo suficiente para el 10K.',
        estMinutes: 68,
        estKm: 8.5
      }
    }
  },
  {
    week: 7,
    dates: '12 – 18 Feb',
    phase: 'Semana 7 · Asimilación y confianza',
    goal: 'Bajar volumen un 15-20% para que desaparezca cualquier fatiga y fijar tu ritmo exacto de salida para el domingo 21.',
    totalEstKm: '15.5 - 16.5 km',
    sessions: {
      run1: {
        title: 'Rodaje Suave · 4.5 km',
        type: 'Descarga',
        rpe: '6:50 - 7:10 /km · Muy fácil',
        warmup: '5 min caminar + movilidad',
        main: '4.5 km relajados soltando piernas tras la tirada larga.',
        cooldown: '5 min caminar',
        planB: 'Si estás fatigado: 30 min caminata rápida + 10 min movilidad.',
        estMinutes: 40,
        estKm: 4.5
      },
      run2: {
        title: 'Ensayo Ritmo · 4×1 km cómodos',
        type: 'Ritmo 10K',
        rpe: '6:15 - 6:35 /km · Sensación de control total',
        warmup: '8 min trote suave',
        main: '4 bloques de 1 km exactos al ritmo con el que vas a salir el día 21 + 2 min caminando entre cada km. Debes terminar con ganas de más.',
        cooldown: '6 min trote/caminar',
        planB: 'Si hoy hay molestias: cambia por 4 km muy suaves.',
        estMinutes: 43,
        estKm: 5.5
      },
      run3: {
        title: 'Rodaje Medio · 6 km suaves',
        type: 'Descarga pre-carrera',
        rpe: '6:50 - 7:10 /km',
        warmup: '5 min caminar',
        main: '6 km cómodos para mantener chispa sin cansar piernas. Prioriza sueño (7-8 h) e hidratación esta semana.',
        cooldown: '5 min caminar + rutina anti-rigidez',
        planB: 'Si notas cualquier tirón: 35 min bici suave y descanso.',
        estMinutes: 50,
        estKm: 6.0
      }
    }
  },
  {
    week: 8,
    dates: '19 – 21 Feb',
    phase: 'Semana 8 · SEMANA DE CARRERA · 10K FEBRERO',
    goal: 'Piernas ligeras, cero dolor y carrera inteligente: salir conservador, disfrutar y mejorar tu 1:10 con salud.',
    totalEstKm: '14 km (incluye 10K)',
    sessions: {
      run1: {
        title: 'Soltura · 3.5 km muy suaves + 3 rectas',
        type: 'Tapering',
        rpe: '7:00 /km + 3 aceleraciones suaves de 15 seg',
        warmup: '5 min caminar + movilidad',
        main: '3.5 km facilísimos + 3 rectas progresivas de 15 seg (sin esprintar). NOTA GYM: esta semana haz LEGS al 50% de series y peso ligero para llegar volando.',
        cooldown: '5 min caminar + estirar',
        planB: 'Si notas piernas cargadas: solo 25 min caminata rápida + movilidad.',
        estMinutes: 32,
        estKm: 3.5
      },
      run2: {
        title: 'Activación sin impacto · 20 min caminar + movilidad',
        type: 'Descanso activo',
        rpe: 'Muy suave · Cero desgaste',
        warmup: 'Movilidad completa de tobillos, cadera y lumbar',
        main: 'Solo 20 min de caminata tranquila + tu rutina anti-rigidez de 6 min. Prepara dorsal, ropa, hidratación y cena normal rica en carbohidratos.',
        cooldown: 'Estiramientos suaves y a dormir pronto',
        planB: 'Descanso total si lo prefieres.',
        estMinutes: 26,
        estKm: 1.5
      },
      run3: {
        title: 'DÍA DE CARRERA · ¡10K FEBRERO (21 FEB)!',
        type: 'CARRERA 10K',
        rpe: 'Km 1-3: 6:45-6:55 · Km 4-7: 6:25-6:35 · Km 8-10: ¡todo lo que quede!',
        warmup: '10 min caminar + 3 min trote muy suave + movilidad de tobillos y glúteo',
        main: 'No caigas en la trampa de salir rápido con la adrenalina. Clava 3 km conservadores para cuidar lumbares y gemelos, entra en ritmo cómodo del 4 al 7, y aprieta en los últimos 2-3 km si el cuerpo responde. ¡A por esa meta y a seguir hacia tus -12 kg!',
        cooldown: '10 min caminar + agua/electrolitos + buena comida con proteína y carbohidratos',
        planB: 'Si aparece molestia fuerte en carrera: camina 30-45 seg en el avituallamiento y sigue disfrutando hasta meta.',
        estMinutes: 65,
        estKm: 10.0
      }
    }
  }
];
