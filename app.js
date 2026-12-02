// PANDU-HIJAU: Client-side Hybrid-RAG (BM25 + TF-IDF + Precision Lexicon + RRF
// + Calibrated Selective Abstention Gate tau=0.193), Adaptive Competency Diagnostic,
// and Pilot Economics Simulator.

const CORPUS = [
  {
    id: "EUDR-ART2-CUTOFF",
    article: "Pasal 2(13) & Pasal 3(a) Regulasi (UE) 2023/1115",
    title: "Definisi Bebas Deforestasi dan Tanggal Batas (Cut-off Date)",
    text_en: "Deforestation-free means that the relevant products contain, have been fed with or have been made using, relevant commodities that were produced on land that has not been subject to deforestation after 31 December 2020. Relevant commodities shall not be placed on the Union market unless deforestation-free, legal under country of production laws, and covered by a due diligence statement.",
    text_id: "Produk bebas deforestasi berarti komoditas relevan diproduksi di atas lahan yang tidak mengalami deforestasi atau alih fungsi hutan setelah tanggal batas 31 Desember 2020. Komoditas kopi yang masuk pasar Uni Eropa wajib memenuhi tiga syarat utama: bebas deforestasi, legal sesuai hukum negara produsen, dan dilengkapi pernyataan uji tuntas.",
    action_tip: "Kumpulkan bukti historis kebun sebelum 31 Desember 2020 (citra satelit arsip/surat keterangan desa) bersama pendamping PLUT.",
    tags: ["cutoff", "deforestasi", "31 desember 2020", "tanggal batas", "tebang hutan", "pembukaan hutan", "syarat utama"]
  },
  {
    id: "EUDR-ART9-GEOLOC",
    article: "Pasal 9(1)(d) & Pasal 2(28) Regulasi (UE) 2023/1115",
    title: "Persyaratan Geolokasi Lahan (Titik <= 4 Ha vs Poligon > 4 Ha)",
    text_en: "For plots of land of more than 4 hectares, geolocation shall be provided using polygons with sufficient latitude and longitude points to describe the perimeter. For plots of land of 4 hectares or less, a single geographical point (latitude and longitude with at least six decimal digits) is sufficient.",
    text_id: "Untuk petak lahan lebih dari 4 hektare wajib menggunakan peta poligon batas keliling lahan. Untuk petak lahan 4 hektare atau kurang, cukup satu titik koordinat GPS lintang dan bujur minimal enam angka desimal.",
    action_tip: "Bagi petani rakyat berlahan <= 4 ha, rekam 1 titik GPS berpresisi 6 digit desimal (WGS 84) di tengah petak kebun.",
    tags: ["geolokasi", "poligon", "titik koordinat", "4 hektare", "enam desimal", "gps", "lintang bujur", "keliling lahan"]
  },
  {
    id: "EUDR-ART3-LEGAL",
    article: "Pasal 3(b) & Pasal 2(40) Regulasi (UE) 2023/1115",
    title: "Kepatuhan Hukum Negara Produsen dan Legalitas Lahan",
    text_en: "Relevant legislation of the country of production covers legal status of land use rights, environmental protection, forest-related rules, third parties rights, labour rights, human rights, FPIC, and tax, anti-corruption, trade and customs regulations.",
    text_id: "Komoditas harus diproduksi sesuai peraturan perundang-undangan negara produsen mencakup alas hak pertanahan yang sah (SHM, SKT, atau izin perhutanan sosial), perlindungan lingkungan, hak ketenagakerjaan, hak masyarakat adat (FPIC), serta kepatuhan pajak dan kepabeanan.",
    action_tip: "Inventarisasi dokumen alas hak anggota koperasi (SHM/SKT/Perhutanan Sosial) dan daftar tenaga kerja panen bebas pekerja anak.",
    tags: ["legalitas lahan", "alas hak", "shm", "skt", "girik", "ketenagakerjaan", "fpic", "masyarakat adat", "hukum negara produsen"]
  },
  {
    id: "EUDR-ART4-DDS",
    article: "Pasal 4(2) & Lampiran II Regulasi (UE) 2023/1115",
    title: "Pernyataan Uji Tuntas (Due Diligence Statement / DDS)",
    text_en: "Prior to placing relevant products on the Union market, operators shall submit a due diligence statement through the EU Information System (TRACES) containing HS code, quantity, country of production, geolocation of all plots, and negligible-risk confirmation to obtain a customs reference number.",
    text_id: "Sebelum barang masuk pasar Uni Eropa, operator wajib menyerahkan Pernyataan Uji Tuntas (DDS) melalui Sistem Informasi Uni Eropa (TRACES) memuat identitas operator, kode HS, kuantitas, negara produksi, geolokasi petak lahan, dan konfirmasi risiko dapat diabaikan untuk memperoleh nomor referensi kepabeanan.",
    action_tip: "Siapkan paket data geolokasi GeoJSON dan profil lot panen agar importir/operator di UE dapat langsung menerbitkan DDS di TRACES.",
    tags: ["dds", "due diligence statement", "pernyataan uji tuntas", "traces", "nomor referensi", "pabean"]
  },
  {
    id: "EUDR-ART8-PROCESS",
    article: "Pasal 8 Regulasi (UE) 2023/1115",
    title: "Tiga Tahap Proses Uji Tuntas (Due Diligence)",
    text_en: "Due diligence shall include three mandatory steps: (a) collection of information and documents (Article 9); (b) risk assessment measures (Article 10); and (c) risk mitigation measures (Article 11) when risk is not negligible.",
    text_id: "Proses uji tuntas terdiri atas tiga tahapan berurutan yang wajib dijalankan, yaitu pengumpulan informasi dan dokumen rantai pasok (Pasal 9), penilaian risiko ketidaksesuaian (Pasal 10), dan langkah mitigasi risiko apabila risiko belum dapat diabaikan (Pasal 11).",
    action_tip: "Gunakan daftar periksa 3 tahap Pasal 8 sebagai SOP internal koperasi sebelum tanda tangan kontrak ekspor.",
    tags: ["tiga langkah", "tiga tahap", "urutan uji tuntas", "pasal 8", "prosedur due diligence"]
  },
  {
    id: "EUDR-ART10-RISK",
    article: "Pasal 10 Regulasi (UE) 2023/1115",
    title: "Kriteria Penilaian Risiko dan Risiko Pencampuran (Mixing)",
    text_en: "Operators shall verify and analyse information collected under Article 9 including country risk benchmarking, supply chain complexity, and specifically the risk of circumvention or mixing with relevant products of unknown origin or from deforested areas.",
    text_id: "Operator wajib menilai risiko ketidakpatuhan dengan memeriksa kompleksitas rantai pasok serta risiko pencampuran (mixing) antara biji kopi dari kebun bergeolokasi dengan biji kopi asal tidak diketahui di tingkat pengepul atau tengkulak, sehingga segregasi lot panen sangat penting.",
    action_tip: "Terapkan pemisahan fisik karung/lot panen (segregasi) dan kode batch petani di gudang pengepul dan koperasi.",
    tags: ["penilaian risiko", "pencampuran", "mixing", "segregasi lot", "pengepul", "tengkulak", "asal tidak diketahui"]
  },
  {
    id: "EUDR-ART11-MITIG",
    article: "Pasal 11 Regulasi (UE) 2023/1115",
    title: "Mitigasi Risiko dan Pendampingan Pemasok Kecil",
    text_en: "Where risk is more than negligible, operators must adopt risk mitigation procedures including requesting additional information, independent audits, or supporting compliance of suppliers, in particular smallholders, through capacity building and investments.",
    text_id: "Jika penilaian risiko menunjukkan risiko belum dapat diabaikan, operator wajib melakukan mitigasi sebelum ekspor, termasuk permintaan informasi tambahan, survei atau audit independen, dan dukungan peningkatan kapasitas serta investasi kepatuhan bagi petani kecil pemasok.",
    action_tip: "Negosiasikan dukungan biaya pemetaan dan pelatihan kepatuhan bersama pembeli (buyer) Eropa merujuk klausul Pasal 11.",
    tags: ["mitigasi risiko", "audit independen", "peningkatan kapasitas", "dukungan pembeli", "pasal 11"]
  },
  {
    id: "EUDR-ART12-RECORD",
    article: "Pasal 9(1) & Pasal 12 Regulasi (UE) 2023/1115",
    title: "Kewajiban Penyimpanan Dokumen 5 Tahun dan Pelaporan Tahunan",
    text_en: "Operators shall keep information, risk assessments, and mitigation records for at least 5 years from placing products on the market, and non-SME operators must publicly report annually on their due diligence system.",
    text_id: "Operator wajib menyimpan seluruh arsip catatan uji tuntas, bukti informasi, dan dokumen mitigasi selama minimal lima tahun sejak tanggal penempatan pasar. Operator non-UMKM juga wajib memublikasikan laporan tahunan secara terbuka mengenai sistem uji tuntas mereka.",
    action_tip: "Simpan cadangan digital (cloud & luring) seluruh bukti panen, koordinat, dan faktur jual-beli minimal 5 tahun.",
    tags: ["simpan dokumen", "arsip lima tahun", "5 tahun", "laporan tahunan publik", "pasal 12"]
  },
  {
    id: "EUDR-ART5-SME",
    article: "Pasal 4(8) & Pasal 5 Regulasi (UE) 2023/1115",
    title: "Pembedaan Kewajiban Pedagang Skala UMKM (SME)",
    text_en: "Traders which are SMEs are not required to exercise full due diligence for products already subject to due diligence; instead they collect and keep for 5 years the names, addresses, and due diligence reference numbers of suppliers and business customers.",
    text_id: "Pedagang berstatus UMKM (SME) di Uni Eropa mendapat keringanan kewajiban apabila produk sudah melalui uji tuntas sebelumnya, yakni cukup mengumpulkan dan menyimpan identitas pemasok, pembeli bisnis, serta nomor referensi DDS selama lima tahun tanpa uji tuntas ulang penuh.",
    action_tip: "Pastikan koperasi tetap memasok paket data geolokasi lengkap kepada eksportir/importir utama agar rantai referensi DDS tidak terputus.",
    tags: ["keringanan umkm", "pedagang sme", "penyederhanaan pedagang", "nomor referensi pemasok", "pasal 5"]
  },
  {
    id: "EUDR-ART29-BENCH",
    article: "Pasal 29 & Pasal 13 Regulasi (UE) 2023/1115",
    title: "Klasifikasi Risiko Negara (Country Benchmarking) dan Uji Tuntas Sederhana",
    text_en: "The European Commission classifies countries into low, standard, and high risk. Low-risk countries qualify for simplified due diligence under Article 13, but Article 9 information collection including geolocation remains mandatory.",
    text_id: "Komisi Eropa mengelompokkan negara produsen ke tiga kategori country benchmarking: risiko rendah (low risk), standar, dan tinggi. Negara risiko rendah memperoleh uji tuntas sederhana Pasal 13, namun kewajiban mengumpulkan koordinat geolokasi Pasal 9 tetap berlaku wajib.",
    action_tip: "Jangan menunda pemetaan koordinat kebun meski menunggu pembaruan status risiko negara karena Pasal 9 tetap wajib di semua kategori.",
    tags: ["country benchmarking", "risiko rendah", "low risk", "standard risk", "high risk", "uji tuntas sederhana", "pasal 29"]
  },
  {
    id: "EUDR-ART25-PENALTY",
    article: "Pasal 25 Regulasi (UE) 2023/1115",
    title: "Sanksi Pelanggaran, Denda 4 Persen Omzet, dan Penyitaan",
    text_en: "Penalties include fines with a maximum amount of at least 4 percent of the operator total annual Union-wide turnover, confiscation of relevant products and revenues, and temporary exclusion from public procurement.",
    text_id: "Pelanggaran EUDR dikenai sanksi tegas oleh negara anggota Uni Eropa berupa denda maksimal minimal 4 persen dari total omzet tahunan operator di Uni Eropa, penyitaan produk atau kontainer di pabean, penyitaan pendapatan, serta pengecualian sementara dari pengadaan publik.",
    action_tip: "Lakukan verifikasi pra-pengapalan untuk mencegah risiko penolakan kontainer atau pemutusan kontrak oleh importir Eropa.",
    tags: ["sanksi", "denda", "4 persen omzet", "penyitaan produk", "kontainer disita", "pasal 25"]
  },
  {
    id: "EUDR-TIMELINE-2025",
    article: "Amandemen Regulasi (UE) 2025/2650 atas Regulasi (UE) 2023/1115",
    title: "Jadwal Berlaku Resmi EUDR setelah Penundaan (2026-2027)",
    text_en: "Following Regulation (EU) 2024/3234 and Regulation (EU) 2025/2650, mandatory application begins 30 December 2026 for large and medium-sized operators and traders, and 30 June 2027 for micro and small enterprises (SMEs).",
    text_id: "Berdasarkan amandemen penundaan terbaru Regulasi (UE) 2025/2650, jadwal pemberlakuan wajib EUDR dimulai pada 30 Desember 2026 untuk operator dan pedagang besar serta menengah, sedangkan tenggat usaha mikro dan kecil (UMK) mulai berlaku 30 Juni 2027.",
    action_tip: "Perhatikan skala pembeli di Eropa: jika pemasok UMKM menjual ke importir besar Eropa, data kepatuhan sudah dibutuhkan sejak 30 Desember 2026.",
    tags: ["jadwal berlaku", "tenggat wajib", "penundaan", "30 desember 2026", "30 juni 2027", "kapan berlaku"]
  },
  {
    id: "EUDR-ANNEX1-COFFEE",
    article: "Lampiran I Regulasi (UE) 2023/1115",
    title: "Cakupan Komoditas dan Kode HS Produk Kopi (HS 0901)",
    text_en: "Annex I covers coffee under Harmonized System (HS) code 0901: coffee, whether or not roasted or decaffeinated; coffee husks and skins; coffee substitutes containing coffee in any proportion.",
    text_id: "Lampiran I mencakup tujuh komoditas termasuk kopi berkode HS 0901, meliputi biji kopi mentah (green bean), kopi sangrai (roasted), kopi dekafeinasi, sekam dan kulit kopi (cascara), serta produk pengganti kopi yang mengandung kopi dalam proporsi berapa pun.",
    action_tip: "Cek kode HS pada dokumen PEB Anda; semua turunan HS 0901 (termasuk green bean, sangrai, dan cascara) wajib memenuhi EUDR.",
    tags: ["kode hs 0901", "lampiran i", "green bean", "kopi sangrai", "roasted", "kulit kopi", "cascara", "cakupan produk"]
  },
  {
    id: "EUDR-ART2-DEGRAD",
    article: "Pasal 2(1)-(7) Regulasi (UE) 2023/1115",
    title: "Definisi Hutan (0,5 Ha, Pohon >5 m, Tajuk >10%) dan Agroforestri Kopi",
    text_en: "Forest means land spanning more than 0.5 hectares with trees higher than 5 metres and canopy cover more than 10 percent, excluding land predominantly under agricultural use. Agroforestry systems established before 31 December 2020 are not post-cutoff deforestation.",
    text_id: "Hutan didefinisikan sebagai lahan lebih dari 0,5 hektare dengan tinggi pohon di atas 5 meter dan tutupan tajuk lebih dari 10 persen, tidak termasuk lahan pertanian atau sistem agroforestri kopi dengan pohon penaung yang sudah terbentuk sebelum 31 Desember 2020 tanpa alih fungsi hutan baru.",
    action_tip: "Dokumentasikan pola tanam agroforestri kopi penaung eksisting sebelum 2020 agar tidak keliru ditafsirkan pada citra satelit.",
    tags: ["definisi hutan", "agroforestri", "pohon penaung", "0,5 hektare", "tinggi pohon", "tutupan tajuk"]
  },
  {
    id: "EUDR-ART10-CERT",
    article: "Pasal 10(2)(n) Regulasi (UE) 2023/1115",
    title: "Kedudukan Sertifikasi Sukarela (Fairtrade, Rainforest Alliance, Organik)",
    text_en: "Third-party verified certification schemes may be used as complementary information in risk assessment under Article 10, but do not substitute the operator legal responsibility to collect geolocation and submit a due diligence statement.",
    text_id: "Sertifikasi pihak ketiga sukarela seperti Fairtrade, Rainforest Alliance, atau Organik dapat dipakai sebagai informasi pelengkap penilaian risiko Pasal 10, namun tidak menggantikan tanggung jawab hukum mengumpulkan geolokasi dan menyerahkan DDS.",
    action_tip: "Manfaatkan data keanggotaan sertifikasi sukarela yang sudah dimiliki sebagai pendukung audit, namun tetap lengkapi koordinat GPS tiap kebun.",
    tags: ["sertifikasi sukarela", "fairtrade", "rainforest alliance", "organik", "pelengkap penilaian risiko"]
  },
  {
    id: "EUDR-ART9-TIMESPAN",
    article: "Pasal 9(1)(b)-(f) Regulasi (UE) 2023/1115",
    title: "Pencatatan Berat Bersih, Rentang Musim Panen, dan Kontak Pemasok",
    text_en: "Operators must collect net mass in kilograms, date or time range of production linked to geolocated plots, plus names, postal addresses, and email addresses of suppliers and buyers.",
    text_id: "Informasi wajib Pasal 9 mencakup berat bersih dalam kilogram, tanggal atau rentang waktu musim panen yang tertaut ke petak lahan, serta data kontak lengkap berupa nama, alamat pos, dan alamat email pemasok maupun pembeli.",
    action_tip: "Buat buku catatan panen standar koperasi yang menautkan ID kebun, bulan panen, berat bersih (kg), dan kontak lengkap petani.",
    tags: ["berat bersih", "musim panen", "rentang produksi", "kontak pemasok", "alamat email", "pasal 9"]
  },
  {
    id: "EUDR-ART33-TRACE",
    article: "Pasal 33 Regulasi (UE) 2023/1115",
    title: "Format File Peta Digital (GeoJSON / WGS 84) pada Sistem Informasi UE",
    text_en: "The EU Information System enables uploading of geolocation coordinates in standard formats (WGS 84 / GeoJSON) and automated customs verification of reference numbers.",
    text_id: "Sistem Informasi elektronik Uni Eropa menerima unggahan file peta digital koordinat geolokasi dalam sistem referensi standar WGS 84 berformat GeoJSON untuk verifikasi otomatis nomor referensi oleh pabean.",
    action_tip: "Ekspor hasil pemetaan GPS kebun koperasi ke format GeoJSON (CRS WGS 84 / EPSG:4326) dan validasi topologi poligon.",
    tags: ["geojson", "wgs 84", "format file peta", "unggah koordinat", "sistem informasi elektronik", "pasal 33"]
  },
  {
    id: "EUDR-ART16-CHECK",
    article: "Pasal 16 Regulasi (UE) 2023/1115",
    title: "Persentase Pemeriksaan Tahunan Otoritas Kompeten (1%, 3%, 9%)",
    text_en: "Competent authorities carry out annual checks covering at least 1 percent of operators from low-risk countries, 3 percent for standard-risk, and 9 percent of operators and volume for high-risk countries.",
    text_id: "Otoritas berwenang negara anggota Uni Eropa wajib melaksanakan pemeriksaan tahunan minimal 1 persen operator dari negara risiko rendah, 3 persen dari negara risiko standar, serta 9 persen operator dan 9 persen volume produk dari negara risiko tinggi.",
    action_tip: "Siapkan berkas bukti audit siap periksa kapan pun mengingat intensitas inspeksi meningkat tajam sesuai kategori risiko negara.",
    tags: ["pemeriksaan tahunan", "inspeksi otoritas", "1 persen", "3 persen", "9 persen", "pasal 16"]
  }
];

