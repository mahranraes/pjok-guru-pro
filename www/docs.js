/* PJOK Guru Pro — dokumen, templat, editor. Dikembangkan oleh MHRN. */
'use strict';

/* ---------- Form builder ---------- */
const opt = (arr, sel) => arr.map(a => { const v = Array.isArray(a) ? a[0] : a, l = Array.isArray(a) ? a[1] : a; return `<option value="${esc(v)}"${String(v) === String(sel) ? ' selected' : ''}>${esc(l)}</option>`; }).join('');
const fIn = (l, k, v, type = 'text', x = '') => `<label class="f"><span>${l}</span><input type="${type}" data-k="${k}" value="${esc(v)}" ${x}></label>`;
const fArea = (l, k, v, rows = 3, x = '') => `<label class="f"><span>${l}</span><textarea data-k="${k}" rows="${rows}" ${x}>${esc(v)}</textarea></label>`;
const fSel = (l, k, v, o, x = '') => `<label class="f"><span>${l}</span><select data-k="${k}" ${x}>${opt(o, v)}</select></label>`;
const fChk = (k, list, sel, x = '') => list.map(i => `<label class="chk"><input type="checkbox" data-k="${k}" data-ck="${k}" value="${esc(i)}" ${x}${(sel || []).includes(i) ? ' checked' : ''}><span>${esc(i)}</span></label>`).join('');
const ul = t => { const L = String(t || '').split('\n').map(x => x.trim()).filter(Boolean); return L.length ? '<ul>' + L.map(x => '<li>' + esc(x.replace(/^[-•*]\s*/, '')) + '</li>').join('') + '</ul>' : ''; };

/* ---------- Templat dokumen umum ---------- */
const TPL = {
  jurnal: { n: 'Jurnal Mengajar', ic: '📓', g: 'Mengajar PJOK', d: 'Catatan harian pembelajaran', role: 'Guru PJOK',
    f: [['semester', 'Semester', 'sel', ['Ganjil', 'Genap']], ['tahun', 'Tahun Pelajaran', 'text']],
    tb: { rows: 'Entri Jurnal', cols: [['tgl', 'Tanggal', 'date'], ['kelas', 'Kelas', 'text'], ['jam', 'Jam ke-', 'text'], ['materi', 'Materi / TP', 'area'], ['kegiatan', 'Kegiatan Pembelajaran', 'area'], ['cat', 'Catatan / Tindak Lanjut', 'area']] } },
  promes: { n: 'Program Tahunan & Semester', ic: '🗓️', g: 'Mengajar PJOK', d: 'Prota/Promes sederhana', role: 'Guru PJOK',
    f: [['kelas', 'Kelas', 'text'], ['tahun', 'Tahun Pelajaran', 'text'], ['semester', 'Semester', 'sel', ['Ganjil', 'Genap']]],
    tb: { rows: 'Rencana Materi', cols: [['materi', 'Materi', 'text'], ['tp', 'Tujuan Pembelajaran', 'area'], ['jp', 'JP', 'text'], ['waktu', 'Waktu (Bulan/Minggu)', 'text'], ['ket', 'Ket.', 'text']] } },
  kebugaran: { n: 'Hasil Tes Kebugaran Jasmani', ic: '💪', g: 'Mengajar PJOK', d: 'Rekap tes kebugaran siswa', role: 'Guru PJOK',
    f: [['kelas', 'Kelas', 'text'], ['tgl', 'Tanggal Tes', 'date'], ['tes', 'Jenis Tes', 'text']],
    tb: { rows: 'Data Siswa', stu: true, cols: [['nama', 'Nama', 'text'], ['tb', 'TB (cm)', 'text'], ['bb', 'BB (kg)', 'text'], ['lari', 'Lari', 'text'], ['situp', 'Sit-up', 'text'], ['pushup', 'Push-up', 'text'], ['kat', 'Kategori', 'text']] } },
  rubrik: { n: 'Rubrik Penilaian Keterampilan', ic: '🎯', g: 'Mengajar PJOK', d: 'Rubrik 4 level untuk praktik', role: 'Guru PJOK',
    f: [['kelas', 'Kelas', 'text'], ['materi', 'Materi', 'text']],
    init: [{ aspek: 'Teknik gerak', k4: 'Gerak benar, efisien, dan konsisten', k3: 'Gerak benar dengan sedikit kesalahan', k2: 'Gerak cukup benar namun belum konsisten', k1: 'Gerak belum benar, perlu bimbingan' },
           { aspek: 'Koordinasi & kontrol', k4: 'Sangat terkoordinasi dan terkontrol', k3: 'Terkoordinasi dengan baik', k2: 'Koordinasi cukup', k1: 'Koordinasi kurang' },
           { aspek: 'Sikap sportif & kerja sama', k4: 'Selalu sportif dan kooperatif', k3: 'Sering sportif dan kooperatif', k2: 'Kadang-kadang', k1: 'Belum terlihat' }],
    tb: { rows: 'Aspek Penilaian', cols: [['aspek', 'Aspek', 'text'], ['k4', 'Sangat Baik (4)', 'area'], ['k3', 'Baik (3)', 'area'], ['k2', 'Cukup (2)', 'area'], ['k1', 'Perlu Bimbingan (1)', 'area']] } },
  wk_catatan: { n: 'Catatan Wali Kelas', ic: '🧑‍🏫', g: 'Wali Kelas', d: 'Perkembangan & tindak lanjut siswa', role: 'Wali Kelas',
    f: [['kelas', 'Kelas', 'text'], ['semester', 'Semester', 'sel', ['Ganjil', 'Genap']], ['tahun', 'Tahun Pelajaran', 'text']],
    tb: { rows: 'Catatan Siswa', stu: true, cols: [['nama', 'Nama Siswa', 'text'], ['perk', 'Perkembangan / Catatan', 'area'], ['tin', 'Tindak Lanjut', 'area']] } },
  wk_ortu: { n: 'Notulen Pertemuan Orang Tua', ic: '👨‍👩‍👧', g: 'Wali Kelas', d: 'Notulen & daftar hadir wali murid', role: 'Wali Kelas',
    f: [['tgl', 'Hari/Tanggal', 'date'], ['tempat', 'Tempat', 'text'], ['kelas', 'Kelas', 'text'], ['agenda', 'Agenda', 'text'], ['uraian', 'Uraian Pembahasan', 'area'], ['hasil', 'Kesepakatan / Hasil', 'area']],
    tb: { rows: 'Daftar Hadir', title: 'Daftar Hadir Orang Tua/Wali', blank: 8, cols: [['nama', 'Nama Orang Tua/Wali', 'text'], ['siswa', 'Nama Siswa', 'text'], ['ttd', 'Tanda Tangan', 'text']] } },
  gw_bimbingan: { n: 'Catatan Pendampingan Guru Wali', ic: '🤝', g: 'Guru Wali', d: 'Jurnal pendampingan siswa asuh', role: 'Guru Wali',
    f: [['semester', 'Semester', 'sel', ['Ganjil', 'Genap']], ['tahun', 'Tahun Pelajaran', 'text']],
    tb: { rows: 'Catatan Pendampingan', stu: false, cols: [['tgl', 'Tanggal', 'date'], ['siswa', 'Nama Siswa', 'text'], ['masalah', 'Permasalahan / Topik', 'area'], ['tindakan', 'Tindakan / Arahan', 'area'], ['tin', 'Tindak Lanjut', 'area']] } },
  ek_program: { n: 'Program Kerja Ekstrakurikuler', ic: '🏆', g: 'Pembina Ekskul', d: 'Rencana kegiatan ekskul', role: 'Pembina Ekskul',
    f: [['ekskul', 'Nama Ekstrakurikuler', 'text'], ['tahun', 'Tahun Pelajaran', 'text'], ['tujuan', 'Tujuan', 'area'], ['sasaran', 'Sasaran', 'area']],
    tb: { rows: 'Jadwal Kegiatan', cols: [['bulan', 'Bulan', 'text'], ['kegiatan', 'Kegiatan', 'area'], ['tempat', 'Tempat', 'text'], ['ket', 'Ket.', 'text']] } },
  ek_laporan: { n: 'Laporan Kegiatan Ekstrakurikuler', ic: '📑', g: 'Pembina Ekskul', d: 'Laporan pelaksanaan ekskul', role: 'Pembina Ekskul',
    f: [['ekskul', 'Nama Ekstrakurikuler', 'text'], ['tgl', 'Hari/Tanggal', 'date'], ['tempat', 'Tempat', 'text'], ['jml', 'Jumlah Peserta', 'text'], ['uraian', 'Uraian Kegiatan', 'area'], ['hasil', 'Hasil / Capaian', 'area'], ['kendala', 'Kendala', 'area'], ['rekom', 'Rekomendasi', 'area']] },
  ek_hadir: { n: 'Daftar Hadir Ekstrakurikuler', ic: '📋', g: 'Pembina Ekskul', d: 'Presensi peserta ekskul', role: 'Pembina Ekskul',
    f: [['ekskul', 'Nama Ekstrakurikuler', 'text'], ['tahun', 'Tahun Pelajaran', 'text']],
    tb: { rows: 'Peserta', stu: true, blank: 15, cols: [['nama', 'Nama', 'text'], ['kls', 'Kelas', 'text'], ['p1', '1', 'text'], ['p2', '2', 'text'], ['p3', '3', 'text'], ['p4', '4', 'text'], ['p5', '5', 'text'], ['p6', '6', 'text']] } },
  kur_program: { n: 'Program Kerja Wakasek Kurikulum', ic: '🏫', g: 'Wakasek Kurikulum', d: 'Program kerja bidang kurikulum', role: 'Wakil Kepala Sekolah Bid. Kurikulum',
    f: [['tahun', 'Tahun Pelajaran', 'text'], ['tujuan', 'Tujuan Program', 'area']],
    tb: { rows: 'Program', cols: [['kegiatan', 'Kegiatan', 'area'], ['sasaran', 'Sasaran', 'text'], ['waktu', 'Waktu', 'text'], ['pj', 'Penanggung Jawab', 'text']] } },
  kur_supervisi: { n: 'Laporan Supervisi Pembelajaran', ic: '🔍', g: 'Wakasek Kurikulum', d: 'Instrumen & hasil supervisi guru', role: 'Wakil Kepala Sekolah Bid. Kurikulum',
    f: [['guru', 'Guru yang Disupervisi', 'text'], ['mapel', 'Mata Pelajaran', 'text'], ['kelas', 'Kelas', 'text'], ['tgl', 'Tanggal', 'date'], ['temuan', 'Temuan / Catatan Umum', 'area'], ['rekom', 'Rekomendasi Tindak Lanjut', 'area']],
    init: ['Perencanaan pembelajaran (modul ajar)', 'Kegiatan awal & pemanasan', 'Kegiatan inti (pengalaman belajar)', 'Keselamatan & pengelolaan sarana', 'Asesmen pembelajaran', 'Penutup, pendinginan & refleksi'].map(a => ({ aspek: a, skor: '', cat: '' })),
    tb: { rows: 'Aspek yang Diamati', cols: [['aspek', 'Aspek', 'text'], ['skor', 'Skor (1-4)', 'text'], ['cat', 'Catatan', 'area']] } },
  osis_proker: { n: 'Program Kerja OSIS', ic: '🎽', g: 'Pembina OSIS', d: 'Proker per bidang', role: 'Pembina OSIS',
    f: [['tahun', 'Tahun Pelajaran', 'text'], ['visi', 'Visi / Tema', 'area']],
    tb: { rows: 'Program', cols: [['bidang', 'Bidang', 'text'], ['kegiatan', 'Kegiatan', 'area'], ['waktu', 'Waktu', 'text'], ['dana', 'Anggaran', 'text']] } },
  osis_notulen: { n: 'Notulen Rapat OSIS', ic: '🗒️', g: 'Pembina OSIS', d: 'Catatan rapat pengurus', role: 'Pembina OSIS',
    f: [['tgl', 'Hari/Tanggal', 'date'], ['tempat', 'Tempat', 'text'], ['agenda', 'Agenda', 'text'], ['pimpin', 'Pemimpin Rapat', 'text'], ['hadir', 'Jumlah Hadir', 'text'], ['bahas', 'Pembahasan', 'area'], ['putus', 'Keputusan', 'area'], ['tin', 'Tindak Lanjut', 'area']] },
  osis_lpj: { n: 'Laporan Kegiatan OSIS (LPJ)', ic: '📊', g: 'Pembina OSIS', d: 'Laporan pertanggungjawaban', role: 'Pembina OSIS',
    f: [['kegiatan', 'Nama Kegiatan', 'text'], ['tgl', 'Hari/Tanggal', 'date'], ['tempat', 'Tempat', 'text'], ['latar', 'Latar Belakang', 'area'], ['tujuan', 'Tujuan', 'area'], ['pelaksanaan', 'Pelaksanaan', 'area'], ['hasil', 'Hasil', 'area'], ['evaluasi', 'Evaluasi', 'area']],
    tb: { rows: 'Rincian Dana', cols: [['item', 'Uraian', 'text'], ['vol', 'Volume', 'text'], ['jml', 'Jumlah (Rp)', 'text']] } },
  mgmp: { n: 'Laporan Kegiatan MGMP', ic: '👥', g: 'MGMP', d: 'Laporan MGMP PJOK + daftar hadir', role: 'Pelapor',
    f: [['kegiatan', 'Nama Kegiatan', 'text'], ['tgl', 'Hari/Tanggal', 'date'], ['tempat', 'Tempat', 'text'], ['penyelenggara', 'Penyelenggara', 'text'], ['narasumber', 'Narasumber', 'text'], ['peserta', 'Jumlah Peserta', 'text'],
         ['latar', 'Latar Belakang', 'area'], ['tujuan', 'Tujuan', 'area'], ['uraian', 'Uraian Kegiatan', 'area'], ['hasil', 'Hasil Kegiatan', 'area'], ['tin', 'Tindak Lanjut', 'area'], ['penutup', 'Penutup', 'area']],
    tb: { rows: 'Peserta', title: 'Daftar Hadir Peserta', blank: 8, cols: [['nama', 'Nama', 'text'], ['sekolah', 'Asal Sekolah', 'text'], ['ket', 'Ket./TTD', 'text']] } }
};

