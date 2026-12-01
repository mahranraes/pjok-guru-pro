/* PJOK Guru Pro — inti aplikasi. Dikembangkan oleh MHRN. */
'use strict';
const KEY = 'mhrn_pjok_guru_db_v1';
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const $ = (s, e = document) => e.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const par = s => esc(s).replace(/\n/g, '<br>');
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const tgl = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${+d} ${BLN[m - 1]} ${y}`; };
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'dokumen';
const isNative = () => !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());

function fresh() { return { v: 1, profile: {}, school: { useKop: true }, classes: [], att: {}, grades: {}, docs: [], ai: {}, lastBackup: 0 }; }
function loadDB() { try { const d = JSON.parse(localStorage.getItem(KEY)); return d ? Object.assign(fresh(), d) : fresh(); } catch (e) { return fresh(); } }
let DB = loadDB();
const UI = { attDate: today(), attMonth: today().slice(0, 7), q: '', f: '' };
const PENDING = {};
let saveT; function save() { clearTimeout(saveT); saveT = setTimeout(saveNow, 250); }
function saveNow() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { toast('Penyimpanan penuh. Buat cadangan, lalu kecilkan foto/logo.'); } }
window.addEventListener('pagehide', saveNow);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });

let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toastT); toastT = setTimeout(() => t.style.display = 'none', 3200); }
const go = h => { location.hash = h; };
const V = $('#view');
let CTX = {}, ACT = {};
const act = o => { ACT = Object.assign({ back: () => history.back() }, o); };

function pickImage(max, png, cb) {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
  i.onchange = () => { const f = i.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); const x = c.getContext('2d'); if (!png) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } x.drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL(png ? 'image/png' : 'image/jpeg', .85)); }; im.src = r.result; }; r.readAsDataURL(f); };
  i.click();
}

/* ---------- binding ---------- */
function objOf(t) {
  const n = t.dataset.obj; let o;
  if (n) { const p = n.split('.'); o = p[0] === 'UI' ? UI : DB[p[0]]; for (let i = 1; i < p.length; i++) o = o[p[i]]; } else o = CTX.obj;
  if (!o) return null;
  if (t.dataset.arr !== undefined) o = o[t.dataset.arr][+t.dataset.i];
  if (t.dataset.sub !== undefined) o = o[t.dataset.sub];
  return o;
}
function onField(e, isChange) {
  const t = e.target;
  if (t.dataset.sc !== undefined) { const g = gr(t.dataset.cid); (g.sc[t.dataset.s] = g.sc[t.dataset.s] || {})[t.dataset.c] = t.value; save(); const a = document.getElementById('avg-' + t.dataset.s); if (a) a.textContent = avgOf(g, t.dataset.s); return; }
  const k = t.dataset.k; if (!k || t.dataset.opt) return;
  const o = objOf(t); if (!o) return;
  if (t.dataset.ck !== undefined) {
    if (!isChange) return; const a = o[t.dataset.ck] = o[t.dataset.ck] || [], ix = a.indexOf(t.value);
    if (t.checked) { if (ix < 0) a.push(t.value); } else if (ix >= 0) a.splice(ix, 1);
  } else if (t.type === 'checkbox') { if (!isChange) return; o[k] = t.checked; }
  else { if (t.tagName === 'SELECT' && !isChange) return; o[k] = t.value; }
  if (!t.dataset.obj && CTX.touch) CTX.touch(); else save();
  if (isChange && t.dataset.reset && CTX.reset) CTX.reset(t);
  if (isChange && t.dataset.r && CTX.re) CTX.re();
}
V.addEventListener('input', e => onField(e, false));
V.addEventListener('change', e => onField(e, true));
V.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (a && ACT[a.dataset.a]) { e.preventDefault(); ACT[a.dataset.a](a, e); } });

/* ---------- router ---------- */
const ROUTES = {};
function render() {
  const h = (location.hash || '#/home').slice(2).split('/'), r = h[0];
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
  CTX = {}; act({});
  try { (ROUTES[r] || ROUTES.home)(h.slice(1)); } catch (e) { V.innerHTML = `<div class="card"><b>Terjadi kesalahan</b><p class="mut">${esc(e.message)}</p><a class="btn" href="#/home">Ke Beranda</a></div>`; console.error(e); }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

/* ---------- Beranda ---------- */
const sapa = () => { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; };
ROUTES.home = () => {
  const p = DB.profile, s = DB.school, ns = DB.classes.reduce((a, c) => a + c.students.length, 0);
  const old = DB.docs.length && (!DB.lastBackup || Date.now() - DB.lastBackup > 14 * 864e5);
  const tiles = [['📘', 'Modul Ajar RPM', 'Cover, CP, TP, langkah', '#/new/modul'], ['🗂️', 'CP & ATP', 'Alur tujuan pembelajaran', '#/new/cpatp'], ['📝', 'Soal & Kisi-kisi', 'PG, uraian, praktik', '#/new/soal'], ['✅', 'Presensi & Nilai', 'Ketuk nama kelas', '#/kelas'], ['📓', 'Jurnal Mengajar', 'Catatan harian', '#/new/jurnal'], ['👥', 'Laporan MGMP', 'Laporan + daftar hadir', '#/new/mgmp'], ['🧰', 'Dokumen Peran', 'Wali kelas, ekskul, OSIS…', '#/dokumen'], ['💾', 'Cadangan Data', 'Simpan & pulihkan', '#/backup']];
  V.innerHTML = `<section class="hero"><div class="stripes"></div><div class="hero-in"><div class="avatar" data-a="foto">${p.foto ? `<img src="${p.foto}">` : '<span>📷</span>'}<i>ubah foto</i></div><div class="hi"><small>${sapa()},</small><h1>${esc(p.nama || 'Bapak/Ibu Guru PJOK')}</h1><p>${esc(s.nama || 'Lengkapi profil & sekolah di menu Profil')}</p><span class="chip">🏅 Guru PJOK ${esc(p.jenjang || '')}</span></div></div></section>
  ${old ? '<div class="banner">💾 Data belum dicadangkan lebih dari 2 minggu. <a href="#/backup">Cadangkan sekarang</a></div>' : ''}
  <div class="stats"><div class="st a"><b>${DB.classes.length}</b><span>Kelas</span></div><div class="st b"><b>${ns}</b><span>Siswa</span></div><div class="st c"><b>${DB.docs.length}</b><span>Dokumen</span></div></div>
  <h3 class="sec">Menu Utama</h3><div class="grid">${tiles.map(t => `<a class="tile" href="${t[3]}"><span class="ic">${t[0]}</span><b>${t[1]}</b><small>${t[2]}</small></a>`).join('')}</div>
  ${DB.docs.length ? `<h3 class="sec">Terakhir dibuka</h3><div class="list">${DB.docs.slice(0, 3).map(docItem).join('')}</div>` : ''}
  <div class="brand">PJOK GURU PRO<br>dikembangkan oleh <b>MHRN</b></div>`;
  act({ foto: () => pickImage(420, false, u => { DB.profile.foto = u; save(); ROUTES.home(); }) });
};
const docItem = d => `<a class="it" href="#/doc/${d.id}"><span class="ic">${DOCTYPES[d.type].ic}</span><div class="tx"><b>${esc(titleOf(d))}</b><small>${DOCTYPES[d.type].n} · ${new Date(d.updated).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</small></div><span>›</span></a>`;

/* ---------- Profil & kop ---------- */
ROUTES.profil = () => {
  const p = DB.profile, s = DB.school, ai = DB.ai;
  CTX = { re: ROUTES.profil };
  const O = o => `data-obj="${o}"`;
  V.innerHTML = `<div class="top"><h2>Profil & Kop Surat<small>Terisi otomatis ke semua dokumen</small></h2></div>
  <details class="card" open><summary>Data Guru</summary><div class="row"><div class="fix"><div class="logo-box" data-a="foto" style="border-radius:50%">${p.foto ? `<img src="${p.foto}">` : 'Foto'}</div></div><div>${fIn('Nama lengkap + gelar', 'nama', p.nama, 'text', O('profile'))}${fIn('NIP / NUPTK', 'nip', p.nip, 'text', O('profile'))}</div></div>
   ${fSel('Mengajar di jenjang', 'jenjang', p.jenjang || 'SMP', ['SD', 'SMP', 'SMA'], O('profile'))}${fIn('Pangkat / Golongan', 'pangkat', p.pangkat, 'text', O('profile'))}</details>
  <details class="card" open><summary>Data Sekolah & Kop</summary>${fIn('Nama sekolah', 'nama', s.nama, 'text', O('school'))}${fIn('NPSN', 'npsn', s.npsn, 'text', O('school'))}${fArea('Alamat', 'alamat', s.alamat, 2, O('school'))}
   <div class="row">${fIn('Kota (untuk tanda tangan)', 'kota', s.kota, 'text', O('school'))}${fIn('Telepon', 'telp', s.telp, 'text', O('school'))}</div>${fIn('Email', 'email', s.email, 'text', O('school'))}
   ${fIn('Baris kop 1 (mis. PEMERINTAH KABUPATEN …)', 'kab', s.kab, 'text', O('school'))}${fIn('Baris kop 2 (mis. DINAS PENDIDIKAN)', 'dinas', s.dinas, 'text', O('school'))}
   ${fIn('Nama Kepala Sekolah', 'kepsek', s.kepsek, 'text', O('school'))}${fIn('NIP Kepala Sekolah', 'nipKepsek', s.nipKepsek, 'text', O('school'))}
   <div class="row"><div style="text-align:center"><div class="logo-box" data-a="logoSek" style="margin:auto">${s.logoSek ? `<img src="${s.logoSek}">` : 'Logo sekolah'}</div>${s.logoSek ? '<button class="btn s sm" data-a="rmSek" style="margin-top:6px">Hapus</button>' : ''}</div><div style="text-align:center"><div class="logo-box" data-a="logoKab" style="margin:auto">${s.logoKab ? `<img src="${s.logoKab}">` : 'Logo kabupaten'}</div>${s.logoKab ? '<button class="btn s sm" data-a="rmKab" style="margin-top:6px">Hapus</button>' : ''}</div></div>
   <label class="chk" style="margin-top:12px"><input type="checkbox" data-k="useKop" data-obj="school" ${s.useKop !== false ? 'checked' : ''}><span>Pakai kop sekolah pada dokumen baru (bisa diubah per dokumen)</span></label></details>
  <details class="card"><summary>Pengaturan AI (opsional)</summary><p class="mut">Tombol “Buat dengan AI” memakai kunci API Anda sendiri; kunci hanya disimpan di HP ini. Tanpa kunci, tombol “Isi otomatis” tetap berfungsi.</p>${fIn('Kunci API Anthropic', 'key', ai.key, 'password', O('ai') + ' autocomplete="off"')}${fIn('Model (kosongkan untuk bawaan)', 'model', ai.model, 'text', O('ai') + ' placeholder="claude-sonnet-5-5"')}</details>
  <div class="card"><b>Pratinjau kop</b><div style="background:#fff;margin-top:8px;border-radius:8px;overflow:hidden"><div class="sheet" style="width:100%;padding:8px;font-size:10pt;color:#000">${kop()}</div></div></div>
  <div class="brand">PJOK GURU PRO · versi 1.0<br>dikembangkan oleh <b>MHRN</b></div>`;
  act({ foto: () => pickImage(420, false, u => { p.foto = u; save(); ROUTES.profil(); }), logoSek: () => pickImage(300, true, u => { s.logoSek = u; save(); ROUTES.profil(); }), logoKab: () => pickImage(300, true, u => { s.logoKab = u; save(); ROUTES.profil(); }), rmSek: () => { delete s.logoSek; save(); ROUTES.profil(); }, rmKab: () => { delete s.logoKab; save(); ROUTES.profil(); } });
};

/* ---------- Kelas ---------- */
ROUTES.kelas = ([id, tab]) => id ? kelasDetail(id, tab || 'hadir') : kelasList();
function kelasList() {
  const F = UI.nc = UI.nc || { jenjang: DB.profile.jenjang || 'SMP', kelas: null, rombel: 'A' };
  const ks = KELAS[F.jenjang]; if (!ks.map(String).includes(String(F.kelas))) F.kelas = ks[0];
  CTX = { re: kelasList };
  V.innerHTML = `<div class="top"><h2>Kelas Saya<small>Ketuk kelas untuk presensi & nilai</small></h2></div>
  <div class="list">${DB.classes.map(c => `<a class="it" href="#/kelas/${c.id}/hadir"><span class="ic">🏅</span><div class="tx"><b>Kelas ${esc(c.nama)}</b><small>${c.jenjang} · ${c.students.length} siswa</small></div><span>›</span></a>`).join('') || '<p class="mut">Belum ada kelas. Tambahkan di bawah.</p>'}</div>
  <details class="card" ${DB.classes.length ? '' : 'open'}><summary>＋ Tambah Kelas</summary><div class="row">${fSel('Jenjang', 'jenjang', F.jenjang, ['SD', 'SMP', 'SMA'], 'data-obj="UI.nc" data-r="1"')}${fSel('Kelas', 'kelas', F.kelas, ks, 'data-obj="UI.nc"')}${fIn('Rombel', 'rombel', F.rombel, 'text', 'data-obj="UI.nc"')}</div><button class="btn w" data-a="addc">Tambah kelas</button></details>`;
  act({ addc: () => { const nama = String(F.kelas) + (F.rombel || '').trim(); if (DB.classes.some(c => c.nama === nama)) return toast('Kelas ' + nama + ' sudah ada.'); DB.classes.push({ id: uid(), nama, jenjang: F.jenjang, kelas: +F.kelas, students: [] }); save(); kelasList(); } });
}
function kelasDetail(id, tab) {
  const c = DB.classes.find(x => x.id === id); if (!c) return go('#/kelas');
  const tabs = [['siswa', 'Siswa'], ['hadir', 'Presensi'], ['nilai', 'Nilai']];
  V.innerHTML = `<div class="top"><button class="ib" data-a="back">‹</button><h2>Kelas ${esc(c.nama)}<small>${c.jenjang} · ${c.students.length} siswa</small></h2><button class="ib" data-a="delc">🗑</button></div><div class="tabs">${tabs.map(t => `<a href="#/kelas/${id}/${t[0]}" class="${t[0] === tab ? 'on' : ''}">${t[1]}</a>`).join('')}</div><div id="body"></div>`;
  const B = $('#body'), base = { back: () => go('#/kelas'), delc: () => { if (confirm(`Hapus kelas ${c.nama} beserta presensi dan nilainya?`)) { DB.classes = DB.classes.filter(x => x !== c); delete DB.att[c.id]; delete DB.grades[c.id]; save(); go('#/kelas'); } } };
  if (tab === 'siswa') {
    const N = UI.ns = UI.ns || { nama: '', jk: 'L', bulk: '' }; const draw = () => {
      B.innerHTML = `<div class="list">${c.students.map((s, i) => `<div class="it"><span class="tx"><b>${i + 1}. ${esc(s.nama)}</b><small>${s.jk === 'P' ? 'Perempuan' : 'Laki-laki'}</small></span><button class="btn d sm" data-a="dels" data-s="${s.id}">✕</button></div>`).join('') || '<p class="mut">Belum ada siswa.</p>'}</div>
      <div class="card"><div class="row"><div style="flex:3">${fIn('Nama siswa', 'nama', '', 'text', 'id="ns"')}</div><div>${fSel('L/P', 'jk', N.jk, ['L', 'P'], 'id="njk"')}</div></div><button class="btn w" data-a="adds">＋ Tambah siswa</button></div>
      <div class="card"><label class="f"><span>Atau tempel banyak nama (satu nama per baris)</span><textarea id="bulk" rows="5"></textarea></label><button class="btn s w" data-a="bulk">Impor daftar</button></div>`;
    };
    draw(); act(Object.assign({}, base, {
      adds: () => { const n = $('#ns').value.trim(); if (!n) return; c.students.push({ id: uid(), nama: n, jk: $('#njk').value }); N.jk = $('#njk').value; save(); kelasDetail(id, tab); },
      bulk: () => { const L = $('#bulk').value.split('\n').map(x => x.trim()).filter(Boolean); if (!L.length) return; L.forEach(n => c.students.push({ id: uid(), nama: n, jk: 'L' })); save(); toast(L.length + ' siswa ditambahkan'); kelasDetail(id, tab); },
      dels: a => { if (confirm('Hapus siswa ini?')) { c.students = c.students.filter(s => s.id !== a.dataset.s); save(); kelasDetail(id, tab); } }
    }));
  } else if (tab === 'hadir') {
    const A = DB.att[c.id] = DB.att[c.id] || {};
    const cnt = () => { const day = A[UI.attDate] || {}, k = { H: 0, S: 0, I: 0, A: 0 }; Object.keys(day).forEach(s => { if (c.students.some(x => x.id === s)) k[day[s]]++; }); const el = $('#cnt'); if (el) el.textContent = `H ${k.H} · S ${k.S} · I ${k.I} · A ${k.A} · belum diisi ${c.students.length - k.H - k.S - k.I - k.A}`; };
    const draw = () => {
      const day = A[UI.attDate] || {};
      B.innerHTML = `<div class="card"><div class="row">${fIn('Tanggal pembelajaran', 'attDate', UI.attDate, 'date', 'data-obj="UI" data-r="1"')}<div class="fix"><button class="btn s sm" data-a="allH">Semua hadir</button></div></div><div class="mut" id="cnt"></div></div>
      ${c.students.map((s, i) => `<div class="it"><span class="tx"><b>${i + 1}. ${esc(s.nama)}</b></span><div class="mk">${['H', 'S', 'I', 'A'].map(v => `<button class="${v}${day[s.id] === v ? ' on' : ''}" data-a="mark" data-s="${s.id}" data-v="${v}">${v}</button>`).join('')}</div></div>`).join('') || '<p class="mut">Tambahkan siswa dulu di tab Siswa.</p>'}
      <div class="card"><div class="row">${fIn('Bulan rekap', 'attMonth', UI.attMonth, 'month', 'data-obj="UI"')}<div class="fix"><button class="btn o" data-a="printp">Rekap & PDF</button></div></div></div>`; cnt();
    };
    CTX = { re: draw }; draw();
    act(Object.assign({}, base, {
      mark: a => { const s = a.dataset.s, v = a.dataset.v, day = A[UI.attDate] = A[UI.attDate] || {}; if (day[s] === v) delete day[s]; else day[s] = v; if (!Object.keys(day).length) delete A[UI.attDate]; save(); [...a.parentElement.children].forEach(b => b.classList.toggle('on', b.dataset.v === day[s])); cnt(); },
      allH: () => { const day = A[UI.attDate] = {}; c.students.forEach(s => day[s.id] = 'H'); save(); draw(); },
      printp: () => { const m = UI.attMonth || today().slice(0, 7); let d = DB.docs.find(x => x.type === 'presensi' && x.data.cid === c.id && x.data.month === m); if (!d) { d = mkDoc('presensi', { cid: c.id, month: m }); DB.docs.unshift(d); save(); } go('#/doc/' + d.id); }
    }));
  } else {
    const g = gr(c.id);
    B.innerHTML = `<div class="scroll"><table class="sc"><thead><tr><th>Nama</th>${g.cols.map(x => `<th>${esc(x.n)} <a href="#" data-a="delcol" data-c="${x.id}" style="color:var(--rd)">×</a></th>`).join('')}<th>Rata²</th></tr></thead><tbody>${c.students.map(s => `<tr><td class="n">${esc(s.nama)}</td>${g.cols.map(x => `<td><input type="number" inputmode="decimal" min="0" max="100" data-sc="1" data-cid="${c.id}" data-s="${s.id}" data-c="${x.id}" value="${esc((g.sc[s.id] || {})[x.id] || '')}"></td>`).join('')}<td><b id="avg-${s.id}">${avgOf(g, s.id)}</b></td></tr>`).join('')}</tbody></table></div>
    ${c.students.length ? '' : '<p class="mut">Tambahkan siswa dulu di tab Siswa.</p>'}<div class="row" style="margin-top:10px"><button class="btn s" data-a="addcol">＋ Kolom nilai</button><button class="btn o" data-a="printn">Cetak & PDF</button></div>`;
    act(Object.assign({}, base, {
      addcol: () => { const n = prompt('Nama kolom nilai (mis. Praktik Voli, Formatif 3):'); if (n && n.trim()) { g.cols.push({ id: uid(), n: n.trim() }); save(); kelasDetail(id, tab); } },
      delcol: a => { if (confirm('Hapus kolom nilai ini?')) { g.cols = g.cols.filter(x => x.id !== a.dataset.c); save(); kelasDetail(id, tab); } },
      printn: () => { let d = DB.docs.find(x => x.type === 'nilai' && x.data.cid === c.id); if (!d) { d = mkDoc('nilai', { cid: c.id }); DB.docs.unshift(d); save(); } go('#/doc/' + d.id); }
    }));
  }
}

/* ---------- Dokumen baru, riwayat ---------- */
ROUTES.dokumen = () => {
  V.innerHTML = `<div class="top"><h2>Buat Dokumen<small>Pilih jenis, isi, lalu unduh PDF A4</small></h2></div>` + GROUPS.map(g => `<h3 class="sec">${g}</h3><div class="grid">${Object.keys(DOCTYPES).filter(k => DOCTYPES[k].g === g).map(k => `<a class="tile" href="#/new/${k}"><span class="ic">${DOCTYPES[k].ic}</span><b>${DOCTYPES[k].n}</b><small>${DOCTYPES[k].d || ''}</small></a>`).join('')}</div>`).join('');
};
ROUTES.new = ([type]) => { if (!DOCTYPES[type] || !DOCTYPES[type].g) return go('#/dokumen'); const d = mkDoc(type); PENDING[d.id] = d; location.replace('#/edit/' + d.id); };
ROUTES.edit = ([id]) => { const d = getDoc(id); if (!d) return go('#/riwayat'); if (d.type === 'presensi' || d.type === 'nilai') return go('#/doc/' + id); ({ modul: edModul, cpatp: edCp, soal: edSoal }[d.type] || edTpl)(d); };
ROUTES.riwayat = () => {
  const types = ['', ...GROUPS];
  V.innerHTML = `<div class="top"><h2>Riwayat Dokumen<small>${DB.docs.length} dokumen tersimpan</small></h2></div><input id="q" placeholder="🔎 Cari dokumen…" value="${esc(UI.q)}" style="margin-bottom:8px"><div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:10px">${types.map(t => `<button class="btn ${UI.f === t ? '' : 's'} sm" data-a="flt" data-t="${esc(t)}" style="white-space:nowrap">${t || 'Semua'}</button>`).join('')}</div><div class="list" id="rl"></div>`;
  const draw = () => { const q = UI.q.toLowerCase(); const L = DB.docs.filter(d => (!UI.f || DOCTYPES[d.type].g === UI.f || (UI.f === 'Mengajar PJOK' && (d.type === 'presensi' || d.type === 'nilai'))) && titleOf(d).toLowerCase().includes(q)).sort((a, b) => b.updated - a.updated); $('#rl').innerHTML = L.map(d => `<div class="it"><a class="tx" href="#/doc/${d.id}" style="color:inherit"><b>${DOCTYPES[d.type].ic} ${esc(titleOf(d))}</b><small>${DOCTYPES[d.type].n} · ${new Date(d.updated).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</small></a><button class="btn s sm" data-a="dup" data-id="${d.id}">⎘</button><button class="btn d sm" data-a="del" data-id="${d.id}">✕</button></div>`).join('') || '<p class="mut">Tidak ada dokumen.</p>'; };
  draw(); $('#q').oninput = e => { UI.q = e.target.value; draw(); };
  act({ flt: a => { UI.f = a.dataset.t; ROUTES.riwayat(); }, del: a => { if (confirm('Hapus dokumen ini dari riwayat?')) { DB.docs = DB.docs.filter(d => d.id !== a.dataset.id); save(); ROUTES.riwayat(); } }, dup: a => { const s = getDoc(a.dataset.id), c = JSON.parse(JSON.stringify(s)); c.id = uid(); c.created = c.updated = Date.now(); DB.docs.unshift(c); save(); toast('Dokumen diduplikasi'); ROUTES.riwayat(); } });
};