const PRECISION_LEXICON = {
  "poligon": "polygons perimeter poligon",
  "titik gps": "single geographical point latitude longitude",
  "koordinat": "geolocation latitude longitude",
  "desimal": "six decimal digits latitude longitude",
  "tebang hutan": "deforestation 31 december 2020 cutoff",
  "pembukaan hutan": "deforestation 31 december 2020 cutoff",
  "tanggal batas": "31 december 2020 cutoff",
  "girik": "land use rights relevant legislation alas hak",
  "skt": "land use rights relevant legislation alas hak",
  "shm": "land use rights relevant legislation alas hak",
  "fpic": "free prior informed consent relevant legislation",
  "ketenagakerjaan": "labour rights relevant legislation",
  "dds": "due diligence statement traces reference number",
  "uji tuntas": "due diligence statement article 8",
  "pengepul": "mixing circumvention unknown origin supply chain",
  "tengkulak": "mixing circumvention unknown origin supply chain",
  "bandar": "mixing circumvention unknown origin supply chain",
  "segregasi": "mixing circumvention supply chain",
  "campur": "mixing circumvention unknown origin",
  "mitigasi": "risk mitigation independent audits capacity building",
  "arsip": "keep records 5 years penyimpanan",
  "lima tahun": "keep records 5 years",
  "laporan tahunan": "publicly report annually due diligence system",
  "sme": "traders smes simplified reference numbers",
  "keringanan": "traders smes simplified obligation",
  "benchmarking": "country risk low standard high simplified",
  "low risk": "low risk simplified due diligence article 13",
  "denda": "penalties fines 4 percent turnover",
  "sanksi": "penalties confiscation fines",
  "disita": "confiscation penalties",
  "tenggat": "30 december 2026 30 june 2027 application dates",
  "penundaan": "2025 2650 30 december 2026 30 june 2027",
  "30 juni 2027": "micro small enterprises application dates",
  "hs 0901": "annex 0901 roasted green bean husks",
  "cascara": "coffee husks skins 0901 annex",
  "green bean": "0901 coffee annex",
  "agroforestri": "agroforestry forest canopy 0.5 hectares",
  "penaung": "agroforestry canopy trees 5 metres",
  "tajuk": "canopy cover 10 percent forest definition",
  "fairtrade": "certification third-party complementary risk assessment",
  "rainforest": "certification third-party complementary risk assessment",
  "berat bersih": "kilograms net mass harvest season",
  "musim panen": "date time range production harvest season",
  "geojson": "geojson wgs 84 information system upload",
  "wgs 84": "geojson wgs 84 information system",
  "diperiksa": "annual checks competent authorities 1 3 9 percent"
};