const SPECIAL = {
  modul: { n: 'Modul Ajar RPM', ic: '📘', g: 'Perangkat Ajar PJOK', d: 'Cover, CP, TP, langkah mendalam, asesmen' },
  cpatp: { n: 'CP & ATP', ic: '🗂️', g: 'Perangkat Ajar PJOK', d: 'Alur Tujuan Pembelajaran per fase' },
  soal: { n: 'Soal & Kisi-kisi', ic: '📝', g: 'Perangkat Ajar PJOK', d: 'PG, uraian, praktik + kunci & rubrik' },
  presensi: { n: 'Rekap Presensi', ic: '✅', g: '' },
  nilai: { n: 'Daftar Nilai', ic: '📊', g: '' }
};
const DOCTYPES = Object.assign({}, SPECIAL);
Object.keys(TPL).forEach(k => { const v = TPL[k]; DOCTYPES[k] = { n: v.n, ic: v.ic, g: v.g, d: v.d }; });
const GROUPS = ['Perangkat Ajar PJOK', 'Mengajar PJOK', 'Wali Kelas', 'Guru Wali', 'Pembina Ekskul', 'Wakasek Kurikulum', 'Pembina OSIS', 'MGMP'];

/* ---------- Dokumen: dasar ---------- */
const faseOf = D => (FASE_MAP[D.jenjang] || {})[D.kelas] || 'D';
const bulanTxt = m => m ? BLN[+m.slice(5) - 1] + ' ' + m.slice(0, 4) : '';
const getDoc = id => DB.docs.find(d => d.id === id) || PENDING[id];
function touchDoc(d) { d.updated = Date.now(); if (!DB.docs.includes(d)) { DB.docs.unshift(d); delete PENDING[d.id]; } save(); }
function tahunAjar() { const n = new Date(), y = n.getFullYear(), m = n.getMonth() + 1; return m >= 7 ? `${y}/${y + 1}` : `${y - 1}/${y}`; }
const semNow = () => (new Date().getMonth() + 1) >= 7 ? 'Ganjil' : 'Genap';