/* ---------- Pratinjau, PDF, cetak ---------- */
ROUTES.doc = ([id]) => {
  const d = getDoc(id); if (!d) return go('#/riwayat');
  const ed = d.type !== 'presensi' && d.type !== 'nilai';
  V.innerHTML = `<div class="top"><button class="ib" data-a="back">‹</button><h2>${esc(titleOf(d))}<small>${DOCTYPES[d.type].n} · pratinjau A4</small></h2></div>
  <div class="tools"><button class="btn" data-a="pdf">⬇ Unduh PDF A4</button>${isNative() ? '' : '<button class="btn s" data-a="print">🖨 Cetak</button>'}${ed ? '<button class="btn s" data-a="edit">✎ Edit</button>' : ''}</div>
  <label class="chk" style="margin-bottom:8px"><input type="checkbox" id="kopc" ${d.kop ? 'checked' : ''}><span>Gunakan kop sekolah</span></label>
  ${d.type === 'presensi' ? `<label class="f"><span>Bulan</span><input type="month" id="mo" value="${esc(d.data.month || '')}"></label>` : ''}
  <div class="paper-wrap" id="pw"><div id="pb">${docHtml(d)}</div></div>`;
  fit();
  $('#kopc').onchange = e => { d.kop = e.target.checked; touchDoc(d); ROUTES.doc([id]); };
  const mo = $('#mo'); if (mo) mo.onchange = e => { d.data.month = e.target.value; touchDoc(d); ROUTES.doc([id]); };
  act({ pdf: () => makePdf(d), print: () => printDoc(d), edit: () => go('#/edit/' + id) });
};
function fit() { const w = $('#pw'); if (!w) return; const pb = w.firstElementChild, s = pb.firstElementChild; if (!s) return; const k = Math.min(1, w.clientWidth / s.offsetWidth); s.style.transformOrigin = 'top left'; s.style.transform = `scale(${k})`; pb.style.height = (s.offsetHeight * k) + 'px'; }
window.addEventListener('resize', fit);
function printDoc(d) { $('#pa-print').innerHTML = docHtml(d); setTimeout(() => window.print(), 150); }
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
async function ensurePdf() { if (window.html2pdf) return true; for (const u of ['lib/html2pdf.bundle.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.2/html2pdf.bundle.min.js']) { try { await loadScript(u); if (window.html2pdf) return true; } catch (e) { } } return false; }
async function deliver(blob, name) {
  if (isNative()) {
    try {
      const P = Capacitor.Plugins, b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
      const w = await P.Filesystem.writeFile({ path: name, data: b64, directory: 'CACHE' });
      await P.Share.share({ title: name, url: w.uri, dialogTitle: 'Simpan / bagikan ' + name }); return;
    } catch (e) { if (!/cancel/i.test(String(e && (e.message || e)))) toast('Gagal membagikan file: ' + (e.message || e)); return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
async function makePdf(d) {
  toast('Membuat PDF A4…');
  if (!(await ensurePdf())) { if (!isNative()) { toast('Pustaka PDF tidak termuat; memakai dialog cetak.'); return printDoc(d); } return toast('Pustaka PDF tidak ditemukan. Pastikan build APK menyalin html2pdf (lihat README).'); }
  const holder = document.createElement('div'); holder.style.cssText = 'position:fixed;left:-10000px;top:0;width:186mm;background:#fff'; holder.innerHTML = docHtml(d); document.body.appendChild(holder);
  const el = holder.firstElementChild; el.classList.add('export');
  try {
    await Promise.all([...holder.querySelectorAll('img')].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; })));
    const blob = await html2pdf().set({ margin: [12, 12, 12, 12], image: { type: 'jpeg', quality: .95 }, html2canvas: { scale: 2, useCORS: true, backgroundColor: '#fff' }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }, pagebreak: { mode: ['css', 'legacy'], avoid: ['tr', 'h3', 'h4', '.sig'] } }).from(el).outputPdf('blob');
    await deliver(blob, slug(titleOf(d)) + '.pdf'); toast('PDF siap ✔');
  } catch (e) { toast('Gagal membuat PDF: ' + (e.message || e)); } finally { holder.remove(); }
}