const STOPWORDS = new Set([
  "yang","dan","di","ke","dari","untuk","pada","dengan","atau","ini","itu",
  "apa","apakah","bagaimana","berapa","kapan","jika","kalau","saja","sudah",
  "belum","tidak","bisa","boleh","akan","harus","wajib","dalam","oleh","kami",
  "saya","kita","mereka","nya","ya","gak","cuma","ada","jadi","the","of",
  "and","to","in","a","is","are","for","that","or","by","be","as","an",
  "on","with","under","shall","must","not","their","from","have","been",
  "buat","cara","bagi","bila","agar","supaya","tetap","masih","masuk","juga"
]);

const DOMAIN_GENERIC_SW = new Set([
  ...STOPWORDS,
  "kopi","coffee","biji","petani","kebun","lahan","indonesia","eropa","uni",
  "ekspor","impor","produk","komoditas","koperasi","pasar","tahun","hari",
  "robusta","arabika","kontainer","kilogram","sertifikasi","organik","sangrai"
]);

const TAU = 0.193;

function tokenize(text, sw = STOPWORDS) {
  const m = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  return m.filter(t => !sw.has(t) && t.length > 1);
}

function expandQuery(query) {
  const low = query.toLowerCase();
  const extras = [];
  for (const [k, v] of Object.entries(PRECISION_LEXICON)) {
    if (low.includes(k)) extras.push(v);
  }
  return `${query} ${query} ${extras.join(" ")}`.trim();
}

