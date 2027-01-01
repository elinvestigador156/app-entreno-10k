// Lógica principal de Entreno & Running (Multi-usuario + Multi-rutina + Nube Netlify)
const STORAGE_KEY = 'ruta_10k_ppl_state_v1';
const PLAN_VERSION = '2027-01-01-10k-feb17-garmin';

const DAILY_HABITS = [
  { id: 'water', text: 'Beber 3.5 - 4 L de agua' },
  { id: 'protein', text: 'Cumplir objetivo de proteína (~195 g)' },
  { id: 'sleep', text: 'Dormir 7 - 8 horas (recuperación articular)' },
  { id: 'steps', text: 'Estirar gemelos / movilidad 5 min' }
];

let currentUser = null; // { id, email, fullName } o null (modo local)
let cloudSyncTimer = null;
let pendingCloudMigrationPush = false;

function getStorageKey() {
  return currentUser && currentUser.id ? `ruta_10k_user_${currentUser.id}` : STORAGE_KEY;
}

function getEmptyState(customProfile) {
  return {
    profile: { gymProgram: 'upper_lower', runGoal: '10k', sex: 'male', nutritionGoal: 'cut', nutritionPace: 'ideal', ...DEFAULT_PROFILE, ...(customProfile || {}) },
    weightsLog: [{ date: todayKey(), kg: (customProfile && customProfile.weightKg) || DEFAULT_PROFILE.weightKg }],
    gymWeights: {},
    gymHistory: {},
    exerciseSetCounts: {},
    customExercises: {},
    sessionVolumes: {},
    gymChecks: {},
    completedDays: {},
    completedRuns: {},
    runLogs: {},
    exerciseVariants: {},
    readiness: {},
    habits: {},
    mobility: {}
  };
}

function normalizeState(parsed) {
  if (!parsed || typeof parsed !== 'object') return getEmptyState();
  const prevProfile = parsed.profile || {};
  const needsResetJan1 = prevProfile.planVersion !== PLAN_VERSION;

  if (needsResetJan1) {
    pendingCloudMigrationPush = true;
    const keepGymProg = prevProfile.gymProgram || 'upper_lower';
    const startW = DEFAULT_PROFILE.weightKg; // 110 kg
    return {
      profile: {
        ...DEFAULT_PROFILE,
        age: prevProfile.age || DEFAULT_PROFILE.age,
        heightCm: prevProfile.heightCm || DEFAULT_PROFILE.heightCm,
        sex: prevProfile.sex || 'male',
        gymProgram: keepGymProg,
        runGoal: '10k',
        nutritionGoal: 'cut',
        nutritionPace: 'ideal',
        weightKg: startW,
        startWeightKg: startW,
        targetWeightKg: DEFAULT_PROFILE.targetWeightKg,
        customKcal: DEFAULT_PROFILE.customKcal, // 2400 kcal
        startDate: '2027-01-01',
        raceDate: DEFAULT_PROFILE.raceDate,     // 2027-02-17
        currentWeek: 1,
        planVersion: PLAN_VERSION
      },
      // Reinicio limpio de días a HOY 1 Ene conservando sus pesos de máquinas y ejercicios propios
      weightsLog: [{ date: todayKey(), kg: startW }],
      gymWeights: parsed.gymWeights || {},
      gymHistory: {},
      exerciseSetCounts: parsed.exerciseSetCounts || {},
      customExercises: parsed.customExercises || {},
      sessionVolumes: {},
      gymChecks: {},
      completedDays: { w1_d5: true },
      completedRuns: { w1_run1: true },
      runLogs: {
        w1_run1: {
          km: 2.65,
          pace: '5:09 (series 4:12)',
          hr: '142',
          date: '2027-01-01',
          title: 'S1 · Series 6×100m + 4×200m (Garmin)'
        }
      },
      exerciseVariants: parsed.exerciseVariants || {},
      readiness: {},
      habits: {},
      mobility: {}
    };
  }

  return {
    profile: { gymProgram: 'upper_lower', runGoal: '10k', sex: 'male', nutritionGoal: 'cut', nutritionPace: 'ideal', ...DEFAULT_PROFILE, ...prevProfile },
    weightsLog: parsed.weightsLog || [{ date: todayKey(), kg: DEFAULT_PROFILE.weightKg }],
    gymWeights: parsed.gymWeights || {},
    gymHistory: parsed.gymHistory || {},
    exerciseSetCounts: parsed.exerciseSetCounts || {},
    customExercises: parsed.customExercises || {},
    sessionVolumes: parsed.sessionVolumes || {},
    gymChecks: parsed.gymChecks || {},
    completedDays: parsed.completedDays || {},
    completedRuns: parsed.completedRuns || {},
    runLogs: parsed.runLogs || {},
    exerciseVariants: parsed.exerciseVariants || {},
    readiness: parsed.readiness || {},
    habits: parsed.habits || {},
    mobility: parsed.mobility || {}
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(getStorageKey());
    if (raw) return normalizeState(JSON.parse(raw));
  } catch (e) {
    console.warn('Error cargando estado:', e);
  }
  return getEmptyState();
}

function setCloudBadge(text) {
  const el = document.getElementById('cloudSyncBadge');
  if (el) el.textContent = text;
}

async function pushStateToCloudNow() {
  if (!currentUser || !currentUser.id) return false;
  setCloudBadge('☁️ Guardando...');
  try {
    const res = await fetch('/api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state })
    });
    if (res.ok) {
      setCloudBadge('☁️ Guardado');
      return true;
    }
    setCloudBadge('⚠️ Solo local');
    return false;
  } catch (_) {
    setCloudBadge('📴 Offline');
    return false;
  }
}

function saveState() {
  localStorage.setItem(getStorageKey(), JSON.stringify(state));
  if (currentUser && currentUser.id) {
    setCloudBadge('☁️ Pendiente...');
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => { pushStateToCloudNow(); }, 1200);
  }
}

// --- MULTI-RUTINA HELPERS ---
function getActiveProgram() {
  const progId = (state && state.profile && state.profile.gymProgram) || 'ppl';
  if (typeof GYM_PROGRAMS !== 'undefined' && GYM_PROGRAMS[progId]) {
    return GYM_PROGRAMS[progId];
  }
  return { id: 'ppl', name: 'Push / Pull / Legs (3 días)', daysOrder: ['legs', 'push', 'pull'], dayMap: { legs: 0, push: 2, pull: 4 }, routines: null };
}

function getActiveRoutinesMap() {
  const prog = getActiveProgram();
  return prog.routines || GYM_ROUTINES;
}

function ensureValidSelectedPpl() {
  const prog = getActiveProgram();
  if (!prog.daysOrder.includes(selectedPpl)) {
    selectedPpl = prog.daysOrder[0];
  }
}

function getActiveRunPlan() {
  const goal = (state && state.profile && state.profile.runGoal) || '10k';
  if (goal === 'none') return null;
  if (goal === '5k' && typeof RUNNING_PLAN_5K !== 'undefined') return RUNNING_PLAN_5K;
  if (goal === '21k' && typeof RUNNING_PLAN_21K !== 'undefined') return RUNNING_PLAN_21K;
  return RUNNING_PLAN;
}

function getMaxWeeks() {
  const plan = getActiveRunPlan();
  return plan && plan.length ? plan.length : 8;
}

function getSafeCurrentWeek() {
  const maxW = getMaxWeeks();
  const w = Number(state && state.profile && state.profile.currentWeek) || 1;
  return Math.min(maxW, Math.max(1, w));
}

function getWeeklySchedule() {
  const prog = getActiveProgram();
  const runGoal = (state && state.profile && state.profile.runGoal) || '10k';
  if (prog.id === 'ppl' && runGoal === '10k') return WEEKLY_SCHEDULE;

  const dayMeta = [
    { dayIndex: 0, short: 'DOM', name: 'Domingo' },
    { dayIndex: 1, short: 'LUN', name: 'Lunes' },
    { dayIndex: 2, short: 'MAR', name: 'Martes' },
    { dayIndex: 3, short: 'MIÉ', name: 'Miércoles' },
    { dayIndex: 4, short: 'JUE', name: 'Jueves' },
    { dayIndex: 5, short: 'VIE', name: 'Viernes' },
    { dayIndex: 6, short: 'SÁB', name: 'Sábado' }
  ];
  const routinesMap = getActiveRoutinesMap();
  const gymByDay = {};
  prog.daysOrder.forEach((rKey) => {
    const dIdx = prog.dayMap[rKey];
    if (dIdx !== undefined) gymByDay[dIdx] = rKey;
  });

  // Días de running SIEMPRE NO SEGUIDOS: prioridad fija Viernes (5), Domingo (0), Miércoles (3)
  const runByDay = {};
  if (runGoal !== 'none') {
    const preferredNonConsecutive = [5, 0, 3]; // Vie (HOY 1 Ene), Dom, Mié -> mínimo 48-72h entre carreras
    const freePreferred = preferredNonConsecutive.filter((d) => gymByDay[d] === undefined);
    const chosen = [...freePreferred];
    if (chosen.length < 3) {
      // Buscar huecos sin que queden dos días seguidos si faltara alguno
      const fallbackOrder = [5, 0, 3, 1, 4, 6, 2];
      fallbackOrder.forEach((d) => {
        if (chosen.length >= 3 || chosen.includes(d) || gymByDay[d] !== undefined) return;
        const isAdjacent = chosen.some((c) => ((d - c + 7) % 7) === 1 || ((c - d + 7) % 7) === 1);
        if (!isAdjacent) chosen.push(d);
      });
      // Si aún faltase (p.ej. Weider 5 días), usar los restantes no seguidos sobre días de menor impacto
      [5, 0, 3].forEach((d) => {
        if (chosen.length < 3 && !chosen.includes(d)) chosen.push(d);
      });
    }
    const runKeys = ['run1', 'run2', 'run3'];
    // Ordenar para que Viernes sea siempre run1 (inicio de semana 1 Ene), Domingo run2 y Miércoles run3
    const weekOrder = [5, 6, 0, 1, 2, 3, 4];
    chosen.sort((a, b) => weekOrder.indexOf(a) - weekOrder.indexOf(b));
    runKeys.forEach((rk, i) => {
      if (chosen[i] !== undefined) runByDay[chosen[i]] = rk;
    });
  }

  // Orden de la semana comenzando en VIERNES (inicio hoy 1 de Enero)
  const orderIdx = [5, 6, 0, 1, 2, 3, 4]; // Vie, Sáb, Dom, Lun, Mar, Mié, Jue
  return orderIdx.map((dIdx) => {
    const base = dayMeta[dIdx];
    if (runByDay[dIdx]) {
      const rk = runByDay[dIdx];
      return { ...base, type: 'run', key: rk, title: `Running ${runGoal.toUpperCase()}`, subtitle: 'Día fijo de carrera (no consecutivo)' };
    }
    if (gymByDay[dIdx]) {
      const r = routinesMap[gymByDay[dIdx]];
      return { ...base, type: 'gym', key: r.id, title: r.name, subtitle: r.focus };
    }
    return { ...base, type: 'rest', key: 'rest', title: 'Descanso Activo', subtitle: 'Caminata suave + movilidad' };
  });
}

