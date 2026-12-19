{
const $ = (i) => document.getElementById(i);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const L = {
  es: {
    title: 'Puesto de control: editor de partidas',
    intro: 'Carga un guardado de Quarantine Zone: The Last Check, mueve los valores con los deslizadores o escribe el número, y descarga el archivo listo para pegar en tu carpeta de partidas.',
    drop: 'Suelta aquí tu partida (Save0, Save1, Save2...)',
    dropHelp: 'o toca para elegir el archivo. Está en %LOCALAPPDATA%\\QZSim\\Saved\\SaveGames\\ (dentro de la carpeta con número)',
    main: { Money: 'Dinero', SyringeCount: 'Jeringas', CurrentDay: 'Día actual', SalvationPointsMilitary: 'Puntos militares', SalvationPointsScience: 'Puntos de ciencia', DefenseDifficultyFactor: 'Dificultad de la defensa' },
    dayHint: 'Día que se carga al abrir la partida',
    names: { CountNPCDeath: 'Muertes de NPC', DynamicQuestIndex: 'Índice de misión dinámica', LastEvacuationIndexDay: 'Día de la última evacuación', DefenseLastDay: 'Último día de defensa', LastSideQuestActivate: 'Última misión secundaria', TotalDays: 'Días totales de la campaña', MiamiReportDay: 'Día del reporte de Miami' },
    bools: { bFlashLight: 'Linterna (Chicago, desde el día 1)', bHasPremiumPistol: 'Pistola premium (se obtiene tras el final bueno)', bGlowStick: 'Barra UV (Miami, día 11)', bMadeWithMods: 'Marcada como hecha con mods' },
    company: { 'Company.Main.Chicago': 'Campaña de Chicago', 'Company.Main.Miami': 'Miami (DLC)' },
    save: 'Partida', file: 'archivo', close: 'Quitar esta partida', dayOf: (a, b) => `día ${a} de ${b}`,
    res: 'Recursos y progreso', evacs: 'Evacuaciones', day: 'Día', ok: '✓ Éxito', fail: '✗ Fallida', changed: 'cambiado',
    verdBad: (n) => `${n} fallidas: con 3 o más el final debería ser el malo (SNAFU).`,
    verdOk: (n) => `${n} fallidas: con menos de 3 el final malo no está asegurado.`,
    items: 'Objetos', adv: 'Valores avanzados', modsH: 'Mods registrados en la partida (solo lectura)', modsNone: 'Ninguno: el juego no registró mods en esta partida.', modsNote: 'Solo aparecen los mods que el juego registra con su propio sistema. Los que se inyectan por fuera, como trainers o mods de UE4SS, no suelen dejar rastro aquí.', modVer: 'versión', modSrc: 'origen',
    strip: 'Quitar la marca y la lista de mods al descargar', stripNote: 'La partida descargada ya no pedirá esos mods al cargarla. Si el mod cambió algo dentro de la partida, eso se queda.',
    verH: 'Versión con la que se guardó (solo lectura)', verText: (e, b, s) => `Unreal Engine ${e} (compilación ${b}) · formato de guardado ${s}`, verNote: 'El juego no guarda su propio número de versión o parche en la partida; esto es la versión del motor del ejecutable que la creó.',
    oss: 'Código abierto (licencia MIT): github.com/soyemiso/QZTLC-SaveEditor', guide: 'Guía de logros al 100% en Steam', advItems: 'La barra UV se desbloquea sola en el día 11 de Miami. Cámbiala solo si sabes lo que haces.', saveH: 'Guardar', saveAs: 'Número de partida: Save',
    slotHelp: 'Elige el número con el que se guardará (desde 0). En tu carpeta, Save0 es la que aparece hasta arriba en el menú del juego. Si usas un número que ya existe, esa partida se reemplaza.',
    slotRec: (n) => `Recomendado: el siguiente, Save${n + 1}, para conservar tu original; o el mismo, Save${n}, para reemplazarlo.`,
    useNext: (n) => `Usar el siguiente (Save${n})`, useSame: (n) => `Usar el mismo (Save${n})`,
    badSlot: 'Escribe un número de partida entero, de 0 en adelante.', dl: 'Descargar partida', undo: 'Deshacer cambios',
    hint: 'Se descarga un .zip con el archivo dentro. Cierra el juego, respalda tu carpeta y pega el archivo junto a tus otras partidas.',
    noDl: 'Las descargas no están disponibles en esta vista. Abre el editor en claude.ai desde tu navegador.',
    done: (n) => `Listo: ${n}.zip descargado. Descomprímelo y pega ${n} (sin extensión) en tu carpeta de partidas.`,
    cancel: 'Descarga cancelada.', saveErr: 'No se pudo guardar: ', checkErr: (k) => `la verificación de ${k} falló`,
    readErr: 'No pude leer el archivo: ',
    notCamp: (t) => `este archivo no es una partida de campaña (es ${t}). Usa un archivo de partida como Save0, Save1, Save2...`,
    errs: { NOT_GVAS: 'no es un archivo de partida de Unreal (GVAS)', EOF: 'el archivo termina antes de tiempo', UNSUPPORTED: 'formato de propiedad no soportado' }
  },
  en: {
    title: 'Checkpoint: save editor',
    intro: 'Load a Quarantine Zone: The Last Check save, move the values with the sliders or type the number, and download a file ready to paste into your saves folder.',
    drop: 'Drop your save here (Save0, Save1, Save2...)',
    dropHelp: 'or tap to choose the file. It is in %LOCALAPPDATA%\\QZSim\\Saved\\SaveGames\\ (inside the numbered folder)',
    main: { Money: 'Money', SyringeCount: 'Syringes', CurrentDay: 'Current day', SalvationPointsMilitary: 'Military points', SalvationPointsScience: 'Science points', DefenseDifficultyFactor: 'Defense difficulty' },
    dayHint: 'Day that loads when you open the save',
    names: { CountNPCDeath: 'NPC deaths', DynamicQuestIndex: 'Dynamic quest index', LastEvacuationIndexDay: 'Last evacuation day', DefenseLastDay: 'Last defense day', LastSideQuestActivate: 'Last side quest', TotalDays: 'Campaign length (days)', MiamiReportDay: 'Miami report day' },
    bools: { bFlashLight: 'Flashlight (Chicago, from day 1)', bHasPremiumPistol: 'Premium pistol (unlocked after the good ending)', bGlowStick: 'UV stick (Miami, day 11)', bMadeWithMods: 'Flagged as made with mods' },
    company: { 'Company.Main.Chicago': 'Chicago campaign', 'Company.Main.Miami': 'Miami (DLC)' },
    save: 'Save', file: 'file', close: 'Remove this save', dayOf: (a, b) => `day ${a} of ${b}`,
    res: 'Resources and progress', evacs: 'Evacuations', day: 'Day', ok: '✓ Success', fail: '✗ Failed', changed: 'changed',
    verdBad: (n) => `${n} failed: with 3 or more the ending should be the bad one (SNAFU).`,
    verdOk: (n) => `${n} failed: with fewer than 3 the bad ending is not guaranteed.`,
    items: 'Items', adv: 'Advanced values', modsH: 'Mods recorded in the save (read only)', modsNone: 'None: the game recorded no mods in this save.', modsNote: 'Only mods the game registers through its own system show up here. Mods injected from outside, such as trainers or UE4SS mods, usually leave no trace.', modVer: 'version', modSrc: 'source',
    strip: 'Remove the mod flag and mod list when downloading', stripNote: 'The downloaded save will no longer ask for those mods when loading. Anything the mod changed inside the save stays.',
    verH: 'Version it was saved with (read only)', verText: (e, b, s) => `Unreal Engine ${e} (build ${b}) · save format ${s}`, verNote: 'The game does not store its own version or patch number in the save; this is the engine version of the executable that created it.',
    oss: 'Open source (MIT license): github.com/soyemiso/QZTLC-SaveEditor', guide: '100% achievement guide on Steam (Spanish)', advItems: 'The UV stick unlocks on its own on Miami day 11. Only change it if you know what you are doing.', saveH: 'Save', saveAs: 'Save number: Save',
    slotHelp: 'Choose the number it will be saved as (from 0). In your folder, Save0 is the one at the top of the game menu. If you use a number that already exists, that save is replaced.',
    slotRec: (n) => `Recommended: the next one, Save${n + 1}, to keep your original; or the same one, Save${n}, to replace it.`,
    useNext: (n) => `Use the next one (Save${n})`, useSame: (n) => `Use the same one (Save${n})`,
    badSlot: 'Type a whole save number, from 0 up.', dl: 'Download save', undo: 'Undo changes',
    hint: 'You get a .zip with the file inside. Close the game, back up your folder and paste the file next to your other saves.',
    noDl: 'Downloads are not available in this view. Open the editor on claude.ai in your browser.',
    done: (n) => `Done: ${n}.zip downloaded. Unzip it and paste ${n} (no extension) into your saves folder.`,
    cancel: 'Download cancelled.', saveErr: 'Could not save: ', checkErr: (k) => `check of ${k} failed`,
    readErr: 'Could not read the file: ',
    notCamp: (t) => `this file is not a campaign save (it is ${t}). Use a save file such as Save0, Save1, Save2...`,
    errs: { NOT_GVAS: 'not an Unreal save file (GVAS)', EOF: 'the file ends too early', UNSUPPORTED: 'unsupported property format' }
  }
};
const MAIN = {
  Money: { max: 1000000, step: 5 },
  SyringeCount: { max: 200 },
  CurrentDay: { min: 1, hint: true },
  SalvationPointsMilitary: { max: 200 },
  SalvationPointsScience: { max: 200 },
  DefenseDifficultyFactor: { min: 1, max: 10 }
};

let lang = 'es';
try { lang = localStorage.getItem('qz-lang') || (navigator.language || 'es').slice(0, 2); } catch (e) { lang = (navigator.language || 'es').slice(0, 2); }
if (!L[lang]) lang = 'en';
let T = L[lang];
let orig = null, fname = '', base = null, cur = null, lastErr = null, lastMsg = null;

function errText(e) {
  const m = String(e && e.message || e);
  if (m === 'NOT_GVAS' || m === 'EOF') return T.errs[m];
  if (m.startsWith('UNSUPPORTED')) return T.errs.UNSUPPORTED + m.slice(11);
  if (m.startsWith('NOTCAMP ')) return T.notCamp(m.slice(8));
  return m;
}

function applyLang() {
  T = L[lang];
  document.documentElement.lang = lang;
  $('t_title').textContent = T.title;
  $('t_intro').textContent = T.intro;
  $('t_drop').textContent = T.drop;
  $('t_drophelp').textContent = T.dropHelp;
  $('t_oss').textContent = T.oss;
  $('t_guide').textContent = T.guide;
  document.querySelectorAll('.lang button').forEach((b) => { b.classList.toggle('on', b.dataset.lang === lang); b.setAttribute('aria-pressed', b.dataset.lang === lang); });
  if (lastErr) $('err').textContent = T.readErr + errText(lastErr);
  if (base) render();
}
document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang;
  try { localStorage.setItem('qz-lang', lang); } catch (e) {}
  applyLang();
}));