function buildBM25(docsTokens) {
  const N = docsTokens.length;
  const docLens = docsTokens.map(d => d.length);
  const avgdl = docLens.reduce((a, b) => a + b, 0) / Math.max(N, 1);
  const df = {};
  docsTokens.forEach(d => {
    new Set(d).forEach(t => { df[t] = (df[t] || 0) + 1; });
  });
  return (qTokens) => docsTokens.map((doc, i) => {
    const tf = {};
    doc.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
    let s = 0;
    const dl = docLens[i];
    qTokens.forEach(t => {
      if (!tf[t]) return;
      const d = df[t] || 0;
      const idf = Math.log((N - d + 0.5) / (d + 0.5) + 1);
      const f = tf[t];
      s += idf * (f * 2.5) / (f + 1.5 * (1 - 0.75 + 0.75 * dl / avgdl));
    });
    return s;
  });
}

function charNgrams(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const grams = [];
  cleaned.split(/\s+/).filter(Boolean).forEach(w => {
    const pad = ` ${w} `;
    for (let n = 3; n <= 4; n++) {
      for (let i = 0; i <= pad.length - n; i++) grams.push(pad.slice(i, i + n));
    }
  });
  return grams;
}

function buildTfidfCosine(docsTokenArrays) {
  const N = docsTokenArrays.length;
  const df = {};
  docsTokenArrays.forEach(arr => new Set(arr).forEach(t => { df[t] = (df[t] || 0) + 1; }));
  const idf = {};
  Object.keys(df).forEach(t => { idf[t] = Math.log((1 + N) / (1 + df[t])) + 1; });

  const toVec = (arr) => {
    const tf = {};
    arr.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
    const v = {};
    let norm2 = 0;
    Object.entries(tf).forEach(([t, c]) => {
      if (!idf[t]) return;
      const val = c * idf[t];
      v[t] = val;
      norm2 += val * val;
    });
    return { v, norm: Math.sqrt(norm2) || 1e-9 };
  };

  const docVecs = docsTokenArrays.map(toVec);
  return (qArr) => {
    const qv = toVec(qArr);
    return docVecs.map(dv => {
      let dot = 0;
      Object.entries(qv.v).forEach(([t, val]) => {
        if (dv.v[t]) dot += val * dv.v[t];
      });
      return dot / (qv.norm * dv.norm);
    });
  };
}

