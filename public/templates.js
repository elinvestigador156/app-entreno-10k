// Catálogo multi-rutina de Gimnasio (PPL, Torso/Pierna, Full Body, Weider, Personalizada) + Plan 5K

const GYM_PROGRAMS = {
  ppl: {
    id: 'ppl',
    name: 'Plan Cristóbal · PPL Refuerzo (3 días)',
    desc: 'PPL a medida: refuerza Glúteo, Espalda baja/Lumbar, Tríceps y Antebrazos en Lun, Mar y Jue dejando libres Viernes, Domingo y Miércoles para correr.',
    daysOrder: ['legs', 'push', 'pull'],
    dayMap: { legs: 1, push: 2, pull: 4 }, // Lun, Mar, Jue -> Running libre Vie, Dom, Mié (no seguidos)
    routines: null // usa GYM_ROUTINES de data.js
  },

  upper_lower: {
    id: 'upper_lower',
    name: 'Torso / Pierna Pro · Refuerzo + Bici Z2 (4 días)',
    desc: 'Frecuencia 2 completa (45-50 min pesas + 20 min bici Zona 2) en Sáb (Torso A), Lun (Pierna A), Mar (Torso B) y Jue (Pierna B), dejando SIEMPRE libres Viernes, Domingo y Miércoles para correr (nunca seguidos).',
    daysOrder: ['torso_a', 'pierna_a', 'torso_b', 'pierna_b'],
    dayMap: { torso_a: 6, pierna_a: 1, torso_b: 2, pierna_b: 4 }, // Sáb, Lun, Mar, Jue -> Running fijo Vie, Dom, Mié!
    routines: {
      torso_a: {
        id: 'torso_a', short: 'Torso A', dayShort: 'Sáb',
        name: 'TORSO A · Fuerza + Antebrazo (Flexores) + Bici Z2',
        focus: 'Pecho, Espalda segura, Hombro lateral, Tríceps y Antebrazo + 20 min Bici Z2',
        duration: '48 min pesas + 20 min bici Z2',
        warmup: '5 min remo o bici suave + movilidad de hombros/muñecas + 2 series ligeras de press inclinado.',
        exercises: [
          { id: 'ul_ta_1', svgKey: 'push_1', name: 'Press banca inclinado con mancuernas (30°)', alternatives: ['Press inclinado en máquina / Multipower', 'Press banca plano con barra'], sets: 4, reps: '6-8', restSec: 120, defaultWeight: 20, tip: 'Escápulas juntas, codos a 45° y controla la bajada 2 segundos. Deja 1-2 reps en reserva (RIR 1-2).' },
          { id: 'ul_ta_2', svgKey: 'pull_2', focusTags: ['🛡️ PROTEGE LUMBAR'], name: 'Remo en máquina con apoyo en pecho', alternatives: ['Remo con mancuerna a una mano en banco', 'Remo en polea baja (Gironda)'], sets: 4, reps: '8-10', restSec: 90, defaultWeight: 45, tip: 'El respaldo descarga al 100% la lumbar mientras construyes espalda media. Aprieta escápulas 1 seg atrás.' },
          { id: 'ul_ta_3', svgKey: 'push_3', name: 'Press militar sentado con respaldo', alternatives: ['Press de hombro en máquina', 'Press Arnold con mancuernas'], sets: 3, reps: '8-10', restSec: 90, defaultWeight: 12, tip: 'Espalda totalmente pegada al respaldo y abdomen firme para no arquear la lumbar.' },
          { id: 'ul_ta_4', svgKey: 'pull_1', name: 'Jalón al pecho agarre neutro', alternatives: ['Dominadas asistidas en máquina', 'Jalón agarre supino'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 50, tip: 'Lleva los codos hacia las caderas sacando pecho. Descomprime suavemente la columna.' },
          { id: 'ul_ta_5', svgKey: 'push_4', name: 'Elevaciones laterales con mancuernas', alternatives: ['Elevaciones laterales en polea baja', 'Elevaciones laterales en máquina'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 7, tip: 'Frecuencia 2 de hombro lateral: sube hasta la línea del hombro sin balancear el tronco.' },
          { id: 'ul_ta_6', svgKey: 'triceps_overhead', focusTags: ['💪 TRÍCEPS'], name: 'Extensión de tríceps sobre la cabeza en polea', alternatives: ['Press francés con mancuernas', 'Extensión sobre cabeza con mancuerna sentado'], sets: 3, reps: '10-12', restSec: 60, defaultWeight: 18, tip: 'Cabeza larga del tríceps en estiramiento: codos estables y extensión completa arriba.' },
          { id: 'ul_ta_7', svgKey: 'pull_6', focusTags: ['✊ ANTEBRAZO', 'BÍCEPS'], name: 'Curl martillo con mancuernas', alternatives: ['Curl martillo en polea con cuerda', 'Curl de bíceps con barra Z'], sets: 3, reps: '10-12', restSec: 60, defaultWeight: 10, tip: 'Complementario Antebrazo #1 (braquiorradial + bíceps): pulgares arriba, codos pegados y cero balanceo.' },
          { id: 'ul_ta_8', svgKey: 'wrist_curl', focusTags: ['✊ ANTEBRAZO'], name: 'Curl de muñeca en banco (o tras espalda)', alternatives: ['Curl de muñeca con barra por detrás de la espalda', 'Dead Hang colgado de barra (35-45 seg)'], sets: 3, reps: '15-20', restSec: 45, defaultWeight: 8, tip: 'Complementario Antebrazo #2 (flexores): hoy sábado puedes apretar antebrazo a fondo; mañana toca Zona 2 suave y el lunes Pierna A en máquinas.' },
          { id: 'ul_ta_9', svgKey: 'bike_z2', focusTags: ['🚴 ZONA 2'], name: 'Bicicleta estática Zona 2 (post-pesas)', alternatives: ['Caminata inclinada en cinta (8-10% · 20 min)', 'Elíptica suave Zona 2 (20 min)'], sets: 1, reps: '20 min', restSec: 0, defaultWeight: 0, tip: 'SIEMPRE después de las pesas. Pulso 130-148 ppm, cadencia ágil (75-85 rpm) y respiración cómoda para sumar base aeróbica y quemar grasa sin impacto.' }
        ]
      },
      pierna_a: {
        id: 'pierna_a', short: 'Pierna A', dayShort: 'Lun',
        name: 'PIERNA A · Cuádriceps, Glúteo, Lumbar + Bici Z2',
        focus: 'Cuádriceps seguro, Glúteo mayor, Isquios, Tobillos y Extensión Lumbar + 20 min Bici Z2',
        duration: '48 min pesas + 20 min bici Z2',
        warmup: '5 min bici muy suave + movilidad cadera/tobillo + 2×10 puente de glúteo + 2×6 Bird-Dog.',
        exercises: [
          { id: 'ul_pa_1', svgKey: 'legs_1', focusTags: ['🎯 GLÚTEO', '🦵 RODILLA'], name: 'Prensa de piernas 45° (pies medio-altos)', alternatives: ['Sentadilla Hack en máquina', 'Sentadilla Goblet controlada'], sets: 4, reps: '8-10', restSec: 120, defaultWeight: 80, tip: 'Pies algo altos en la plataforma: quita estrés a rodillas y lumbar y activa más el glúteo. No despegues el sacro del respaldo.' },
          { id: 'ul_pa_2', svgKey: 'hip_thrust', focusTags: ['🎯 GLÚTEO'], name: 'Hip Thrust en máquina o barra', alternatives: ['Puente de glúteo con mancuerna en banco', 'Patada de glúteo en polea baja'], sets: 4, reps: '8-10', restSec: 90, defaultWeight: 55, tip: 'Complementario Glúteo #1: espinillas verticales arriba, barbilla recogida y pausa 1-2 seg apretando glúteos sin arquear la lumbar.' },
          { id: 'ul_pa_3', svgKey: 'legs_3', name: 'Curl femoral sentado en máquina', alternatives: ['Curl femoral tumbado', 'Puente de glúteo isométrico en suelo'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 35, tip: 'Sentado estira más el isquio (más hipertrofia) y deja la espalda baja completamente descargada.' },
          { id: 'ul_pa_4', svgKey: 'lunge', focusTags: ['🎯 GLÚTEO', '🦵 RODILLA'], name: 'Zancada atrás o Sentadilla búlgara con apoyo', alternatives: ['Subida a cajón bajo controlada', 'Extensión de cuádriceps en máquina'], sets: 3, reps: '10 / lado', restSec: 75, defaultWeight: 10, tip: 'Inclina ligeramente el torso hacia delante para meter más glúteo y proteger la rodilla delantera.' },
          { id: 'ul_pa_5', svgKey: 'legs_5', focusTags: ['🦶 TOBILLO / ESPINILLA'], name: 'Elevación de gemelos en prensa o de pie', alternatives: ['Gemelos sentado en máquina', 'Elevación de talones en escalón'], sets: 4, reps: '12-15', restSec: 60, defaultWeight: 40, tip: 'Pausa real de 1 seg abajo estirando el talón y sube fuerte. Blindaje obligatorio si corres.' },
          { id: 'ul_pa_6', svgKey: 'back_ext', focusTags: ['🛡️ LUMBAR', '🎯 GLÚTEO'], name: 'Extensión lumbar en banco 45° (controlada)', alternatives: ['Bird-Dog con pausa 3 seg (8/lado)', 'Superman alterno lento en colchoneta'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 0, tip: 'Complementario Lumbar #1: sube apretando glúteos y FRENA al quedar en línea recta (nunca hiperextiendas hacia atrás).' },
          { id: 'ul_pa_7', svgKey: 'bike_z2', focusTags: ['🚴 ZONA 2'], name: 'Bicicleta estática Zona 2 (post-pesas)', alternatives: ['Elíptica suave Zona 2 (20 min)', 'Caminata suave en cinta (20 min)'], sets: 1, reps: '20 min', restSec: 0, defaultWeight: 0, tip: 'Tras día de pierna usa resistencia ligera y cadencia fluida (80-85 rpm): ayuda a soltar piernas y acelerar la recuperación.' }
        ]
      },
      torso_b: {
        id: 'torso_b', short: 'Torso B', dayShort: 'Mar',
        name: 'TORSO B · Hipertrofia, Postura, Core Lumbar + Bici Z2',
        focus: 'Espalda, Pecho completo, Hombro, Antebrazo (extensores) y Core Lumbar + 20 min Bici Z2',
        duration: '48-52 min pesas + 20 min bici Z2',
        warmup: '5 min elíptica/bici suave + rotaciones de manguito con goma + 2×8 gato-camello lumbar.',
        exercises: [
          { id: 'ul_tb_1', svgKey: 'pull_1', name: 'Jalón al pecho agarre ancho (o Dominadas asistidas)', alternatives: ['Dominadas asistidas en máquina', 'Jalón al pecho agarre neutro'], sets: 4, reps: '8-10', restSec: 90, defaultWeight: 50, tip: 'Inicia bajando hombros y tira de los codos hacia los bolsillos sin balancear la lumbar.' },
          { id: 'ul_tb_2', svgKey: 'push_2', name: 'Press de pecho en máquina convergente', alternatives: ['Press banca plano con mancuernas', 'Flexiones inclinadas controladas'], sets: 3, reps: '10-12', restSec: 90, defaultWeight: 45, tip: 'Respaldo firme para acumular volumen de pectoral de forma segura.' },
          { id: 'ul_tb_3', svgKey: 'peck_deck', name: 'Aperturas en máquina (Peck Deck) o Cruces polea', alternatives: ['Cruces en polea alta/media', 'Aperturas con mancuernas en banco'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 35, tip: 'Completa las 10 series semanales de pecho. Pausa 1 seg apretando al cerrar.' },
          { id: 'ul_tb_4', svgKey: 'pull_3', name: 'Remo en polea baja (Gironda)', alternatives: ['Remo con mancuerna a una mano en banco', 'Remo en máquina con apoyo en pecho'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 45, tip: 'Espalda erguida y fija, tira hacia el ombligo juntando escápulas.' },
          { id: 'ul_tb_5', svgKey: 'lat_cable', name: 'Elevaciones laterales en polea baja', alternatives: ['Elevaciones laterales con mancuernas', 'Elevaciones laterales en máquina'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 5, tip: 'Frecuencia 2 de hombro lateral con tensión constante desde el primer centímetro.' },
          { id: 'ul_tb_6', svgKey: 'pull_4', name: 'Facepull en polea alta', alternatives: ['Peck Deck inverso (pájaros máquina)', 'Pájaros con mancuernas sentado'], sets: 3, reps: '15', restSec: 60, defaultWeight: 15, tip: 'Tira hacia la frente separando la cuerda. Clave para postura y hombros sanos.' },
          { id: 'ul_tb_7', svgKey: 'push_5', focusTags: ['💪 TRÍCEPS'], name: 'Extensión de tríceps en polea alta con cuerda', alternatives: ['Extensión de tríceps barra V', 'Fondos en máquina de tríceps'], sets: 3, reps: '10-12', restSec: 60, defaultWeight: 20, tip: 'Codos pegados a las costillas y abre ligeramente la cuerda abajo 1 seg.' },
          { id: 'ul_tb_8', svgKey: 'curl_bar', focusTags: ['✊ ANTEBRAZO', 'BÍCEPS'], name: 'Curl inverso en barra Z o polea baja', alternatives: ['Curl martillo en polea con cuerda', 'Curl de bíceps en banco inclinado'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 15, tip: 'Complementario Antebrazo #3 (extensores y braquiorradial): agarre prono controlado para llegar con buen agarre al RDL del jueves.' },
          { id: 'ul_tb_9', svgKey: 'dead_bug', focusTags: ['🛡️ LUMBAR', 'CORE'], name: 'Dead Bug lento (o Pallof Press en polea)', alternatives: ['Pallof Press en polea (10/lado · pausa 2s)', 'Plancha abdominal (40 seg)'], sets: 3, reps: '10 / lado', restSec: 45, defaultWeight: 0, tip: 'Complementario Lumbar #2: zona lumbar SIEMPRE pegada al suelo al estirar brazo y pierna contrarios. Activa tu faja abdominal protectora.' },
          { id: 'ul_tb_10', svgKey: 'bike_z2', focusTags: ['🚴 ZONA 2'], name: 'Bicicleta estática Zona 2 (post-pesas)', alternatives: ['Caminata inclinada en cinta (8-10% · 20 min)', 'Elíptica suave Zona 2 (20 min)'], sets: 1, reps: '20 min', restSec: 0, defaultWeight: 0, tip: '20 min constantes en Zona 2 (130-144 ppm). Sin sprint final para llegar fresco al Umbral de carrera de mañana miércoles.' }
        ]
      },
      pierna_b: {
        id: 'pierna_b', short: 'Pierna B', dayShort: 'Jue',
        name: 'PIERNA B · Cadena Posterior, Glúteo, Agarre + Bici Z2',
        focus: 'RDL seguro, Glúteo completo, Cuádriceps, Sóleo, Lumbar McGill y Agarre + 20 min Bici Z2',
        duration: '48-50 min pesas + 20 min bici Z2',
        warmup: '5 min bici suave + 2×12 puente de glúteo + 2×8 bisagra de cadera sin peso.',
        exercises: [
          { id: 'ul_pb_1', svgKey: 'legs_2', focusTags: ['🎯 GLÚTEO', '🛡️ LUMBAR'], name: 'Peso muerto rumano (RDL) mancuernas o Multipower', alternatives: ['Peso muerto rumano con barra', 'Curl femoral sentado (si hoy molesta lumbar)'], sets: 4, reps: '8-10', restSec: 120, defaultWeight: 18, tip: 'El rey de la cadena posterior: espalda 100% neutra, cadera atrás hasta estirar isquios/glúteo y sube empujando cadera. Respeta RIR 2.' },
          { id: 'ul_pb_2', svgKey: 'squat', focusTags: ['🦵 RODILLA'], name: 'Sentadilla Hack en máquina o Sentadilla Goblet', alternatives: ['Prensa de piernas 45° pies altos', 'Zancadas atrás con mancuernas'], sets: 3, reps: '10-12', restSec: 90, defaultWeight: 22, tip: 'Frecuencia 2 de cuádriceps con el torso apoyado o estable para cuidar tu espalda baja.' },
          { id: 'ul_pb_3', svgKey: 'hip_thrust', focusTags: ['🎯 GLÚTEO'], name: 'Patada de glúteo en polea baja', alternatives: ['Puente de glúteo a 1 pierna (12/lado)', 'Hip Thrust en máquina'], sets: 3, reps: '12-15 / lado', restSec: 60, defaultWeight: 15, tip: 'Complementario Glúteo #2: aislamiento puro sin fatigar la espalda baja. Empuja atrás apretando 1 seg sin arquear lumbar.' },
          { id: 'ul_pb_4', svgKey: 'legs_6', focusTags: ['🎯 GLÚTEO', '🦵 RODILLA'], name: 'Abducción de cadera en máquina (ligeramente inclinado)', alternatives: ['Monster walk lateral con minibanda', 'Plancha lateral con elevación de pierna'], sets: 3, reps: '15-20', restSec: 45, defaultWeight: 35, tip: 'Complementario Glúteo medio: inclínate un poco hacia delante para maximizar fibras laterales y estabilizar pelvis/rodillas.' },
          { id: 'ul_pb_5', svgKey: 'calf_seated', focusTags: ['🦶 TOBILLO / ESPINILLA'], name: 'Elevación de gemelos sentado (sóleo)', alternatives: ['Gemelos en prensa', 'Elevación de talones en escalón'], sets: 4, reps: '15-20', restSec: 60, defaultWeight: 35, tip: 'El sóleo absorbe el mayor impacto al correr: pausa 1 seg abajo y sube controlado.' },
          { id: 'ul_pb_6', svgKey: 'back_ext', focusTags: ['🛡️ LUMBAR', 'CORE'], name: 'Bird-Dog (pausa 3s) + Plancha lateral', alternatives: ['Plancha lateral (35 seg/lado)', 'Extensión lumbar 45° ligera (12 reps)'], sets: 3, reps: '8 / lado', restSec: 45, defaultWeight: 0, tip: 'Complementario Lumbar #3 (McGill Big 3): cero rotación de cadera, aprieta puño y talón 3 seg en cada rep.' },
          { id: 'ul_pb_7', svgKey: 'forearm_carry', focusTags: ['✊ ANTEBRAZO', '🛡️ LUMBAR'], name: 'Paseo del granjero (Farmer\'s Walk) o Dead Hang', alternatives: ['Suitcase Carry a una mano (30s/lado)', 'Dead Hang colgado de barra (35-45 seg)'], sets: 3, reps: '35-45 seg', restSec: 60, defaultWeight: 22, tip: 'Al final tras el RDL: dispara el agarre y la estabilidad lumbar, y tienes todo el fin de semana para recuperar manos.' },
          { id: 'ul_pb_8', svgKey: 'bike_z2', focusTags: ['🚴 ZONA 2'], name: 'Bicicleta estática Zona 2 (post-pesas)', alternatives: ['Elíptica suave Zona 2 (20 min)', 'Caminata suave en cinta (20 min)'], sets: 1, reps: '20 min', restSec: 0, defaultWeight: 0, tip: 'Cierre perfecto de la semana de fuerza: 20 min suaves en Zona 2 (130-148 ppm) para descargar isquios y glúteos.' }
        ]
      }
    }
  },

  full_body: {
    id: 'full_body',
    name: 'Full Body (3 días)',
    desc: 'Trabaja todo el cuerpo en cada sesión. Máxima eficiencia con 3 días de gimnasio.',
    daysOrder: ['fb_a', 'fb_b', 'fb_c'],
    dayMap: { fb_a: 1, fb_b: 3, fb_c: 5 }, // Lun, Mié, Vie
    routines: {
      fb_a: {
        id: 'fb_a', short: 'Full A', dayShort: 'Lun',
        name: 'FULL BODY A',
        focus: 'Pierna + Empuje + Tirón + Core',
        duration: '50-55 min',
        warmup: '5 min bici + movilidad articular general.',
        exercises: [
          { id: 'fb_a_1', svgKey: 'legs_1', name: 'Prensa de piernas 45°', alternatives: ['Sentadilla Goblet', 'Sentadilla Hack'], sets: 4, reps: '10-12', restSec: 90, defaultWeight: 80, tip: 'Base del tren inferior.' },
          { id: 'fb_a_2', svgKey: 'push_1', name: 'Press inclinado con mancuernas', alternatives: ['Press pecho máquina', 'Press banca'], sets: 3, reps: '8-10', restSec: 90, defaultWeight: 18, tip: 'Controla la bajada.' },
          { id: 'fb_a_3', svgKey: 'pull_1', name: 'Jalón al pecho', alternatives: ['Dominadas asistidas', 'Remo polea baja'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 50, tip: 'Codos hacia abajo y atrás.' },
          { id: 'fb_a_4', svgKey: 'push_4', name: 'Elevaciones laterales con mancuernas', alternatives: ['Laterales polea', 'Press hombro'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 7, tip: 'Sin balanceo.' },
          { id: 'fb_a_5', svgKey: 'push_6', name: 'Plancha abdominal', alternatives: ['Dead bug', 'Pallof press'], sets: 3, reps: '35-45 seg', restSec: 45, defaultWeight: 0, tip: 'Core firme y alineado.' }
        ]
      },
      fb_b: {
        id: 'fb_b', short: 'Full B', dayShort: 'Mié',
        name: 'FULL BODY B',
        focus: 'Cadena posterior + Hombro + Espalda + Brazos',
        duration: '50-55 min',
        warmup: '5 min remo suave + movilidad hombros/cadera.',
        exercises: [
          { id: 'fb_b_1', svgKey: 'legs_2', name: 'Peso muerto rumano con mancuernas', alternatives: ['Curl femoral', 'Hip Thrust'], sets: 4, reps: '10-12', restSec: 90, defaultWeight: 16, tip: 'Bisagra de cadera, espalda recta.' },
          { id: 'fb_b_2', svgKey: 'push_3', name: 'Press militar sentado', alternatives: ['Press hombro máquina', 'Press inclinado'], sets: 3, reps: '10-12', restSec: 90, defaultWeight: 12, tip: 'Sube vertical sin arquear lumbar.' },
          { id: 'fb_b_3', svgKey: 'pull_2', name: 'Remo en máquina con apoyo en pecho', alternatives: ['Remo Gironda', 'Remo mancuerna'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 45, tip: 'Aprieta espalda 1 seg.' },
          { id: 'fb_b_4', svgKey: 'pull_5', name: 'Curl bíceps con mancuernas', alternatives: ['Curl barra Z', 'Curl martillo'], sets: 3, reps: '12', restSec: 60, defaultWeight: 10, tip: 'Recorrido limpio.' },
          { id: 'fb_b_5', svgKey: 'push_5', name: 'Extensión tríceps en polea', alternatives: ['Fondos máquina', 'Extensión barra V'], sets: 3, reps: '12', restSec: 60, defaultWeight: 20, tip: 'Abre la cuerda abajo.' }
        ]
      },
      fb_c: {
        id: 'fb_c', short: 'Full C', dayShort: 'Vie',
        name: 'FULL BODY C',
        focus: 'Pierna unilateral + Pecho + Espalda + Postura',
        duration: '50-55 min',
        warmup: '5 min elíptica + 2x12 sentadillas al aire.',
        exercises: [
          { id: 'fb_c_1', svgKey: 'legs_4', name: 'Extensión cuádriceps + Curl femoral', alternatives: ['Zancadas atrás', 'Prensa'], sets: 3, reps: '12-15', restSec: 75, defaultWeight: 35, tip: 'Control total en todo el recorrido.' },
          { id: 'fb_c_2', svgKey: 'push_2', name: 'Press pecho en máquina convergente', alternatives: ['Peck Deck', 'Flexiones'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 45, tip: 'Empuje constante.' },
          { id: 'fb_c_3', svgKey: 'pull_3', name: 'Remo en polea baja (Gironda)', alternatives: ['Jalón neutro', 'Remo máquina'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 45, tip: 'Lleva el agarre al ombligo.' },
          { id: 'fb_c_4', svgKey: 'pull_4', name: 'Facepull en polea alta', alternatives: ['Pájaros máquina', 'Elevaciones laterales'], sets: 3, reps: '15', restSec: 60, defaultWeight: 15, tip: 'Salud de hombros y postura.' },
          { id: 'fb_c_5', svgKey: 'legs_5', name: 'Elevación de gemelos', alternatives: ['Gemelos sentado', 'Abducción cadera'], sets: 4, reps: '15-20', restSec: 60, defaultWeight: 40, tip: 'Pausa 1 seg abajo y arriba.' }
        ]
      }
    }
  },

  weider: {
    id: 'weider',
    name: 'Weider · Por músculo (5 días)',
    desc: 'Un grupo muscular principal por día: Pecho, Espalda, Pierna, Hombro y Brazos.',
    daysOrder: ['w_pecho', 'w_espalda', 'w_pierna', 'w_hombro', 'w_brazos'],
    dayMap: { w_pecho: 1, w_espalda: 2, w_pierna: 3, w_hombro: 4, w_brazos: 5 }, // Lun..Vie
    routines: {
      w_pecho: {
        id: 'w_pecho', short: 'Pecho', dayShort: 'Lun',
        name: 'WEIDER · Pecho y Core',
        focus: 'Pectoral superior, medio e inferior',
        duration: '45-55 min',
        warmup: '5 min bici + movilidad de hombros.',
        exercises: [
          { id: 'wd_p1', svgKey: 'push_1', name: 'Press inclinado con mancuernas', alternatives: ['Press inclinado Multipower', 'Press banca'], sets: 4, reps: '8-10', restSec: 90, defaultWeight: 20, tip: 'Escápulas retraídas.' },
          { id: 'wd_p2', svgKey: 'push_2', name: 'Press de pecho en máquina convergente', alternatives: ['Press banca plano', 'Fondos asistidos'], sets: 4, reps: '10-12', restSec: 75, defaultWeight: 45, tip: 'Controla el retorno.' },
          { id: 'wd_p3', svgKey: 'push_2', name: 'Aperturas en máquina (Peck Deck)', alternatives: ['Cruces en polea', 'Aperturas mancuernas'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 35, tip: 'Aprieta el pectoral 1 seg al cerrar.' },
          { id: 'wd_p4', svgKey: 'push_6', name: 'Plancha abdominal', alternatives: ['Crunch en polea', 'Elevación de piernas'], sets: 3, reps: '45 seg', restSec: 45, defaultWeight: 0, tip: 'Abdomen en tensión constante.' }
        ]
      },
      w_espalda: {
        id: 'w_espalda', short: 'Espalda', dayShort: 'Mar',
        name: 'WEIDER · Espalda',
        focus: 'Dorsal ancho, romboides y trapecio',
        duration: '45-55 min',
        warmup: '5 min remo suave + dislocaciones con banda.',
        exercises: [
          { id: 'wd_e1', svgKey: 'pull_1', name: 'Jalón al pecho agarre ancho', alternatives: ['Dominadas asistidas', 'Jalón neutro'], sets: 4, reps: '8-10', restSec: 90, defaultWeight: 50, tip: 'Codos hacia las caderas.' },
          { id: 'wd_e2', svgKey: 'pull_2', name: 'Remo en máquina con apoyo en pecho', alternatives: ['Remo mancuerna', 'Remo barra T'], sets: 4, reps: '10-12', restSec: 90, defaultWeight: 45, tip: 'Aprieta escápulas atrás.' },
          { id: 'wd_e3', svgKey: 'pull_3', name: 'Remo en polea baja (Gironda)', alternatives: ['Pullover polea', 'Remo unilateral'], sets: 3, reps: '10-12', restSec: 75, defaultWeight: 45, tip: 'Espalda neutra.' },
          { id: 'wd_e4', svgKey: 'pull_4', name: 'Facepull en polea alta', alternatives: ['Pájaros en máquina', 'Encogimientos'], sets: 3, reps: '15', restSec: 60, defaultWeight: 15, tip: 'Tira hacia la frente.' }
        ]
      },
      w_pierna: {
        id: 'w_pierna', short: 'Pierna', dayShort: 'Mié',
        name: 'WEIDER · Pierna completa',
        focus: 'Cuádriceps, Isquios, Glúteo y Gemelos',
        duration: '55-60 min',
        warmup: '6 min bici + movilidad de cadera y tobillo.',
        exercises: [
          { id: 'wd_l1', svgKey: 'legs_1', name: 'Prensa de piernas 45°', alternatives: ['Sentadilla Hack', 'Sentadilla Goblet'], sets: 4, reps: '10-12', restSec: 90, defaultWeight: 80, tip: 'Recorrido controlado.' },
          { id: 'wd_l2', svgKey: 'legs_2', name: 'Peso muerto rumano con mancuernas', alternatives: ['Hip Thrust', 'Peso muerto barra'], sets: 4, reps: '10-12', restSec: 90, defaultWeight: 16, tip: 'Siente el estiramiento en isquios.' },
          { id: 'wd_l3', svgKey: 'legs_4', name: 'Extensión de cuádriceps', alternatives: ['Zancadas atrás', 'Prensa unilateral'], sets: 3, reps: '12-15', restSec: 75, defaultWeight: 35, tip: 'Sin rebote.' },
          { id: 'wd_l4', svgKey: 'legs_3', name: 'Curl femoral sentado o tumbado', alternatives: ['Puente glúteo', 'Femoral de pie'], sets: 3, reps: '12-15', restSec: 75, defaultWeight: 35, tip: 'Bajada lenta.' },
          { id: 'wd_l5', svgKey: 'legs_5', name: 'Elevación de gemelos', alternatives: ['Gemelos sentado', 'Talones en escalón'], sets: 4, reps: '15-20', restSec: 60, defaultWeight: 40, tip: 'Pausa abajo y arriba.' }
        ]
      },
      w_hombro: {
        id: 'w_hombro', short: 'Hombro', dayShort: 'Jue',
        name: 'WEIDER · Hombro y Trapecio',
        focus: 'Deltoides anterior, lateral y posterior',
        duration: '45 min',
        warmup: '5 min rotaciones de manguito rotador con banda.',
        exercises: [
          { id: 'wd_h1', svgKey: 'push_3', name: 'Press militar sentado con mancuernas', alternatives: ['Press hombro máquina', 'Press Arnold'], sets: 4, reps: '8-10', restSec: 90, defaultWeight: 12, tip: 'No arquees la espalda.' },
          { id: 'wd_h2', svgKey: 'push_4', name: 'Elevaciones laterales con mancuernas', alternatives: ['Laterales en polea', 'Laterales en máquina'], sets: 4, reps: '12-15', restSec: 60, defaultWeight: 7, tip: 'Controla la bajada.' },
          { id: 'wd_h3', svgKey: 'pull_4', name: 'Facepull / Pájaros posteriores', alternatives: ['Peck Deck inverso', 'Pájaros mancuernas'], sets: 4, reps: '15', restSec: 60, defaultWeight: 15, tip: 'Aísla el hombro posterior.' },
          { id: 'wd_h4', svgKey: 'push_6', name: 'Plancha lateral / Core', alternatives: ['Plancha frontal', 'Pallof press'], sets: 3, reps: '35 seg', restSec: 45, defaultWeight: 0, tip: 'Cadera alta y firme.' }
        ]
      },
      w_brazos: {
        id: 'w_brazos', short: 'Brazos', dayShort: 'Vie',
        name: 'WEIDER · Bíceps y Tríceps',
        focus: 'Bíceps, Braquial y Tríceps',
        duration: '45 min',
        warmup: '5 min movilidad de codos y muñecas.',
        exercises: [
          { id: 'wd_b1', svgKey: 'pull_5', name: 'Curl de bíceps con mancuernas', alternatives: ['Curl barra Z', 'Curl predicador'], sets: 4, reps: '10-12', restSec: 60, defaultWeight: 10, tip: 'Sin balanceo.' },
          { id: 'wd_b2', svgKey: 'push_5', name: 'Extensión de tríceps en polea con cuerda', alternatives: ['Press francés', 'Fondos máquina'], sets: 4, reps: '10-12', restSec: 60, defaultWeight: 20, tip: 'Codos pegados.' },
          { id: 'wd_b3', svgKey: 'pull_6', name: 'Curl martillo con mancuernas', alternatives: ['Curl cuerda polea', 'Curl concentrado'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 10, tip: 'Trabaja braquial y antebrazo.' },
          { id: 'wd_b4', svgKey: 'push_5', name: 'Extensión de tríceps por encima de la cabeza', alternatives: ['Patada tríceps', 'Polea barra V'], sets: 3, reps: '12-15', restSec: 60, defaultWeight: 15, tip: 'Estira bien la cabeza larga.' }
        ]
      }
    }
  },

  custom: {
    id: 'custom',
    name: 'Personalizada (A tu medida)',
    desc: 'Construye tu propia rutina con el botón «+ Añadir ejercicio propio» en cada día.',
    daysOrder: ['c_dia1', 'c_dia2', 'c_dia3'],
    dayMap: { c_dia1: 1, c_dia2: 3, c_dia3: 5 },
    routines: {
      c_dia1: {
        id: 'c_dia1', short: 'Día 1', dayShort: 'Lun',
        name: 'MI RUTINA · Día 1',
        focus: 'Añade abajo los ejercicios que prefieras',
        duration: '45-60 min',
        warmup: '5 min movilidad y calentamiento ligero.',
        exercises: [
          { id: 'cust_d1_1', svgKey: 'push_1', name: 'Ejercicio principal Día 1 (Press / Empuje)', alternatives: ['Press inclinado mancuernas', 'Press en máquina'], sets: 3, reps: '10-12', restSec: 90, defaultWeight: 20, tip: 'Usa «+ Añadir ejercicio propio» abajo para completar tu día.' }
        ]
      },
      c_dia2: {
        id: 'c_dia2', short: 'Día 2', dayShort: 'Mié',
        name: 'MI RUTINA · Día 2',
        focus: 'Añade abajo los ejercicios que prefieras',
        duration: '45-60 min',
        warmup: '5 min movilidad y calentamiento ligero.',
        exercises: [
          { id: 'cust_d2_1', svgKey: 'pull_1', name: 'Ejercicio principal Día 2 (Tirón / Espalda)', alternatives: ['Jalón al pecho', 'Remo en máquina'], sets: 3, reps: '10-12', restSec: 90, defaultWeight: 40, tip: 'Usa «+ Añadir ejercicio propio» abajo para completar tu día.' }
        ]
      },
      c_dia3: {
        id: 'c_dia3', short: 'Día 3', dayShort: 'Vie',
        name: 'MI RUTINA · Día 3',
        focus: 'Añade abajo los ejercicios que prefieras',
        duration: '45-60 min',
        warmup: '5 min movilidad y calentamiento ligero.',
        exercises: [
          { id: 'cust_d3_1', svgKey: 'legs_1', name: 'Ejercicio principal Día 3 (Pierna / Core)', alternatives: ['Prensa de piernas', 'Sentadilla Goblet'], sets: 3, reps: '10-12', restSec: 90, defaultWeight: 60, tip: 'Usa «+ Añadir ejercicio propio» abajo para completar tu día.' }
        ]
      }
    }
  }
};

// Plan 5K (10 semanas progresivo para amigos que preparan 5K o empiezan a correr)
const RUNNING_PLAN_5K = [
  { week: 1, phase: 'Fase 1 · Base suave 5K', goal: 'Crear hábito de 3 salidas cómodas sin ahogarse.', totalEstKm: '9 - 10 km', sessions: {
    run1: { title: 'CaCo Suave · 24 min', type: 'Base', rpe: 'RPE 4-5 / 10', warmup: '5 min caminar rápido', main: '6× (2 min trote suave + 2 min caminar).', cooldown: '5 min caminar + estirar', estMinutes: 34, estKm: 3.0 },
    run2: { title: 'CaCo Controlado · 25 min', type: 'Adaptación', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '5× (3 min trote suave + 2 min caminar).', cooldown: '5 min caminar', estMinutes: 35, estKm: 3.2 },
    run3: { title: 'Salida Larga · 28 min', type: 'Resistencia', rpe: 'RPE 4-5 / 10', warmup: '5 min caminar', main: '7× (2 min trote + 2 min caminar).', cooldown: '5 min caminar + gemelos', estMinutes: 38, estKm: 3.5 }
  }},
  { week: 2, phase: 'Fase 1 · Bloques de 4-5 min', goal: 'Alargar los tramos de trote suave.', totalEstKm: '10 - 11 km', sessions: {
    run1: { title: 'Bloques 4 min · 24 min', type: 'Base', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '4× (4 min trote suave + 2 min caminar).', cooldown: '5 min caminar', estMinutes: 34, estKm: 3.5 },
    run2: { title: 'Cambios Suaves · 25 min', type: 'Ritmo', rpe: 'RPE 5-6 / 10', warmup: '5 min caminar', main: '5× (3 min trote alegre + 2 min caminar).', cooldown: '5 min caminar', estMinutes: 35, estKm: 3.5 },
    run3: { title: 'Salida Larga · 30 min', type: 'Resistencia', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '4× (5 min trote suave + 2.5 min caminar).', cooldown: '5 min caminar', estMinutes: 40, estKm: 4.0 }
  }},
  { week: 3, phase: 'Fase 2 · Hacia 15 min continuos', goal: 'Correr tramos de 8 a 12 min seguidos.', totalEstKm: '11 - 12 km', sessions: {
    run1: { title: 'Bloques 8 min · 26 min', type: 'Base', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '3× (7 min trote suave + 2 min caminar).', cooldown: '5 min caminar', estMinutes: 36, estKm: 3.8 },
    run2: { title: 'Fartlek 5×1 min', type: 'Chispa', rpe: 'RPE 6 / 10', warmup: '5 min caminar + 5 min trote', main: '5× (1 min vivo + 2 min caminar/trote muy suave).', cooldown: '5 min caminar', estMinutes: 30, estKm: 3.5 },
    run3: { title: 'Continuo 15 min + 5 min', type: 'Hito', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '15 min trote continuo suave + 3 min caminar + 5 min trote.', cooldown: '5 min caminar', estMinutes: 33, estKm: 4.2 }
  }},
  { week: 4, phase: 'Fase 2 · Primeros 20 min seguidos', goal: 'Consolidar carrera continua cómoda.', totalEstKm: '11 - 13 km', sessions: {
    run1: { title: 'Continuo 18 min', type: 'Base', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '18 min de trote suave continuo.', cooldown: '5 min caminar', estMinutes: 28, estKm: 3.5 },
    run2: { title: 'Bloques 2×10 min', type: 'Control', rpe: 'RPE 5-6 / 10', warmup: '5 min caminar', main: '2× (10 min trote cómodo + 2 min caminar).', cooldown: '5 min caminar', estMinutes: 34, estKm: 4.0 },
    run3: { title: 'Continuo 22 min', type: 'Resistencia', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '22 min continuos a ritmo conversacional.', cooldown: '5 min caminar', estMinutes: 32, estKm: 4.5 }
  }},
  { week: 5, phase: 'Fase 3 · Consolidación 4 km', goal: 'Acercarte a los 4-4.5 km sin parar.', totalEstKm: '12 - 14 km', sessions: {
    run1: { title: 'Rodaje 22 min', type: 'Base', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '22 min suaves.', cooldown: '5 min caminar', estMinutes: 32, estKm: 4.0 },
    run2: { title: 'Series 4×400 m', type: 'Velocidad', rpe: 'RPE 6.5 / 10', warmup: '8 min trote suave', main: '4×400 m alegres + 2 min caminar.', cooldown: '5 min caminar', estMinutes: 32, estKm: 4.0 },
    run3: { title: 'Tirada Larga 28 min (~4.5 km)', type: 'Resistencia', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '28 min trote suave continuo.', cooldown: '5 min caminar', estMinutes: 38, estKm: 4.8 }
  }},
  { week: 6, phase: 'Fase 3 · Descarga y 5K', goal: 'Completar tus primeros 5 km continuos.', totalEstKm: '12 - 14 km', sessions: {
    run1: { title: 'Rodaje Suave 20 min', type: 'Descarga', rpe: 'RPE 4-5 / 10', warmup: '5 min caminar', main: '20 min muy fáciles.', cooldown: '5 min caminar', estMinutes: 30, estKm: 3.5 },
    run2: { title: 'Progresivo 22 min', type: 'Ritmo', rpe: 'RPE 5 → 6.5', warmup: '5 min caminar', main: '12 min suaves + 10 min ritmo cómodo.', cooldown: '5 min caminar', estMinutes: 32, estKm: 4.0 },
    run3: { title: 'Hito · 5 km continuos', type: '5K', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '5 km continuos sin mirar el ritmo, solo disfrutar.', cooldown: '5 min caminar', estMinutes: 40, estKm: 5.0 }
  }},
  { week: 7, phase: 'Fase 4 · Mejorar ritmo 5K', goal: 'Aumentar velocidad en 5 km.', totalEstKm: '14 - 16 km', sessions: {
    run1: { title: 'Rodaje 4 km suaves', type: 'Base', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '4 km muy cómodos.', cooldown: '5 min caminar', estMinutes: 32, estKm: 4.0 },
    run2: { title: 'Series 3×1 km Ritmo 5K', type: 'Específico', rpe: 'RPE 7 / 10', warmup: '8 min trote suave', main: '3×1 km a ritmo objetivo 5K + 2:30 caminar.', cooldown: '5 min caminar', estMinutes: 36, estKm: 5.0 },
    run3: { title: 'Tirada Larga 6 km suaves', type: 'Resistencia', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '6 km cómodos para ir sobrado en 5K.', cooldown: '5 min caminar', estMinutes: 46, estKm: 6.0 }
  }},
  { week: 8, phase: 'Fase 4 · Ritmo objetivo', goal: 'Consolidar bloques rápidos.', totalEstKm: '15 - 16 km', sessions: {
    run1: { title: 'Rodaje 4 km', type: 'Base', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '4 km suaves.', cooldown: '5 min caminar', estMinutes: 32, estKm: 4.0 },
    run2: { title: 'Series 2×1.5 km', type: 'Ritmo 5K', rpe: 'RPE 7 / 10', warmup: '8 min trote suave', main: '2×1.5 km a ritmo objetivo + 3 min caminar.', cooldown: '5 min caminar', estMinutes: 38, estKm: 5.0 },
    run3: { title: 'Tirada Larga 6.5 km', type: 'Resistencia', rpe: 'RPE 5 / 10', warmup: '5 min caminar', main: '6.5 km suaves.', cooldown: '5 min caminar', estMinutes: 48, estKm: 6.5 }
  }},
  { week: 9, phase: 'Fase 5 · Afinado 5K', goal: 'Mantener frescura y chispa.', totalEstKm: '12 - 13 km', sessions: {
    run1: { title: 'Rodaje 3.5 km', type: 'Base', rpe: 'RPE 4-5 / 10', warmup: '5 min caminar', main: '3.5 km fáciles.', cooldown: '5 min caminar', estMinutes: 28, estKm: 3.5 },
    run2: { title: 'Simulacro 2.5 km ritmo 5K', type: 'Ritmo', rpe: 'RPE 6.5 / 10', warmup: '8 min trote', main: '2.5 km a ritmo de carrera.', cooldown: '5 min caminar', estMinutes: 30, estKm: 4.0 },
    run3: { title: 'Rodaje 5 km suaves', type: 'Mantenimiento', rpe: 'RPE 4-5 / 10', warmup: '5 min caminar', main: '5 km cómodos.', cooldown: '5 min caminar', estMinutes: 38, estKm: 5.0 }
  }},
  { week: 10, phase: 'Fase 6 · SEMANA DE CARRERA 5K', goal: 'Piernas frescas y a por tu mejor 5K.', totalEstKm: '10 km', sessions: {
    run1: { title: 'Soltura 3 km + 3 rectas', type: 'Tapering', rpe: 'RPE 4 / 10', warmup: '5 min caminar', main: '3 km muy suaves + 3 rectas de 15 seg.', cooldown: '5 min caminar', estMinutes: 25, estKm: 3.0 },
    run2: { title: 'Activación 2 km', type: 'Tapering', rpe: 'RPE 4 / 10', warmup: '5 min caminar', main: '2 km suaves para soltar piernas.', cooldown: '5 min caminar', estMinutes: 20, estKm: 2.0 },
    run3: { title: 'DÍA DE CARRERA · ¡5K!', type: 'OBJETIVO 5K', rpe: 'Km 1-2 controlado · Km 3-5 ¡a tope!', warmup: '10 min caminar + trote suave', main: 'Sal controlado el primer km y acelera en la segunda mitad. ¡A por tu marca!', cooldown: '10 min caminar + hidratación', estMinutes: 32, estKm: 5.0 }
  }}
];

// Plan Media Maratón 21K (10 semanas · 3 días/semana)
const RUNNING_PLAN_21K = [
  { week: 1, phase: 'Fase 1 · Base aeróbica 21K', goal: 'Asentar volumen cómodo de 3 días semanales.', totalEstKm: '24 - 26 km', sessions: {
    run1: { title: 'Rodaje Suave Zona 2 · 7 km', type: 'Base', rpe: 'Ritmo cómodo conversacional', warmup: '5 min caminar + movilidad', main: '7 km suaves controlando pulsaciones.', cooldown: '5 min caminar + estirar', estMinutes: 46, estKm: 7.0 },
    run2: { title: 'Fartlek · 8×1 min vivo', type: 'Ritmo', rpe: 'Tramos vivos alegres + 2 min suave', warmup: '10 min trote suave', main: '8× (1 min ritmo 10K + 2 min trote muy suave).', cooldown: '8 min suave', estMinutes: 42, estKm: 7.0 },
    run3: { title: 'Tirada Larga · 12 km', type: 'Resistencia 21K', rpe: 'Zona 2 muy constante', warmup: '5 min caminar', main: '12 km continuos suaves sin apretar.', cooldown: '5 min caminar + gemelos', estMinutes: 80, estKm: 12.0 }
  }},
  { week: 2, phase: 'Fase 1 · Construcción aeróbica', goal: 'Subir la tirada larga a 13 km.', totalEstKm: '26 - 28 km', sessions: {
    run1: { title: 'Rodaje Suave · 7.5 km', type: 'Base', rpe: 'Zona 2', warmup: '5 min caminar', main: '7.5 km suaves manteniendo buena cadencia.', cooldown: '5 min caminar', estMinutes: 49, estKm: 7.5 },
    run2: { title: 'Series 5×1 km', type: 'Umbral', rpe: 'Ritmo objetivo 10K', warmup: '10 min trote suave', main: '5×1 km alegres + 2 min trote suave/caminar.', cooldown: '8 min suave', estMinutes: 48, estKm: 7.5 },
    run3: { title: 'Tirada Larga · 13 km', type: 'Resistencia 21K', rpe: 'Zona 2', warmup: '5 min caminar', main: '13 km suaves. Hidrátate bien antes y después.', cooldown: '5 min caminar + estirar', estMinutes: 86, estKm: 13.0 }
  }},
  { week: 3, phase: 'Fase 2 · Ritmo Media Maratón', goal: 'Empezar a sentir el ritmo objetivo 21K en bloques.', totalEstKm: '28 - 30 km', sessions: {
    run1: { title: 'Rodaje Suave · 8 km', type: 'Base', rpe: 'Zona 2', warmup: '5 min caminar', main: '8 km cómodos.', cooldown: '5 min caminar', estMinutes: 52, estKm: 8.0 },
    run2: { title: 'Bloques 3×2 km Ritmo 21K', type: 'Específico 21K', rpe: 'Ritmo objetivo 21K', warmup: '10 min trote suave', main: '3×2 km a ritmo objetivo 21K + 2:30 trote suave.', cooldown: '6 min suave', estMinutes: 52, estKm: 8.5 },
    run3: { title: 'Tirada Larga · 14 km', type: 'Resistencia 21K', rpe: 'Zona 2', warmup: '5 min caminar', main: '14 km suaves (prueba llevar agua o gel).', cooldown: '5 min caminar + estirar', estMinutes: 92, estKm: 14.0 }
  }},
  { week: 4, phase: 'Fase 2 · Semana de descarga', goal: 'Asimilar el volumen y cuidar rodillas y tendones.', totalEstKm: '21 - 23 km', sessions: {
    run1: { title: 'Rodaje Corto · 6 km', type: 'Descarga', rpe: 'Muy fácil', warmup: '5 min caminar', main: '6 km relajados.', cooldown: '5 min caminar', estMinutes: 40, estKm: 6.0 },
    run2: { title: 'Progresivo · 6 km', type: 'Control', rpe: 'De suave a ritmo 21K', warmup: '5 min caminar', main: '3 km suaves + 2 km cómodos + 1 km alegre.', cooldown: '5 min caminar', estMinutes: 39, estKm: 6.0 },
    run3: { title: 'Tirada Media · 10 km', type: 'Mantenimiento', rpe: 'Zona 2', warmup: '5 min caminar', main: '10 km muy fáciles.', cooldown: '5 min caminar', estMinutes: 65, estKm: 10.0 }
  }},
  { week: 5, phase: 'Fase 3 · Volumen específico', goal: 'Superar los 15 km en tirada larga.', totalEstKm: '30 - 32 km', sessions: {
    run1: { title: 'Rodaje Suave · 8 km', type: 'Base', rpe: 'Zona 2', warmup: '5 min caminar', main: '8 km suaves.', cooldown: '5 min caminar', estMinutes: 52, estKm: 8.0 },
    run2: { title: 'Bloques 2×3 km Ritmo 21K', type: 'Específico 21K', rpe: 'Ritmo 21K', warmup: '10 min suave', main: '2×3 km a ritmo 21K + 3 min trote muy suave.', cooldown: '6 min suave', estMinutes: 54, estKm: 8.5 },
    run3: { title: 'Tirada Larga · 15 km', type: 'Resistencia 21K', rpe: 'Zona 2', warmup: '5 min caminar', main: '15 km suaves. Prueba tomar 1 gel en el km 8.', cooldown: '5 min caminar + estirar', estMinutes: 98, estKm: 15.0 }
  }},
  { week: 6, phase: 'Fase 3 · Resistencia al ritmo', goal: 'Alargar bloques a ritmo de carrera y llegar a 16 km.', totalEstKm: '32 - 34 km', sessions: {
    run1: { title: 'Rodaje Suave · 8 km', type: 'Base', rpe: 'Zona 2', warmup: '5 min caminar', main: '8 km constantes.', cooldown: '5 min caminar', estMinutes: 52, estKm: 8.0 },
    run2: { title: 'Tempo · 6 km a Ritmo 21K', type: 'Tempo', rpe: 'Ritmo 21K sostenido', warmup: '10 min suave', main: '6 km continuos a ritmo objetivo 21K.', cooldown: '8 min suave', estMinutes: 55, estKm: 9.0 },
    run3: { title: 'Tirada Larga · 16 km', type: 'Resistencia 21K', rpe: 'Zona 2', warmup: '5 min caminar', main: '16 km suaves, últimos 2 km a ritmo 21K si vas bien.', cooldown: '5 min caminar + estirar', estMinutes: 104, estKm: 16.0 }
  }},
  { week: 7, phase: 'Fase 4 · Pico específico', goal: 'Test 10K controlado y tirada de 17 km.', totalEstKm: '32 - 35 km', sessions: {
    run1: { title: 'Rodaje Suave · 7.5 km', type: 'Base', rpe: 'Zona 2', warmup: '5 min caminar', main: '7.5 km muy cómodos.', cooldown: '5 min caminar', estMinutes: 48, estKm: 7.5 },
    run2: { title: 'Bloques 2×4 km Ritmo 21K', type: 'Específico 21K', rpe: 'Ritmo 21K', warmup: '8 min suave', main: '2×4 km a ritmo 21K + 3 min trote suave.', cooldown: '6 min suave', estMinutes: 62, estKm: 10.0 },
    run3: { title: 'Tirada Larga · 17 km', type: 'Pico 21K', rpe: 'Zona 2', warmup: '5 min caminar', main: '17 km suaves probando hidratación y geles.', cooldown: '5 min caminar + estirar', estMinutes: 110, estKm: 17.0 }
  }},
  { week: 8, phase: 'Fase 4 · Tirada reina', goal: 'Completar la tirada más larga del plan (18 km).', totalEstKm: '34 - 36 km', sessions: {
    run1: { title: 'Rodaje Suave · 8 km', type: 'Base', rpe: 'Zona 2', warmup: '5 min caminar', main: '8 km cómodos.', cooldown: '5 min caminar', estMinutes: 52, estKm: 8.0 },
    run2: { title: 'Tempo · 7 km Ritmo 21K', type: 'Específico 21K', rpe: 'Ritmo 21K', warmup: '10 min suave', main: '7 km seguidos a ritmo objetivo 21K.', cooldown: '6 min suave', estMinutes: 60, estKm: 9.5 },
    run3: { title: 'Tirada Reina · 18 km', type: 'Resistencia Máxima', rpe: 'Zona 2', warmup: '5 min caminar', main: '18 km suaves con la equipación exacta de la carrera.', cooldown: '5 min caminar + estirar', estMinutes: 118, estKm: 18.0 }
  }},
  { week: 9, phase: 'Fase 5 · Afinado pre-carrera', goal: 'Reducir volumen manteniendo frescura.', totalEstKm: '24 - 26 km', sessions: {
    run1: { title: 'Rodaje Suave · 7 km', type: 'Base', rpe: 'Zona 2', warmup: '5 min caminar', main: '7 km muy fáciles.', cooldown: '5 min caminar', estMinutes: 45, estKm: 7.0 },
    run2: { title: 'Simulacro · 5 km Ritmo 21K', type: 'Ritmo 21K', rpe: 'Controlado', warmup: '10 min suave', main: '5 km exactos a ritmo de salida 21K.', cooldown: '6 min suave', estMinutes: 46, estKm: 7.5 },
    run3: { title: 'Tirada Media · 11 km', type: 'Descarga previa', rpe: 'Muy cómodo', warmup: '5 min caminar', main: '11 km fáciles guardando piernas.', cooldown: '5 min caminar', estMinutes: 72, estKm: 11.0 }
  }},
  { week: 10, phase: 'Fase 6 · SEMANA DE MEDIA MARATÓN 21K', goal: 'Llegar al 100 % y disfrutar cada kilómetro.', totalEstKm: '30 km (incluye 21K)', sessions: {
    run1: { title: 'Soltura · 6 km + 4 rectas', type: 'Tapering', rpe: 'Muy fácil', warmup: '5 min caminar', main: '6 km suaves + 4 rectas de 15 seg.', cooldown: '5 min caminar', estMinutes: 40, estKm: 6.0 },
    run2: { title: 'Activación · 3 km muy suaves', type: 'Tapering', rpe: 'Muy fácil', warmup: '5 min caminar', main: '3 km para soltar piernas. Gym de pierna muy ligero o descanso.', cooldown: '5 min caminar', estMinutes: 22, estKm: 3.0 },
    run3: { title: 'DÍA DE CARRERA · ¡21K!', type: 'OBJETIVO 21K', rpe: 'Km 1-10 conservador · Km 11-16 ritmo · Km 17-21 corazón', warmup: '10 min caminar + movilidad', main: 'Sal 5-10 seg/km más lento los primeros 5 km, hidrátate en cada avituallamiento y disfruta la meta.', cooldown: '10 min caminar + electrolitos + proteína', estMinutes: 125, estKm: 21.1 }
  }}
];
