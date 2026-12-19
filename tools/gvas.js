// Minimal UE5 GVAS reader/patcher for Quarantine Zone saves (tag format with type params)
function makeGvas(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let p = 0;
  const i32 = () => { const v = dv.getInt32(p, true); p += 4; return v; };
  const u16 = () => { const v = dv.getUint16(p, true); p += 2; return v; };
  const str = () => {
    const n = i32();
    if (n === 0) return '';
    if (n < 0) { const s = new TextDecoder('utf-16le').decode(u8.subarray(p, p - n * 2 - 2)); p += -n * 2; return s; }
    const s = new TextDecoder('latin1').decode(u8.subarray(p, p + n - 1)); p += n; return s;
  };
  const typeName = () => {
    const name = str(); const n = i32(); const params = [];
    for (let k = 0; k < n; k++) params.push(typeName());
    return { name, params };
  };
  // header
  if (i32() !== 0x53415647) throw new Error('NOT_GVAS');
  const sgv = i32(); const pkgUe4 = i32(); const pkgUe5 = sgv >= 3 ? i32() : 0;
  const ev = { major: u16(), minor: u16(), patch: u16(), build: dv.getUint32(p, true) }; p += 4; ev.branch = str();
  i32(); const cvn = i32(); p += cvn * 20;
  const saveType = str();
  if (sgv >= 3) p += 1;
  const readTags = (end) => {
    const props = [];
    while (p < end) {
      const nameOff = p;
      const name = str();
      if (name === 'None') return { props, noneOff: nameOff };
      const type = typeName();
      const sizeOff = p; const size = i32();
      const flagOff = p; const flags = u8[p]; p += 1;
      if (flags & 1) p += 4;
      if (flags & 2) p += 16;
      if (flags & 4) throw new Error('UNSUPPORTED ' + name);
      const valOff = p; p += size;
      props.push({ name, type, nameOff, sizeOff, flagOff, flags, valOff, size });
    }
    throw new Error('EOF');
  };
  const top = readTags(u8.length);
  const header = { saveVersion: sgv, pkgUe4, pkgUe5, engine: ev, customCount: cvn };
  return { u8, dv, saveType, header, props: top.props, noneOff: top.noneOff, readTags: (start, end) => { p = start; return readTags(end); }, str: (off) => { p = off; const s = str(); return [s, p]; } };
}

function fstr(s) {
  const b = new TextEncoder().encode(s);
  const out = new Uint8Array(4 + b.length + 1);
  new DataView(out.buffer).setInt32(0, b.length + 1, true);
  out.set(b, 4); return out;
}
function concat(parts) {
  const len = parts.reduce((a, b) => a + b.length, 0); const out = new Uint8Array(len); let o = 0;
  for (const x of parts) { out.set(x, o); o += x.length; } return out;
}
function i32b(v) { const b = new Uint8Array(4); new DataView(b.buffer).setInt32(0, v, true); return b; }

// Read the fields this editor knows about
function readFields(g) {
  const ints = {}, bools = {}; let evac = null, company = null, mods = [];
  for (const pr of g.props) {
    if (pr.type.name === 'IntProperty' && pr.size === 4) ints[pr.name] = g.dv.getInt32(pr.valOff, true);
    else if (pr.type.name === 'BoolProperty') bools[pr.name] = !!(pr.flags & 0x10);
    else if (pr.name === 'EvacuationListResult') evac = readEvac(g, pr);
    else if (pr.name === 'RequiredMods') mods = readMods(g, pr);
    else if (pr.name === 'CompanyTag') { const t = g.readTags(pr.valOff, pr.valOff + pr.size); const tn = t.props.find(x => x.name === 'TagName'); if (tn) company = g.str(tn.valOff)[0]; }
  }
  return { ints, bools, evac, company, mods, header: g.header };
}
// List of mods the save says it was made with (read only)
function readMods(g, pr) {
  try {
    const n = g.dv.getInt32(pr.valOff, true); const list = [];
    let o = pr.valOff + 4;
    for (let k = 0; k < n && k < 100; k++) {
      const t = g.readTags(o, pr.valOff + pr.size); const m = {};
      for (const x of t.props) {
        if (x.type.name === 'StrProperty') m[x.name] = g.str(x.valOff)[0];
        else if (x.type.name === 'Int64Property' && x.size === 8) m[x.name] = String(g.dv.getBigInt64(x.valOff, true));
      }
      list.push(m); o = g.str(t.noneOff)[1];
    }
    return list;
  } catch (e) { return [{ FriendlyName: '?' }]; }
}
function readEvac(g, pr) {
  const inner = g.readTags(pr.valOff, pr.valOff + pr.size);
  const m = inner.props.find(x => x.name === 'EvacuationsTargets');
  if (!m) return null;
  const dv = g.dv; let o = m.valOff + 4; const n = dv.getInt32(o, true); o += 4;
  const list = [];
  for (let k = 0; k < n; k++) { const key = dv.getInt32(o, true); o += 4; const [s, no] = g.str(o); o = no; list.push({ day: key, status: s.split('::')[1] || s }); }
  return list;
}