const fullDocStrings = CORPUS.map(c => `${c.article} ${c.title} ${c.text_id} ${c.text_en} ${c.tags.join(" ")}`);
const bm25Full = buildBM25(fullDocStrings.map(d => tokenize(d)));
const bm25Gate = buildBM25(fullDocStrings.map(d => tokenize(d, DOMAIN_GENERIC_SW)));
const tfidfWord = buildTfidfCosine(fullDocStrings.map(d => tokenize(d)));
const tfidfChar = buildTfidfCosine(fullDocStrings.map(d => charNgrams(d)));
const tfidfGate = buildTfidfCosine(fullDocStrings.map(d => tokenize(d, DOMAIN_GENERIC_SW)));

function runHybridRag(query) {
  const t0 = performance.now();
  const qExp = expandQuery(query);
  const sBm25 = bm25Full(tokenize(qExp));
  const sWord = tfidfWord(tokenize(qExp));
  const sChar = tfidfChar(charNgrams(query));
  const sSem = sWord.map((w, i) => 0.65 * w + 0.35 * sChar[i]);

  const rankOf = (arr) => {
    const idx = arr.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
    const r = new Array(arr.length);
    idx.forEach(([, orig], pos) => { r[orig] = pos + 1; });
    return r;
  };
  const rB = rankOf(sBm25);
  const rS = rankOf(sSem);
  const rrf = CORPUS.map((_, i) => (1 / (20 + rB[i])) + (1 / (20 + rS[i])));
  const maxRrf = Math.max(...rrf, 1e-9);
  const maxSem = Math.max(...sSem, 1e-9);
  const maxBm = Math.max(...sBm25, 1e-9);

  const rankScore = CORPUS.map((_, i) => 0.45 * (rrf[i] / maxRrf) + 0.35 * (sSem[i] / maxSem) + 0.20 * (sBm25[i] / maxBm));
  const order = rankScore.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
  const topIdx = order[0][1];

  // Calibrated evidence score for selective abstention gate
  const qGateTok = tokenize(query, DOMAIN_GENERIC_SW);
  const gBm = bm25Gate(qGateTok);
  const gCos = qGateTok.length ? tfidfGate(qGateTok) : CORPUS.map(() => 0);
  const evRaw = 0.50 * (Math.min(gBm[topIdx], 10.0) / 10.0) + 0.50 * gCos[topIdx];
  let lexHits = 0;
  const qLow = query.toLowerCase();
  Object.keys(PRECISION_LEXICON).forEach(k => { if (qLow.includes(k)) lexHits++; });
  const evidenceScore = Math.min(1.0, evRaw + 0.08 * Math.min(lexHits, 2));
  const latencyMs = performance.now() - t0;

  return {
    abstained: evidenceScore < TAU,
    evidenceScore,
    latencyMs,
    lexHits,
    topDocs: order.slice(0, 3).map(([sc, idx]) => ({
      doc: CORPUS[idx],
      rankScore: sc,
      bm25: sBm25[idx],
      sem: sSem[idx]
    }))
  };
}