function mkDoc(type, data) {
  const d = { id: uid(), type, created: Date.now(), updated: Date.now(), kop: DB.school.useKop !== false, data: Object.assign({}, data || {}) };
  const D = d.data, T = TPL[type], jj = DB.profile.jenjang || 'SMP';
  D.ttd = D.ttd || today();
  if (type === 'modul') { D.jenjang = jj; D.kelas = KELAS[jj][0]; D.semester = semNow(); D.tahun = tahunAjar(); D.materi = 'bolabesar'; }
  if (type === 'cpatp') { D.jenjang = jj; D.kelas = KELAS[jj][0]; D.semester = semNow(); D.tahun = tahunAjar(); D.rows = []; D.pick = 'bolabesar'; }
  if (type === 'soal') { D.jenjang = jj; D.kelas = KELAS[jj][0]; D.materi = 'bolabesar'; D.waktu = '60'; D.items = []; D.jenis = 'Asesmen Sumatif'; }
  if (T) {
    T.f.forEach(x => { if (x[0] === 'tahun') D.tahun = tahunAjar(); if (x[0] === 'semester') D.semester = semNow(); });
    if (T.init && !D.rows) D.rows = T.init.map(a => Object.assign({}, a));
    if (T.tb && !D.rows) D.rows = [];
  }
  return d;
}

function titleOf(d) {
  const D = d.data, t = DOCTYPES[d.type].n;
  if (d.type === 'modul') return `Modul Ajar ${mat(D.materi).n} ${D.jenjang} Kelas ${D.kelas}`;
  if (d.type === 'cpatp') return `CP & ATP PJOK Fase ${faseOf(D)}`;
  if (d.type === 'soal') return `Soal ${mat(D.materi).n} ${D.jenjang} Kelas ${D.kelas}`;
  if (d.type === 'presensi' || d.type === 'nilai') { const c = DB.classes.find(x => x.id === D.cid); return `${t} Kelas ${c ? c.nama : '?'}${d.type === 'presensi' ? ' ' + bulanTxt(D.month) : ''}`; }
  const x = D.kegiatan || D.ekskul || D.kelas || D.guru || '';
  return x ? `${t} – ${x}` : t;
}

/* ---------- Kop, tanda tangan, footer ---------- */
function kop() {
  const s = DB.school, L = s.logoKab ? `<img src="${s.logoKab}">` : '', R = s.logoSek ? `<img src="${s.logoSek}">` : '';
  const kon = [s.telp && 'Telp. ' + esc(s.telp), s.email && esc(s.email)].filter(Boolean).join(' · ');
  return `<table class="kop"><tr><td style="width:24mm">${L}</td><td>${s.kab ? `<div class="a">${esc(s.kab)}</div>` : ''}${s.dinas ? `<div class="a">${esc(s.dinas)}</div>` : ''}<div class="b">${esc((s.nama || 'NAMA SEKOLAH').toUpperCase())}</div><div class="c">${esc(s.alamat || '')}${s.npsn ? ' · NPSN ' + esc(s.npsn) : ''}</div>${kon ? `<div class="c">${kon}</div>` : ''}</td><td style="width:24mm">${R}</td></tr></table>`;
}
function sign(role, ttd) {
  const s = DB.school, p = DB.profile;
  return `<table class="sig"><tr><td><p>Mengetahui,</p><p>Kepala Sekolah</p><div class="sp"></div><p><b><u>${esc(s.kepsek || '..............................')}</u></b></p><p>NIP. ${esc(s.nipKepsek || '..............................')}</p></td>` +
    `<td><p>${esc(s.kota || '..............')}, ${esc(tgl(ttd) || '..............')}</p><p>${esc(role)}</p><div class="sp"></div><p><b><u>${esc(p.nama || '..............................')}</u></b></p><p>NIP. ${esc(p.nip || '..............................')}</p></td></tr></table>`;
}
const footHtml = () => `<div class="foot">Dibuat dengan PJOK Guru Pro · dikembangkan oleh MHRN</div>`;

function docHtml(d) {
  const k = d.kop ? kop() : '';
  const fn = { modul: bodyModul, cpatp: bodyCp, soal: bodySoal, presensi: bodyPres, nilai: bodyNilai }[d.type];
  const inner = d.type === 'modul' ? bodyModul(d, k) : k + (fn ? fn(d) : bodyTpl(d));
  return `<div class="sheet">${inner}${footHtml()}</div>`;
}

/* ---------- Renderer: templat umum ---------- */
function bodyTpl(d) {
  const T = TPL[d.type], D = d.data;
  let h = `<h2 class="dt">${esc(T.n)}</h2>`;
  const ft = T.f.filter(x => x[2] !== 'area');
  if (ft.length) h += `<table class="info">${ft.map(x => `<tr><td>${esc(x[1])}</td><td>:</td><td>${esc(x[2] === 'date' ? tgl(D[x[0]]) : D[x[0]])}</td></tr>`).join('')}</table>`;
  T.f.filter(x => x[2] === 'area').forEach(x => { h += `<h4>${esc(x[1])}</h4><p>${par(D[x[0]]) || '&nbsp;'}</p>`; });
  if (T.tb) {
    let rows = D.rows || [];
    const blank = T.tb.blank || (rows.length ? 0 : 5);
    h += `<h4>${esc(T.tb.title || T.tb.rows)}</h4><table class="gt"><thead><tr><th style="width:24px">No</th>${T.tb.cols.map(c => `<th>${esc(c[1])}</th>`).join('')}</tr></thead><tbody>`;
    rows.forEach((r, i) => { h += `<tr><td style="text-align:center">${i + 1}</td>${T.tb.cols.map(c => `<td>${par(c[2] === 'date' ? tgl(r[c[0]]) : r[c[0]])}</td>`).join('')}</tr>`; });
    for (let i = rows.length; i < Math.max(blank, 0) + (rows.length ? 0 : 0) && i < blank; i++) h += `<tr><td style="text-align:center">${i + 1}</td>${T.tb.cols.map(() => '<td>&nbsp;</td>').join('')}</tr>`;
    h += '</tbody></table>';
  }
  return h + sign(T.role, D.ttd);
}

/* ---------- Presensi & nilai ---------- */
function bodyPres(d) {
  const c = DB.classes.find(x => x.id === d.data.cid); if (!c) return '<p>Kelas tidak ditemukan.</p>';
  const mo = d.data.month || today().slice(0, 7), A = DB.att[c.id] || {}, dates = Object.keys(A).filter(x => x.startsWith(mo)).sort();
  let h = `<h2 class="dt">Daftar Hadir Peserta Didik</h2><table class="info"><tr><td>Mata Pelajaran</td><td>:</td><td>PJOK</td></tr><tr><td>Kelas</td><td>:</td><td>${esc(c.nama)}</td></tr><tr><td>Bulan</td><td>:</td><td>${esc(bulanTxt(mo))}</td></tr></table><br>`;
  h += `<table class="gt"><thead><tr><th rowspan="2">No</th><th rowspan="2">Nama</th><th colspan="${Math.max(dates.length, 1)}">Tanggal</th><th colspan="4">Jumlah</th></tr><tr>${dates.map(x => `<th>${+x.slice(8)}</th>`).join('') || '<th>&nbsp;</th>'}<th>H</th><th>S</th><th>I</th><th>A</th></tr></thead><tbody>`;
  c.students.forEach((s, i) => {
    const cnt = { H: 0, S: 0, I: 0, A: 0 };
    const cells = dates.map(x => { const v = (A[x] || {})[s.id] || ''; if (v) cnt[v]++; return `<td style="text-align:center">${v}</td>`; }).join('') || '<td>&nbsp;</td>';
    h += `<tr><td style="text-align:center">${i + 1}</td><td>${esc(s.nama)}</td>${cells}<td style="text-align:center">${cnt.H}</td><td style="text-align:center">${cnt.S}</td><td style="text-align:center">${cnt.I}</td><td style="text-align:center">${cnt.A}</td></tr>`;
  });
  return h + '</tbody></table><p style="font-size:9pt">Keterangan: H = Hadir, S = Sakit, I = Izin, A = Alpa</p>' + sign('Guru PJOK', d.data.ttd);
}
function bodyNilai(d) {
  const c = DB.classes.find(x => x.id === d.data.cid); if (!c) return '<p>Kelas tidak ditemukan.</p>';
  const g = gr(c.id);
  let h = `<h2 class="dt">Daftar Nilai Peserta Didik</h2><table class="info"><tr><td>Mata Pelajaran</td><td>:</td><td>PJOK</td></tr><tr><td>Kelas</td><td>:</td><td>${esc(c.nama)}</td></tr></table><br>`;
  h += `<table class="gt"><thead><tr><th>No</th><th>Nama</th>${g.cols.map(x => `<th>${esc(x.n)}</th>`).join('')}<th>Rata-rata</th></tr></thead><tbody>`;
  c.students.forEach((s, i) => { h += `<tr><td style="text-align:center">${i + 1}</td><td>${esc(s.nama)}</td>${g.cols.map(x => `<td style="text-align:center">${esc((g.sc[s.id] || {})[x.id] || '')}</td>`).join('')}<td style="text-align:center"><b>${avgOf(g, s.id)}</b></td></tr>`; });
  return h + '</tbody></table>' + sign('Guru PJOK', d.data.ttd);
}
function gr(cid) { return DB.grades[cid] = DB.grades[cid] || { cols: ['Formatif 1', 'Formatif 2', 'Sumatif Lingkup Materi', 'PTS', 'PAS'].map(n => ({ id: uid(), n })), sc: {} }; }
function avgOf(g, sid) { const v = g.cols.map(c => parseFloat((g.sc[sid] || {})[c.id])).filter(x => !isNaN(x)); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : ''; }

