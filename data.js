/* PROJECT 70 — datos predeterminados (todo local, sin recursos externos) */
'use strict';
window.P70 = window.P70 || {};

P70.APP_VERSION = '1.0.1';
P70.PROGRAM_START = '2026-12-01';
P70.CYCLE1_START = '2026-11-30'; // lunes de la semana del 1 de diciembre

/* Tipos de carga */
P70.LOAD_TYPES = {
  total:   { label: 'Peso total de barra', short: 'total' },
  side:    { label: 'Peso por lado', short: '/lado' },
  db:      { label: 'Peso por mancuerna', short: '/manc.' },
  machine: { label: 'Peso de máquina', short: 'máq.' },
  bw:      { label: 'Peso corporal', short: 'PC' },
  assist:  { label: 'Peso de asistencia', short: 'asist.' },
  time:    { label: 'Tiempo (segundos)', short: 's' }
};

function ex(id, name, sets, reps, rest, restText, loadType, region, equip, extra) {
  return Object.assign({ id, name, sets, reps, rest, restText, loadType, region, equip }, extra || {});
}

/* Rutina base. sets = volumen objetivo de semanas 3 y 4 */
P70.DEFAULT_TEMPLATES = {
  A: {
    id: 'A', dow: 3, name: 'Pierna anterior y abdomen', short: 'Pierna anterior',
    mobility: '5-8 min: tobillos, cadera y sentadilla profunda asistida.',
    cardio: false,
    exercises: [
      ex('hack_squat', 'Hack squat', 3, '8-12', 120, '120 s', 'machine', 'lower', 'machine'),
      ex('prensa_45', 'Prensa 45°', 3, '10-12', 120, '120 s', 'side', 'lower', 'plates'),
      ex('sentadilla_bulgara', 'Sentadilla búlgara', 3, '8-10', 120, '90-120 s', 'db', 'lower', 'dumbbell', { perSide: true }),
      ex('extension_cuadriceps', 'Extensión de cuádriceps', 3, '12-15', 60, '60 s', 'machine', 'lower', 'machine'),
      ex('aductores', 'Aductores en máquina', 2, '12-15', 60, '60 s', 'machine', 'lower', 'machine'),
      ex('gemelos', 'Elevación de gemelos', 3, '12-15', 60, '60 s', 'machine', 'lower', 'machine'),
      ex('plancha', 'Plancha abdominal', 3, '30-45', 60, '60 s', 'time', 'core', 'bodyweight')
    ]
  },
  B: {
    id: 'B', dow: 4, name: 'Pecho, hombro y tríceps', short: 'Pecho · hombro · tríceps',
    mobility: '', cardio: true,
    exercises: [
      ex('press_inclinado', 'Press inclinado con barra', 3, '8-10', 120, '120 s', 'side', 'upper', 'barbell'),
      ex('press_plano', 'Press plano con barra', 3, '8-10', 120, '120 s', 'side', 'upper', 'barbell'),
      ex('pec_deck', 'Pec deck', 3, '12-15', 60, '60 s', 'machine', 'upper', 'machine'),
      ex('fondos', 'Fondos asistidos', 2, '8-12', 90, '90 s', 'assist', 'upper', 'assist'),
      ex('press_hombro_mancuernas', 'Press de hombro con mancuernas', 2, '10-12', 90, '90 s', 'db', 'upper', 'dumbbell'),
      ex('elevaciones_laterales', 'Elevaciones laterales', 3, '12-15', 60, '60 s', 'db', 'upper', 'dumbbell'),
      ex('extension_triceps_polea', 'Extensión de tríceps en polea', 2, '10-15', 60, '60 s', 'machine', 'upper', 'machine')
    ]
  },
  C: {
    id: 'C', dow: 6, name: 'Espalda, hombro y bíceps', short: 'Espalda · hombro · bíceps',
    mobility: '', cardio: true,
    exercises: [
      ex('jalon_neutro', 'Jalón al pecho agarre neutro', 3, '8-12', 120, '120 s', 'machine', 'upper', 'machine'),
      ex('remo_pecho_apoyado', 'Remo con pecho apoyado', 3, '10-12', 120, '90-120 s', 'machine', 'upper', 'machine'),
      ex('remo_unilateral', 'Remo unilateral', 3, '10', 90, '90 s', 'db', 'upper', 'dumbbell', { perSide: true }),
      ex('reverse_pec_deck', 'Reverse pec deck', 2, '12-15', 60, '60 s', 'machine', 'upper', 'machine'),
      ex('elevaciones_laterales', 'Elevaciones laterales', 3, '12-15', 60, '60 s', 'db', 'upper', 'dumbbell'),
      ex('curl_inclinado', 'Curl inclinado', 3, '10-12', 60, '60 s', 'db', 'upper', 'dumbbell'),
      ex('curl_martillo', 'Curl martillo', 2, '10-12', 60, '60 s', 'db', 'upper', 'dumbbell')
    ]
  },
  D: {
    id: 'D', dow: 0, name: 'Pierna posterior y abdomen', short: 'Pierna posterior',
    mobility: '5-8 min: cadera, femorales y rotación torácica.',
    cardio: false,
    exercises: [
      ex('peso_muerto_rumano', 'Peso muerto rumano', 3, '8-10', 120, '120 s', 'side', 'lower', 'barbell'),
      ex('curl_femoral_sentado', 'Curl femoral sentado', 3, '10-12', 90, '90 s', 'machine', 'lower', 'machine'),
      ex('desplante_largo', 'Desplante largo', 3, '10', 120, '90-120 s', 'db', 'lower', 'dumbbell', { perSide: true }),
      ex('curl_femoral_acostado', 'Curl femoral acostado', 2, '12-15', 60, '60 s', 'machine', 'lower', 'machine'),
      ex('gemelos', 'Elevación de gemelos', 3, '12-15', 60, '60 s', 'machine', 'lower', 'machine'),
      ex('pallof', 'Press Pallof', 2, '12', 60, '60 s', 'machine', 'core', 'machine', { perSide: true }),
      ex('elevacion_piernas', 'Elevación de piernas', 3, '10-15', 60, '60 s', 'bw', 'core', 'bodyweight')
    ]
  }
};

