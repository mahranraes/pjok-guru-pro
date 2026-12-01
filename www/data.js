/* PJOK Guru Pro — data kurikulum. Dikembangkan oleh MHRN.
   CATATAN: CP di bawah adalah RINGKASAN. Guru wajib mencocokkan dengan dokumen CP resmi (BSKAP) yang berlaku. */
const KELAS = { SD: [1, 2, 3, 4, 5, 6], SMP: [7, 8, 9], SMA: [10, 11, 12] };
const FASE_MAP = { SD: { 1: 'A', 2: 'A', 3: 'B', 4: 'B', 5: 'C', 6: 'C' }, SMP: { 7: 'D', 8: 'D', 9: 'D' }, SMA: { 10: 'E', 11: 'F', 12: 'F' } };

const ELEMEN = ['Keterampilan Gerak', 'Pengetahuan Gerak', 'Pemanfaatan Gerak', 'Pengembangan Karakter dan Internalisasi Nilai-nilai Gerak'];

const CP = {
  A: 'Pada akhir Fase A, peserta didik menunjukkan gerak dasar lokomotor, nonlokomotor, dan manipulatif melalui permainan sederhana; mengenal bagian tubuh serta manfaat aktivitas fisik; menjaga kebersihan diri; dan mulai menunjukkan sikap disiplin, jujur, serta mau bekerja sama dalam aktivitas jasmani.',
  B: 'Pada akhir Fase B, peserta didik mempraktikkan variasi gerak dasar dan permainan sederhana dengan kontrol gerak yang semakin baik; menjelaskan manfaat aktivitas fisik bagi kesehatan; menerapkan pola hidup bersih dan sehat; serta menunjukkan sikap sportif, tanggung jawab, dan kerja sama.',
  C: 'Pada akhir Fase C, peserta didik memperagakan keterampilan gerak dalam permainan bola, atletik, senam, ritmik, dan aktivitas lainnya dengan koordinasi yang baik; memahami konsep kebugaran dan hidup sehat; menerapkan strategi sederhana dalam permainan; serta menunjukkan kepemimpinan, empati, dan sportivitas.',
  D: 'Pada akhir Fase D, peserta didik memperagakan teknik dasar berbagai permainan dan olahraga, atletik, senam, aktivitas ritmik, serta aktivitas air/luar kelas secara terkontrol; menganalisis konsep gerak, kebugaran, dan kesehatan; menyusun serta menerapkan strategi sederhana; dan mengembangkan karakter sportif, kolaboratif, serta tanggung jawab.',
  E: 'Pada akhir Fase E, peserta didik mendemonstrasikan keterampilan gerak yang efisien dan konsisten dalam berbagai aktivitas jasmani; merancang dan mengevaluasi program kebugaran pribadi; menerapkan taktik dalam permainan; serta menunjukkan kemandirian, kepemimpinan, dan nilai-nilai sportivitas dalam aktivitas fisik.',
  F: 'Pada akhir Fase F, peserta didik mendemonstrasikan keterampilan gerak yang matang dan mandiri; menganalisis dan mengevaluasi performa gerak serta kebugaran dengan data; merancang dan memimpin aktivitas jasmani/olahraga untuk kelompok; serta menginternalisasi gaya hidup aktif, sehat, dan bertanggung jawab.'
};

const DIM = [
  ['Keimanan dan Ketakwaan terhadap Tuhan YME', 'menghayati dan mensyukuri anugerah tubuh serta berdoa sebelum dan sesudah beraktivitas'],
  ['Kewargaan', 'menaati aturan, menjunjung sportivitas, dan menghargai keberagaman teman'],
  ['Penalaran Kritis', 'menganalisis teknik/strategi gerak dan mengambil keputusan dalam permainan'],
  ['Kreativitas', 'memodifikasi gerak, permainan, dan alat secara orisinal'],
  ['Kolaborasi', 'bekerja sama dalam tim dan saling mendukung untuk mencapai tujuan bersama'],
  ['Kemandirian', 'mengatur latihan, bertanggung jawab atas peralatan, dan mengevaluasi diri'],
  ['Kesehatan', 'menjaga kebugaran jasmani, kebersihan, gizi, dan keselamatan'],
  ['Komunikasi', 'menyampaikan ide, instruksi, dan umpan balik secara jelas dan santun']
];