/* ---------- AI (opsional, kunci API milik guru) ---------- */
async function aiAsk(prompt, max = 3000) {
  const k = DB.ai.key; if (!k) throw new Error('Kunci API belum diisi (menu Profil → Pengaturan AI).');
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': k, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify({ model: DB.ai.model || 'claude-sonnet-5-5', max_tokens: max, messages: [{ role: 'user', content: prompt }] }) });
  const j = await r.json(); if (!r.ok) throw new Error((j.error && j.error.message) || 'Error ' + r.status);
  return j.content.map(c => c.text || '').join('');
}
function parseJSON(t) { const m = t.match(/[\[{][\s\S]*[\]}]/); return JSON.parse(m ? m[0] : t); }

/* ---------- MODUL AJAR RPM ---------- */
const kelasTxt = D => `${D.jenjang} Kelas ${D.kelas}`;
function genDefaults(D) {
  const m = mat(D.materi), f = faseOf(D);
  return {
    cp: CP[f],
    kesiapan: `Peserta didik ${kelasTxt(D)} memiliki tingkat kebugaran dan pengalaman gerak yang beragam. Guru melakukan asesmen awal singkat (pemanasan, tanya jawab, pengamatan gerak) untuk memetakan kesiapan, minat, dan kebutuhan belajar, termasuk peserta didik yang memerlukan penyesuaian aktivitas.`,
    karak: `Materi ${m.n} bersifat praktik dan menuntut koordinasi, ketahanan, serta kerja sama. Konsep kunci: ${m.pg}. Aktivitas dapat dimodifikasi sesuai sarana, prasarana, dan kondisi peserta didik.`,
    kemitraan: 'Guru kelas/mata pelajaran lain, petugas UKS, orang tua/wali, pelatih atau klub olahraga setempat, dan komunitas sekitar sekolah.',
    lingkungan: 'Lapangan/ruang terbuka yang aman dan bebas benda berbahaya, area teduh untuk refleksi, serta budaya kelas yang saling menghargai, sportif, dan bebas perundungan.',
    digital: 'Video demonstrasi gerak, pengatur waktu/penghitung denyut nadi, kamera ponsel untuk umpan balik gerak (dengan izin), dan formulir digital untuk refleksi.',
    asesmen: {
      awal: 'Pengamatan gerak awal dan tanya jawab singkat tentang pengalaman peserta didik pada materi ini (diagnostik).',
      formatif: 'Observasi keterampilan selama latihan (lembar observasi), umpan balik teman sebaya, dan jurnal refleksi singkat setiap pertemuan.',
      sumatif: 'Unjuk kerja (praktik) berdasarkan rubrik, tes tertulis/lisan singkat tentang konsep, dan penilaian sikap (sportivitas, kerja sama, tanggung jawab).'
    },
    media: 'Bola/alat sesuai materi, cone, peluit, stopwatch, gambar/video gerak, LKPD, lembar observasi.',
    refG: 'Apakah tujuan pembelajaran tercapai? Aktivitas mana yang paling efektif dan perlu diperbaiki? Adakah peserta didik yang membutuhkan pendampingan lanjutan?',
    refS: 'Apa yang kamu pelajari hari ini? Bagian gerak mana yang paling sulit dan bagaimana kamu mengatasinya? Bagaimana kamu bekerja sama dengan temanmu?'
  };
}
function genLangkah(D, i) {
  const m = mat(D.materi), n = D.n || 1, last = i === n - 1, first = i === 0, kg = m.kg[lvIdx(faseOf(D))], a = kg[i % 2], t = D.topik || m.n, ped = (D.ped && D.ped[0]) || 'pembelajaran aktif';
  const memahami = first ? [`Peserta didik mengamati demonstrasi guru/video tentang ${a} dan menandai unsur gerak penting (posisi awal, gerakan inti, akhiran).`, `Peserta didik berdiskusi berpasangan: apa yang membuat gerakan efektif dan aman? Guru menegaskan konsep ${m.pg}.`]
    : last ? ['Peserta didik mengingat kembali seluruh materi dan menyepakati kriteria keberhasilan (rubrik sederhana) bersama guru sebelum penilaian.']
    : ['Peserta didik mengingat materi pertemuan sebelumnya dan mengidentifikasi bagian gerak yang masih perlu diperbaiki.', `Guru memberi contoh variasi/pengembangan ${a} dan peserta didik menganalisis perbedaannya dengan gerak sebelumnya.`];
  const mengap = last ? [`Peserta didik menampilkan unjuk kerja (penilaian keterampilan) ${kg[1]} sementara guru dan teman sebaya mengamati dengan lembar observasi.`, 'Guru memberi umpan balik langsung dan kesempatan perbaikan singkat.']
    : [`Peserta didik berlatih ${a} secara bertahap (individu → berpasangan → kelompok kecil) melalui pos/stasiun latihan dengan tingkat kesulitan bertingkat (diferensiasi).`, `Dengan pendekatan ${ped}, peserta didik memainkan permainan/tantangan yang dimodifikasi untuk menerapkan ${kg[1]}.`, 'Guru berkeliling memberi umpan balik, memastikan keselamatan, dan menyesuaikan tugas bagi peserta didik yang membutuhkan tantangan lebih atau bantuan.'];
  const J = x => x.map(s => '- ' + s).join('\n');
  return {
    awal: J(['Peserta didik berbaris, berdoa, dan guru memeriksa kehadiran serta kesiapan fisik (pakaian olahraga, kondisi kesehatan, hidrasi).', `Guru menyampaikan topik "${t}" dan tujuan pembelajaran pertemuan ${i + 1} melalui pertanyaan pemantik: "Mengapa ${m.n.toLowerCase()} penting bagi kesehatan dan kebugaranmu?"`, 'Pemanasan dinamis dan permainan kecil ±10 menit yang dipimpin peserta didik secara bergantian.']),
    memahami: J(memahami), mengaplikasi: J(mengap),
    merefleksi: J(['Peserta didik melakukan pendinginan dan peregangan statis ±5 menit.', 'Peserta didik merefleksikan pengalaman: apa yang berhasil, apa yang sulit, dan bagaimana menerapkannya dalam aktivitas fisik sehari-hari.', 'Peserta didik memberi umpan balik positif kepada teman (dua apresiasi, satu saran).']),
    penutup: J(['Guru dan peserta didik menyimpulkan pembelajaran dan mengaitkannya dengan kebiasaan hidup aktif.', 'Guru menyampaikan rencana pertemuan berikutnya dan tugas aktivitas fisik mandiri (jika ada).', 'Berdoa, merapikan peralatan bersama-sama, dan membersihkan diri.'])
  };
}
const AUTO = ['cp', 'kesiapan', 'karak', 'kemitraan', 'lingkungan', 'digital', 'asesmen', 'media', 'refG', 'refS', 'tp', 'langkah'];
function ensureModul(D) {
  if (!KELAS[D.jenjang]) D.jenjang = 'SMP';
  if (!KELAS[D.jenjang].map(String).includes(String(D.kelas))) D.kelas = KELAS[D.jenjang][0];
  D.n = +D.n || 2; D.jp = +D.jp || 2; D.ped = D.ped || [PED[0]]; D.dim = D.dim || ['Kesehatan', 'Kolaborasi', 'Kemandirian'];
  D.topik = D.topik || '';
  const g = genDefaults(D); for (const k in g) if (D[k] === undefined) D[k] = g[k];
  if (!D.tp) D.tp = tpFor(mat(D.materi), faseOf(D)).slice(0, 3);
  D.langkah = D.langkah || [];
  while (D.langkah.length < D.n) D.langkah.push(genLangkah(D, D.langkah.length));
  D.langkah.length = D.n;
}
const edShell = (d, inner) => { V.innerHTML = `<div class="top"><button class="ib" data-a="back">‹</button><h2>${esc(DOCTYPES[d.type].n)}<small>${esc(titleOf(d))}</small></h2></div>${inner}<div class="bar"><button class="btn s" data-a="prev">👁 Pratinjau</button><button class="btn" data-a="pdf">⬇ PDF A4</button></div><div style="height:70px"></div>`; };
const keep = fn => { const y = window.scrollY; fn(); window.scrollTo(0, y); };