function renderRag(query) {
  const out = document.getElementById("rag-output");
  if (!query.trim()) {
    out.className = "output-empty";
    out.textContent = "Masukkan pertanyaan terlebih dahulu.";
    return;
  }
  const res = runHybridRag(query);
  out.className = "";
  const top = res.topDocs[0].doc;

  if (res.abstained) {
    out.innerHTML = `
      <div class="status-line status-abstain">
        STATUS: PENOLAKAN SELEKTIF (ABSTAIN) | Skor Bukti = ${res.evidenceScore.toFixed(3)} &lt; Ambang tau (${TAU.toFixed(3)}) | Retrieval = ${res.latencyMs.toFixed(2)} ms
      </div>
      <div class="answer-box">
        <h3>Sistem Menahan Jawaban untuk Mencegah Halusinasi Regulasi</h3>
        <p>
          Pertanyaan Anda tidak memiliki kecukupan bukti regulasi pada korpus Regulasi (UE) 2023/1115 &amp; 2025/2650,
          atau menggunakan istilah dialek daerah/topik di luar cakupan EUDR.
        </p>
        <p>
          <strong>Tindakan yang Disarankan (Jalur Eskalasi Manusia):</strong> Konsultasikan langsung dengan
          penyuluh ekspor <strong>PPEJP Kementerian Perdagangan</strong> atau pendamping <strong>PLUT-KUMKM</strong> setempat.
        </p>
      </div>
      <div class="log-box">LOG TRANSPARANSI VERIFIKASI:
- Kueri: "${query}"
- Hit Glosarium Regulasi Presisi: ${res.lexHits} istilah
- Skor Bukti Terkalibrasi: ${res.evidenceScore.toFixed(3)} (ambang minimum: ${TAU.toFixed(3)})
- Kandidat terdekat (tidak ditampilkan sebagai jawaban): ${top.id} (${top.article})
- Latensi Komputasi Retrieval+Gate: ${res.latencyMs.toFixed(2)} ms</div>
    `;
    return;
  }

  const altHtml = res.topDocs.slice(1).map(x => `<li><strong>${x.doc.article}</strong>: ${x.doc.title}</li>`).join("");
  out.innerHTML = `
    <div class="status-line status-ok">
      STATUS: TERTAMBAT PASAL (GROUNDED) | Skor Bukti = ${res.evidenceScore.toFixed(3)} &ge; tau (${TAU.toFixed(3)}) | Retrieval = ${res.latencyMs.toFixed(2)} ms
    </div>
    <div class="answer-box">
      <h3>${top.title}</h3>
      <p>${top.text_id}</p>
      <div class="clause-quote">
        <strong>Rujukan Resmi:</strong> ${top.article}<br/>
        <em>"${top.text_en}"</em>
      </div>
      <p><strong>Langkah Praktis Koperasi/UMKM:</strong> ${top.action_tip}</p>
    </div>
    <div class="answer-box">
      <h3>Pasal Terkait Lainnya (Top-3 Retrieval)</h3>
      <ul style="margin:6px 0 0; padding-left:18px;">${altHtml}</ul>
    </div>
    <div class="log-box">LOG TRANSPARANSI VERIFIKASI:
- ID Klausul Utama: ${top.id}
- Hit Glosarium Regulasi Presisi: ${res.lexHits} istilah
- Skor Bukti Terkalibrasi: ${res.evidenceScore.toFixed(3)} (ambang tau: ${TAU.toFixed(3)})
- Latensi Retrieval+Gate (peramban): ${res.latencyMs.toFixed(2)} ms
- Catatan: Waktu generasi bahasa oleh LLM model terbuka (~1-4 dtk) &amp; verifikasi lapangan (hari-minggu) terpisah.</div>
  `;
}