let state = loadState();
let selectedDayIndex = new Date().getDay(); // 0 Dom .. 6 Sáb
let selectedPpl = 'legs';

// Timers
let restSeconds = 90;
let restRemaining = 90;
let restInterval = null;

let runSwMs = 0;
let runSwStart = null;
let runSwInterval = null;
let runLaps = [];

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2300);
}

// Configuración de ajustes calóricos diferenciados por sexo y objetivo
function getNutritionPaceOptions(goal, sex) {
  const isFemale = sex === 'female';
  if (goal === 'cut') {
    return isFemale
      ? { mild: { delta: -250, label: 'Suave (-250)' }, ideal: { delta: -400, label: 'Ideal (-400)' }, intense: { delta: -550, label: 'Intenso (-550)' } }
      : { mild: { delta: -400, label: 'Suave (-400)' }, ideal: { delta: -600, label: 'Ideal (-600)' }, intense: { delta: -750, label: 'Intenso (-750)' } };
  }
  if (goal === 'bulk') {
    return isFemale
      ? { mild: { delta: 150, label: 'Limpio (+150)' }, ideal: { delta: 225, label: 'Estándar (+225)' }, intense: { delta: 325, label: 'Alto (+325)' } }
      : { mild: { delta: 250, label: 'Limpio (+250)' }, ideal: { delta: 350, label: 'Estándar (+350)' }, intense: { delta: 500, label: 'Alto (+500)' } };
  }
  if (goal === 'recomp') {
    return isFemale
      ? { mild: { delta: -100, label: 'Más definición (-100)' }, ideal: { delta: 0, label: 'Equilibrio (0)' }, intense: { delta: 100, label: 'Más músculo (+100)' } }
      : { mild: { delta: -150, label: 'Más definición (-150)' }, ideal: { delta: 0, label: 'Equilibrio (0)' }, intense: { delta: 150, label: 'Más músculo (+150)' } };
  }
  return { mild: { delta: 0, label: 'Mantenimiento' }, ideal: { delta: 0, label: 'Mantenimiento' }, intense: { delta: 0, label: 'Mantenimiento' } };
}

function getWeeklyTrainingDaysCount() {
  try {
    const prog = getActiveProgram();
    const gymDays = (prog && prog.daysOrder ? prog.daysOrder.length : 3);
    const runDays = (state && state.profile && state.profile.runGoal === 'none') ? 0 : 3;
    return { gymDays, runDays, totalDays: Math.min(7, gymDays + runDays) };
  } catch (_) {
    return { gymDays: 3, runDays: 3, totalDays: 6 };
  }
}

// Cálculo nutricional Mifflin-St Jeor diferenciado por sexo, actividad real y soporte de calorías fijadas (ej. 2400 kcal)
function calcNutrition(profile) {
  const w = Number(profile.weightKg) || 110;
  const h = Number(profile.heightCm) || 190;
  const a = Number(profile.age) || 33;
  const sex = profile.sex === 'female' ? 'female' : 'male';
  const goal = ['cut', 'recomp', 'maintain', 'bulk'].includes(profile.nutritionGoal) ? profile.nutritionGoal : 'cut';
  const pace = ['mild', 'ideal', 'intense'].includes(profile.nutritionPace) ? profile.nutritionPace : 'ideal';

  // Mifflin-St Jeor exacto por sexo
  const bmr = Math.round(10 * w + 6.25 * h - 5 * a + (sex === 'female' ? -161 : 5));

  // Factor de actividad dinámico según días reales de entreno (gym + running)
  const { gymDays, runDays, totalDays } = getWeeklyTrainingDaysCount();
  let actFactor = 1.5;
  if (totalDays <= 2) actFactor = 1.32;
  else if (totalDays === 3) actFactor = 1.38;
  else if (totalDays === 4) actFactor = 1.43;
  else if (totalDays === 5) actFactor = 1.47;
  else actFactor = 1.50;

  const tdee = Math.round(bmr * actFactor);
  const paceOpts = getNutritionPaceOptions(goal, sex);
  const minKcal = sex === 'female' ? 1250 : 1550;

  const hasCustom = Number(profile.customKcal) >= minKcal && Number(profile.customKcal) <= 5000;
  const targetKcal = hasCustom
    ? Math.round(Number(profile.customKcal))
    : Math.max(minKcal, tdee + (goal === 'maintain' ? 0 : paceOpts[pace].delta));
  const deltaKcal = targetKcal - tdee;

  // Macros adaptados por sexo, peso (110 kg) y objetivo
  const proteinPerKg = sex === 'female'
    ? ({ cut: 1.75, recomp: 1.9, maintain: 1.6, bulk: 1.7 }[goal])
    : ({ cut: 1.77, recomp: 2.0, maintain: 1.7, bulk: 1.85 }[goal]);

  const fatPerKg = sex === 'female'
    ? ({ cut: 0.85, recomp: 0.9, maintain: 0.95, bulk: 1.0 }[goal])
    : ({ cut: 0.62, recomp: 0.78, maintain: 0.85, bulk: 0.9 }[goal]);

  const minProt = sex === 'female' ? 65 : 90;
  const maxProt = sex === 'female' ? 165 : 220;
  const minFat = sex === 'female' ? 45 : 50;
  const maxFat = sex === 'female' ? 95 : 115;

  const proteinG = Math.round(Math.min(maxProt, Math.max(minProt, w * proteinPerKg)));
  const fatG = Math.round(Math.min(maxFat, Math.max(minFat, w * fatPerKg)));
  const remainingKcal = Math.max(260, targetKcal - (proteinG * 4 + fatG * 9));
  const carbG = Math.round(remainingKcal / 4);

  const totalMacroKcal = proteinG * 4 + carbG * 4 + fatG * 9;
  const pctP = Math.round((proteinG * 4 / totalMacroKcal) * 100);
  const pctC = Math.round((carbG * 4 / totalMacroKcal) * 100);
  const pctG = Math.max(10, 100 - pctP - pctC);

  const waterBase = w * (sex === 'female' ? 0.031 : 0.033) + (runDays > 0 ? 0.3 : 0);
  const waterL = Math.min(4.5, Math.max(1.8, waterBase)).toFixed(1);

  return { bmr, tdee, targetKcal, deltaKcal, hasCustom, proteinG, carbG, fatG, pctP, pctC, pctG, waterL, sex, goal, pace, gymDays, runDays, totalDays };
}

function daysUntilRace() {
  const target = new Date(state.profile.raceDate + 'T09:00:00');
  const now = new Date();
  const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  return isNaN(diff) ? '--' : Math.max(0, diff);
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, 220);
  } catch (_) {}
  if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
}

// --- RENDER HEADER ---
function renderHeader() {
  const p = state.profile;
  const maxW = getMaxWeeks();
  const curW = getSafeCurrentWeek();
  const prog = getActiveProgram();
  const runGoal = p.runGoal || '10k';
  const goalLabel = runGoal === 'none' ? prog.name : `Meta ${runGoal.toUpperCase()}`;
  const who = currentUser ? `${currentUser.fullName} · ` : '';
  document.getElementById('headerSubtitle').textContent =
    `${who}Sem ${curW}/${maxW} · ${p.weightKg} kg · ${goalLabel}`;

  const pill = document.getElementById('raceCountdownPill');
  if (pill) {
    pill.style.display = runGoal === 'none' ? 'none' : '';
    document.getElementById('daysToRace').textContent = daysUntilRace();
    const sm = pill.querySelector('small');
    if (sm) sm.textContent = `días ${runGoal.toUpperCase()}`;
  }
}