// Build a new file from the original bytes and the edited values
function buildSave(u8, edits) {
  const g = makeGvas(u8);
  const out = u8.slice();
  const odv = new DataView(out.buffer);
  for (const pr of g.props) {
    if (pr.type.name === 'IntProperty' && pr.size === 4 && pr.name in edits.ints) odv.setInt32(pr.valOff, edits.ints[pr.name] | 0, true);
    if (pr.type.name === 'BoolProperty' && pr.name in edits.bools) out[pr.flagOff] = edits.bools[pr.name] ? (pr.flags | 0x10) : (pr.flags & ~0x10);
  }
  let res = out;
  // evacuations: rebuild the struct value and fix both sizes
  const ev = g.props.find(x => x.name === 'EvacuationListResult');
  if (ev && edits.evac) {
    const inner = g.readTags(ev.valOff, ev.valOff + ev.size);
    const m = inner.props.find(x => x.name === 'EvacuationsTargets');
    const entries = [i32b(0), i32b(edits.evac.length)];
    for (const e of edits.evac) { entries.push(i32b(e.day)); entries.push(fstr('EQzEvacuationResultStatus::' + e.status)); }
    const mapVal = concat(entries);
    const newSizeMap = mapVal.length;
    const before = res.subarray(ev.valOff, m.valOff);
    const after = res.subarray(m.valOff + m.size, ev.valOff + ev.size);
    const beforeC = before.slice();
    new DataView(beforeC.buffer).setInt32(m.sizeOff - ev.valOff, newSizeMap, true);
    const structVal = concat([beforeC, mapVal, after]);
    const head = res.slice(0, ev.valOff);
    new DataView(head.buffer).setInt32(ev.sizeOff, structVal.length, true);
    res = concat([head, structVal, res.subarray(ev.valOff + ev.size)]);
  }
  // add missing bools before the final None (top level only)
  const g2 = makeGvas(res);
  const add = [];
  for (const [k, v] of Object.entries(edits.addBools || {})) {
    if (!g2.props.some(x => x.name === k)) add.push(concat([fstr(k), fstr('BoolProperty'), i32b(0), i32b(0), new Uint8Array([v ? 0x10 : 0])]));
  }
  if (add.length) res = concat([res.subarray(0, g2.noneOff), ...add, res.subarray(g2.noneOff)]);
  // remove the mod flag and the mod list (top level only)
  if (edits.stripMods) {
    const g3 = makeGvas(res);
    const cut = g3.props.filter((x) => x.name === 'bMadeWithMods' || x.name === 'RequiredMods').sort((a, b) => b.nameOff - a.nameOff);
    for (const x of cut) res = concat([res.subarray(0, x.nameOff), res.subarray(x.valOff + x.size)]);
  }
  makeGvas(res); // must parse again
  return res;
}

// Store-only zip with one file
function zipOne(name, data) {
  const crcT = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  let c = 0xFFFFFFFF; for (const b of data) c = crcT[(c ^ b) & 255] ^ (c >>> 8); const crc = (c ^ 0xFFFFFFFF) >>> 0;
  const nb = new TextEncoder().encode(name);
  const lh = new DataView(new ArrayBuffer(30));
  lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nb.length, true);
  const ch = new DataView(new ArrayBuffer(46));
  ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, nb.length, true);
  const cdOff = 30 + nb.length + data.length;
  const ed = new DataView(new ArrayBuffer(22));
  ed.setUint32(0, 0x06054b50, true); ed.setUint16(8, 1, true); ed.setUint16(10, 1, true); ed.setUint32(12, 46 + nb.length, true); ed.setUint32(16, cdOff, true);
  return concat([new Uint8Array(lh.buffer), nb, data, new Uint8Array(ch.buffer), nb, new Uint8Array(ed.buffer)]);
}


if (typeof module !== 'undefined') module.exports = { makeGvas, readFields, readMods, buildSave, zipOne };