// ==============================================================================
// TAB 2: ADAPTIVE COMPETENCY DIAGNOSTIC
// ==============================================================================
const DIAG_QUESTIONS = [
  {
    id: "geoloc",
    dim: "1. Geolokasi Petak Kebun (Pasal 9)",
    q: "Apakah koperasi/UMKM sudah memiliki titik GPS (lahan <=4 ha) atau peta poligon (lahan >4 ha) dalam format WGS 84 / GeoJSON?",
    module: "Modul Mikro M1 (5 mnt): Praktik Pemetaan Titik GPS 6 Desimal & Ekspor GeoJSON Luring"
  },
  {
    id: "cutoff",
    dim: "2. Bukti Bebas Deforestasi Pasca-2020 (Pasal 2 & 3)",
    q: "Apakah riwayat pemanfaatan lahan kebun kopi anggota sebelum 31 Desember 2020 sudah terdokumentasi?",
    module: "Modul Mikro M2 (5 mnt): Memahami Cut-Off 31 Des 2020 dan Bukti Agroforestri Kopi Rakyat"
  },
  {
    id: "legal",
    dim: "3. Legalitas Alas Hak & Ketenagakerjaan (Pasal 3)",
    q: "Apakah dokumen alas hak lahan anggota (SHM/SKT/Izin Perhutanan Sosial) serta kepatuhan hukum lokal sudah terdata?",
    module: "Modul Mikro M3 (5 mnt): Inventarisasi Alas Hak Petani Rakyat & Kepatuhan Hukum Produsen"
  },
  {
    id: "segregasi",
    dim: "4. Segregasi Lot Panen di Pengepul (Pasal 10)",
    q: "Apakah biji kopi dari kebun bergeolokasi dipisahkan secara fisik dari biji kopi yang belum diketahui asalnya?",
    module: "Modul Mikro M4 (5 mnt): Prosedur Segregasi Karung & Pengkodean Batch Anti-Mixing di Pengepul"
  },
  {
    id: "dds",
    dim: "5. Literasi Pernyataan Uji Tuntas / DDS (Pasal 4 & 8)",
    q: "Apakah pengelola koperasi memahami data wajib yang diminta importir Eropa untuk pengisian DDS di portal TRACES?",
    module: "Modul Mikro M5 (5 mnt): Struktur Data Paket Uji Tuntas (HS 0901, Berat Bersih, Rentang Panen)"
  },
  {
    id: "arsip",
    dim: "6. Tata Kelola Arsip 5 Tahun (Pasal 12)",
    q: "Apakah koperasi memiliki sistem penyimpanan bukti transaksi, peta, dan catatan panen terarsip untuk 5 tahun?",
    module: "Modul Mikro M6 (5 mnt): Manajemen Arsip Digital & Cetak 5 Tahun Berbiaya Rendah di Koperasi"
  }
];

function initDiagnostic() {
  const form = document.getElementById("diag-form");
  form.innerHTML = DIAG_QUESTIONS.map(d => `
    <div class="diag-item">
      <label for="sel-${d.id}">${d.dim}</label>
      <div class="muted" style="margin-bottom:6px;">${d.q}</div>
      <select id="sel-${d.id}">
        <option value="0">0 - Belum tahu / belum tersedia sama sekali</option>
        <option value="1">1 - Sebagian berjalan / masih parsial (&lt;50% anggota)</option>
        <option value="2">2 - Sudah terdata lengkap dan terverifikasi</option>
      </select>
    </div>
  `).join("");
}

function evalDiagnostic() {
  const out = document.getElementById("diag-output");
  let total = 0;
  const gaps = [];
  DIAG_QUESTIONS.forEach(d => {
    const val = parseInt(document.getElementById(`sel-${d.id}`).value, 10);
    total += val;
    if (val < 2) gaps.push({ ...d, score: val, priority: val === 0 ? "PRIORITAS TINGGI" : "PENGUATAN" });
  });
  const pct = Math.round((total / (DIAG_QUESTIONS.length * 2)) * 100);
  let level = "Dasar (Perlu Pendampingan Intensif)";
  if (pct >= 80) level = "Siap Uji Tuntas (Verifikasi Akhir)";
  else if (pct >= 45) level = "Menengah (Perlu Penutupan Celah)";

  gaps.sort((a, b) => a.score - b.score);
  const modHtml = gaps.length
    ? gaps.map((g, idx) => `
        <div class="module-item">
          <div class="mod-head">
            <span>Rute #${idx + 1}: ${g.module}</span>
            <span>[${g.priority}]</span>
          </div>
          <div class="muted" style="margin:0;">Menutup celah pada dimensi: ${g.dim}</div>
        </div>
      `).join("")
    : `<div class="status-line status-ok">Seluruh 6 dimensi berada pada level terverifikasi. Lanjutkan ke simulasi paket data DDS bersama importir/PPEJP.</div>`;

  out.className = "";
  out.innerHTML = `
    <div class="score-summary">
      <div class="metric-tile"><div class="m-label">Indeks Kesiapan</div><div class="m-val">${pct}/100</div></div>
      <div class="metric-tile"><div class="m-label">Celah Terdeteksi</div><div class="m-val">${gaps.length} / 6</div></div>
      <div class="metric-tile"><div class="m-label">Estimasi Belajar Mikro</div><div class="m-val">${gaps.length * 5} mnt</div></div>
    </div>
    <div class="status-line ${pct >= 80 ? "status-ok" : "status-abstain"}">
      KLASIFIKASI KOMPETENSI: ${level}
    </div>
    <h3 style="font-size:14px; margin:10px 0 8px;">Rute Pembelajaran Mikro Adaptif yang Direkomendasikan</h3>
    ${modHtml}
  `;
}