const fileIn = $('file'), drop = $('drop');
fileIn.addEventListener('change', () => fileIn.files[0] && load(fileIn.files[0]));
['dragover', 'dragenter'].forEach((e) => drop.addEventListener(e, (ev) => { ev.preventDefault(); drop.classList.add('on'); }));
['dragleave', 'drop'].forEach((e) => drop.addEventListener(e, () => drop.classList.remove('on')));
drop.addEventListener('drop', (ev) => { ev.preventDefault(); const f = ev.dataTransfer.files[0]; if (f) load(f); });

function fresh() {
  cur = { ints: { ...base.ints }, bools: { ...base.bools }, evac: base.evac ? base.evac.map((e) => ({ ...e })) : null, stripMods: false };
  if (base.company === 'Company.Main.Chicago' && !('bHasPremiumPistol' in cur.bools)) cur.bools.bHasPremiumPistol = false;
}

async function load(f) {
  $('err').hidden = true; lastErr = null; lastMsg = null;
  try {
    const u = new Uint8Array(await f.arrayBuffer());
    const g = makeGvas(u);
    if (!/QzGameplaySaveObject/.test(g.saveType)) throw new Error('NOTCAMP ' + g.saveType.split('.').pop());
    orig = u; fname = f.name; base = readFields(g); fileIn.value = '';
    fresh();
    render();
  } catch (e) { lastErr = e; base = null; $('err').textContent = T.readErr + errText(e); $('err').hidden = false; $('ed').innerHTML = ''; }
}