function edModul(d) {
  const D = d.data; ensureModul(D); const f = faseOf(D), m = mat(D.materi), tpList = tpFor(m, f);
  const redo = () => keep(() => edModul(d));
  CTX = { obj: D, touch: () => touchDoc(d), re: redo, reset: t => { if (t.dataset.reset === 'jenjang') D.kelas = KELAS[D.jenjang][0]; AUTO.forEach(k => D[k] = undefined); } };
  const peg = D.langkah.map((L, i) => `<details class="card" ${i === 0 ? 'open' : ''}><summary>Pertemuan ${i + 1}</summary>
    ${['awal|Kegiatan Awal', 'memahami|Inti – Memahami (Mindful)', 'mengaplikasi|Inti – Mengaplikasi (Joyful)', 'merefleksi|Inti – Merefleksi (Meaningful)', 'penutup|Penutup'].map(s => { const [k, l] = s.split('|'); return fArea(l, k, L[k], 5, `data-arr="langkah" data-i="${i}"`); }).join('')}
    <div class="row"><button class="btn s sm" data-a="auto" data-i="${i}">⚙ Isi otomatis</button><button class="btn o sm" data-a="ai" data-i="${i}">✨ Buat dengan AI</button></div></details>`).join('');
  edShell(d, `
  <details class="card" open><summary>1. Identitas Modul</summary>
    <div class="row">${fSel('Jenjang', 'jenjang', D.jenjang, ['SD', 'SMP', 'SMA'], 'data-r="1" data-reset="jenjang"')}${fSel('Kelas', 'kelas', D.kelas, KELAS[D.jenjang], 'data-r="1" data-reset="kelas"')}</div>
    <p class="mut">Fase otomatis: <b>Fase ${f}</b></p>
    <div class="row">${fSel('Semester', 'semester', D.semester, ['Ganjil', 'Genap'])}${fIn('Tahun Pelajaran', 'tahun', D.tahun)}</div>
    ${fSel('Materi PJOK', 'materi', D.materi, MATERI.map(x => [x.k, x.n]), 'data-r="1" data-reset="materi"')}
    ${fIn('Topik / Judul Pembelajaran (opsional)', 'topik', D.topik, 'text', 'placeholder="mis. Passing bawah bola voli"')}
    <div class="row">${fSel('Jumlah pertemuan', 'n', D.n, [1, 2, 3, 4, 5, 6], 'data-r="1"')}${fIn('JP per pertemuan', 'jp', D.jp, 'number')}</div>
    ${fIn('Tanggal tanda tangan', 'ttd', D.ttd, 'date')}
  </details>
  <details class="card"><summary>2. Capaian Pembelajaran (otomatis)</summary>${fArea('CP Fase ' + f + ' (bisa diedit)', 'cp', D.cp, 6)}<p class="mut">⚠ Ringkasan CP. Cocokkan dengan dokumen CP resmi yang berlaku di sekolah Anda.</p></details>
  <details class="card" open><summary>3. Tujuan Pembelajaran</summary><p class="mut">Pilih TP sesuai materi & fase:</p>${fChk('tp', tpList, D.tp)}${fArea('Tambahan TP (satu per baris)', 'tpx', D.tpx || '', 3)}</details>
  <details class="card"><summary>4. Dimensi Profil Lulusan</summary>${fChk('dim', DIM.map(x => x[0]), D.dim)}</details>
  <details class="card"><summary>5. Desain Pembelajaran</summary><p class="mut">Praktik pedagogis:</p>${fChk('ped', PED, D.ped)}${fArea('Kesiapan peserta didik', 'kesiapan', D.kesiapan, 4)}${fArea('Karakteristik materi', 'karak', D.karak, 3)}${fArea('Kemitraan pembelajaran', 'kemitraan', D.kemitraan, 3)}${fArea('Lingkungan pembelajaran', 'lingkungan', D.lingkungan, 3)}${fArea('Pemanfaatan digital', 'digital', D.digital, 3)}${fArea('Media & sumber belajar', 'media', D.media, 2)}</details>
  <h3 class="sec">6. Pengalaman Belajar</h3>${peg}
  <details class="card"><summary>7. Asesmen</summary>${fArea('Asesmen awal (diagnostik)', 'awal', D.asesmen.awal, 3, 'data-sub="asesmen"')}${fArea('Asesmen proses (formatif)', 'formatif', D.asesmen.formatif, 3, 'data-sub="asesmen"')}${fArea('Asesmen akhir (sumatif)', 'sumatif', D.asesmen.sumatif, 3, 'data-sub="asesmen"')}</details>
  <details class="card"><summary>8. Refleksi</summary>${fArea('Refleksi guru', 'refG', D.refG, 3)}${fArea('Refleksi peserta didik', 'refS', D.refS, 3)}</details>
  <button class="btn s w" data-a="refill">↻ Isi ulang semua isian otomatis</button>`);
  act({
    prev: () => { touchDoc(d); go('#/doc/' + d.id); }, pdf: () => { touchDoc(d); makePdf(d); },
    auto: a => { D.langkah[+a.dataset.i] = genLangkah(D, +a.dataset.i); touchDoc(d); redo(); },
    ai: async a => {
      const i = +a.dataset.i; toast('AI menyusun langkah pembelajaran…');
      try {
        const r = parseJSON(await aiAsk(`Kamu ahli pembelajaran PJOK Kurikulum Merdeka dengan pendekatan Pembelajaran Mendalam (mindful, meaningful, joyful; pengalaman belajar memahami-mengaplikasi-merefleksi). Susun langkah pembelajaran pertemuan ${i + 1} dari ${D.n} untuk ${kelasTxt(D)} (Fase ${f}), materi ${m.n}${D.topik ? ', topik ' + D.topik : ''}, ${D.jp} JP. TP: ${D.tp.join(' ')} Praktik pedagogis: ${D.ped.join(', ')}. Jawab HANYA JSON dengan kunci awal, memahami, mengaplikasi, merefleksi, penutup; nilai tiap kunci berupa array kalimat langkah (bahasa Indonesia, konkret, memperhatikan keselamatan, ada diferensiasi).`));
        ['awal', 'memahami', 'mengaplikasi', 'merefleksi', 'penutup'].forEach(k => { if (r[k]) D.langkah[i][k] = (Array.isArray(r[k]) ? r[k] : String(r[k]).split('\n')).map(x => '- ' + String(x).replace(/^[-•]\s*/, '')).join('\n'); });
        touchDoc(d); redo(); toast('Selesai ✨ — periksa dan sesuaikan.');
      } catch (e) { toast(e.message); }
    },
    refill: () => { if (confirm('Isi ulang semua isian otomatis? Perubahan manual pada bagian otomatis akan terganti.')) { AUTO.forEach(k => D[k] = undefined); touchDoc(d); redo(); } }
  });
}