// ==============================================================================
// TAB 3: ECONOMICS SIMULATOR
// ==============================================================================
function fmtRp(num) {
  const sign = num < 0 ? "-" : "";
  return sign + "Rp" + Math.abs(Math.round(num)).toLocaleString("id-ID");
}

function updateEcon() {
  const nCoops = parseInt(document.getElementById("sl-coops").value, 10);
  const convCost = parseInt(document.getElementById("sl-conv").value, 10);
  const adopt = parseInt(document.getElementById("sl-adopt").value, 10) / 100;
  const opMult = parseFloat(document.getElementById("sl-opex").value);

  document.getElementById("val-coops").textContent = nCoops;
  document.getElementById("val-conv").textContent = fmtRp(convCost);
  document.getElementById("val-adopt").textContent = `${Math.round(adopt * 100)}%`;
  document.getElementById("val-opex").textContent = `${opMult.toFixed(2)}x`;

  // CAPEX scales with shared GPS devices (Rp2.4M/coop) + fixed software/corpus/training (Rp44.5M)
  const capex = 44500000 + nCoops * 2400000;
  // OPEX scales with cadre incentives + offline printing (Rp4.76M/coop) + fixed cloud/maintenance (Rp22.4M)
  const opex = (22400000 + nCoops * 4760000) * opMult;

  const r = 0.08;
  const pvc = capex + opex / (1 + r) + opex / ((1 + r) ** 2) + opex / ((1 + r) ** 3);
  const b1 = (nCoops * adopt * 0.70) * convCost;
  const b2 = (nCoops * adopt) * convCost;
  const b3 = (nCoops * adopt) * convCost;
  const pvb = b1 / (1 + r) + b2 / ((1 + r) ** 2) + b3 / ((1 + r) ** 3);
  const npv = pvb - pvc;
  const bcr = pvb / pvc;
  const costPerPersonY1 = (capex + opex) / (nCoops * 50);

  const gateStatus = bcr >= 1.0
    ? "LAYAK EKONOMIS (BCR >= 1,0 | Lanjut Evaluasi Pilot)"
    : "DI BAWAH AMBANG (BCR < 1,0 | Picu Evaluasi Stop/Go Gate)";

  document.getElementById("econ-output").innerHTML = `
    <div class="score-summary">
      <div class="metric-tile"><div class="m-label">BCR (3 Tahun)</div><div class="m-val">${bcr.toFixed(2)}</div></div>
      <div class="metric-tile"><div class="m-label">NPV (3 Tahun)</div><div class="m-val" style="font-size:14px;">${fmtRp(npv)}</div></div>
      <div class="metric-tile"><div class="m-label">Biaya/Peserta Thn-1</div><div class="m-val" style="font-size:14px;">${fmtRp(costPerPersonY1)}</div></div>
    </div>
    <div class="status-line ${bcr >= 1.0 ? "status-ok" : "status-abstain"}">${gateStatus}</div>
    <div class="log-box">RINCIAN KALKULASI DCF (r = 8%, 50 peserta/koperasi = ${nCoops * 50} peserta):
- CAPEX Pilot (Tetap Rp44,5 jt + GPS Rp2,4 jt/koperasi) : ${fmtRp(capex)}
- OPEX Tahunan (Tetap Rp22,4 jt + Kader/Cetak x ${opMult.toFixed(2)})  : ${fmtRp(opex)}
- Present Value Biaya (3 Tahun)                         : ${fmtRp(pvc)}
- Present Value Manfaat Penghematan Pendampingan (3 Thn): ${fmtRp(pvb)}
- Keterangan: Angka merupakan proyeksi simulasi awal (bukan realisasi lapangan).</div>
  `;
}

// ==============================================================================
// WIRING
// ==============================================================================
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("btn-search").addEventListener("click", () => {
  renderRag(document.getElementById("query-input").value);
});

document.getElementById("btn-clear").addEventListener("click", () => {
  document.getElementById("query-input").value = "";
  const out = document.getElementById("rag-output");
  out.className = "output-empty";
  out.textContent = "Belum ada kueri yang dijalankan. Pilih salah satu skenario uji atau ketik pertanyaan di panel kiri.";
});

document.querySelectorAll(".preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const q = btn.dataset.q;
    document.getElementById("query-input").value = q;
    renderRag(q);
  });
});

initDiagnostic();
document.getElementById("btn-eval-diag").addEventListener("click", evalDiagnostic);

["sl-coops", "sl-conv", "sl-adopt", "sl-opex"].forEach(id => {
  document.getElementById(id).addEventListener("input", updateEcon);
});
updateEcon();