function range(k) {
  const m = MAIN[k] || {}, v = base.ints[k];
  let max = m.max ?? Math.max(100, v * 2);
  if (k === 'CurrentDay') max = (base.ints.TotalDays || 27) + 1;
  return { min: m.min ?? 0, max: Math.max(max, v, cur.ints[k]), step: m.step || 1 };
}
function row(k) {
  const r = range(k), m = MAIN[k], t = m ? T.main[k] : (T.names[k] || k);
  const d = m && m.hint ? `<small>${esc(T.dayHint)}</small>` : (m ? '' : `<small>${esc(k)}</small>`);
  return `<div class="row" data-k="${esc(k)}"><label for="n_${esc(k)}">${esc(t)} <span class="chgtag">● ${esc(T.changed)}</span>${d}</label>
  <input type="range" id="r_${esc(k)}" min="${r.min}" max="${r.max}" step="${r.step}" value="${cur.ints[k]}" aria-label="${esc(t)}">
  <input type="number" id="n_${esc(k)}" min="${r.min}" step="1" value="${cur.ints[k]}"></div>`;
}

const ADV_BOOLS = ['bGlowStick'];
const HIDDEN_BOOLS = ['bFlashLight', 'bMadeWithMods'];
const tog = (k) => `<label><input type="checkbox" id="b_${esc(k)}" ${cur.bools[k] ? 'checked' : ''}>${esc(T.bools[k] || k)}</label>`;