function bodyModul(d, k) {
  const D = d.data; ensureModul(D); const s = DB.school, p = DB.profile, m = mat(D.materi), f = faseOf(D);
  const logos = (s.logoKab ? `<img src="${s.logoKab}">` : '') + (s.logoSek ? `<img src="${s.logoSek}">` : '');
  const cover = `<div class="cover"><div><div class="lg">${logos}</div><div class="mh">MODUL AJAR — PEMBELAJARAN MENDALAM (RPM)</div><h1>MODUL AJAR</h1><h2>PENDIDIKAN JASMANI, OLAHRAGA, DAN KESEHATAN</h2><h2>${esc(m.n)}</h2>${D.topik ? `<p><i>${esc(D.topik)}</i></p>` : ''}</div>
   <div class="bx"><table class="info"><tr><td>Jenjang / Kelas</td><td>:</td><td>${esc(kelasTxt(D))}</td></tr><tr><td>Fase</td><td>:</td><td>${f}</td></tr><tr><td>Semester</td><td>:</td><td>${esc(D.semester)}</td></tr><tr><td>Tahun Pelajaran</td><td>:</td><td>${esc(D.tahun)}</td></tr><tr><td>Alokasi Waktu</td><td>:</td><td>${D.n} pertemuan × ${D.jp} JP</td></tr></table></div>
   <div><p>Disusun oleh:</p><p><b>${esc(p.nama || '..............................')}</b></p><p>NIP. ${esc(p.nip || '..............................')}</p><p><b>${esc((s.nama || 'NAMA SEKOLAH').toUpperCase())}</b></p><p>${esc(s.kab || s.kota || '')}</p><p class="mh">Dikembangkan dengan PJOK Guru Pro · MHRN</p></div></div>`;
  const tps = (D.tp || []).concat(String(D.tpx || '').split('\n').map(x => x.trim()).filter(Boolean));
  const dimRows = DIM.filter(x => (D.dim || []).includes(x[0])).map((x, i) => `<tr><td style="text-align:center">${i + 1}</td><td>${esc(x[0])}</td><td>Peserta didik ${esc(x[1])}.</td></tr>`).join('');
  const pert = D.langkah.map((L, i) => `<h4>Pertemuan ${i + 1} (${D.jp} JP)</h4><table class="gt"><thead><tr><th style="width:26%">Tahap</th><th>Kegiatan</th></tr></thead><tbody>
    <tr><td><b>Kegiatan Awal</b></td><td>${ul(L.awal)}</td></tr><tr><td><b>Inti – Memahami</b><br><i>(mindful)</i></td><td>${ul(L.memahami)}</td></tr><tr><td><b>Inti – Mengaplikasi</b><br><i>(joyful)</i></td><td>${ul(L.mengaplikasi)}</td></tr><tr><td><b>Inti – Merefleksi</b><br><i>(meaningful)</i></td><td>${ul(L.merefleksi)}</td></tr><tr><td><b>Penutup</b></td><td>${ul(L.penutup)}</td></tr></tbody></table>`).join('');
  const lv = ['Sangat Baik (4)', 'Baik (3)', 'Cukup (2)', 'Perlu Bimbingan (1)'];
  const rub = [['Teknik gerak', 'Gerak benar, efisien, konsisten', 'Gerak benar dengan sedikit kesalahan', 'Gerak cukup benar, belum konsisten', 'Gerak belum benar'], ['Koordinasi & kontrol', 'Sangat terkoordinasi dan terkontrol', 'Terkoordinasi baik', 'Koordinasi cukup', 'Koordinasi kurang'], ['Penerapan dalam permainan/aktivitas', 'Menerapkan strategi tepat dan kreatif', 'Menerapkan strategi dengan tepat', 'Menerapkan sebagian strategi', 'Belum menerapkan strategi'], ['Sikap sportif & kerja sama', 'Selalu sportif dan kooperatif', 'Sering sportif dan kooperatif', 'Kadang-kadang', 'Belum terlihat']];
  const main = `${k}<h2 class="dt">Modul Ajar PJOK — Pembelajaran Mendalam</h2>
  <h3>A. Identitas Modul</h3><table class="info"><tr><td>Penyusun</td><td>:</td><td>${esc(p.nama || '')}</td></tr><tr><td>Satuan Pendidikan</td><td>:</td><td>${esc(s.nama || '')}</td></tr><tr><td>Mata Pelajaran</td><td>:</td><td>PJOK</td></tr><tr><td>Fase / Kelas</td><td>:</td><td>${f} / ${esc(D.kelas)}</td></tr><tr><td>Semester / Tahun</td><td>:</td><td>${esc(D.semester)} / ${esc(D.tahun)}</td></tr><tr><td>Materi / Topik</td><td>:</td><td>${esc(m.n)}${D.topik ? ' — ' + esc(D.topik) : ''}</td></tr><tr><td>Alokasi Waktu</td><td>:</td><td>${D.n} pertemuan × ${D.jp} JP</td></tr></table>
  <h3>B. Identifikasi</h3><h4>Kesiapan Peserta Didik</h4><p>${par(D.kesiapan)}</p><h4>Karakteristik Materi</h4><p>${par(D.karak)}</p>
  <h4>Dimensi Profil Lulusan</h4><table class="gt"><thead><tr><th style="width:24px">No</th><th>Dimensi</th><th>Wujud dalam Pembelajaran</th></tr></thead><tbody>${dimRows}</tbody></table>
  <h3>C. Desain Pembelajaran</h3><h4>Capaian Pembelajaran</h4><p>${par(D.cp)}</p><h4>Elemen</h4>${ul(ELEMEN.join('\n'))}<h4>Tujuan Pembelajaran</h4><ol>${tps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
  <h4>Praktik Pedagogis</h4>${ul((D.ped || []).join('\n'))}<h4>Kemitraan Pembelajaran</h4><p>${par(D.kemitraan)}</p><h4>Lingkungan Pembelajaran</h4><p>${par(D.lingkungan)}</p><h4>Pemanfaatan Digital</h4><p>${par(D.digital)}</p><h4>Media & Sumber Belajar</h4><p>${par(D.media)}</p>
  <h3>D. Pengalaman Belajar</h3>${pert}
  <h3>E. Asesmen</h3><table class="gt"><tbody><tr><td style="width:26%"><b>Asesmen Awal</b></td><td>${par(D.asesmen.awal)}</td></tr><tr><td><b>Asesmen Proses (Formatif)</b></td><td>${par(D.asesmen.formatif)}</td></tr><tr><td><b>Asesmen Akhir (Sumatif)</b></td><td>${par(D.asesmen.sumatif)}</td></tr></tbody></table>
  <h4>Rubrik Penilaian Keterampilan</h4><table class="gt"><thead><tr><th>Aspek</th>${lv.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rub.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table><p style="font-size:10pt">Nilai = (skor diperoleh ÷ 16) × 100</p>
  <h3>F. Refleksi</h3><h4>Refleksi Guru</h4><p>${par(D.refG)}</p><h4>Refleksi Peserta Didik</h4><p>${par(D.refS)}</p>
  <h3>Lampiran: LKPD Ringkas</h3><table class="gt"><tbody><tr><td style="width:26%">Nama / Kelas / Kelompok</td><td>&nbsp;</td></tr><tr><td>Tantangan gerak hari ini</td><td>&nbsp;<br>&nbsp;</td></tr><tr><td>Hasil pengamatan (teman)</td><td>&nbsp;<br>&nbsp;</td></tr><tr><td>Refleksi: yang berhasil / yang sulit / rencana perbaikan</td><td>&nbsp;<br>&nbsp;<br>&nbsp;</td></tr></tbody></table>` + sign('Guru PJOK', D.ttd);
  return cover + main;
}