const PED = [
  'Teaching Games for Understanding (TGfU)', 'Sport Education', 'Pembelajaran Berbasis Proyek (PjBL)', 'Pembelajaran Berbasis Masalah (PBL)',
  'Inkuiri-Penemuan', 'Pembelajaran Kooperatif (TGT/Jigsaw)', 'Pembelajaran Stasiun/Sirkuit', 'Pembelajaran Berdiferensiasi'
];

/* kg: [rendah(A,B), menengah(C,D), tinggi(E,F)] masing-masing [kegiatan keterampilan, kegiatan penerapan] */
const MATERI = [
  { k: 'gerak', n: 'Keterampilan Gerak Dasar', pg: 'konsep gerak lokomotor, nonlokomotor, dan manipulatif',
    kg: [['gerak lokomotor (berjalan, berlari, melompat, berjingkat)', 'gerak nonlokomotor dan manipulatif dalam permainan sederhana'],
         ['kombinasi gerak lokomotor, nonlokomotor, dan manipulatif secara berkelanjutan', 'pola gerak dasar dalam permainan dan sirkuit'],
         ['rangkaian gerak dasar yang efisien dan terkontrol', 'gerak dasar dalam latihan sirkuit berintensitas bertahap']] },
  { k: 'bolabesar', n: 'Permainan Bola Besar', pg: 'peraturan, teknik, dan strategi permainan bola besar',
    kg: [['permainan bola besar sederhana (melempar, menangkap, menendang, memantulkan)', 'permainan beregu bola besar yang dimodifikasi'],
         ['teknik dasar permainan bola besar (sepak bola, bola voli, atau bola basket)', 'permainan bola besar yang dimodifikasi dengan peraturan sederhana'],
         ['teknik dasar dan taktik sederhana permainan bola besar', 'permainan bola besar dalam bentuk pertandingan kecil']] },
  { k: 'bolakecil', n: 'Permainan Bola Kecil', pg: 'peraturan, teknik, dan strategi permainan bola kecil',
    kg: [['permainan bola kecil sederhana (melempar sasaran, memukul, menangkap)', 'permainan sasaran atau kasti sederhana'],
         ['teknik dasar permainan bola kecil (kasti, rounders, bulu tangkis, atau tenis meja)', 'permainan bola kecil yang dimodifikasi'],
         ['teknik dan taktik dasar permainan bola kecil/net-raket', 'permainan bola kecil dalam bentuk pertandingan sederhana']] },
  { k: 'atletik', n: 'Atletik', pg: 'teknik dasar dan keselamatan nomor jalan, lari, lompat, dan lempar',
    kg: [['jalan, lari, lompat, dan lempar dalam bentuk permainan atletik', 'permainan atletik berkelompok'],
         ['teknik dasar lari, lompat, dan lempar', 'rangkaian lomba atletik sederhana'],
         ['teknik lari, lompat, dan lempar dengan efisien', 'perbaikan performa atletik berdasarkan data pribadi']] },
  { k: 'senam', n: 'Senam', pg: 'teknik dan keselamatan gerakan senam',
    kg: [['gerakan senam lantai sederhana (guling depan, keseimbangan, sikap lilin)', 'rangkaian senam sederhana secara berpasangan'],
         ['rangkaian gerakan senam lantai (guling depan, guling belakang, keseimbangan)', 'rangkaian senam yang disusun berkelompok'],
         ['rangkaian senam lantai yang terkontrol dan estetis', 'rangkaian senam kreasi yang dirancang kelompok']] },
  { k: 'ritmik', n: 'Aktivitas Ritmik', pg: 'unsur irama, ruang, dan tenaga dalam gerak ritmik',
    kg: [['gerak berirama mengikuti ketukan dan lagu anak', 'gerak berirama dalam kelompok kecil'],
         ['rangkaian gerak ritmik atau tarian daerah', 'kreasi gerak ritmik berkelompok'],
         ['rangkaian senam irama atau tari kreasi yang terkoordinasi', 'koreografi kelompok yang dirancang sendiri']] },
  { k: 'air', n: 'Aktivitas Air', pg: 'keselamatan dan teknik dasar aktivitas air (bila fasilitas tersedia)',
    kg: [['pengenalan air, mengapung, dan meluncur dengan aman', 'permainan air sederhana'],
         ['gerakan renang dasar (misalnya gaya bebas)', 'permainan dan latihan keselamatan air'],
         ['teknik renang yang efisien', 'latihan ketahanan dan keselamatan air']] },
  { k: 'bela', n: 'Bela Diri (Pencak Silat)', pg: 'nilai, etika, dan teknik dasar bela diri',
    kg: [['gerak dasar bela diri sederhana (sikap dan langkah)', 'permainan gerak bela diri berpasangan tanpa kontak keras'],
         ['sikap pasang, langkah, serta pukulan dan tangkisan dasar', 'rangkaian jurus dasar'],
         ['rangkaian jurus dan teknik dasar secara terkontrol', 'penerapan teknik dasar dalam latihan terarah']] },
  { k: 'kebugaran', n: 'Kebugaran Jasmani', pg: 'komponen kebugaran jasmani dan prinsip latihan',
    kg: [['aktivitas kebugaran sederhana (lari kecil, melompat, merayap)', 'permainan kebugaran dalam kelompok'],
         ['latihan daya tahan, kekuatan, dan kelentukan', 'program kebugaran sederhana mingguan'],
         ['latihan kebugaran sesuai prinsip FITT', 'program kebugaran pribadi yang dievaluasi berkala']] },
  { k: 'kesehatan', n: 'Pola Hidup Sehat', pg: 'kebersihan diri, gizi seimbang, istirahat, dan keselamatan beraktivitas',
    kg: [['kebiasaan hidup bersih dan sehat (cuci tangan, kebersihan diri)', 'kebiasaan sehat dalam aktivitas sehari-hari'],
         ['kebiasaan makan bergizi, istirahat cukup, dan aktivitas fisik rutin', 'rencana kebiasaan sehat harian'],
         ['pola hidup sehat berdasarkan analisis kebutuhan diri', 'kampanye atau rencana gaya hidup aktif']] },
  { k: 'luar', n: 'Aktivitas Luar Kelas', pg: 'keselamatan dan etika aktivitas di alam terbuka',
    kg: [['permainan tradisional dan jelajah sekitar sekolah', 'permainan tradisional berkelompok'],
         ['permainan tradisional, jelajah, atau outbound sederhana', 'tantangan kelompok di luar kelas'],
         ['aktivitas alam terbuka dengan perencanaan dan manajemen risiko', 'kegiatan luar kelas yang dirancang kelompok']] }
];