// --- RENDER TODAY TAB ---
function renderToday() {
  const maxW = getMaxWeeks();
  const week = getSafeCurrentWeek();
  document.getElementById('todayWeekLabel').textContent = `Sem ${week} / ${maxW}`;

  const schedule = getWeeklySchedule();
  const routinesMap = getActiveRoutinesMap();
  const activeRunPlan = getActiveRunPlan();

  // Week Strip (resaltando los 3 días de Running en ámbar)
  const strip = document.getElementById('weekStrip');
  strip.innerHTML = '';
  schedule.forEach((d) => {
    const doneKey = `w${week}_d${d.dayIndex}`;
    const isDone = !!state.completedDays[doneKey] || (d.type === 'run' && !!state.completedRuns[`w${week}_${d.key}`]);
    const btn = document.createElement('button');
    btn.className = `day-pill ${d.type === 'run' ? 'is-run' : ''} ${d.dayIndex === selectedDayIndex ? 'selected' : ''} ${isDone ? 'done' : ''}`;
    const icon = d.type === 'gym' ? '🏋️' : d.type === 'run' ? '🏃' : '🧘';
    btn.innerHTML = `<span class="d-name">${d.short}</span><span class="d-icon">${icon}</span><span class="d-dot"></span>`;
    btn.addEventListener('click', () => {
      selectedDayIndex = d.dayIndex;
      renderToday();
    });
    strip.appendChild(btn);
  });

  const runBanner = document.getElementById('todayRunDaysBanner');
  if (runBanner) {
    const runTypeLabels = { run1: 'Series', run2: 'Zona 2', run3: 'Umbral' };
    const runDaysNames = schedule
      .filter((d) => d.type === 'run')
      .map((d) => `${d.name.toUpperCase()} (${runTypeLabels[d.key] || 'Run'})`);
    if (runDaysNames.length) {
      runBanner.style.display = '';
      runBanner.innerHTML = `🏃 Running (no seguidos): <strong>${runDaysNames.join(' · ')}</strong>`;
    } else {
      runBanner.style.display = 'none';
    }
  }

  // Hero Card for Selected Day
  const dayObj = schedule.find((d) => d.dayIndex === selectedDayIndex) || schedule[0];
  const hero = document.getElementById('todayHeroCard');
  const isRealToday = dayObj.dayIndex === new Date().getDay();
  const dayBadgeText = isRealToday ? `HOY · ${dayObj.name.toUpperCase()}` : dayObj.name.toUpperCase();

  if (dayObj.type === 'gym') {
    const routine = routinesMap[dayObj.key] || Object.values(routinesMap)[0];
    const exCount = getRoutineExercises(routine.id).length;
    hero.innerHTML = `
      <span class="hero-tag">${dayBadgeText} · GIMNASIO</span>
      <h2>${routine.name}</h2>
      <p class="muted">${routine.focus} · ${routine.duration}</p>
      <p class="muted"><strong>Calentamiento:</strong> ${routine.warmup}</p>
      <button class="btn btn-primary btn-block" id="startTodayGymBtn" style="margin-top:12px;">
        Abrir rutina (${exCount} ejercicios)
      </button>
    `;
    document.getElementById('startTodayGymBtn').addEventListener('click', () => {
      selectedPpl = routine.id;
      switchTab('gym');
    });
  } else if (dayObj.type === 'run' && activeRunPlan) {
    const planWeek = activeRunPlan[week - 1] || activeRunPlan[0];
    const sess = planWeek.sessions[dayObj.key];
    const runGoalLabel = (state.profile.runGoal || '10k').toUpperCase();
    hero.innerHTML = `
      <span class="hero-tag run">${dayBadgeText} · RUNNING ${runGoalLabel}</span>
      <h2>${sess.title}</h2>
      <p class="muted">${sess.type} · ${sess.rpe}</p>
      <div class="run-block">
        <strong>Bloque principal</strong>
        ${String(sess.main || '').replace(/\n/g, '<br>')}
      </div>
      <button class="btn btn-amber btn-block" id="startTodayRunBtn" style="margin-top:10px;">
        Ir al plan de carrera y cronómetro
      </button>
    `;
    document.getElementById('startTodayRunBtn').addEventListener('click', () => {
      switchTab('run');
    });
  } else {
    const restKey = `w${week}_d${dayObj.dayIndex}`;
    hero.innerHTML = `
      <span class="hero-tag rest">${dayBadgeText} · RECUPERACIÓN</span>
      <h2>Descanso Activo</h2>
      <p class="muted">Tus músculos y tendones mejoran cuando descansas. Hoy camina 30-45 min suave, estira y cumple tu objetivo de sueño e hidratación.</p>
      <button class="btn btn-ghost btn-block" id="markRestDoneBtn" style="margin-top:10px;">
        ${state.completedDays[restKey] ? '✓ Descanso completado' : 'Marcar día completado'}
      </button>
    `;
    document.getElementById('markRestDoneBtn').addEventListener('click', () => {
      state.completedDays[restKey] = !state.completedDays[restKey];
      saveState();
      renderToday();
      showToast(state.completedDays[restKey] ? '¡Día de recuperación completado!' : 'Desmarcado');
    });
  }

  // Quick Stats
  const n = calcNutrition(state.profile);
  document.getElementById('todayKcalStat').textContent = `${n.targetKcal} kcal`;
  document.getElementById('todayMacrosStat').textContent = `${n.proteinG}P · ${n.carbG}C · ${n.fatG}G`;
  document.getElementById('todayWeightStat').textContent = `${Number(state.profile.weightKg).toFixed(1)} kg`;
  const diff = (state.profile.weightKg - state.profile.startWeightKg).toFixed(1);
  document.getElementById('todayWeightDelta').textContent =
    diff == 0 ? `Inicio: ${state.profile.startWeightKg} kg` : `${diff > 0 ? '+' : ''}${diff} kg desde inicio`;

  // Habits
  const tKey = todayKey();
  const todayHabits = state.habits[tKey] || {};
  const habitsEl = document.getElementById('habitsList');
  habitsEl.innerHTML = '';
  let doneCount = 0;
  DAILY_HABITS.forEach((h) => {
    const checked = !!todayHabits[h.id];
    if (checked) doneCount++;
    const div = document.createElement('div');
    div.className = `habit-item ${checked ? 'checked' : ''}`;
    div.innerHTML = `<span class="habit-check">${checked ? '✓' : ''}</span><span>${h.text}</span>`;
    div.addEventListener('click', () => {
      if (!state.habits[tKey]) state.habits[tKey] = {};
      state.habits[tKey][h.id] = !state.habits[tKey][h.id];
      saveState();
      renderToday();
    });
    habitsEl.appendChild(div);
  });
  document.getElementById('habitsBadge').textContent = `${doneCount} / ${DAILY_HABITS.length}`;

  // Movilidad exprés anti-rigidez (6 min)
  const mobList = document.getElementById('mobilityList');
  const mobBadge = document.getElementById('mobilityBadge');
  if (mobList && typeof MOBILITY_ROUTINE !== 'undefined') {
    if (!state.mobility) state.mobility = {};
    const todayMob = state.mobility[tKey] || {};
    mobList.innerHTML = '';
    let mobDone = 0;
    MOBILITY_ROUTINE.forEach((m) => {
      const checked = !!todayMob[m.id];
      if (checked) mobDone++;
      const div = document.createElement('div');
      div.className = `habit-item ${checked ? 'checked' : ''}`;
      div.innerHTML = `
        <span class="habit-check">${checked ? '✓' : ''}</span>
        <div class="mobility-text">
          <strong>${m.title}</strong>
          <small>${m.detail}</small>
        </div>
      `;
      div.addEventListener('click', () => {
        if (!state.mobility[tKey]) state.mobility[tKey] = {};
        state.mobility[tKey][m.id] = !state.mobility[tKey][m.id];
        saveState();
        renderToday();
      });
      mobList.appendChild(div);
    });
    if (mobBadge) mobBadge.textContent = `${mobDone} / ${MOBILITY_ROUTINE.length}`;
  }

  // Regla de oro personalizada
  const tipTitle = document.getElementById('safetyTipTitle');
  if (tipTitle) {
    const wNow = Number(state.profile.weightKg).toFixed(1);
    const wTarget = Number(state.profile.targetWeightKg).toFixed(1);
    tipTitle.textContent = `Regla de oro (${wNow} → ${wTarget} kg · 10K Febrero sin lesiones)`;
  }
}

const READINESS_INFO = {
  green: {
    badge: '🟢 Al 100%',
    advice: 'Día verde: entrena con normalidad buscando técnica limpia, lumbar neutra y progresar 1-2 reps o +2.5 kg.',
    runAdvice: 'Día verde: haz la sesión programada respetando el ritmo suave y la movilidad previa de 5 min.'
  },
  yellow: {
    badge: '🟡 Cargado',
    advice: 'Día amarillo: baja un 10-15% el peso en pierna/espalda, evita el rumano (usa Curl femoral) y deja 3 reps en reserva.',
    runAdvice: 'Día amarillo: frena el ritmo +20 seg/km o mete 1 min caminando cada 5-8 min. Si aparece molestia en rodilla/lumbar, pasa al Plan B.'
  },
  red: {
    badge: '🔴 Molestia',
    advice: 'Día rojo: cero cargas en espalda baja ni rodillas. Haz máquinas guiadas ligeras de torso + tu rutina anti-rigidez de 6 min.',
    runAdvice: 'Día rojo: ¡CERO IMPACTO HOY! Usa directamente el Plan B sin impacto (cinta inclinada, elíptica o bici) + rutina anti-rigidez.'
  }
};

function renderReadiness() {
  const level = state.readiness[todayKey()] || 'green';
  const info = READINESS_INFO[level] || READINESS_INFO.green;

  const badgeEl = document.getElementById('readinessBadge');
  const adviceEl = document.getElementById('readinessAdvice');
  if (badgeEl) badgeEl.textContent = info.badge;
  if (adviceEl) adviceEl.textContent = info.advice;
  document.querySelectorAll('#readinessSelector .readiness-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.level === level);
  });

  const runBadgeEl = document.getElementById('runReadinessBadge');
  const runAdviceEl = document.getElementById('runReadinessAdvice');
  if (runBadgeEl) runBadgeEl.textContent = info.badge;
  if (runAdviceEl) runAdviceEl.textContent = info.runAdvice;
  document.querySelectorAll('#runReadinessSelector .readiness-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.level === level);
  });
}

function parseUpperRepTarget(repsStr) {
  const nums = String(repsStr || '').match(/\d+/g);
  if (!nums || !nums.length) return null;
  return Number(nums[nums.length - 1]);
}

function getRoutineExercises(pplKey) {
  const routinesMap = getActiveRoutinesMap();
  const r = routinesMap[pplKey] || Object.values(routinesMap)[0];
  const base = r ? r.exercises : [];
  const custom = (state.customExercises && state.customExercises[pplKey]) || [];
  return [...base, ...custom];
}

function formatPrevWeekSummary(week, exId) {
  for (let w = week - 1; w >= 1; w--) {
    const hist = state.gymHistory[`w${w}_${exId}`];
    if (hist && hist.length) {
      const top = hist.reduce((best, cur) => {
        const curKg = parseFloat(cur.kg) || 0;
        const bestKg = parseFloat(best.kg) || 0;
        return curKg >= bestKg ? cur : best;
      }, hist[0]);
      if (top) {
        return `Ant (Sem ${w}): ${top.kg} kg × ${top.reps} (${hist.length} series)`;
      }
    }
  }
  return '';
}

function updateLiveGymStats(pplKey, week) {
  const exercises = getRoutineExercises(pplKey);
  let totalVolume = 0;
  let doneSets = 0;
  let totalSets = 0;

  exercises.forEach((ex) => {
    const numSets = state.exerciseSetCounts[ex.id] || ex.sets;
    totalSets += numSets;
    const savedSets = state.gymWeights[ex.id] || [];
    for (let i = 0; i < numSets; i++) {
      const k = `w${week}_${ex.id}_s${i}`;
      if (state.gymChecks[k]) {
        doneSets++;
        const s = savedSets[i] || { kg: ex.defaultWeight, reps: ex.reps.split('-')[0] };
        const kg = parseFloat(s.kg) || 0;
        const repMatch = String(s.reps || '').match(/\d+/);
        const reps = repMatch ? Number(repMatch[0]) : 0;
        totalVolume += kg * reps;
      }
    }
  });

  const volEl = document.getElementById('gymVolumeStat');
  const volSubEl = document.getElementById('gymVolumeSub');
  const progEl = document.getElementById('gymSetsProgressStat');
  if (volEl) volEl.textContent = `${Math.round(totalVolume).toLocaleString('es-ES')} kg`;
  if (progEl) progEl.textContent = `${doneSets} / ${totalSets}`;

  // Comparar con semana anterior si existe
  let prevVol = 0;
  for (let w = week - 1; w >= 1; w--) {
    if (state.sessionVolumes[`w${w}_${pplKey}`]) {
      prevVol = state.sessionVolumes[`w${w}_${pplKey}`];
      break;
    }
  }
  if (volSubEl) {
    if (prevVol > 0) {
      const delta = Math.round(totalVolume - prevVol);
      volSubEl.textContent = delta >= 0
        ? `+${delta.toLocaleString('es-ES')} kg vs sem. ant.`
        : `Ant: ${Math.round(prevVol).toLocaleString('es-ES')} kg`;
    } else {
      volSubEl.textContent = 'Series marcadas hoy';
    }
  }

  return Math.round(totalVolume);
}