/* ---------- CP & ATP ---------- */
function edCp(d) {
  const D = d.data; if (!KELAS[D.jenjang]) D.jenjang = 'SMP'; if (!KELAS[D.jenjang].map(String).includes(String(D.kelas))) D.kelas = KELAS[D.jenjang][0];
  const f = faseOf(D); const redo = () => keep(() => edCp(d));
  CTX = { obj: D, touch: () => touchDoc(d), re: redo, reset: t => { if (t.dataset.reset === 'jenjang') D.kelas = KELAS[D.jenjang][0]; } };
  const rows = (D.rows || []).map((r, i) => `<div class="card"><b>TP ${i + 1}</b> <button class="btn d sm" style="float:right" data-a="delrow" data-i="${i}">Hapus</button>${fArea('Tujuan Pembelajaran', 'tp', r.tp, 3, `data-arr="rows" data-i="${i}"`)}<div class="row">${fIn('Materi', 'materi', r.materi, 'text', `data-arr="rows" data-i="${i}"`)}${fIn('JP', 'jp', r.jp, 'text', `data-arr="rows" data-i="${i}"`)}${fSel('Smt', 'smt', r.smt, ['Ganjil', 'Genap'], `data-arr="rows" data-i="${i}"`)}</div></div>`).join('');
  edShell(d, `<details class="card" open><summary>Identitas</summary><div class="row">${fSel('Jenjang', 'jenjang', D.jenjang, ['SD', 'SMP', 'SMA'], 'data-r="1" data-reset="jenjang"')}${fSel('Kelas', 'kelas', D.kelas, KELAS[D.jenjang], 'data-r="1"')}</div><p class="mut">Fase otomatis: <b>Fase ${f}</b></p><div class="row">${fIn('Tahun Pelajaran', 'tahun', D.tahun)}${fIn('Tanggal TTD', 'ttd', D.ttd, 'date')}</div></details>
  <details class="card" open><summary>Tambah TP dari materi</summary>${fSel('Materi', 'pick', D.pick, MATERI.map(x => [x.k, x.n]))}<div class="row"><button class="btn w" data-a="addm">＋ Tambahkan TP materi ini</button><button class="btn s" data-a="addr">＋ TP manual</button></div></details>${rows || '<p class="mut">Belum ada TP. Tambahkan dari materi di atas.</p>'}`);
  act({
    prev: () => { touchDoc(d); go('#/doc/' + d.id); }, pdf: () => { touchDoc(d); makePdf(d); },
    addm: () => { const m = mat(D.pick); tpFor(m, f).forEach(t => D.rows.push({ tp: t, materi: m.n, jp: '4', smt: D.semester || 'Ganjil' })); touchDoc(d); redo(); },
    addr: () => { D.rows.push({ tp: '', materi: '', jp: '', smt: D.semester || 'Ganjil' }); touchDoc(d); redo(); },
    delrow: a => { D.rows.splice(+a.dataset.i, 1); touchDoc(d); redo(); }
  });
}
function bodyCp(d) {
  const D = d.data, f = faseOf(D), rows = D.rows || [], tot = rows.reduce((a, r) => a + (parseFloat(r.jp) || 0), 0);
  return `<h2 class="dt">Capaian Pembelajaran & Alur Tujuan Pembelajaran (ATP)</h2><table class="info"><tr><td>Mata Pelajaran</td><td>:</td><td>PJOK</td></tr><tr><td>Fase / Kelas</td><td>:</td><td>${f} / ${esc(kelasTxt(D))}</td></tr><tr><td>Tahun Pelajaran</td><td>:</td><td>${esc(D.tahun)}</td></tr></table>
  <h3>A. Capaian Pembelajaran Fase ${f}</h3><p>${esc(CP[f])}</p><h4>Elemen</h4>${ul(ELEMEN.join('\n'))}
  <h3>B. Alur Tujuan Pembelajaran</h3><table class="gt"><thead><tr><th style="width:24px">No</th><th>Tujuan Pembelajaran</th><th>Materi</th><th style="width:34px">JP</th><th>Smt</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td style="text-align:center">${i + 1}</td><td>${par(r.tp)}</td><td>${esc(r.materi)}</td><td style="text-align:center">${esc(r.jp)}</td><td>${esc(r.smt)}</td></tr>`).join('') || '<tr><td colspan="5">&nbsp;</td></tr>'}<tr><td colspan="3" style="text-align:right"><b>Total JP</b></td><td style="text-align:center"><b>${tot}</b></td><td></td></tr></tbody></table>` + sign('Guru PJOK', D.ttd);
}

/* ---------- SOAL ---------- */
const SOAL_T = { pg: 'Pilihan Ganda', uraian: 'Uraian', praktik: 'Praktik' };
function edSoal(d) {
  const D = d.data; if (!KELAS[D.jenjang]) D.jenjang = 'SMP'; if (!KELAS[D.jenjang].map(String).includes(String(D.kelas))) D.kelas = KELAS[D.jenjang][0];
  D.items = D.items || []; const f = faseOf(D), m = mat(D.materi); const redo = () => keep(() => edSoal(d));
  CTX = { obj: D, touch: () => touchDoc(d), re: redo, reset: t => { if (t.dataset.reset === 'jenjang') D.kelas = KELAS[D.jenjang][0]; } };
  const items = D.items.map((q, i) => { const x = `data-arr="items" data-i="${i}"`; return `<div class="card"><b>${i + 1}. ${SOAL_T[q.t]}</b> <button class="btn d sm" style="float:right" data-a="delit" data-i="${i}">Hapus</button>
    ${fArea(q.t === 'praktik' ? 'Tugas praktik' : 'Soal', 'q', q.q, 3, x)}
    ${q.t === 'pg' ? ['A', 'B', 'C', 'D'].map((L, j) => `<label class="f"><span>Pilihan ${L}</span><input data-k="${j}" data-opt="1" data-i="${i}" value="${esc((q.o || [])[j] || '')}"></label>`).join('') + `<div class="row">${fSel('Kunci', 'key', q.key, ['A', 'B', 'C', 'D'], x)}${fSel('Level', 'lv', q.lv, ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'], x)}</div>` : `${fArea(q.t === 'praktik' ? 'Rubrik penilaian' : 'Pedoman penskoran / kunci', 'rub', q.rub, 3, x)}<div class="row">${fIn('Skor maks', 'skor', q.skor, 'text', x)}${fSel('Level', 'lv', q.lv, ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'], x)}</div>`}</div>`; }).join('');
  edShell(d, `<details class="card" open><summary>Pengaturan</summary><div class="row">${fSel('Jenjang', 'jenjang', D.jenjang, ['SD', 'SMP', 'SMA'], 'data-r="1" data-reset="jenjang"')}${fSel('Kelas', 'kelas', D.kelas, KELAS[D.jenjang], 'data-r="1"')}</div>
   ${fSel('Materi', 'materi', D.materi, MATERI.map(x => [x.k, x.n]), 'data-r="1"')}<div class="row">${fIn('Jenis asesmen', 'jenis', D.jenis)}${fIn('Waktu (menit)', 'waktu', D.waktu)}</div>${fIn('Tanggal TTD', 'ttd', D.ttd, 'date')}</details>
   <div class="card"><b>Buat soal</b><div class="gap" style="margin-top:8px"><button class="btn w" data-a="kerangka">⚙ Kerangka otomatis (uraian + praktik dari TP)</button><div class="row"><select id="aiPg" style="flex:1">${opt([0, 5, 10, 15, 20], 5)}</select><select id="aiUr" style="flex:1">${opt([0, 2, 3, 5], 2)}</select></div><div class="mut">Kiri: jumlah PG · Kanan: jumlah uraian</div><button class="btn o w" data-a="ai">✨ Buat dengan AI</button><div class="row"><button class="btn s sm" data-a="add" data-t="pg">＋ PG</button><button class="btn s sm" data-a="add" data-t="uraian">＋ Uraian</button><button class="btn s sm" data-a="add" data-t="praktik">＋ Praktik</button></div></div></div>${items || '<p class="mut">Belum ada soal.</p>'}`);
  V.querySelectorAll('[data-opt]').forEach(el => el.oninput = () => { const q = D.items[+el.dataset.i]; q.o = q.o || ['', '', '', '']; q.o[+el.dataset.k] = el.value; touchDoc(d); });
  act({
    prev: () => { touchDoc(d); go('#/doc/' + d.id); }, pdf: () => { touchDoc(d); makePdf(d); },
    add: a => { const t = a.dataset.t; D.items.push({ t, q: '', o: ['', '', '', ''], key: 'A', lv: 'C2', skor: t === 'pg' ? '1' : '10', rub: '', tp: '' }); touchDoc(d); redo(); },
    delit: a => { D.items.splice(+a.dataset.i, 1); touchDoc(d); redo(); },
    kerangka: () => {
      const kg = m.kg[lvIdx(f)], tps = tpFor(m, f);
      D.items.push({ t: 'uraian', q: `Sebutkan tiga manfaat ${m.n.toLowerCase()} bagi kesehatan dan kebugaran tubuh!`, o: [], key: 'A', lv: 'C1', skor: '10', rub: 'Skor 10 jika ketiga manfaat benar; 3 per manfaat benar (maks 9) + 1 untuk kejelasan bahasa.', tp: tps[1] },
        { t: 'uraian', q: `Jelaskan ${m.pg}!`, o: [], key: 'A', lv: 'C2', skor: '10', rub: 'Skor berdasarkan ketepatan konsep, kelengkapan, dan kejelasan penjelasan.', tp: tps[1] },
        { t: 'uraian', q: `Jelaskan langkah-langkah melakukan ${kg[0]} dengan aman!`, o: [], key: 'A', lv: 'C2', skor: '10', rub: 'Skor berdasarkan urutan langkah, ketepatan teknik, dan aspek keselamatan.', tp: tps[0] },
        { t: 'uraian', q: `Mengapa sikap sportif dan kerja sama penting selama kegiatan ${m.n.toLowerCase()}? Berikan satu contoh!`, o: [], key: 'A', lv: 'C4', skor: '10', rub: 'Skor berdasarkan alasan yang logis (5) dan contoh nyata yang relevan (5).', tp: tps[3] },
        { t: 'praktik', q: `Peragakan ${kg[0]} ${LV[f].q}!`, o: [], key: 'A', lv: 'C3', skor: '16', rub: 'Teknik gerak (4); Koordinasi & kontrol (4); Penerapan dalam aktivitas (4); Sikap sportif & kerja sama (4). Nilai = skor ÷ 16 × 100.', tp: tps[0] });
      touchDoc(d); redo(); toast('Kerangka ditambahkan. Tambah PG manual atau dengan AI.');
    },
    ai: async () => {
      const np = +$('#aiPg').value, nu = +$('#aiUr').value; if (!np && !nu) return toast('Pilih jumlah soal.');
      toast('AI menyusun soal…');
      try {
        const r = parseJSON(await aiAsk(`Kamu guru PJOK ahli penyusun soal. Buat ${np} soal pilihan ganda (4 opsi) dan ${nu} soal uraian untuk ${kelasTxt(D)} (Fase ${f}), materi ${m.n}. TP: ${tpFor(m, f).join(' ')} Variasikan level kognitif C1-C4. Jawab HANYA array JSON; tiap elemen: {"t":"pg"|"uraian","q":"...","o":["A","B","C","D"] (hanya pg, tanpa huruf awalan),"key":"A"-"D" (pg),"lv":"C1"-"C6","skor":"1" untuk pg/"10" untuk uraian,"rub":"pedoman penskoran (uraian)"}. Bahasa Indonesia.`, 4000));
        r.forEach(x => D.items.push({ t: x.t === 'pg' ? 'pg' : 'uraian', q: x.q || '', o: x.o || ['', '', '', ''], key: x.key || 'A', lv: x.lv || 'C2', skor: x.skor || (x.t === 'pg' ? '1' : '10'), rub: x.rub || '', tp: '' }));
        touchDoc(d); redo(); toast('Selesai ✨ — periksa kebenaran soal & kunci.');
      } catch (e) { toast(e.message); }
    }
  });
}
function bodySoal(d) {
  const D = d.data, m = mat(D.materi), f = faseOf(D), items = D.items || [];
  const by = t => items.map((q, i) => ({ q, i })).filter(x => x.q.t === t);
  const pg = by('pg'), ur = by('uraian'), pr = by('praktik');
  let h = `<h2 class="dt">${esc(D.jenis || 'Soal')} PJOK</h2><table class="info"><tr><td>Mata Pelajaran</td><td>:</td><td>PJOK</td></tr><tr><td>Kelas / Fase</td><td>:</td><td>${esc(D.kelas)} / ${f}</td></tr><tr><td>Materi</td><td>:</td><td>${esc(m.n)}</td></tr><tr><td>Waktu</td><td>:</td><td>${esc(D.waktu)} menit</td></tr></table><p>Nama: ........................................ No. Absen: ...... Nilai: ......</p>`;
  h += `<h3>Kisi-kisi</h3><table class="gt"><thead><tr><th>No</th><th>Tujuan Pembelajaran / Materi</th><th>Level</th><th>Bentuk</th></tr></thead><tbody>${items.map((q, i) => `<tr><td style="text-align:center">${i + 1}</td><td>${esc(q.tp || m.n)}</td><td style="text-align:center">${esc(q.lv)}</td><td>${SOAL_T[q.t]}</td></tr>`).join('') || '<tr><td colspan="4">&nbsp;</td></tr>'}</tbody></table>`;
  if (pg.length) h += `<h3>A. Pilihan Ganda</h3><p>Pilihlah jawaban yang paling tepat!</p>${pg.map((x, n) => `<div style="page-break-inside:avoid"><p>${n + 1}. ${par(x.q.q)}</p>${['A', 'B', 'C', 'D'].map((L, j) => `<p style="margin-left:18px">${L}. ${esc((x.q.o || [])[j] || '')}</p>`).join('')}</div>`).join('')}`;
  if (ur.length) h += `<h3>B. Uraian</h3>${ur.map((x, n) => `<p>${n + 1}. ${par(x.q.q)}</p>`).join('')}`;
  if (pr.length) h += `<h3>C. Praktik</h3>${pr.map((x, n) => `<p>${n + 1}. ${par(x.q.q)}</p>`).join('')}`;
  h += `<h3>Kunci Jawaban & Pedoman Penskoran</h3>`;
  if (pg.length) h += `<p><b>Pilihan Ganda:</b> ${pg.map((x, n) => `${n + 1}. ${x.q.key}`).join(' &nbsp; ')}</p>`;
  if (ur.length) h += `<table class="gt"><thead><tr><th>No</th><th>Pedoman Penskoran</th><th>Skor</th></tr></thead><tbody>${ur.map((x, n) => `<tr><td style="text-align:center">${n + 1}</td><td>${par(x.q.rub)}</td><td style="text-align:center">${esc(x.q.skor)}</td></tr>`).join('')}</tbody></table>`;
  if (pr.length) h += `<table class="gt"><thead><tr><th>No</th><th>Rubrik Praktik</th><th>Skor</th></tr></thead><tbody>${pr.map((x, n) => `<tr><td style="text-align:center">${n + 1}</td><td>${par(x.q.rub)}</td><td style="text-align:center">${esc(x.q.skor)}</td></tr>`).join('')}</tbody></table>`;
  return h + sign('Guru PJOK', D.ttd);
}

/* ---------- Editor templat umum ---------- */
function edTpl(d) {
  const T = TPL[d.type], D = d.data; const redo = () => keep(() => edTpl(d));
  CTX = { obj: D, touch: () => touchDoc(d), re: redo };
  const fld = T.f.map(x => x[2] === 'area' ? fArea(x[1], x[0], D[x[0]], 3) : x[2] === 'sel' ? fSel(x[1], x[0], D[x[0]], x[3]) : fIn(x[1], x[0], D[x[0]], x[2] === 'date' ? 'date' : 'text')).join('');
  let rows = '';
  if (T.tb) {
    rows = `<h3 class="sec">${esc(T.tb.rows)}</h3>` + (T.tb.stu ? `<div class="card"><div class="row"><select id="impKls" style="flex:2">${opt(DB.classes.map(c => [c.id, 'Kelas ' + c.nama]), '')}</select><button class="btn s sm fix" data-a="imp">Impor nama siswa</button></div></div>` : '') +
      (D.rows || []).map((r, i) => `<div class="card"><b>${i + 1}</b> <button class="btn d sm" style="float:right" data-a="delrow" data-i="${i}">Hapus</button>${T.tb.cols.map(c => c[2] === 'area' ? fArea(c[1], c[0], r[c[0]], 2, `data-arr="rows" data-i="${i}"`) : fIn(c[1], c[0], r[c[0]], c[2] === 'date' ? 'date' : 'text', `data-arr="rows" data-i="${i}"`)).join('')}</div>`).join('') + `<button class="btn s w" data-a="addrow">＋ Tambah baris</button>`;
  }
  edShell(d, `<div class="card">${fld}${fIn('Tanggal tanda tangan', 'ttd', D.ttd, 'date')}</div>${rows}`);
  act({
    prev: () => { touchDoc(d); go('#/doc/' + d.id); }, pdf: () => { touchDoc(d); makePdf(d); },
    addrow: () => { const r = {}; T.tb.cols.forEach(c => r[c[0]] = c[2] === 'date' ? today() : ''); D.rows.push(r); touchDoc(d); redo(); },
    delrow: a => { D.rows.splice(+a.dataset.i, 1); touchDoc(d); redo(); },
    imp: () => { const c = DB.classes.find(x => x.id === $('#impKls').value); if (!c) return toast('Tambahkan kelas dulu di menu Kelas.'); c.students.forEach(s => { const r = {}; T.tb.cols.forEach(x => r[x[0]] = ''); r.nama = s.nama; if ('kls' in r) r.kls = c.nama; D.rows.push(r); }); if ('kelas' in D && !D.kelas) D.kelas = c.nama; touchDoc(d); redo(); }
  });
}