/* Progresión mensual */
P70.PHASES = {
  1: { name: 'Readaptación', rir: '3-4', rirMin: 3, setsRule: 'two',
       tips: ['Dos series efectivas por ejercicio.', 'Deja 3-4 repeticiones en reserva.', 'Prioriza técnica y movilidad.', 'No entrenes al fallo.'] },
  2: { name: 'Recuperación', rir: '3', rirMin: 3, setsRule: 'twoThree',
       tips: ['Dos o tres series por ejercicio, sin superar las programadas.', 'Deja 3 repeticiones en reserva.', 'Incrementa cargas solo cuando sea conveniente.'] },
  3: { name: 'Hipertrofia', rir: '2-3', rirMin: 2, setsRule: 'full',
       tips: ['Completa las series establecidas.', 'Deja 2-3 repeticiones en reserva.', 'Aplica sobrecarga progresiva.'] },
  4: { name: 'Consolidación', rir: '1-2', rirMin: 1, setsRule: 'full',
       tips: ['Completa las series establecidas.', 'Deja 1-2 repeticiones en reserva.', 'Mejora cargas o repeticiones.', 'No hagas pruebas de peso máximo.'] }
};

P70.CARDIO = {
  costal: {
    label: 'Costal de boxeo',
    desc: '5 rounds de 2 min · 1 min de recuperación activa · intensidad moderada · técnica, desplazamientos y coordinación.',
    phases: (function () { var p = []; for (var i = 1; i <= 5; i++) { p.push({ label: 'Round ' + i, secs: 120, kind: 'work', round: i }); p.push({ label: 'Recuperación activa', secs: 60, kind: 'rest', round: i }); } return p; })()
  },
  airbike: {
    label: 'Air Bike',
    desc: '3 min suaves · 10 min moderados · 2 min suaves.',
    phases: [ { label: 'Suave', secs: 180, kind: 'rest' }, { label: 'Moderado', secs: 600, kind: 'work' }, { label: 'Suave', secs: 120, kind: 'rest' } ]
  }
};