// --- RENDER GYM TAB ---
function renderGym() {
  renderReadiness();
  ensureValidSelectedPpl();

  const prog = getActiveProgram();
  const routinesMap = getActiveRoutinesMap();

  const progSel = document.getElementById('gymProgramSelect');
  if (progSel) progSel.value = prog.id;
  const daysBadge = document.getElementById('gymDaysCountBadge');
  if (daysBadge) daysBadge.textContent = `${prog.daysOrder.length} días`;

  // Render dynamic day selector buttons for the chosen routine
  const selWrap = document.getElementById('pplSelector');
  if (selWrap) {
    const defaultLabels = { legs: { s: 'LEGS', d: 'Dom' }, push: { s: 'PUSH', d: 'Mar' }, pull: { s: 'PULL', d: 'Jue' } };
    selWrap.innerHTML = prog.daysOrder.map((rKey) => {
      const r = routinesMap[rKey];
      const lbl = r.short || (defaultLabels[rKey] && defaultLabels[rKey].s) || rKey.toUpperCase();
      const dShort = r.dayShort || (defaultLabels[rKey] && defaultLabels[rKey].d) || '';
      return `<button class="seg-btn ${rKey === selectedPpl ? 'active' : ''}" data-ppl="${rKey}">${lbl} <small>${dShort}</small></button>`;
    }).join('');
    selWrap.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedPpl = btn.dataset.ppl;
        renderGym();
      });
    });
  }

  const routine = routinesMap[selectedPpl] || Object.values(routinesMap)[0];
  const week = getSafeCurrentWeek();
  const exercises = getRoutineExercises(selectedPpl);

  document.getElementById('gymRoutineHeader').innerHTML = `
    <div class="card-header-row">
      <h2>${routine.name}</h2>
      <span class="pill">${routine.duration}</span>
    </div>
    <p class="muted">${routine.focus}</p>
    <p class="muted"><strong>Calentamiento:</strong> ${routine.warmup}</p>
  `;

  const list = document.getElementById('gymExercisesList');
  list.innerHTML = '';

  exercises.forEach((ex) => {
    const numSets = state.exerciseSetCounts[ex.id] || ex.sets;
    const savedSets = state.gymWeights[ex.id] || [];
    const variants = [ex.name, ...(ex.alternatives || [])];
    const varIdx = (state.exerciseVariants[ex.id] || 0) % variants.length;
    const activeName = variants[varIdx];

    // Mejor peso registrado en este ejercicio
    const numericWeights = savedSets.map((s) => parseFloat(s.kg)).filter((n) => !isNaN(n) && n > 0);
    const bestKg = numericWeights.length ? Math.max(...numericWeights) : ex.defaultWeight;

    // Detectar si merece subir peso (+2.5 kg)
    const upperTarget = parseUpperRepTarget(ex.reps);
    let allChecked = numSets > 0;
    let allHitTop = upperTarget !== null && bestKg > 0;

    const card = document.createElement('div');
    card.className = 'exercise-card';

    let rowsHtml = '';
    for (let i = 0; i < numSets; i++) {
      const s = savedSets[i] || { kg: ex.defaultWeight, reps: ex.reps.split('-')[0] };
      const checkKey = `w${week}_${ex.id}_s${i}`;
      const isDone = !!state.gymChecks[checkKey];
      if (!isDone) allChecked = false;
      const repNum = parseInt(String(s.reps || ''), 10);
      if (isNaN(repNum) || (upperTarget !== null && repNum < upperTarget)) allHitTop = false;

      rowsHtml += `
        <div class="set-row ${isDone ? 'set-done' : ''}" data-ex="${ex.id}" data-set="${i}">
          <span class="set-num">S${i + 1}</span>
          <div class="set-input-wrap">
            <input type="number" step="0.5" class="kg-input" value="${s.kg}" inputmode="decimal" aria-label="Peso kg" />
            <span>kg</span>
          </div>
          <div class="set-input-wrap">
            <input type="text" class="reps-input" value="${s.reps}" aria-label="Repeticiones" />
            <span>rep</span>
          </div>
          <button class="set-check-btn" title="Completar serie">${isDone ? '✓' : '○'}</button>
        </div>
      `;
    }

    const baseIconId = ex.svgKey || ex.id;
    const resolvedMeta = (varIdx > 0 || ex.isCustom) && typeof getExerciseMeta === 'function'
      ? getExerciseMeta(activeName, baseIconId, ex.tip)
      : { svgKey: baseIconId, tip: ex.tip };
    const iconId = resolvedMeta.svgKey || baseIconId;
    const activeTip = resolvedMeta.tip || ex.tip;

    const svgMarkup = (typeof EXERCISE_SVGS !== 'undefined' && EXERCISE_SVGS[iconId])
      ? EXERCISE_SVGS[iconId]
      : `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#22c55e" stroke-width="4"/><text x="40" y="45" text-anchor="middle" fill="#e2e8f0" font-size="14" font-weight="800" font-family="sans-serif">GYM</text></svg>`;

    const prevHint = formatPrevWeekSummary(week, ex.id);
    const showUpgradeBadge = allChecked && allHitTop;
    const focusTagsHtml = (ex.focusTags && ex.focusTags.length)
      ? `<div class="focus-tags-row">${ex.focusTags.map((t) => {
          const cls = /GLÚTEO/i.test(t) ? 'glute' : /LUMBAR/i.test(t) ? 'lumbar' : '';
          return `<span class="focus-tag ${cls}">${t}</span>`;
        }).join('')}</div>`
      : '';

    card.innerHTML = `
      <div class="ex-top-row">
        <button class="ex-thumb" type="button" title="Ver esquema grande">${svgMarkup}</button>
        <div class="ex-info-col">
          <div class="ex-head">
            <h3 class="ex-title">${activeName}</h3>
          </div>
          ${focusTagsHtml}
          <div class="ex-meta" style="margin-top:3px;">${numSets} × ${ex.reps} · ${ex.restSec}s descanso</div>
          <div class="ex-subrow">
            <span class="pill" style="font-size:0.7rem;">${bestKg > 0 ? `Ref: ${bestKg} kg` : 'Peso corporal'}</span>
            ${variants.length > 1 ? `<button class="swap-btn" type="button">⇄ Cambiar (${varIdx + 1}/${variants.length})</button>` : ''}
          </div>
          ${showUpgradeBadge ? `<div class="prog-badge">⬆️ ¡Tope alcanzado! Sube +2.5 kg la próxima</div>` : ''}
        </div>
      </div>
      ${prevHint ? `<div class="prev-week-hint">⏮ ${prevHint}</div>` : ''}
      <p class="ex-tip">💡 ${activeTip}</p>
      <div class="sets-table">${rowsHtml}</div>
      <div class="set-actions-row">
        <div style="display:flex;gap:6px;">
          <button class="mini-action-btn add-set-btn" type="button">+ Serie</button>
          <button class="mini-action-btn rem-set-btn" type="button">− Serie</button>
        </div>
        ${ex.isCustom ? `<button class="mini-action-btn danger del-ex-btn" type="button">Eliminar</button>` : ''}
      </div>
    `;

    const thumbBtn = card.querySelector('.ex-thumb');
    if (thumbBtn) {
      thumbBtn.addEventListener('click', () => {
        document.getElementById('exModalTitle').textContent = activeName;
        document.getElementById('exModalSvg').innerHTML = svgMarkup;
        document.getElementById('exModalTip').textContent = `💡 ${activeTip}`;
        document.getElementById('exModal').classList.remove('hidden');
      });
    }

    const swapBtn = card.querySelector('.swap-btn');
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        state.exerciseVariants[ex.id] = (varIdx + 1) % variants.length;
        saveState();
        renderGym();
        showToast(`Alternativa: ${variants[state.exerciseVariants[ex.id]]}`);
      });
    }

    card.querySelector('.add-set-btn').addEventListener('click', () => {
      const next = Math.min(8, numSets + 1);
      state.exerciseSetCounts[ex.id] = next;
      saveState();
      renderGym();
    });

    card.querySelector('.rem-set-btn').addEventListener('click', () => {
      const next = Math.max(1, numSets - 1);
      state.exerciseSetCounts[ex.id] = next;
      saveState();
      renderGym();
    });

    const delExBtn = card.querySelector('.del-ex-btn');
    if (delExBtn) {
      delExBtn.addEventListener('click', () => {
        state.customExercises[selectedPpl] = (state.customExercises[selectedPpl] || []).filter((c) => c.id !== ex.id);
        saveState();
        renderGym();
        showToast('Ejercicio eliminado');
      });
    }

    card.querySelectorAll('.set-row').forEach((row) => {
      const exId = row.dataset.ex;
      const setIdx = Number(row.dataset.set);
      const kgIn = row.querySelector('.kg-input');
      const repsIn = row.querySelector('.reps-input');
      const chkBtn = row.querySelector('.set-check-btn');

      const persistRow = () => {
        if (!state.gymWeights[exId]) state.gymWeights[exId] = [];
        state.gymWeights[exId][setIdx] = { kg: kgIn.value, reps: repsIn.value };
        // Guardar también snapshot semanal para comparar la semana siguiente
        const wkKey = `w${week}_${exId}`;
        if (!state.gymHistory[wkKey]) state.gymHistory[wkKey] = [];
        state.gymHistory[wkKey][setIdx] = { kg: kgIn.value, reps: repsIn.value };
        saveState();
        updateLiveGymStats(selectedPpl, week);
      };
      kgIn.addEventListener('change', persistRow);
      repsIn.addEventListener('change', persistRow);

      chkBtn.addEventListener('click', () => {
        const k = `w${week}_${exId}_s${setIdx}`;
        state.gymChecks[k] = !state.gymChecks[k];
        persistRow();
        saveState();
        renderGym();
        if (state.gymChecks[k]) {
          startRestTimer(ex.restSec);
        }
      });
    });

    list.appendChild(card);
  });

  updateLiveGymStats(selectedPpl, week);

  const dIdx = prog.dayMap[selectedPpl] !== undefined ? prog.dayMap[selectedPpl] : 0;
  const doneKey = `w${week}_d${dIdx}`;
  const finBtn = document.getElementById('finishGymBtn');
  finBtn.textContent = state.completedDays[doneKey]
    ? `✓ ${routine.short || routine.id.toUpperCase()} de la Semana ${week} completado`
    : `Marcar ${routine.short || routine.id.toUpperCase()} (Semana ${week}) como completado`;
}