/* ---------- Cadangan ---------- */
ROUTES.backup = () => {
  const size = (JSON.stringify(DB).length / 1024).toFixed(0);
  V.innerHTML = `<div class="top"><button class="ib" data-a="back">‹</button><h2>Cadangan Data<small>${size} KB · ${DB.docs.length} dokumen · ${DB.classes.length} kelas</small></h2></div>
  <div class="card"><b>Buat cadangan</b><p class="mut">Menyimpan profil, kop & logo, kelas, presensi, nilai, dan semua riwayat dokumen ke satu file. Simpan ke Google Drive/WhatsApp agar aman bila HP hilang atau aplikasi di-install ulang.</p><button class="btn w" data-a="exp">💾 Unduh / bagikan file cadangan</button><p class="mut">Terakhir: ${DB.lastBackup ? new Date(DB.lastBackup).toLocaleString('id-ID') : 'belum pernah'}</p></div>
  <div class="card"><b>Pulihkan dari cadangan</b><p class="mut">Pilih file .json hasil cadangan.</p><div class="row"><button class="btn s" data-a="impR">Ganti semua data</button><button class="btn s" data-a="impM">Gabungkan</button></div></div>
  <div class="card"><b>Hapus semua data</b><p class="mut">Tidak bisa dibatalkan. Buat cadangan lebih dulu.</p><button class="btn d w" data-a="wipe">Hapus semua data</button></div>
  <div class="brand">PJOK GURU PRO · <b>MHRN</b></div>`;
  const pick = mode => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = () => { const f = i.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const x = JSON.parse(r.result); if (!x || !Array.isArray(x.docs) || !Array.isArray(x.classes)) throw new Error('Format bukan file cadangan PJOK Guru Pro'); if (mode === 'r') { if (!confirm('Semua data saat ini akan diganti isi cadangan. Lanjutkan?')) return; DB = Object.assign(fresh(), x); } else { const ids = new Set(DB.docs.map(d => d.id)); x.docs.forEach(d => { if (!ids.has(d.id)) DB.docs.push(d); }); const cs = new Set(DB.classes.map(c => c.id)); x.classes.forEach(c => { if (!cs.has(c.id)) DB.classes.push(c); }); ['att', 'grades'].forEach(k => Object.keys(x[k] || {}).forEach(c => { if (!DB[k][c]) DB[k][c] = x[k][c]; })); if (!DB.profile.nama) DB.profile = x.profile || {}; if (!DB.school.nama) DB.school = x.school || DB.school; } saveNow(); toast('Data berhasil dipulihkan ✔'); ROUTES.backup(); } catch (e) { toast(e.message); } }; r.readAsText(f); }; i.click(); };
  act({ exp: async () => { DB.lastBackup = Date.now(); saveNow(); const d = new Date(); await deliver(new Blob([JSON.stringify(DB)], { type: 'application/json' }), `cadangan-pjok-guru-${today()}.json`); ROUTES.backup(); }, impR: () => pick('r'), impM: () => pick('m'), wipe: () => { if (confirm('Yakin hapus SEMUA data?') && confirm('Benar-benar hapus? Ini tidak bisa dibatalkan.')) { DB = fresh(); saveNow(); toast('Data dihapus'); go('#/home'); } } });
};

if ('serviceWorker' in navigator && !isNative() && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
render();