P70.DEFAULT_HABITS = [
  { id: 'creatina', label: 'Creatina', time: '7:00 am', cat: 'supp' },
  { id: 'desayuno', label: 'Desayuno', time: '7:30 am', cat: 'meal' },
  { id: 'colacion_am', label: 'Manzana o colación matutina', time: '10:30 am', cat: 'meal' },
  { id: 'comida', label: 'Comida', time: '1:00 pm', cat: 'meal' },
  { id: 'colacion_pre', label: 'Colación preentrenamiento', time: '5:30 pm', cat: 'meal', naOnRest: true },
  { id: 'entreno', label: 'Entrenamiento programado', time: '7:00 pm', cat: 'training', trainingOnly: true },
  { id: 'batido', label: 'Batido de proteína', time: 'Al terminar', cat: 'meal', naOnRest: true },
  { id: 'cena', label: 'Cena ligera', time: '9:30-10:00 pm', cat: 'meal' },
  { id: 'dormir', label: 'Dormir', time: '11:00 pm', cat: 'sleep' }
];

P70.QUOTES = [
  'Disciplina antes que intensidad.',
  'Constancia antes que ego.',
  'Progreso antes que perfección.',
  'No necesitas demostrarlo hoy; necesitas construirlo todos los días.',
  'La disciplina también consiste en saber recuperarte.',
  'La fuerza se recupera repetición a repetición.',
  'Entrena con intención, recupera con la misma seriedad.',
  'Lo que haces hoy es la base de lo que levantas mañana.',
  'La técnica primero; la carga llega después.',
  'Un buen día de descanso también es parte del plan.',
  'El cuerpo recuerda. Dale tiempo y constancia.',
  'Cuatro días a la semana, todas las semanas.',
  'La paciencia también se entrena.',
  'Sin prisa, sin pausa.',
  'Cumple lo básico, todos los días.',
  'El progreso sostenible gana a largo plazo.',
  'Hoy suma. Aunque sea poco, suma.',
  'Come, duerme, entrena, repite.',
  'La meta son 70 kg de músculo, no de prisa.',
  'Haz la serie bien antes de hacerla pesada.',
  'El ego no cuenta repeticiones; la libreta sí.',
  'Recuperar es volver más fuerte, no volver de golpe.',
  'La constancia convierte lo difícil en rutina.',
  'Respeta el descanso entre series y entre días.',
  'Tu competencia de hoy es tu registro de la semana pasada.',
  'Una sesión a la vez.',
  'Mejor una repetición limpia que tres forzadas.',
  'La base de un peleador se construye en silencio.',
  'Registrar es entrenar con memoria.',
  'Fuerte, ágil y funcional: ese es el físico.',
  'Termina lo que empezaste, aunque sea con menos peso.'
];

/* Marcas históricas anteriores al periodo de inactividad (sin fechas ni reps inventadas) */
P70.DEFAULT_HISTORICAL = [
  { id: 'h1', exIds: ['press_plano'], name: 'Press plano', text: '70 kg × 8 repeticiones', value: 70, unit: 'kg', reps: 8, loadType: 'total' },
  { id: 'h2', exIds: ['fondos'], name: 'Fondos', text: 'Peso corporal, sin asistencia', value: 0, unit: 'kg', reps: null, loadType: 'assist' },
  { id: 'h3', exIds: ['extension_cuadriceps'], name: 'Extensión de cuádriceps', text: '104 kg', value: 104, unit: 'kg', reps: null, loadType: 'machine' },
  { id: 'h4', exIds: ['curl_femoral_sentado', 'curl_femoral_acostado'], name: 'Curl femoral (variante no especificada)', text: '130 lb', value: 130, unit: 'lb', reps: null, loadType: 'machine' },
  { id: 'h5', exIds: ['peso_muerto_rumano'], name: 'Peso muerto rumano', text: '40 kg por lado', value: 40, unit: 'kg', reps: null, loadType: 'side' },
  { id: 'h6', exIds: ['gemelos'], name: 'Pantorrilla', text: '115 lb', value: 115, unit: 'lb', reps: null, loadType: 'machine' }
];