const LV = {
  A: { v: 'mempraktikkan', q: 'dengan bimbingan guru secara menyenangkan', j: 'sederhana', s: 'aturan sederhana dan kerja sama dalam kelompok kecil' },
  B: { v: 'mempraktikkan', q: 'dengan arahan guru dan kontrol gerak yang mulai baik', j: 'sederhana dengan bahasa sendiri', s: 'aturan sederhana secara bergantian dan kerja sama' },
  C: { v: 'memperagakan', q: 'dengan koordinasi dan kontrol gerak yang baik', j: 'runtut', s: 'strategi sederhana dalam permainan atau aktivitas kelompok' },
  D: { v: 'memperagakan', q: 'dengan teknik yang benar secara terkontrol', j: 'runtut dan tepat', s: 'strategi dan aturan permainan secara bertanggung jawab' },
  E: { v: 'mendemonstrasikan', q: 'dengan teknik yang efisien dan konsisten', j: 'logis dan kritis', s: 'strategi yang sesuai dalam situasi permainan atau latihan' },
  F: { v: 'mendemonstrasikan', q: 'dengan teknik yang efisien, konsisten, dan mandiri', j: 'logis, kritis, dan berbasis data', s: 'strategi, evaluasi diri, dan kepemimpinan dalam aktivitas kelompok' }
};

const lvIdx = f => ({ A: 0, B: 0, C: 1, D: 1, E: 2, F: 2 }[f]);
const mat = k => MATERI.find(m => m.k === k) || MATERI[0];
function tpFor(m, f) {
  const i = lvIdx(f), L = LV[f], kg = m.kg[i];
  return [
    `Peserta didik mampu ${L.v} ${kg[0]} ${L.q}.`,
    `Peserta didik mampu menjelaskan ${m.pg} secara ${L.j}.`,
    `Peserta didik mampu menerapkan ${kg[1]} dengan ${L.s}.`,
    `Peserta didik mampu menunjukkan sikap sportif, disiplin, kerja sama, dan tanggung jawab selama kegiatan ${m.n.toLowerCase()}.`
  ];
}
if (typeof module !== 'undefined') module.exports = { KELAS, FASE_MAP, CP, MATERI, LV, tpFor, mat, DIM, PED, ELEMEN };