// --- REST TIMER ---
function formatMMSS(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateRestDisplay() {
  document.getElementById('restTimerDisplay').textContent = formatMMSS(restRemaining);
  document.getElementById('restTimerToggle').textContent = restInterval ? 'Pausar' : 'Iniciar';
}

function startRestTimer(seconds) {
  clearInterval(restInterval);
  restInterval = null;
  if (typeof seconds === 'number') {
    restSeconds = seconds;
    restRemaining = seconds;
  }
  restInterval = setInterval(() => {
    restRemaining--;
    if (restRemaining <= 0) {
      clearInterval(restInterval);
      restInterval = null;
      restRemaining = 0;
      updateRestDisplay();
      beep();
      showToast('¡Descanso terminado! Siguiente serie');
      return;
    }
    updateRestDisplay();
  }, 1000);
  updateRestDisplay();
}

// --- RENDER RUNNING TAB ---
function renderRun() {
  renderReadiness();
  const maxW = getMaxWeeks();
  const week = getSafeCurrentWeek();
  const runGoal = state.profile.runGoal || '10k';
  const activePlan = getActiveRunPlan();
  const container = document.getElementById('runSessionsList');
  const todayLevel = state.readiness[todayKey()] || 'green';

  const runGoalSel = document.getElementById('runGoalSelect');
  if (runGoalSel) runGoalSel.value = runGoal;
  const runGoalBadge = document.getElementById('runGoalBadge');
  if (runGoalBadge) runGoalBadge.textContent = runGoal === 'none' ? 'Solo Gym' : (runGoal === '10k' ? '10K · 17 Feb' : runGoal.toUpperCase());
  const runPlanLbl = document.getElementById('runPlanHeaderLabel');
  if (runPlanLbl) runPlanLbl.textContent = runGoal === 'none' ? 'MODO SOLO GIMNASIO' : `PLAN ${runGoal.toUpperCase()} · META 6:00/KM`;

  // Calendario visual clarísimo de los 3 días fijos de Running (NO seguidos)
  const schedule = getWeeklySchedule();
  const runScheduleCard = document.getElementById('runDaysScheduleCard');
  const runDaysStrip = document.getElementById('runDaysStrip');
  const runDaysNote = document.getElementById('runDaysNote');
  if (runScheduleCard && runDaysStrip) {
    if (!activePlan) {
      runScheduleCard.style.display = 'none';
    } else {
      runScheduleCard.style.display = '';
      const todayDow = new Date().getDay();
      const runTagMap = { run1: 'SERIES', run2: 'ZONA 2', run3: 'UMBRAL' };
      const runIconMap = { run1: '⚡', run2: '🟢', run3: '🔥' };
      runDaysStrip.innerHTML = schedule.map((d) => {
        const isRun = d.type === 'run';
        const isToday = d.dayIndex === todayDow;
        const icon = isRun ? (runIconMap[d.key] || '🏃') : (d.type === 'gym' ? '🏋️' : '🧘');
        const tag = isRun ? (runTagMap[d.key] || 'RUN') : (d.type === 'gym' ? 'GYM' : 'DESC.');
        return `
          <div class="run-day-chip ${isRun ? 'is-run' : ''} ${isToday ? 'is-today' : ''}">
            <span class="rd-name">${d.short}</span>
            <span class="rd-icon">${icon}</span>
            <span class="rd-tag">${tag}</span>
          </div>
        `;
      }).join('');
      const runDesc = schedule
        .filter((d) => d.type === 'run')
        .map((d) => `${d.name} (${runTagMap[d.key] || 'Run'})`);
      if (runDaysNote) {
        runDaysNote.innerHTML = `<strong>${runDesc.join(' · ')}</strong> — nunca dos días seguidos (48–72 h entre salidas). Borde verde = <strong>HOY</strong>.`;
      }
    }
  }

  const datesPill = document.getElementById('runWeekDates');
  const metaPill = document.getElementById('runWeekMeta');

  if (!activePlan) {
    document.getElementById('runWeekTitle').textContent = 'Sin plan de running';
    document.getElementById('runWeekNum').textContent = '—';
    document.getElementById('runWeekPhase').textContent = 'Solo Gimnasio activado';
    document.getElementById('runWeekGoal').textContent = 'Tu semana en «Hoy» muestra solo tus días de gimnasio y descanso. Si algún día quieres empezar a correr, elige 5K, 10K o 21K arriba.';
    document.getElementById('runWeekKm').textContent = 'Cardio opcional';
    if (datesPill) datesPill.style.display = 'none';
    if (metaPill) metaPill.textContent = 'Cardio suave';
    const zonesEl = document.getElementById('runZonesList');
    if (zonesEl) zonesEl.innerHTML = '<div class="meal-item"><strong>Cardio ligero opcional</strong><p>20-30 min de caminata rápida, cinta inclinada o bici estática los días de descanso para salud y recuperación.</p></div>';
    container.innerHTML = '';
    return;
  }

  const plan = activePlan[week - 1] || activePlan[0];

  document.getElementById('runWeekTitle').textContent = `Semana ${plan.week} · ${runGoal.toUpperCase()}`;
  document.getElementById('runWeekNum').textContent = `${plan.week} / ${maxW}`;
  document.getElementById('runWeekPhase').textContent = plan.phase;
  document.getElementById('runWeekGoal').textContent = plan.goal;
  document.getElementById('runWeekKm').textContent = `Volumen: ${plan.totalEstKm}`;
  if (datesPill) {
    if (plan.dates) {
      datesPill.style.display = '';
      datesPill.textContent = `📅 ${plan.dates}`;
    } else {
      datesPill.style.display = 'none';
    }
  }
  if (metaPill) {
    metaPill.textContent = runGoal === '10k' ? 'Meta 6:00/km · 17 Feb' : `Meta ${runGoal.toUpperCase()}`;
  }

  // Zonas personalizadas
  const zonesEl = document.getElementById('runZonesList');
  if (zonesEl && typeof RUNNING_ZONES !== 'undefined') {
    zonesEl.innerHTML = RUNNING_ZONES.map((z) => `
      <div class="meal-item">
        <strong>${z.name} · ${z.pace} (${z.hr})</strong>
        <p>${z.desc}</p>
      </div>
    `).join('');
  }

  container.innerHTML = '';

  const runDays = schedule.filter((d) => d.type === 'run');
  const runCardType = { run1: '⚡ SERIES', run2: '🟢 ZONA 2', run3: '🔥 UMBRAL' };
  const days = runDays.length
    ? runDays.map((d) => ({ key: d.key, dayLabel: `${d.name.toUpperCase()} · ${runCardType[d.key] || 'RUNNING'}${d.dayIndex === new Date().getDay() && week === 1 ? ' (HOY)' : ''}`, dayIdx: d.dayIndex }))
    : [
        { key: 'run1', dayLabel: 'VIERNES · ⚡ SERIES', dayIdx: 5 },
        { key: 'run2', dayLabel: 'DOMINGO · 🟢 ZONA 2', dayIdx: 0 },
        { key: 'run3', dayLabel: 'MIÉRCOLES · 🔥 UMBRAL', dayIdx: 3 }
      ];

  days.forEach(({ key, dayLabel, dayIdx }) => {
    const s = plan.sessions[key];
    const doneKey = `w${week}_${key}`;
    const isDone = !!state.completedRuns[doneKey];
    const log = state.runLogs[doneKey] || {};

    const card = document.createElement('div');
    card.className = `run-card ${isDone ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="card-header-row">
        <div>
          <span class="label">${dayLabel}</span>
          <h3>${s.title}</h3>
        </div>
        <span class="pill">~${s.estKm} km</span>
      </div>
      <p class="muted"><strong>Intensidad:</strong> ${s.rpe}</p>
      <div class="run-block">
        <strong>Calentamiento</strong>
        ${s.warmup}
      </div>
      <div class="run-block">
        <strong>Parte principal</strong>
        ${String(s.main || '').replace(/\n/g, '<br>')}
      </div>
      <div class="run-block">
        <strong>Vuelta a la calma</strong>
        ${s.cooldown}
      </div>
      ${s.planB ? `
      <div class="run-block plan-b ${todayLevel === 'red' ? 'highlighted' : ''}">
        <strong>🛡️ Plan B sin impacto ${todayLevel === 'red' ? '(RECOMENDADO HOY)' : '(si duele lumbar/rodilla)'}</strong>
        ${s.planB}
      </div>` : ''}
      <div class="run-log-grid">
        <div class="run-log-field">
          <label>Km reales</label>
          <input type="number" step="0.01" class="run-km-in" placeholder="${s.estKm}" value="${log.km || ''}" inputmode="decimal" />
        </div>
        <div class="run-log-field">
          <label>Ritmo (/km)</label>
          <input type="text" class="run-pace-in" placeholder="6:35" value="${log.pace || ''}" />
        </div>
        <div class="run-log-field">
          <label>Pulso (ppm)</label>
          <input type="number" class="run-hr-in" placeholder="152" value="${log.hr || ''}" inputmode="numeric" />
        </div>
      </div>
      <button class="btn ${isDone ? 'btn-ghost' : 'btn-primary'} btn-block" style="margin-top:6px;">
        ${isDone ? '✓ Carrera guardada (pulsa para actualizar)' : 'Guardar datos Garmin y completar'}
      </button>
    `;

    const kmIn = card.querySelector('.run-km-in');
    const paceIn = card.querySelector('.run-pace-in');
    const hrIn = card.querySelector('.run-hr-in');

    card.querySelector('button').addEventListener('click', () => {
      const kmVal = parseFloat(kmIn.value) || s.estKm;
      const paceVal = paceIn.value.trim();
      const hrVal = hrIn.value.trim();

      state.runLogs[doneKey] = {
        km: kmVal,
        pace: paceVal || '--',
        hr: hrVal || '--',
        date: log.date || todayKey(),
        title: `S${week} · ${s.title}`
      };
      state.completedRuns[doneKey] = true;
      state.completedDays[`w${week}_d${dayIdx}`] = true;
      saveState();
      renderRun();
      renderToday();
      renderProgress();
      showToast(`Carrera guardada: ${kmVal} km${paceVal ? ` a ${paceVal}/km` : ''}`);
    });

    container.appendChild(card);
  });
}

// --- RUN STOPWATCH ---
function formatHMS(ms) {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateRunSwDisplay() {
  const current = runSwStart ? runSwMs + (Date.now() - runSwStart) : runSwMs;
  document.getElementById('runStopwatchDisplay').textContent = formatHMS(current);
  document.getElementById('runSwToggle').textContent = runSwStart ? 'Pausar' : 'Start';
}

function renderLaps() {
  const box = document.getElementById('runLapsList');
  box.innerHTML = runLaps
    .map((l, idx) => `<div>Bloque ${runLaps.length - idx}: <strong>${formatHMS(l)}</strong></div>`)
    .join('');
}

// --- RENDER NUTRITION TAB ---
function renderNutrition() {
  const p = state.profile;
  const n = calcNutrition(p);

  const goalMeta = {
    cut: {
      badge: 'Perder grasa',
      hero: 'TU PLAN CALÓRICO PARA PERDER GRASA',
      paceTitle: 'Ajuste de déficit',
      note: n.sex === 'female'
        ? `Fórmula femenina Mifflin-St Jeor con grasas protegidas (≥${n.fatG}g) para cuidar la salud hormonal. Recomendado: Ideal (-400 kcal).`
        : 'Recomendado: Ideal (-600 kcal) → pierdes ~0.5 a 0.7 kg/semana manteniendo fuerza y rendimiento.'
    },
    recomp: {
      badge: 'Ganar músculo limpio',
      hero: 'TU PLAN DE RECOMPOSICIÓN / MÚSCULO LIMPIO',
      paceTitle: 'Enfoque de recomposición',
      note: 'Proteína alta para construir masa muscular mientras mantienes o bajas grasa corporal. Ideal si entrenas fuerza con sobrecarga progresiva.'
    },
    maintain: {
      badge: 'Mantener peso',
      hero: 'TU PLAN CALÓRICO DE MANTENIMIENTO',
      paceTitle: 'Mantenimiento',
      note: 'Calorías exactas para mantener tu peso actual y rendir al máximo en gimnasio y carrera.'
    },
    bulk: {
      badge: 'Volumen',
      hero: 'TU PLAN CALÓRICO DE VOLUMEN MUSCULAR',
      paceTitle: 'Ritmo de superávit',
      note: n.sex === 'female'
        ? 'Superávit controlado pensado para mujer (+150 a +225 kcal) → ganas músculo y fuerza minimizando grasa.'
        : 'Recomendado: Limpio (+250) o Estándar (+350 kcal) → subes ~0.25 a 0.4 kg/semana priorizando músculo.'
    }
  };

  const gm = goalMeta[n.goal] || goalMeta.cut;

  // Sync selectors
  document.querySelectorAll('#sexSelector .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.sex === n.sex);
  });
  const goalSel = document.getElementById('nutriGoalSelect');
  if (goalSel) goalSel.value = n.goal;
  const goalBadge = document.getElementById('nutriGoalBadge');
  if (goalBadge) goalBadge.textContent = gm.badge;
  const heroLbl = document.getElementById('nutriHeroLabel');
  if (heroLbl) heroLbl.textContent = gm.hero;

  const sexLabel = n.sex === 'female' ? 'Mujer' : 'Hombre';
  const activityText = n.runDays > 0
    ? `${n.gymDays} días gym + ${n.runDays} running`
    : `${n.gymDays} días de gym (sin running)`;

  document.getElementById('nutriTargetKcal').textContent = n.targetKcal;
  document.getElementById('nutriSummaryText').textContent =
    `${sexLabel} · ${p.age} años, ${p.heightCm} cm y ${p.weightKg} kg · ${activityText}.`;
  document.getElementById('macroP').textContent = `${n.proteinG} g (${n.pctP}%)`;
  document.getElementById('macroC').textContent = `${n.carbG} g (${n.pctC}%)`;
  document.getElementById('macroG').textContent = `${n.fatG} g (${n.pctG}%)`;

  const barP = document.getElementById('barFillP');
  const barC = document.getElementById('barFillC');
  const barG = document.getElementById('barFillG');
  if (barP) barP.style.width = `${n.pctP}%`;
  if (barC) barC.style.width = `${n.pctC}%`;
  if (barG) barG.style.width = `${n.pctG}%`;

  document.getElementById('nutriBmr').textContent = `${n.bmr} kcal`;
  document.getElementById('nutriTdee').textContent = `${n.tdee} kcal`;
  document.getElementById('nutriWater').textContent = `${n.waterL} L`;

  // Pace buttons + Manual Fixed Kcal (2400 kcal)
  const paceCard = document.getElementById('nutriPaceCard');
  const paceTitle = document.getElementById('nutriPaceTitle');
  const paceNote = document.getElementById('nutriPaceNote');
  const modeBadge = document.getElementById('nutriModeBadge');
  const customIn = document.getElementById('customKcalInput');
  const paceOpts = getNutritionPaceOptions(n.goal, n.sex);
  if (paceTitle) paceTitle.textContent = 'Calorías objetivo (Manual / Automático)';
  if (modeBadge) modeBadge.textContent = n.hasCustom ? `Fijado: ${n.targetKcal} kcal` : 'Cálculo automático';
  if (customIn && document.activeElement !== customIn) {
    customIn.value = n.hasCustom ? n.targetKcal : '';
    customIn.placeholder = String(n.targetKcal);
  }
  if (paceNote) {
    const deficitTxt = n.deltaKcal < 0 ? `déficit real de ${Math.abs(n.deltaKcal)} kcal/día (~0.7–0.85 kg/sem)` : `+${n.deltaKcal} kcal/día`;
    paceNote.textContent = n.hasCustom
      ? `Calorías fijadas manualmente en ${n.targetKcal} kcal/día (${deficitTxt} para tus ${p.weightKg} kg). Pulsa «Auto» si prefieres volver al cálculo automático.`
      : gm.note;
  }

  const segWrap = document.getElementById('deficitSelector');
  if (segWrap) {
    segWrap.style.display = n.goal === 'maintain' ? 'none' : '';
    segWrap.querySelectorAll('.seg-btn').forEach((btn) => {
      const key = btn.dataset.pace;
      if (paceOpts[key]) btn.textContent = paceOpts[key].label;
      btn.classList.toggle('active', !n.hasCustom && key === n.pace);
    });
  }
  if (paceCard) paceCard.style.display = '';

  // Dynamic example day menu scaled to targetKcal & proteinG
  const menuTitle = document.getElementById('nutriMenuTitle');
  const mealList = document.getElementById('nutriMealList');
  if (menuTitle) menuTitle.textContent = `Ejemplo de reparto diario (~${n.targetKcal} kcal)`;
  if (mealList) {
    const k1 = Math.round(n.targetKcal * 0.24 / 10) * 10;
    const k2 = Math.round(n.targetKcal * 0.32 / 10) * 10;
    const k3 = Math.round(n.targetKcal * 0.18 / 10) * 10;
    const k4 = Math.max(250, n.targetKcal - k1 - k2 - k3);
    const p1 = Math.round(n.proteinG * 0.22);
    const p2 = Math.round(n.proteinG * 0.30);
    const p3 = Math.round(n.proteinG * 0.20);
    const p4 = Math.max(20, n.proteinG - p1 - p2 - p3);

    const extraBulk = n.goal === 'bulk' ? ' + extra de avena, frutos secos o aceite de oliva virgen extra' : '';
    mealList.innerHTML = `
      <div class="meal-item">
        <strong>Desayuno (~${k1} kcal · ${p1}g P)</strong>
        <p>Tostadas integrales + huevos revueltos o clara + fruta + café${extraBulk}.</p>
      </div>
      <div class="meal-item">
        <strong>Comida (~${k2} kcal · ${p2}g P)</strong>
        <p>Pollo, ternera magra o salmón + arroz/pasta/patata + ensalada completa con AOVE.</p>
      </div>
      <div class="meal-item">
        <strong>Merienda / Pre-Post entreno (~${k3} kcal · ${p3}g P)</strong>
        <p>Yogur griego o queso fresco batido + plátano + avena o 1 scoop de proteína whey${extraBulk}.</p>
      </div>
      <div class="meal-item">
        <strong>Cena (~${k4} kcal · ${p4}g P)</strong>
        <p>Pescado blanco/azul, pavo o tofu a la plancha + verduras + patata cocida o boniato.</p>
      </div>
    `;
  }
}

// --- RENDER PROGRESS TAB ---
function renderProgress() {
  const p = state.profile;
  const cfgSex = document.getElementById('cfgSex');
  if (cfgSex) cfgSex.value = p.sex || 'male';
  const cfgNutriGoal = document.getElementById('cfgNutriGoal');
  if (cfgNutriGoal) cfgNutriGoal.value = p.nutritionGoal || 'cut';
  const cfgRunGoal = document.getElementById('cfgRunGoal');
  if (cfgRunGoal) cfgRunGoal.value = p.runGoal || '10k';
  document.getElementById('cfgRaceDate').value = p.raceDate;
  document.getElementById('cfgAge').value = p.age;
  document.getElementById('cfgHeight').value = p.heightCm;
  document.getElementById('cfgTargetWeight').value = p.targetWeightKg;

  // Account info
  const accName = document.getElementById('accountNameDisplay');
  const accEmail = document.getElementById('accountEmailDisplay');
  const logoutBtn = document.getElementById('logoutBtn');
  const syncNowBtn = document.getElementById('syncNowBtn');
  const isStaticHost = typeof window !== 'undefined' && /github\.io$/i.test(window.location.hostname || '');
  if (accName && accEmail) {
    if (currentUser) {
      accName.textContent = currentUser.fullName || 'Mi cuenta';
      accEmail.textContent = currentUser.email || '';
      if (logoutBtn) logoutBtn.textContent = 'Cerrar sesión';
    } else if (isStaticHost) {
      accName.textContent = 'Guardado en este móvil (GitHub Pages)';
      accEmail.textContent = '100% gratis · Usa «Exportar copia» abajo si cambias de móvil';
      if (logoutBtn) logoutBtn.style.display = 'none';
      if (syncNowBtn) syncNowBtn.style.display = 'none';
    } else {
      accName.textContent = 'Modo local (sin cuenta)';
      accEmail.textContent = 'Tus datos se guardan solo en este dispositivo';
      if (logoutBtn) logoutBtn.textContent = 'Iniciar sesión / Crear cuenta';
    }
  }

  // Counters
  const runDone = Object.values(state.completedRuns).filter(Boolean).length;
  const prog = getActiveProgram();
  const gymDayIndices = Object.values(prog.dayMap);
  const gymDone = Object.entries(state.completedDays)
    .filter(([k, v]) => v && gymDayIndices.some((dIdx) => k.endsWith(`_d${dIdx}`))).length;
  document.getElementById('totalGymDone').textContent = gymDone;
  document.getElementById('totalRunDone').textContent = runDone;

  // Running Garmin evolution
  const loggedRuns = Object.values(state.runLogs || {});
  const totalKm = loggedRuns.reduce((acc, r) => acc + (parseFloat(r.km) || 0), 0);
  const totalKmEl = document.getElementById('totalPlanKm');
  const lastPaceEl = document.getElementById('lastRunPace');
  const runHistEl = document.getElementById('runHistoryList');
  if (totalKmEl) totalKmEl.textContent = `${totalKm.toFixed(1)} km`;
  const lastWithPace = loggedRuns.slice().reverse().find((r) => r.pace && r.pace !== '--');
  if (lastPaceEl) lastPaceEl.textContent = lastWithPace ? `${lastWithPace.pace} /km` : '7:01 /km';
  if (runHistEl) {
    const baseline = { date: '2026-11-29', title: 'Base Garmin (Parla 10K)', km: 10.03, pace: '7:01', hr: '156' };
    const rows = [...loggedRuns.slice().reverse(), baseline].slice(0, 8);
    runHistEl.innerHTML = rows.map((r) => `
      <div class="history-row">
        <div>
          <strong style="display:block;font-size:0.84rem;">${r.title}</strong>
          <span class="muted" style="margin:0;font-size:0.74rem;">${r.date}</span>
        </div>
        <div style="text-align:right;">
          <strong class="accent-amber">${r.km} km</strong>
          <span class="muted" style="display:block;margin:0;font-size:0.74rem;">${r.pace}/km · ${r.hr} ppm</span>
        </div>
      </div>
    `).join('');
  }

  // Meta -12 kg progress bar
  const startW = Number(p.startWeightKg) || Number(p.weightKg) || 112;
  const curW = Number(p.weightKg) || startW;
  const targetW = Number(p.targetWeightKg) || Math.max(60, startW - 12);
  const totalToLose = Math.max(0.5, startW - targetW);
  const lostSoFar = Math.max(0, startW - curW);
  const pctGoal = Math.min(100, Math.max(0, Math.round((lostSoFar / totalToLose) * 100)));

  const wgBadge = document.getElementById('weightGoalBadge');
  const wgStart = document.getElementById('weightGoalStartLbl');
  const wgTarget = document.getElementById('weightGoalTargetLbl');
  const wgBar = document.getElementById('weightGoalBar');
  if (wgBadge) wgBadge.textContent = `${lostSoFar.toFixed(1)} / ${totalToLose.toFixed(1)} kg (${pctGoal}%)`;
  if (wgStart) wgStart.textContent = `Inicio: ${startW.toFixed(1)} kg · Actual: ${curW.toFixed(1)} kg`;
  if (wgTarget) wgTarget.textContent = `Meta: ${targetW.toFixed(1)} kg`;
  if (wgBar) wgBar.style.width = `${pctGoal}%`;

  // Weight Chart (SVG)
  const logs = state.weightsLog.slice(-12);
  const chartBox = document.getElementById('weightChartBox');
  if (logs.length < 2) {
    chartBox.innerHTML = `<p class="muted" style="text-align:center;">Registra al menos 2 pesos en días distintos para ver tu curva de bajada.</p>`;
  } else {
    const w = 320, h = 110, pad = 16;
    const vals = logs.map((x) => Number(x.kg));
    const minV = Math.min(...vals) - 0.5;
    const maxV = Math.max(...vals) + 0.5;
    const span = Math.max(1, maxV - minV);

    const pts = logs.map((x, i) => {
      const px = pad + (i / (logs.length - 1)) * (w - pad * 2);
      const py = h - pad - ((Number(x.kg) - minV) / span) * (h - pad * 2);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    }).join(' ');

    const circles = logs.map((x, i) => {
      const px = pad + (i / (logs.length - 1)) * (w - pad * 2);
      const py = h - pad - ((Number(x.kg) - minV) / span) * (h - pad * 2);
      return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.8" fill="#22c55e" />`;
    }).join('');

    chartBox.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:110px;">
        <polyline fill="none" stroke="#22c55e" stroke-width="2.5" points="${pts}" />
        ${circles}
      </svg>
    `;
  }

  // Weight History List
  const histEl = document.getElementById('weightHistoryList');
  histEl.innerHTML = state.weightsLog
    .slice()
    .reverse()
    .slice(0, 8)
    .map((entry) => `
      <div class="history-row">
        <span class="muted" style="margin:0;">${entry.date}</span>
        <strong>${Number(entry.kg).toFixed(1)} kg</strong>
      </div>
    `).join('');
}

// --- NAVIGATION ---
function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });
  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  if (tabName === 'today') renderToday();
  if (tabName === 'gym') renderGym();
  if (tabName === 'run') renderRun();
  if (tabName === 'nutrition') renderNutrition();
  if (tabName === 'progress') renderProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function changeWeek(delta) {
  const maxW = getMaxWeeks();
  const next = Math.min(maxW, Math.max(1, getSafeCurrentWeek() + delta));
  if (next !== state.profile.currentWeek) {
    state.profile.currentWeek = next;
    saveState();
    renderAll();
  }
}

function renderAll() {
  renderHeader();
  renderToday();
  renderGym();
  renderRun();
  renderNutrition();
  renderProgress();
}

// --- EVENT LISTENERS ---
function bindEvents() {
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => switchTab(el.dataset.goto));
  });

  // Week steppers
  document.getElementById('prevWeekBtn').addEventListener('click', () => changeWeek(-1));
  document.getElementById('nextWeekBtn').addEventListener('click', () => changeWeek(1));
  document.getElementById('runPrevWeek').addEventListener('click', () => changeWeek(-1));
  document.getElementById('runNextWeek').addEventListener('click', () => changeWeek(1));

  // Readiness Selector (sincronizado entre Gym y Running)
  document.querySelectorAll('#readinessSelector .readiness-btn, #runReadinessSelector .readiness-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.readiness[todayKey()] = btn.dataset.level;
      saveState();
      renderReadiness();
      renderRun();
      showToast(`Estado actualizado: ${READINESS_INFO[btn.dataset.level].badge}`);
    });
  });

  // Running Goal Selector (10K, 5K, 21K, Solo Gym) right inside Running tab
  const runGoalSel = document.getElementById('runGoalSelect');
  if (runGoalSel) {
    runGoalSel.addEventListener('change', () => {
      state.profile.runGoal = runGoalSel.value;
      state.profile.currentWeek = getSafeCurrentWeek();
      saveState();
      renderAll();
      const labels = { '10k': 'Plan 10K Febrero (8 sem)', '5k': 'Plan 5K', '21k': 'Media Maratón 21K', 'none': 'Solo Gimnasio (sin running)' };
      showToast(`Running cambiado a: ${labels[runGoalSel.value] || runGoalSel.value}`);
    });
  }

  // Gym Program Selector (PPL, Torso/Pierna, Full Body, Weider, Custom)
  const progSel = document.getElementById('gymProgramSelect');
  if (progSel) {
    progSel.addEventListener('change', () => {
      state.profile.gymProgram = progSel.value;
      const prog = getActiveProgram();
      selectedPpl = prog.daysOrder[0];
      saveState();
      renderAll();
      showToast(`Rutina cambiada a: ${prog.name}`);
    });
  }

  // Finish Gym button
  document.getElementById('finishGymBtn').addEventListener('click', () => {
    const prog = getActiveProgram();
    const dIdx = prog.dayMap[selectedPpl] !== undefined ? prog.dayMap[selectedPpl] : 0;
    const week = getSafeCurrentWeek();
    const k = `w${week}_d${dIdx}`;
    state.completedDays[k] = !state.completedDays[k];
    const vol = updateLiveGymStats(selectedPpl, week);
    if (state.completedDays[k] && vol > 0) {
      state.sessionVolumes[`w${week}_${selectedPpl}`] = vol;
    }
    saveState();
    renderGym();
    renderToday();
    renderProgress();
    showToast(state.completedDays[k] ? `¡Sesión completada! Volumen: ${vol.toLocaleString('es-ES')} kg` : 'Desmarcado');
  });

  // Add Custom Exercise Form
  const toggleAddExBtn = document.getElementById('toggleAddExBtn');
  const addExForm = document.getElementById('addExForm');
  const cancelNewExBtn = document.getElementById('cancelNewExBtn');
  const saveNewExBtn = document.getElementById('saveNewExBtn');

  if (toggleAddExBtn && addExForm) {
    toggleAddExBtn.addEventListener('click', () => {
      addExForm.classList.toggle('hidden');
    });
    cancelNewExBtn.addEventListener('click', () => {
      addExForm.classList.add('hidden');
    });
    saveNewExBtn.addEventListener('click', () => {
      const name = document.getElementById('newExName').value.trim();
      if (!name) {
        showToast('Escribe el nombre del ejercicio');
        return;
      }
      const sets = Math.min(8, Math.max(1, parseInt(document.getElementById('newExSets').value, 10) || 3));
      const reps = document.getElementById('newExReps').value.trim() || '10-12';
      const defaultWeight = parseFloat(document.getElementById('newExWeight').value) || 0;
      const restSec = parseInt(document.getElementById('newExRest').value, 10) || 60;

      if (!state.customExercises) state.customExercises = { legs: [], push: [], pull: [] };
      if (!state.customExercises[selectedPpl]) state.customExercises[selectedPpl] = [];

      state.customExercises[selectedPpl].push({
        id: `custom_${Date.now()}`,
        name,
        sets,
        reps,
        restSec,
        defaultWeight,
        tip: 'Ejercicio añadido por ti. Mantén buena técnica y controla la bajada.',
        isCustom: true
      });

      document.getElementById('newExName').value = '';
      addExForm.classList.add('hidden');
      saveState();
      renderGym();
      showToast(`Añadido: ${name}`);
    });
  }

  // Rest timer controls
  document.getElementById('restTimerToggle').addEventListener('click', () => {
    if (restInterval) {
      clearInterval(restInterval);
      restInterval = null;
      updateRestDisplay();
    } else {
      if (restRemaining <= 0) restRemaining = restSeconds;
      startRestTimer();
    }
  });
  document.getElementById('restTimerReset').addEventListener('click', () => {
    clearInterval(restInterval);
    restInterval = null;
    restRemaining = restSeconds;
    updateRestDisplay();
  });
  document.querySelectorAll('.timer-presets .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.timer-presets .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const sec = Number(chip.dataset.rest);
      clearInterval(restInterval);
      restInterval = null;
      restSeconds = sec;
      restRemaining = sec;
      updateRestDisplay();
    });
  });

  // Run Stopwatch
  document.getElementById('runSwToggle').addEventListener('click', () => {
    if (runSwStart) {
      runSwMs += Date.now() - runSwStart;
      runSwStart = null;
      clearInterval(runSwInterval);
      runSwInterval = null;
    } else {
      runSwStart = Date.now();
      runSwInterval = setInterval(updateRunSwDisplay, 250);
    }
    updateRunSwDisplay();
  });
  document.getElementById('runSwLap').addEventListener('click', () => {
    const current = runSwStart ? runSwMs + (Date.now() - runSwStart) : runSwMs;
    if (current > 0) {
      runLaps.unshift(current);
      renderLaps();
    }
  });
  document.getElementById('runSwReset').addEventListener('click', () => {
    clearInterval(runSwInterval);
    runSwInterval = null;
    runSwStart = null;
    runSwMs = 0;
    runLaps = [];
    updateRunSwDisplay();
    renderLaps();
  });

  // Sex selector (Nutrition tab)
  document.querySelectorAll('#sexSelector .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.profile.sex = btn.dataset.sex === 'female' ? 'female' : 'male';
      saveState();
      renderNutrition();
      renderToday();
      renderProgress();
      showToast(`Fórmula actualizada: ${state.profile.sex === 'female' ? 'Mujer' : 'Hombre'}`);
    });
  });

  // Nutrition Goal selector (Cut, Recomp, Maintain, Bulk)
  const nutriGoalSel = document.getElementById('nutriGoalSelect');
  if (nutriGoalSel) {
    nutriGoalSel.addEventListener('change', () => {
      state.profile.nutritionGoal = nutriGoalSel.value;
      saveState();
      renderNutrition();
      renderToday();
      renderProgress();
      showToast('Objetivo nutricional actualizado');
    });
  }

  // Manual Fixed Kcal (2400 kcal) & Auto buttons
  const saveCustomKcalBtn = document.getElementById('saveCustomKcalBtn');
  const autoKcalBtn = document.getElementById('autoKcalBtn');
  if (saveCustomKcalBtn) {
    saveCustomKcalBtn.addEventListener('click', () => {
      const val = parseInt(document.getElementById('customKcalInput').value, 10);
      if (isNaN(val) || val < 1400 || val > 5000) {
        showToast('Introduce un valor entre 1400 y 5000 kcal');
        return;
      }
      state.profile.customKcal = val;
      saveState();
      renderNutrition();
      renderToday();
      showToast(`Calorías fijadas en ${val} kcal/día`);
    });
  }
  if (autoKcalBtn) {
    autoKcalBtn.addEventListener('click', () => {
      state.profile.customKcal = null;
      saveState();
      renderNutrition();
      renderToday();
      showToast('Cálculo automático activado');
    });
  }

  // Pace selector (Mild, Ideal, Intense) -> vuelve a modo automático con ese ritmo
  document.querySelectorAll('#deficitSelector .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.profile.customKcal = null;
      state.profile.nutritionPace = btn.dataset.pace || 'ideal';
      saveState();
      renderNutrition();
      renderToday();
      showToast('Ritmo calórico automático actualizado');
    });
  });

  // Save Weight
  document.getElementById('saveWeightBtn').addEventListener('click', () => {
    const val = parseFloat(document.getElementById('weightInput').value);
    if (isNaN(val) || val < 35 || val > 250) {
      showToast('Introduce un peso válido en kg');
      return;
    }
    state.profile.weightKg = val;
    const d = todayKey();
    const existing = state.weightsLog.find((x) => x.date === d);
    if (existing) existing.kg = val;
    else state.weightsLog.push({ date: d, kg: val });
    document.getElementById('weightInput').value = '';
    saveState();
    renderAll();
    showToast(`Peso guardado: ${val} kg · Calorías recalculadas`);
  });

  // Botón Reinicio a HOY: limpia días/checks, fija 110 kg (o peso escrito), 2400 kcal, Semana 1 y 10K 17 Feb
  const resetJan1Btn = document.getElementById('resetJan1Btn');
  if (resetJan1Btn) {
    resetJan1Btn.addEventListener('click', () => {
      const typed = parseFloat(document.getElementById('weightInput').value);
      const baseWeight = (!isNaN(typed) && typed >= 35 && typed <= 250) ? typed : 110;
      state.profile.weightKg = baseWeight;
      state.profile.startWeightKg = baseWeight;
      state.profile.targetWeightKg = Math.round((baseWeight - 12) * 10) / 10;
      state.profile.customKcal = 2400;
      state.profile.currentWeek = 1;
      state.profile.startDate = todayKey();
      state.profile.runGoal = '10k';
      state.profile.nutritionGoal = 'cut';
      state.profile.raceDate = '2027-02-17';
      state.profile.planVersion = PLAN_VERSION;

      state.completedDays = {};
      state.completedRuns = {};
      state.runLogs = {};
      state.gymChecks = {};
      state.habits = {};
      state.mobility = {};
      state.weightsLog = [{ date: todayKey(), kg: baseWeight }];
      selectedDayIndex = new Date().getDay();

      document.getElementById('weightInput').value = '';
      saveState();
      renderAll();
      showToast(`Ciclo reiniciado a HOY: ${baseWeight} kg · 2400 kcal · Sem 1 (10K 17 Feb)`);
    });
  }

  // Save Profile
  document.getElementById('saveProfileBtn').addEventListener('click', () => {
    const cfgSex = document.getElementById('cfgSex');
    if (cfgSex) state.profile.sex = cfgSex.value === 'female' ? 'female' : 'male';
    const cfgNutriGoal = document.getElementById('cfgNutriGoal');
    if (cfgNutriGoal) state.profile.nutritionGoal = cfgNutriGoal.value || 'cut';
    const cfgRunGoal = document.getElementById('cfgRunGoal');
    if (cfgRunGoal) state.profile.runGoal = cfgRunGoal.value || '10k';
    state.profile.raceDate = document.getElementById('cfgRaceDate').value || DEFAULT_PROFILE.raceDate;
    state.profile.age = Number(document.getElementById('cfgAge').value) || 33;
    state.profile.heightCm = Number(document.getElementById('cfgHeight').value) || 190;
    state.profile.targetWeightKg = Number(document.getElementById('cfgTargetWeight').value) || 95;
    saveState();
    renderAll();
    showToast('Perfil actualizado');
  });

  // Cloud sync manual & Logout
  const syncBtn = document.getElementById('syncNowBtn');
  if (syncBtn) {
    syncBtn.addEventListener('click', async () => {
      if (!currentUser) {
        showToast('Inicia sesión para sincronizar en la nube');
        return;
      }
      const ok = await pushStateToCloudNow();
      showToast(ok ? 'Sincronizado en la nube ☁️' : 'Sin conexión; guardado en local');
    });
  }

  const doLogout = async () => {
    if (currentUser) {
      await pushStateToCloudNow();
      try {
        await fetch('/api/auth', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'logout' })
        });
      } catch (_) {}
      currentUser = null;
    }
    localStorage.removeItem('ruta_10k_offline_mode');
    const em = document.getElementById('authEmail');
    const pw = document.getElementById('authPassword');
    const nm = document.getElementById('authName');
    const er = document.getElementById('authError');
    const inf = document.getElementById('authInfo');
    if (em) em.value = '';
    if (pw) pw.value = '';
    if (nm) nm.value = '';
    if (er) er.classList.add('hidden');
    if (inf) inf.classList.add('hidden');
    document.getElementById('appShell').style.display = 'none';
    document.getElementById('authOverlay').classList.remove('hidden');
    showToast('Sesión cerrada · Puedes entrar con otro correo');
  };

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', doLogout);

  const headerLogoutBtn = document.getElementById('headerLogoutBtn');
  if (headerLogoutBtn) headerLogoutBtn.addEventListener('click', doLogout);

  // Exercise Image Modal close
  const exModal = document.getElementById('exModal');
  const exModalClose = document.getElementById('exModalClose');
  if (exModal && exModalClose) {
    exModalClose.addEventListener('click', () => exModal.classList.add('hidden'));
    exModal.addEventListener('click', (e) => {
      if (e.target === exModal) exModal.classList.add('hidden');
    });
  }

  // Export / Import
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ruta-10k-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importDataInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.profile) {
          state = parsed;
          saveState();
          renderAll();
          showToast('Copia restaurada correctamente');
        }
      } catch (_) {
        showToast('Archivo JSON inválido');
      }
    };
    reader.readAsText(file);
  });
}

// --- CLOUD AUTH (Netlify Identity + Blobs) ---
async function enterAuthenticatedApp(user) {
  currentUser = user;
  const overlay = document.getElementById('authOverlay');
  const shell = document.getElementById('appShell');

  // Cargar datos desde la nube
  setCloudBadge('☁️ Cargando...');
  let cloudState = null;
  try {
    const res = await fetch('/api/state');
    if (res.ok) {
      const data = await res.json();
      cloudState = data.state || null;
    }
  } catch (_) {}

  if (cloudState) {
    pendingCloudMigrationPush = false;
    state = normalizeState(cloudState);
    localStorage.setItem(getStorageKey(), JSON.stringify(state));
    if (pendingCloudMigrationPush) {
      pendingCloudMigrationPush = false;
      await pushStateToCloudNow();
      showToast('Reinicio 1 Ene aplicado: 110 kg · 2400 kcal · 10K 17 Feb');
    } else {
      setCloudBadge('☁️ Guardado');
    }
  } else {
    // Si es la primera vez en la nube, migrar datos locales previos del dispositivo (si existen)
    const legacyRaw = localStorage.getItem(STORAGE_KEY);
    if (legacyRaw) {
      try {
        state = normalizeState(JSON.parse(legacyRaw));
        localStorage.setItem(getStorageKey(), JSON.stringify(state));
        await pushStateToCloudNow();
        showToast('¡Tus datos anteriores se han guardado en tu cuenta!');
      } catch (_) {
        state = loadState();
      }
    } else {
      state = loadState();
      await pushStateToCloudNow();
    }
  }

  ensureValidSelectedPpl();
  overlay.classList.add('hidden');
  shell.style.display = 'flex';
  renderAll();
}

function enterLocalMode() {
  currentUser = null;
  localStorage.setItem('ruta_10k_offline_mode', '1');
  const isStaticHost = typeof window !== 'undefined' && /github\.io$/i.test(window.location.hostname || '');
  state = loadState();
  saveState();
  ensureValidSelectedPpl();
  setCloudBadge(isStaticHost ? '📱 Móvil' : 'Local');
  if (isStaticHost) {
    const hLog = document.getElementById('headerLogoutBtn');
    if (hLog) hLog.style.display = 'none';
  }
  document.getElementById('authOverlay').classList.add('hidden');
  document.getElementById('appShell').style.display = 'flex';
  renderAll();
}

async function initAuth() {
  // En GitHub Pages (100% gratis y sin backend de Netlify), entrar directo sin pantalla de login
  if (typeof window !== 'undefined' && /github\.io$/i.test(window.location.hostname || '')) {
    enterLocalMode();
    return;
  }

  let authMode = 'login';
  const tabs = document.querySelectorAll('#authModeTabs .seg-btn');
  const nameWrap = document.getElementById('authNameWrap');
  const submitBtn = document.getElementById('authSubmitBtn');
  const errEl = document.getElementById('authError');
  const infoEl = document.getElementById('authInfo');

  const setMode = (mode) => {
    authMode = mode;
    tabs.forEach((b) => b.classList.toggle('active', b.dataset.authmode === mode));
    nameWrap.classList.toggle('hidden', mode !== 'signup');
    submitBtn.textContent = mode === 'signup' ? 'Crear mi cuenta gratis' : 'Entrar a mi cuenta';
    errEl.classList.add('hidden');
    infoEl.classList.add('hidden');
  };

  tabs.forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.authmode)));

  document.getElementById('continueOfflineBtn').addEventListener('click', () => {
    enterLocalMode();
  });

  document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.classList.add('hidden');
    infoEl.classList.add('hidden');

    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    const fullName = document.getElementById('authName').value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = authMode === 'signup' ? 'Creando cuenta...' : 'Entrando...';

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: authMode, email, password, fullName })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'No se pudo completar el acceso. Revisa correo y contraseña.');
      }

      if (authMode === 'signup' && data.needsConfirmation) {
        infoEl.textContent = '¡Cuenta creada! Revisa tu correo para confirmar la cuenta y luego pulsa en «Entrar».';
        infoEl.classList.remove('hidden');
        setMode('login');
      } else {
        let userObj = data.user;
        if (!userObj || !userObj.id) {
          const meRes = await fetch('/api/auth', { credentials: 'same-origin' });
          if (meRes.ok) {
            const meData = await meRes.json().catch(() => ({}));
            if (meData.authenticated && meData.user) userObj = meData.user;
          }
        }
        if (userObj && userObj.id) {
          await enterAuthenticatedApp(userObj);
        } else {
          throw new Error('Sesión iniciada, pero no se pudo leer el perfil. Vuelve a pulsar «Entrar».');
        }
      }
    } catch (err) {
      errEl.textContent = err.message || 'Error de conexión';
      errEl.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = authMode === 'signup' ? 'Crear mi cuenta gratis' : 'Entrar a mi cuenta';
    }
  });

  // Comprobar si ya hay sesión activa en Netlify Identity
  try {
    const res = await fetch('/api/auth', { credentials: 'same-origin' });
    if (res.ok) {
      const data = await res.json();
      if (data.authenticated && data.user) {
        await enterAuthenticatedApp(data.user);
        return;
      }
    }
  } catch (_) {}

  // Si el usuario eligió modo local previamente, entrar directo sin bloquearle
  if (localStorage.getItem('ruta_10k_offline_mode') === '1') {
    enterLocalMode();
  }
}

// Service Worker para funcionar offline como app móvil (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

bindEvents();
updateRestDisplay();
renderAll();
initAuth();