P70.DEFAULT_GOALS = [
  { id: 'g_press_plano', kind: 'lift', exId: 'press_plano', label: 'Press plano', startText: '30 kg estimados', targetText: '40-45 kg × 8-10', startVal: 30, targetVal: 40, minReps: 8 },
  { id: 'g_press_inclinado', kind: 'lift', exId: 'press_inclinado', label: 'Press inclinado', startText: '30 kg estimados', targetText: '35-40 kg × 8-10', startVal: 30, targetVal: 35, minReps: 8 },
  { id: 'g_pec_deck', kind: 'lift', exId: 'pec_deck', label: 'Pec deck', startText: '20 kg', targetText: '25-30 kg', startVal: 20, targetVal: 25, minReps: 1 },
  { id: 'g_fondos', kind: 'assist', exId: 'fondos', label: 'Fondos asistidos', startText: '32 kg de asistencia', targetText: '16-24 kg de asistencia', startVal: 32, targetVal: 24, minReps: 1 },
  { id: 'g_peso', kind: 'bodyweight', label: 'Peso corporal', startText: 'Pendiente de registrar', targetText: '70 kg', startVal: null, targetVal: 70 },
  { id: 'g_entrenos', kind: 'sessions', label: 'Entrenamientos del ciclo', startText: 'Inicio del ciclo', targetText: '16 sesiones programadas', startVal: 0, targetVal: 16 },
  { id: 'g_creatina', kind: 'creatine', label: 'Creatina', startText: 'Inicio del seguimiento', targetText: 'Consumo diario', startVal: 0, targetVal: 100 },
  { id: 'g_cardio', kind: 'cardio', label: 'Cardio', startText: 'Pendiente de registrar', targetText: '30 minutos semanales', startVal: 0, targetVal: 30 },
  { id: 'g_sueno', kind: 'sleep', label: 'Sueño', startText: 'Pendiente de registrar', targetText: '7-9 horas diarias', startVal: 0, targetVal: 7 },
  { id: 'g_alimentacion', kind: 'nutrition', label: 'Alimentación', startText: 'Inicio del seguimiento', targetText: '90% de cumplimiento', startVal: 0, targetVal: 90 }
];

P70.DEFAULT_SETTINGS = {
  defaultUnit: 'kg',
  barWeight: 20,
  barConfirmed: false,
  restDefault: 90,
  autoRest: true,
  sound: true,
  targetWeight: 70,
  streakThreshold: 80
};

/* Sesión inicial real del 1 de diciembre de 2026 — solo lo reportado */
P70.seedInitialSession = function () {
  var now = new Date('2026-12-01T19:00:00-06:00').getTime();
  function rep(exId, name, loadType, region, equip, w, reps, status, notes, extra) {
    return Object.assign({
      exId: exId, name: name, loadType: loadType, unit: 'kg', region: region, equip: equip,
      sets: w === undefined ? [] : [{ w: w, reps: reps, rir: null, done: true }],
      targetSets: null, reps: '', status: status, setsUnknown: true, notes: notes || '', sub: null
    }, extra || {});
  }
  return {
    id: 'seed-2026-12-01', date: '2026-12-01', templateId: 'X', type: 'initial',
    title: 'Sesión inicial — Pecho y tríceps',
    status: 'partial', manualComplete: false, partialInfo: true, phase: 1,
    startedAt: null, endedAt: null, durationMin: null,
    exercises: [
      rep('press_inclinado', 'Press inclinado con barra', 'side', 'upper', 'barbell', 5, 10, 'done',
        'Reportado: barra + 5 kg por lado × 10. Peso de barra pendiente de confirmar (≈30 kg total si la barra es de 20 kg). Número de series no registrado.'),
      rep('press_plano', 'Press plano con barra', 'side', 'upper', 'barbell', 5, 10, 'done',
        'Reportado: barra + 5 kg por lado × 10. Peso de barra pendiente de confirmar (≈30 kg total si la barra es de 20 kg). Número de series no registrado.'),
      rep('aperturas_polea', 'Aperturas en polea', 'machine', 'upper', 'machine', undefined, null, 'skipped',
        'Carga no registrada · 0 repeticiones reportadas.'),
      rep('pec_deck', 'Pec deck', 'machine', 'upper', 'machine', 20, 10, 'done', 'Reportado: 20 kg × 10. Número de series no registrado.'),
      rep('fondos', 'Fondos asistidos', 'assist', 'upper', 'assist', 32, 10, 'done', 'Reportado: 32 kg de asistencia × 10. Número de series no registrado.'),
      rep('extension_triceps_polea', 'Extensión de tríceps', 'machine', 'upper', 'machine', undefined, null, 'pending', 'Pendiente de confirmar · sin registro.')
    ],
    cardio: null, notes: 'Sesión extraordinaria de inicio. Información parcial: no se registró el número de series.',
    createdAt: now, updatedAt: now
  };
};