function render() {
  const keys = Object.keys(base.ints);
  const main = Object.keys(MAIN).filter((k) => keys.includes(k));
  const rest = keys.filter((k) => !MAIN[k]);
  const ev = cur.evac;
  const items = Object.keys(cur.bools).filter((k) => !ADV_BOOLS.includes(k) && !HIDDEN_BOOLS.includes(k));
  const advB = Object.keys(cur.bools).filter((k) => ADV_BOOLS.includes(k) && !HIDDEN_BOOLS.includes(k));
  const open = document.querySelector('#ed details')?.open;
  const src = (fname.match(/^Save(\d+)$/i) || [])[1];
  const srcN = src === undefined ? null : parseInt(src, 10);
  const slot = $('slot') ? $('slot').value : (srcN === null ? '' : String(srcN + 1));
  $('ed').innerHTML = `
  <div class="meta">${esc(T.company[base.company] || base.company || T.save)} <span>${esc(T.file)}: ${esc(fname)}</span><span>${esc(T.dayOf(base.ints.CurrentDay ?? '?', base.ints.TotalDays ?? '?'))}</span><button type="button" class="ghost small" id="close">${esc(T.close)}</button></div>
  <section class="card"><h2>${esc(T.res)}</h2>${main.map(row).join('')}</section>
  ${ev ? `<section class="card"><h2>${esc(T.evacs)}</h2><div class="evs">${ev.map((e, i) => `<div class="ev"><b>${esc(T.day)} ${e.day}</b><div class="seg"><button type="button" class="s" data-i="${i}" data-s="Success">${esc(T.ok)}</button><button type="button" class="f" data-i="${i}" data-s="Failed">${esc(T.fail)}</button></div></div>`).join('')}</div><p class="verdict" id="verd"></p></section>` : ''}
  ${items.length ? `<section class="card"><h2>${esc(T.items)}</h2><div class="tog">${items.map(tog).join('')}</div></section>` : ''}
  <section class="card"><details${open ? ' open' : ''}><summary>${esc(T.adv)}</summary>${advB.includes('bGlowStick') ? `<p class="slothelp">${esc(T.advItems)}</p>` : ''}${advB.length ? `<div class="tog">${advB.map(tog).join('')}</div>` : ''}${rest.map(row).join('')}
  <h3 class="modsh">${esc(T.modsH)}</h3>${base.mods && base.mods.length ? `<ul class="mods">${base.mods.map((m) => `<li><b>${esc(m.FriendlyName || m.PluginName || '?')}</b>${m.VersionName ? ` · ${esc(T.modVer)} ${esc(m.VersionName)}` : ''}${m.Source ? ` · ${esc(T.modSrc)} ${esc(m.Source)}` : ''}${m.ModId && m.ModId !== '0' ? ` · ID ${esc(m.ModId)}` : ''}</li>`).join('')}</ul>` : `<p>${esc(T.modsNone)}</p>`}<p class="slothelp">${esc(T.modsNote)}</p>${base.mods.length || 'bMadeWithMods' in base.bools ? `<div class="tog"><label><input type="checkbox" id="strip" ${cur.stripMods ? 'checked' : ''}>${esc(T.strip)}</label></div><p class="slothelp">${esc(T.stripNote)}</p>` : ''}
  ${base.header ? `<h3 class="modsh">${esc(T.verH)}</h3><p class="ver">${esc(T.verText(`${base.header.engine.major}.${base.header.engine.minor}.${base.header.engine.patch}`, base.header.engine.build, base.header.saveVersion))}</p><p class="slothelp">${esc(T.verNote)}</p>` : ''}</details></section>
  <section class="card"><h2>${esc(T.saveH)}</h2><div class="bar">
  <label for="slot">${esc(T.saveAs)}</label><input id="slot" type="number" min="0" step="1" inputmode="numeric" value="${esc(slot)}" placeholder="0">
  ${srcN === null ? '' : `<button type="button" class="ghost" data-slot="${srcN + 1}">${esc(T.useNext(srcN + 1))}</button><button type="button" class="ghost" data-slot="${srcN}">${esc(T.useSame(srcN))}</button>`}
  </div><p class="slothelp">${esc(T.slotHelp)}${srcN === null ? '' : ' ' + esc(T.slotRec(srcN))}</p><div class="bar">
  <button type="button" class="go" id="save">${esc(T.dl)}</button><button type="button" class="ghost" id="reset">${esc(T.undo)}</button></div>
  <p id="msg"></p></section>`;
  $('msg').textContent = lastMsg ? lastMsg() : T.hint;
  paint();
}

function paint() {
  document.querySelectorAll('.row').forEach((r) => r.classList.toggle('chg', cur.ints[r.dataset.k] !== base.ints[r.dataset.k]));
  if (cur.evac) {
    document.querySelectorAll('.ev button').forEach((b) => b.classList.toggle('on', cur.evac[b.dataset.i].status === b.dataset.s));
    const n = cur.evac.filter((e) => e.status === 'Failed').length, v = $('verd');
    v.textContent = n >= 3 ? '⚠ ' + T.verdBad(n) : T.verdOk(n);
    v.className = 'verdict' + (n >= 3 ? ' bad' : '');
  }
}

$('ed').addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'strip') { cur.stripMods = t.checked; return; }
  const m = t.id.match(/^([rnb])_(.+)$/); if (!m) return;
  if (m[1] === 'b') { cur.bools[m[2]] = t.checked; return; }
  let v = parseInt(t.value, 10); if (isNaN(v)) return;
  v = Math.max(-2147483648, Math.min(2147483647, v));
  cur.ints[m[2]] = v;
  const other = $((m[1] === 'r' ? 'n_' : 'r_') + m[2]);
  if (m[1] === 'n' && +other.max < v) other.max = v;
  other.value = v; paint();
});
$('ed').addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.slot !== undefined) { $('slot').value = b.dataset.slot; }
  else if (b.dataset.s) { cur.evac[b.dataset.i].status = b.dataset.s; paint(); }
  else if (b.id === 'reset') { fresh(); lastMsg = null; render(); }
  else if (b.id === 'save') save();
  else if (b.id === 'close') unload();
});

function unload() {
  orig = null; base = null; cur = null; fname = ''; lastMsg = null; lastErr = null;
  $('ed').innerHTML = ''; $('err').hidden = true; fileIn.value = '';
  drop.scrollIntoView({ block: 'center' });
}

function say(fn) { lastMsg = fn; $('msg').textContent = fn(); }

async function save() {
  try {
    const ints = {}, bools = {}, addBools = {};
    for (const k in cur.ints) if (cur.ints[k] !== base.ints[k]) ints[k] = cur.ints[k];
    for (const k in cur.bools) { if (k in base.bools) { if (cur.bools[k] !== base.bools[k]) bools[k] = cur.bools[k]; } else if (cur.bools[k]) addBools[k] = true; }
    const evChanged = cur.evac && cur.evac.some((x, i) => x.status !== base.evac[i].status);
    const out = buildSave(orig, { ints, bools, addBools, evac: evChanged ? cur.evac : null, stripMods: cur.stripMods });
    const check = readFields(makeGvas(out));
    for (const k in ints) if (check.ints[k] !== ints[k]) throw new Error('CHECK ' + k);
    const sv = $('slot').value.trim();
    if (!/^\d+$/.test(sv)) { say(() => T.badSlot); $('slot').focus(); return; }
    const n = 'Save' + parseInt(sv, 10);
    const dl = window.claude?.use ? await window.claude.use('downloads') : null;
    if (dl) {
      await dl.save({ filename: n + '.zip', data: zipOne(n, out) });
    } else {
      const url = URL.createObjectURL(new Blob([zipOne(n, out)], { type: 'application/zip' }));
      const a = document.createElement('a');
      a.href = url; a.download = n + '.zip';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }
    say(() => T.done(n));
  } catch (e) {
    if (e && e.code === 'declined') { say(() => T.cancel); return; }
    const m = String(e && e.message || e.code || e);
    say(() => T.saveErr + (m.startsWith('CHECK ') ? T.checkErr(m.slice(6)) : errText(e)));
  }
}

applyLang();
}
