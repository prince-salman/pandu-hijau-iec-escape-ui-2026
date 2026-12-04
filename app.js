// PANDU-HIJAU — Client-Side Hybrid-RAG Workbench, Adaptive Competency Diagnostic,
// Inline SVG Telemetry Visualizations, Economics DCF Simulator, and Corpus Explorer.

const CORPUS = [
  {
    id: "EUDR-ART2-CUTOFF",
    article: "Pasal 2(13) & Pasal 3(a) Regulasi (UE) 2023/1115",
    title: "Definisi Bebas Deforestasi dan Tanggal Batas (Cut-off Date)",
    text_en: "Deforestation-free means that the relevant products contain, have been fed with or have been made using, relevant commodities that were produced on land that has not been subject to deforestation after 31 December 2020. Relevant commodities shall not be placed on the Union market unless deforestation-free, legal under country of production laws, and covered by a due diligence statement.",
    text_id: "Produk bebas deforestasi berarti komoditas relevan diproduksi di atas lahan yang tidak mengalami deforestasi atau alih fungsi hutan setelah tanggal batas 31 Desember 2020. Komoditas kopi yang masuk pasar Uni Eropa wajib memenuhi tiga syarat utama: bebas deforestasi, legal sesuai hukum negara produsen, dan dilengkapi pernyataan uji tuntas.",
    action_tip: "Kumpulkan bukti historis kebun sebelum 31 Desember 2020 (arsip citra satelit atau surat keterangan desa) bersama pendamping PLUT.",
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
    action_tip: "Gunakan daftar periksa 3 tahap Pasal 8 sebagai SOP internal koperasi sebelum penandatanganan kontrak ekspor.",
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
    action_tip: "Negosiasikan dukungan biaya pemetaan dan pelatihan kepatuhan bersama pembeli Eropa merujuk klausul Pasal 11.",
    tags: ["mitigasi risiko", "audit independen", "peningkatan kapasitas", "dukungan pembeli", "pasal 11"]
  },
  {
    id: "EUDR-ART12-RECORD",
    article: "Pasal 9(1) & Pasal 12 Regulasi (UE) 2023/1115",
    title: "Kewajiban Penyimpanan Dokumen 5 Tahun dan Pelaporan Tahunan",
    text_en: "Operators shall keep information, risk assessments, and mitigation records for at least 5 years from placing products on the market, and non-SME operators must publicly report annually on their due diligence system.",
    text_id: "Operator wajib menyimpan seluruh arsip catatan uji tuntas, bukti informasi, dan dokumen mitigasi selama minimal lima tahun sejak tanggal penempatan pasar. Operator non-UMKM juga wajib memublikasikan laporan tahunan secara terbuka mengenai sistem uji tuntas mereka.",
    action_tip: "Simpan cadangan digital (cloud dan luring) seluruh bukti panen, koordinat, dan faktur jual-beli minimal 5 tahun.",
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
    action_tip: "Manfaatkan data keanggotaan sertifikasi sukarela sebagai pendukung audit, namun tetap lengkapi koordinat GPS tiap kebun.",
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
  const matched = [];
  const extras = [];
  for (const [k, v] of Object.entries(PRECISION_LEXICON)) {
    if (low.includes(k)) {
      matched.push(k);
      extras.push(v);
    }
  }
  return { expanded: `${query} ${query} ${extras.join(" ")}`.trim(), matched };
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
  const { expanded: qExp, matched } = expandQuery(query);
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

  const qGateTok = tokenize(query, DOMAIN_GENERIC_SW);
  const gBm = bm25Gate(qGateTok);
  const gCos = qGateTok.length ? tfidfGate(qGateTok) : CORPUS.map(() => 0);
  const evRaw = 0.50 * (Math.min(gBm[topIdx], 10.0) / 10.0) + 0.50 * gCos[topIdx];
  const evidenceScore = Math.min(1.0, evRaw + 0.08 * Math.min(matched.length, 2));
  const latencyMs = performance.now() - t0;

  return {
    abstained: evidenceScore < TAU,
    evidenceScore,
    latencyMs,
    matchedLexicon: matched,
    topDocs: order.slice(0, 3).map(([sc, idx]) => ({
      doc: CORPUS[idx],
      rankScore: sc,
      bm25: sBm25[idx],
      sem: sSem[idx],
      rrf: rrf[idx]
    }))
  };
}

function fmtNum(val, dec = 3) {
  return val.toFixed(dec).replace(".", ",");
}

function renderRag(query) {
  const out = document.getElementById("rag-output");
  const pill = document.getElementById("rag-latency-pill");
  if (!query.trim()) {
    pill.textContent = "Menunggu masukan";
    out.innerHTML = `<div class="empty-state"><div class="empty-title">Masukkan pertanyaan terlebih dahulu</div><p>Ketik pertanyaan atau pilih salah satu skenario uji di panel kiri.</p></div>`;
    return;
  }

  const res = runHybridRag(query);
  const top = res.topDocs[0].doc;
  const pctWidth = Math.min(100, Math.round(res.evidenceScore * 100));
  const tauPct = Math.round(TAU * 100);
  pill.textContent = `Retrieval ${fmtNum(res.latencyMs, 2)} ms · Skor ${fmtNum(res.evidenceScore, 3)}`;

  const meterHtml = `
    <div class="meter-block">
      <div class="meter-labels">
        <span>Skor Bukti Regulasi Terkalibrasi: <strong>${fmtNum(res.evidenceScore, 3)}</strong></span>
        <span>Glosarium cocok: ${res.matchedLexicon.length ? res.matchedLexicon.join(", ") : "tidak ada"}</span>
      </div>
      <div class="meter-track">
        <div class="meter-fill ${res.abstained ? "is-abstain" : ""}" style="width:${pctWidth}%"></div>
        <div class="meter-tau-line" style="left:${tauPct}%" title="Ambang kalibrasi tau = 0,193"></div>
      </div>
      <div class="meter-tau-caption">
        <span>0,000 (Luar Cakupan / Abstain)</span>
        <span>Ambang tau = 0,193</span>
        <span>1,000 (Bukti Kuat)</span>
      </div>
    </div>
  `;

  const traceRows = res.topDocs.map((item, i) => `
    <tr>
      <td class="mono">#${i + 1}</td>
      <td><strong>${item.doc.id}</strong><br/><span style="color:#6b7280;font-size:11.5px;">${item.doc.article}</span></td>
      <td class="num">${fmtNum(item.bm25, 2)}</td>
      <td class="num">${fmtNum(item.sem, 3)}</td>
      <td class="num">${fmtNum(item.rankScore, 3)}</td>
    </tr>
  `).join("");

  const traceTable = `
    <div class="trace-section">
      <div class="trace-heading">Transparansi Peringkat Top-3 Kandidat (BM25 + TF-IDF + RRF)</div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Klausul Kandidat</th>
              <th class="num">BM25</th>
              <th class="num">TF-IDF</th>
              <th class="num">Skor Gab.</th>
            </tr>
          </thead>
          <tbody>${traceRows}</tbody>
        </table>
      </div>
    </div>
  `;

  if (res.abstained) {
    out.innerHTML = `
      <div class="verdict-banner verdict-abstain">
        <div class="verdict-head">
          <span>KEPUTUSAN GATE: PENOLAKAN SELEKTIF (ABSTAIN)</span>
          <span>${fmtNum(res.evidenceScore, 3)} &lt; tau (0,193)</span>
        </div>
      </div>
      ${meterHtml}
      <div class="answer-article">
        <h3>Sistem Menahan Jawaban untuk Mencegah Halusinasi Pasal</h3>
        <p>
          Pertanyaan yang diajukan tidak memiliki dukungan bukti regulasi yang memadai pada korpus
          <strong>Regulasi (UE) 2023/1115 &amp; 2025/2650</strong>, atau mengandung kosakata dialek daerah
          yang belum terpetakan dalam glosarium presisi.
        </p>
        <div class="action-callout">
          <strong>Jalur Eskalasi Manusia:</strong> Teruskan pertanyaan ini kepada penyuluh ekspor
          <strong>PPEJP Kementerian Perdagangan</strong> atau pendamping <strong>PLUT-KUMKM</strong> agar
          pelaku UMKM memperoleh penjelasan sah tanpa risiko salah tafsir hukum.
        </div>
      </div>
      ${traceTable}
    `;
    return;
  }

  out.innerHTML = `
    <div class="verdict-banner verdict-ok">
      <div class="verdict-head">
        <span>KEPUTUSAN GATE: TERTAMBAT PASAL RESMI (GROUNDED)</span>
        <span>${fmtNum(res.evidenceScore, 3)} &ge; tau (0,193)</span>
      </div>
    </div>
    ${meterHtml}
    <div class="answer-article">
      <h3>${top.title}</h3>
      <p>${top.text_id}</p>
      <div class="legal-blockquote">
        <div class="legal-ref-label">RUJUKAN OTENTIK: ${top.article}</div>
        <div class="legal-en">"${top.text_en}"</div>
      </div>
      <div class="action-callout">
        <strong>Langkah Praktis Koperasi / UMKM:</strong> ${top.action_tip}
      </div>
    </div>
    ${traceTable}
  `;
}

// ==============================================================================
// TAB 2: ADAPTIVE COMPETENCY DIAGNOSTIC & EXPANDABLE MICROLEARNING
// ==============================================================================
const DIAG_QUESTIONS = [
  {
    id: "geoloc",
    short: "Geolokasi Lahan",
    dim: "1. Geolokasi Petak Kebun (Pasal 9)",
    q: "Apakah koperasi sudah merekam titik GPS (lahan <=4 ha) atau peta poligon (>4 ha) berformat WGS 84 / GeoJSON?",
    module: "M1 · Pemetaan Titik GPS 6 Desimal & Ekspor GeoJSON Luring",
    steps: [
      "Pisahkan daftar kebun anggota <= 4 hektare (cukup 1 titik tengah) vs > 4 hektare (wajib keliling poligon).",
      "Rekam koordinat lintang dan bujur minimal 6 angka desimal pada sistem koordinat WGS 84 (EPSG:4326).",
      "Simpan dan validasi topologi file GeoJSON menggunakan perangkat GPS bersama di PLUT-KUMKM."
    ]
  },
  {
    id: "cutoff",
    short: "Bebas Deforestasi",
    dim: "2. Bukti Bebas Deforestasi Pasca-2020 (Pasal 2 & 3)",
    q: "Apakah riwayat kebun kopi anggota sebelum batas 31 Desember 2020 sudah terdokumentasi?",
    module: "M2 · Verifikasi Cut-Off 31 Des 2020 & Bukti Agroforestri",
    steps: [
      "Cocokkan titik GPS kebun dengan arsip tutupan lahan 2020 untuk memastikan tidak ada konversi hutan baru.",
      "Catat keberadaan pohon penaung agroforestri kopi lama agar tidak keliru dibaca citra satelit.",
      "Siapkan surat pernyataan riwayat tanam kolektif yang ditandatangani pengurus koperasi dan perangkat desa."
    ]
  },
  {
    id: "legal",
    short: "Legalitas Lahan",
    dim: "3. Legalitas Alas Hak & Hukum Produsen (Pasal 3)",
    q: "Apakah dokumen alas hak (SHM/SKT/Perhutanan Sosial) dan kepatuhan ketenagakerjaan sudah terdata?",
    module: "M3 · Inventarisasi Alas Hak Rakyat & Kepatuhan Hukum Lokal",
    steps: [
      "Kumpulkan salinan digital alas hak sah anggota (SHM, SKT desa, atau SK Perhutanan Sosial).",
      "Catat daftar tenaga kerja panen guna memastikan kepatuhan upah dan bebas pekerja anak.",
      "Tautkan nomor identitas alas hak dengan kode ID petak kebun pada basis data koperasi."
    ]
  },
  {
    id: "segregasi",
    short: "Segregasi Lot",
    dim: "4. Segregasi Lot Panen di Pengepul (Pasal 10)",
    q: "Apakah biji kopi dari kebun bergeolokasi dipisahkan fisik dari biji kopi yang belum diketahui asalnya?",
    module: "M4 · SOP Segregasi Karung & Kode Batch Anti-Mixing",
    steps: [
      "Sediakan area penyimpanan dan timbangan terpisah bagi lot kopi yang telah memiliki koordinat GPS.",
      "Tempelkan label kode batch pada setiap karung (ID Koperasi - ID Kelompok Tani - Bulan Panen).",
      "Larang pencampuran biji kopi asal tidak terdata sebelum pengiriman ke eksportir."
    ]
  },
  {
    id: "dds",
    short: "Struktur Data DDS",
    dim: "5. Literasi Pernyataan Uji Tuntas / DDS (Pasal 4 & 8)",
    q: "Apakah pengelola memahami paket data wajib (HS 0901, berat bersih, musim panen) untuk TRACES?",
    module: "M5 · Penyusunan Paket Data Uji Tuntas bagi Importir UE",
    steps: [
      "Verifikasi kode HS produk kopi pada dokumen PEB (kelompok HS 0901: green bean, sangrai, atau cascara).",
      "Lampirkan berat bersih (kg), rentang bulan panen, kontak pemasok, dan file GeoJSON tervalidasi.",
      "Simpan nomor referensi DDS yang diterbitkan importir Eropa sebagai bukti ketertelusuran transaksi."
    ]
  },
  {
    id: "arsip",
    short: "Arsip 5 Tahun",
    dim: "6. Tata Kelola Arsip 5 Tahun (Pasal 12)",
    q: "Apakah koperasi memiliki sistem penyimpanan bukti panen, peta, dan faktur secara terarsip selama 5 tahun?",
    module: "M6 · Manajemen Arsip Digital & Cetak 5 Tahun Koperasi",
    steps: [
      "Beri nama folder standar per musim panen (mis. 2026-Q4_KoperasiX_Lot01).",
      "Simpan salinan ganda: satu di penyimpanan awan gratis/PLUT dan satu di map cetak/disk luring koperasi.",
      "Lakukan audit kelengkapan arsip setiap 6 bulan sebelum musim ekspor berikutnya."
    ]
  }
];

const diagState = {};
DIAG_QUESTIONS.forEach(d => { diagState[d.id] = 0; });

function renderDiagnosticForm() {
  const container = document.getElementById("diag-form");
  container.innerHTML = DIAG_QUESTIONS.map(d => `
    <div class="diag-card">
      <div class="diag-dim">${d.dim}</div>
      <div class="diag-question">${d.q}</div>
      <div class="seg-control" role="group" aria-label="${d.dim}">
        <button type="button" class="seg-btn ${diagState[d.id] === 0 ? "active" : ""}" data-id="${d.id}" data-val="0">Belum Ada</button>
        <button type="button" class="seg-btn ${diagState[d.id] === 1 ? "active" : ""}" data-id="${d.id}" data-val="1">Parsial (&lt;50%)</button>
        <button type="button" class="seg-btn ${diagState[d.id] === 2 ? "active" : ""}" data-id="${d.id}" data-val="2">Lengkap</button>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      diagState[btn.dataset.id] = parseInt(btn.dataset.val, 10);
      renderDiagnosticForm();
      renderDiagnosticOutput();
    });
  });
}

function renderDiagnosticOutput() {
  const out = document.getElementById("diag-output");
  const meta = document.getElementById("diag-status-meta");
  let total = 0;
  const gaps = [];

  DIAG_QUESTIONS.forEach(d => {
    const sc = diagState[d.id];
    total += sc;
    if (sc < 2) gaps.push({ ...d, score: sc });
  });

  const pct = Math.round((total / (DIAG_QUESTIONS.length * 2)) * 100);
  meta.textContent = `Indeks ${pct} / 100`;

  let level = "Tahap Dasar: Perlu Pendampingan Intensif";
  let verdictCls = "verdict-abstain";
  if (pct >= 80) {
    level = "Siap Uji Tuntas: Verifikasi Akhir Pra-Ekspor";
    verdictCls = "verdict-ok";
  } else if (pct >= 45) {
    level = "Tahap Menengah: Fokus Penutupan Celah Kritis";
  }

  const barsHtml = DIAG_QUESTIONS.map(d => {
    const p = diagState[d.id] * 50;
    return `
      <div class="bar-row">
        <span class="bar-label">${d.short}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${p}%"></div></div>
        <span class="bar-val">${p}%</span>
      </div>
    `;
  }).join("");

  gaps.sort((a, b) => a.score - b.score);
  const modulesHtml = gaps.length
    ? gaps.map((g, idx) => `
        <div class="micro-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="micro-trigger">
            <span class="micro-title">Rute #${idx + 1}: ${g.module}</span>
            <span class="micro-meta">
              <span class="${g.score === 0 ? "priority-high" : ""}">${g.score === 0 ? "PRIORITAS TINGGI" : "PENGUATAN"}</span>
              <span>5 mnt</span>
            </span>
          </button>
          <div class="micro-body">
            <div><strong>Langkah Inti Modul:</strong></div>
            <ol class="micro-steps">${g.steps.map(s => `<li>${s}</li>`).join("")}</ol>
          </div>
        </div>
      `).join("")
    : `<div class="verdict-banner verdict-ok"><div class="verdict-head"><span>SELURUH 6 DIMENSI LENGKAP</span><span>SIAP VERIFIKASI PPEJP</span></div></div>`;

  out.innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">Indeks Kesiapan</div><div class="summary-val">${pct}/100</div></div>
      <div class="summary-cell"><div class="summary-label">Celah Terdeteksi</div><div class="summary-val">${gaps.length} / 6</div></div>
      <div class="summary-cell"><div class="summary-label">Durasi Modul</div><div class="summary-val">${gaps.length * 5} mnt</div></div>
    </div>
    <div class="verdict-banner ${verdictCls}">
      <div class="verdict-head"><span>${level}</span><span>${pct}%</span></div>
    </div>
    <div class="trace-heading">Profil Skor per Dimensi</div>
    <div class="bar-profile">${barsHtml}</div>
    <div class="trace-heading">Rute Belajar Mikro Adaptif (Klik Modul untuk Membuka Materi)</div>
    <div>${modulesHtml}</div>
  `;

  out.querySelectorAll(".micro-trigger").forEach(tr => {
    tr.addEventListener("click", () => tr.parentElement.classList.toggle("open"));
  });
}

// ==============================================================================
// TAB 3: INLINE MONOCHROME SVG BENCHMARK CHART & INTERACTIVE ECONOMICS SIMULATOR
// ==============================================================================
function renderBenchmarkSvg() {
  const rows = [
    { name: "BM25 Teks EN", r1: 75.0, oos: 75.0, stress: 62.5 },
    { name: "TF-IDF ID Polos", r1: 100.0, oos: 100.0, stress: 62.5 },
    { name: "Ablasi Tanpa Gate", r1: 100.0, oos: 100.0, stress: 75.0 },
    { name: "PANDU-HIJAU Penuh", r1: 100.0, oos: 8.3, stress: 62.5 }
  ];

  const W = 740, H = 220, padL = 42, padR = 16, padT = 26, padB = 46;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const groupW = chartW / rows.length;
  const bw = 26;

  let grid = "";
  [0, 25, 50, 75, 100].forEach(v => {
    const y = padT + chartH - (v / 100) * chartH;
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="2,2" />`;
    grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#6b7280">${v}%</text>`;
  });

  let bars = "";
  rows.forEach((d, i) => {
    const cx = padL + i * groupW + groupW / 2;
    const h1 = (d.r1 / 100) * chartH;
    const h2 = (d.stress / 100) * chartH;
    const h3 = (d.oos / 100) * chartH;

    bars += `<rect x="${cx - bw * 1.5 - 3}" y="${padT + chartH - h1}" width="${bw}" height="${h1}" fill="#1e3a5f" />`;
    bars += `<text x="${cx - bw - 3}" y="${padT + chartH - h1 - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111827">${d.r1.toFixed(0)}%</text>`;

    bars += `<rect x="${cx - bw * 0.5}" y="${padT + chartH - h2}" width="${bw}" height="${h2}" fill="#94a3b8" />`;
    bars += `<text x="${cx}" y="${padT + chartH - h2 - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111827">${String(d.stress).replace(".", ",")}%</text>`;

    bars += `<rect x="${cx + bw * 0.5 + 3}" y="${padT + chartH - h3}" width="${bw}" height="${h3}" fill="#ffffff" stroke="#111827" stroke-width="1.2" />`;
    bars += `<text x="${cx + bw + 3}" y="${padT + chartH - h3 - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="${i === 3 ? "700" : "400"}" fill="#111827">${String(d.oos).replace(".", ",")}%</text>`;

    bars += `<text x="${cx}" y="${H - 22}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="${i === 3 ? "700" : "500"}" fill="#111827">${d.name}</text>`;
  });

  document.getElementById("svg-benchmark-chart").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;display:block;margin:0 auto;" role="img" aria-label="Grafik Perbandingan 4 Sistem Retrieval">
      ${grid}
      <line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="#1f2937" stroke-width="1" />
      ${bars}
      <g transform="translate(${padL}, 10)">
        <rect x="0" y="-7" width="10" height="10" fill="#1e3a5f" />
        <text x="15" y="2" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#374151">Recall@1 Standar (n=36)</text>
        <rect x="175" y="-7" width="10" height="10" fill="#94a3b8" />
        <text x="190" y="2" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#374151">Recall@1 Uji Stres (n=8)</text>
        <rect x="355" y="-7" width="10" height="10" fill="#ffffff" stroke="#111827" stroke-width="1.2" />
        <text x="370" y="2" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#374151">Halusinasi-Proksi OOS (n=12, rendah = lebih baik)</text>
      </g>
    </svg>
  `;
}

function fmtRp(num) {
  const sign = num < 0 ? "-" : "";
  return sign + "Rp" + Math.abs(Math.round(num)).toLocaleString("id-ID");
}

function updateEcon() {
  const nCoops = parseInt(document.getElementById("sl-coops").value, 10);
  const convCost = parseInt(document.getElementById("sl-conv").value, 10);
  const adopt = parseInt(document.getElementById("sl-adopt").value, 10) / 100;
  const opMult = parseFloat(document.getElementById("sl-opex").value);

  document.getElementById("val-coops").textContent = `${nCoops} koperasi`;
  document.getElementById("val-conv").textContent = fmtRp(convCost);
  document.getElementById("val-adopt").textContent = `${Math.round(adopt * 100)}%`;
  document.getElementById("val-opex").textContent = `${opMult.toFixed(2).replace(".", ",")}x`;

  const capex = 44500000 + nCoops * 2400000;
  const opex = (22400000 + nCoops * 4760000) * opMult;
  const r = 0.08;
  const pvc = capex + opex / (1 + r) + opex / ((1 + r) ** 2) + opex / ((1 + r) ** 3);
  const b1 = (nCoops * adopt * 0.70) * convCost;
  const b2 = (nCoops * adopt) * convCost;
  const b3 = (nCoops * adopt) * convCost;
  const pvb = b1 / (1 + r) + b2 / ((1 + r) ** 2) + b3 / ((1 + r) ** 3);
  const npv = pvb - pvc;
  const bcr = pvb / pvc;
  const costY1 = (capex + opex) / (nCoops * 50);

  const bcrPct = Math.min(100, Math.round((bcr / 3.0) * 100));
  const threshPct = Math.round((1.0 / 3.0) * 100);
  const isOk = bcr >= 1.0;

  document.getElementById("econ-output").innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">BCR (3 Tahun)</div><div class="summary-val">${fmtNum(bcr, 2)}</div></div>
      <div class="summary-cell"><div class="summary-label">NPV (3 Tahun)</div><div class="summary-val val-sm">${fmtRp(npv)}</div></div>
      <div class="summary-cell"><div class="summary-label">Biaya/Peserta Thn-1</div><div class="summary-val val-sm">${fmtRp(costY1)}</div></div>
    </div>
    <div class="verdict-banner ${isOk ? "verdict-ok" : "verdict-abstain"}">
      <div class="verdict-head">
        <span>${isOk ? "LAYAK EKONOMIS (BCR >= 1,0)" : "DI BAWAH AMBANG (PICU STOP/GO GATE)"}</span>
        <span>${nCoops * 50} Peserta</span>
      </div>
    </div>
    <div class="meter-block">
      <div class="meter-labels">
        <span>Posisi BCR Proyeksi: <strong>${fmtNum(bcr, 2)}</strong></span>
        <span>Skala 0,00 - 3,00</span>
      </div>
      <div class="meter-track">
        <div class="meter-fill ${isOk ? "" : "is-abstain"}" style="width:${bcrPct}%"></div>
        <div class="meter-tau-line" style="left:${threshPct}%"></div>
      </div>
      <div class="meter-tau-caption">
        <span>0,00</span>
        <span>Ambang Kelayakan (BCR = 1,00)</span>
        <span>3,00</span>
      </div>
    </div>
    <div class="dcf-log">
      <div class="dcf-row"><span>CAPEX Pilot (Tetap Rp44,5 jt + GPS Rp2,4 jt/kop)</span><strong>${fmtRp(capex)}</strong></div>
      <div class="dcf-row"><span>OPEX Tahunan (Tetap Rp22,4 jt + Kader/Cetak)</span><strong>${fmtRp(opex)}</strong></div>
      <div class="dcf-row"><span>Present Value Biaya (3 Tahun, r = 8%)</span><strong>${fmtRp(pvc)}</strong></div>
      <div class="dcf-row"><span>Present Value Manfaat Penghematan (3 Tahun)</span><strong>${fmtRp(pvb)}</strong></div>
      <div class="dcf-row"><span>Status Data</span><strong>Proyeksi Simulasi Awal (Bukan Realisasi)</strong></div>
    </div>
  `;
}

// ==============================================================================
// TAB 4: CORPUS EXPLORER ACCORDION
// ==============================================================================
function renderCorpusAccordion(filterText = "") {
  const wrap = document.getElementById("corpus-accordion");
  const q = filterText.trim().toLowerCase();
  const list = q
    ? CORPUS.filter(c =>
        c.id.toLowerCase().includes(q) ||
        c.article.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.text_id.toLowerCase().includes(q) ||
        c.tags.some(t => t.includes(q))
      )
    : CORPUS;

  if (!list.length) {
    wrap.innerHTML = `<div style="padding:20px 0;color:#6b7280;font-size:13px;">Tidak ditemukan klausul yang cocok dengan kata kunci "${filterText}".</div>`;
    return;
  }

  wrap.innerHTML = list.map((c, idx) => `
    <div class="acc-item ${idx === 0 && !q ? "open" : ""}">
      <button type="button" class="acc-trigger">
        <span class="acc-id">${c.id}</span>
        <span class="acc-title">${c.title}</span>
        <span class="acc-toggle">${idx === 0 && !q ? "-" : "+"}</span>
      </button>
      <div class="acc-body">
        <div class="acc-article-ref">${c.article}</div>
        <p>${c.text_id}</p>
        <div class="acc-en">"${c.text_en}"</div>
        <p style="font-size:12.5px;color:#1e3a5f;"><strong>Tindakan Koperasi:</strong> ${c.action_tip}</p>
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll(".acc-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.toggle("open");
      btn.querySelector(".acc-toggle").textContent = isOpen ? "-" : "+";
    });
  });
}

// ==============================================================================
// INITIALIZATION & EVENT WIRING
// ==============================================================================
document.querySelectorAll(".nav-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".nav-tab").forEach(t => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
  });
});

const queryInput = document.getElementById("query-input");
document.getElementById("btn-search").addEventListener("click", () => renderRag(queryInput.value));
document.getElementById("btn-clear").addEventListener("click", () => {
  queryInput.value = "";
  document.getElementById("rag-latency-pill").textContent = "Siap menerima kueri";
  document.getElementById("rag-output").innerHTML = `
    <div class="empty-state">
      <div class="empty-title">Belum ada kueri yang dianalisis</div>
      <p>Pilih salah satu skenario uji di panel kiri atau ketik pertanyaan Anda sendiri untuk menjalankan Hybrid-RAG.</p>
    </div>`;
});

queryInput.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    renderRag(queryInput.value);
  }
});

document.querySelectorAll(".preset-item").forEach(btn => {
  btn.addEventListener("click", () => {
    queryInput.value = btn.dataset.q;
    renderRag(btn.dataset.q);
  });
});

// Diagnostic presets
function applyDiagPreset(vals) {
  DIAG_QUESTIONS.forEach((d, i) => { diagState[d.id] = vals[i]; });
  renderDiagnosticForm();
  renderDiagnosticOutput();
}
document.getElementById("preset-coop-new").addEventListener("click", () => applyDiagPreset([0, 1, 0, 0, 0, 0]));
document.getElementById("preset-coop-mid").addEventListener("click", () => applyDiagPreset([1, 2, 1, 1, 0, 1]));
document.getElementById("preset-coop-ready").addEventListener("click", () => applyDiagPreset([2, 2, 2, 2, 2, 2]));

// Economics presets
function applyEconPreset(coops, conv, adopt, opex) {
  document.getElementById("sl-coops").value = coops;
  document.getElementById("sl-conv").value = conv;
  document.getElementById("sl-adopt").value = adopt;
  document.getElementById("sl-opex").value = opex;
  updateEcon();
}
document.getElementById("sc-pesimis").addEventListener("click", () => applyEconPreset(10, 14000000, 50, 1.25));
document.getElementById("sc-moderat").addEventListener("click", () => applyEconPreset(10, 22000000, 75, 1.00));
document.getElementById("sc-optimis").addEventListener("click", () => applyEconPreset(10, 32000000, 90, 0.95));

["sl-coops", "sl-conv", "sl-adopt", "sl-opex"].forEach(id => {
  document.getElementById(id).addEventListener("input", updateEcon);
});

document.getElementById("corpus-filter").addEventListener("input", (e) => {
  renderCorpusAccordion(e.target.value);
});

// Boot defaults (pre-populate realistic initial state so the workbench feels alive immediately)
renderDiagnosticForm();
applyDiagPreset([1, 2, 1, 0, 0, 1]);
renderBenchmarkSvg();
updateEcon();
renderCorpusAccordion();
queryInput.value = "Kebun kopi saya cuma 1,5 hektare di Lampung, apakah wajib bikin peta poligon keliling atau cukup satu titik GPS saja?";
renderRag(queryInput.value);

// ==============================================================================
// SUPPLIER PARETO SVG CHART, FARM-TO-CUP QR PASSPORT & B2B2G REVENUE SIMULATOR
// ==============================================================================
function renderSupplierSvg() {
  const target = document.getElementById("svg-supplier-chart");
  if (!target) return;
  const provs = [
    { n: "Sumsel", v: 216.51, c: 26.81 },
    { n: "Lampung", v: 121.78, c: 41.89 },
    { n: "Sumut", v: 90.61, c: 53.11 },
    { n: "Aceh", v: 74.14, c: 62.29 },
    { n: "Bengkulu", v: 58.63, c: 69.55 },
    { n: "Jatim", v: 49.18, c: 75.64 }
  ];
  const W = 740, H = 215, padL = 46, padR = 46, padT = 24, padB = 38;
  const cw = W - padL - padR, ch = H - padT - padB;
  const step = cw / provs.length, bw = 42;

  let grid = "";
  [0, 50, 100, 150, 200, 250].forEach(v => {
    const y = padT + ch - (v / 250) * ch;
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="2,2" />`;
    grid += `<text x="${padL - 8}" y="${y + 3}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#6b7280">${v}</text>`;
  });

  let bars = "";
  const pts = [];
  provs.forEach((p, i) => {
    const cx = padL + i * step + step / 2;
    const h = (p.v / 250) * ch;
    bars += `<rect x="${cx - bw / 2}" y="${padT + ch - h}" width="${bw}" height="${h}" fill="#d1d5db" stroke="#1f2937" stroke-width="1" />`;
    bars += `<text x="${cx}" y="${padT + ch - h - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#111827">${String(p.v).replace(".", ",")}</text>`;
    bars += `<text x="${cx}" y="${H - 16}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#111827">${p.n}</text>`;
    const py = padT + ch - (p.c / 100) * ch;
    pts.push([cx, py, p.c]);
  });

  const poly = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const dots = pts.map(([x, y, c], idx) => `
    <rect x="${x - 3.5}" y="${y - 3.5}" width="7" height="7" fill="#1e3a5f" />
    ${idx === pts.length - 1 ? `<text x="${x}" y="${y - 9}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#1e3a5f">${String(c).replace(".", ",")}%</text>` : ""}
  `).join("");

  target.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;display:block;margin:0 auto;" role="img" aria-label="Pareto 6 Provinsi Pemasok Kopi BPS">
      ${grid}
      <line x1="${padL}" y1="${padT + ch}" x2="${W - padR}" y2="${padT + ch}" stroke="#1f2937" stroke-width="1" />
      ${bars}
      <polyline points="${poly}" fill="none" stroke="#1e3a5f" stroke-width="1.8" />
      ${dots}
      <text x="${padL}" y="12" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#374151">Batang: Produksi (ribu ton) · Garis: Pangsa Kumulatif Nasional (%) | Sumber: BPS (2025)</text>
    </svg>
  `;
}

const COFFEE_ORIGINS = {
  gayo: {
    name: "Arabika Gayo Highland",
    region: "Aceh Tengah, Aceh (9,18% pasokan nasional)",
    coop: "Koperasi Petani Kopi Gayo Lestari (Simulasi Pilot)",
    coord: "4.621840 N, 96.842110 E (WGS 84 · Teragregasi)",
    cutoff: "LOLOS · Kebun agroforestri sejak 2014 (< 31 Des 2020)",
    elevation: "1.350 - 1.550 mdpl · Pohon penaung lamtoro & alpukat",
    cupping: "Herbal segar, cokelat hitam, keasaman jeruk bersih, body medium-tinggi (SCA target >= 84).",
    dds: "DDS-SIM-ID-2026-GY01",
    lot: "18,4 ton green bean · HS 0901.11",
    seed: 101
  },
  semendo: {
    name: "Fine Robusta Semendo",
    region: "Muara Enim, Sumatera Selatan (26,81% pasokan nasional)",
    coop: "Koperasi Kopi Rakyat Bukit Barisan (Simulasi Pilot)",
    coord: "-4.184220 S, 103.612940 E (WGS 84 · Teragregasi)",
    cutoff: "LOLOS · Perkebunan rakyat eksisting sejak 2011 (< 31 Des 2020)",
    elevation: "1.100 - 1.300 mdpl · Agroforestri kopi petik merah",
    cupping: "Karamel, kacang panggang, manis gula aren, aftertaste kakao bersih untuk espresso specialty.",
    dds: "DDS-SIM-ID-2026-SM04",
    lot: "24,0 ton green bean · HS 0901.11",
    seed: 207
  },
  tanggamus: {
    name: "Fine Robusta Tanggamus",
    region: "Tanggamus, Lampung (15,08% pasokan nasional)",
    coop: "Koperasi Tani Mulya Ulubelu (Simulasi Pilot)",
    coord: "-5.324910 S, 104.581020 E (WGS 84 · Teragregasi)",
    cutoff: "LOLOS · Kebun rakyat terverifikasi sejak 2015 (< 31 Des 2020)",
    elevation: "850 - 1.050 mdpl · Tumpangsari lada & dadap penaung",
    cupping: "Dark chocolate, rempah hangat, rendah astringensi, cocok untuk blend espresso Eropa.",
    dds: "DDS-SIM-ID-2026-TG09",
    lot: "21,5 ton green bean · HS 0901.11",
    seed: 313
  },
  lintong: {
    name: "Arabika Lintong Nihuta",
    region: "Humbang Hasundutan, Sumatera Utara (11,22% pasokan nasional)",
    coop: "Koperasi Kopi Toba Hijau (Simulasi Pilot)",
    coord: "2.275410 N, 98.854320 E (WGS 84 · Teragregasi)",
    cutoff: "LOLOS · Kebun rakyat turun-temurun sejak 2009 (< 31 Des 2020)",
    elevation: "1.300 - 1.450 mdpl · Giling basah & agroforestri dataran tinggi",
    cupping: "Rempah cedar, manis buah tropis, body tebal khas Sumatra untuk pour-over & filter.",
    dds: "DDS-SIM-ID-2026-LT02",
    lot: "16,2 ton green bean · HS 0901.11",
    seed: 419
  }
};

function makeDeterministicQrSvg(seed, label) {
  const n = 15;
  const cell = 5;
  let rects = "";
  const isFinder = (r, c) =>
    (r < 5 && c < 5) || (r < 5 && c >= n - 5) || (r >= n - 5 && c < 5);

  let s = seed;
  const rand = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      let on = false;
      if (isFinder(r, c)) {
        const lr = r >= n - 5 ? r - (n - 5) : r;
        const lc = c >= n - 5 ? c - (n - 5) : c;
        on = (lr === 0 || lr === 4 || lc === 0 || lc === 4) || (lr === 2 && lc === 2);
      } else {
        on = rand() > 0.48;
      }
      if (on) rects += `<rect x="${c * cell}" y="${r * cell}" width="${cell}" height="${cell}" fill="#111827" />`;
    }
  }
  return `
    <div class="qr-frame">
      <svg viewBox="0 0 ${n * cell} ${n * cell}" width="78" height="78" role="img" aria-label="Simulasi Kode QR ${label}">${rects}</svg>
      <div class="qr-caption">${label}</div>
    </div>
  `;
}

function renderPassport(key) {
  const wrap = document.getElementById("passport-preview");
  if (!wrap) return;
  const o = COFFEE_ORIGINS[key];
  wrap.innerHTML = `
    <div class="passport-sheet">
      <div class="passport-top">
        <div>
          <div class="mono-tag">FARM-TO-CUP GREEN PASSPORT (SIMULASI)</div>
          <div class="passport-origin">${o.name}</div>
          <div class="passport-sub">${o.region}</div>
        </div>
        ${makeDeterministicQrSvg(o.seed, o.dds)}
      </div>
      <div class="passport-meta">
        <div><div class="pm-k">Status EUDR Cut-Off</div><div class="pm-v" style="color:#166534;">${o.cutoff}</div></div>
        <div><div class="pm-k">Geolokasi Kebun (Pasal 9)</div><div class="pm-v mono" style="font-size:11.5px;">${o.coord}</div></div>
        <div><div class="pm-k">Koperasi Pemasok</div><div class="pm-v">${o.coop}</div></div>
        <div><div class="pm-k">Volume Lot &amp; Kode HS</div><div class="pm-v mono" style="font-size:11.5px;">${o.lot}</div></div>
      </div>
      <div class="passport-cup">
        <div><strong>Ekosistem Agroforestri:</strong> ${o.elevation}</div>
        <div style="margin-top:6px;"><strong>Catatan bagi Penikmat Kopi (Cupping Profile):</strong> ${o.cupping}</div>
        <div style="margin-top:8px;font-size:11.5px;color:#6b7280;">
          Transparansi paspor QR membantu penikmat kopi memverifikasi kopi bebas deforestasi sekaligus mendukung
          kesediaan membayar premi keberlanjutan (Rifai et al., 2026; Collart et al., 2025).
        </div>
      </div>
    </div>
  `;
}

function updateRevenueSim() {
  const out = document.getElementById("rev-output");
  if (!out) return;
  const b2b = parseInt(document.getElementById("sl-b2b").value, 10);
  const b2g = parseInt(document.getElementById("sl-b2g").value, 10);
  const qr = parseInt(document.getElementById("sl-qr").value, 10);
  const prem = parseInt(document.getElementById("sl-prem").value, 10);

  document.getElementById("val-b2b").textContent = `${b2b} mitra`;
  document.getElementById("val-b2g").textContent = `${b2g} kontrak`;
  document.getElementById("val-qr").textContent = `${qr.toLocaleString("id-ID")} kemasan`;
  document.getElementById("val-prem").textContent = `${fmtRp(prem)}/kg`;

  const revB2b = b2b * 2500000 * 12;
  const revB2g = b2g * 75000000;
  const revQr = qr * 2000;
  const totalArr = revB2b + revB2g + revQr;

  // Linked cooperative count scales with B2B/B2G coverage (min 10 coops, 15 tons/coop/yr)
  const estCoops = Math.max(10, Math.round(b2b * 2.5));
  const estOpex = 70000000 + Math.max(0, estCoops - 10) * 5666667;
  const marginPct = ((totalArr - estOpex) / Math.max(totalArr, 1)) * 100;
  const coopPremiumTotal = estCoops * 15000 * prem;

  out.innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">ARR Platform B2B2G</div><div class="summary-val val-sm">${fmtRp(totalArr)}</div></div>
      <div class="summary-cell"><div class="summary-label">Margin Operasional</div><div class="summary-val val-sm">${marginPct.toFixed(1).replace(".", ",")}%</div></div>
      <div class="summary-cell"><div class="summary-label">Premi ${estCoops} Koperasi</div><div class="summary-val val-sm">${fmtRp(coopPremiumTotal)}</div></div>
    </div>
    <div class="dcf-log">
      <div class="dcf-row"><span>1. Langganan B2B Eksportir/Roastery (${b2b} x Rp2,5 jt x 12 bln)</span><strong>${fmtRp(revB2b)}</strong></div>
      <div class="dcf-row"><span>2. Lisensi B2G PPEJP/PLUT &amp; CSR (${b2g} x Rp75 jt/thn)</span><strong>${fmtRp(revB2g)}</strong></div>
      <div class="dcf-row"><span>3. Verifikasi Paspor QR Penikmat Kopi (${qr.toLocaleString("id-ID")} x Rp2.000)</span><strong>${fmtRp(revQr)}</strong></div>
      <div class="dcf-row"><span>Estimasi OPEX Platform (${estCoops} koperasi binaan, petani GRATIS)</span><strong>${fmtRp(estOpex)}</strong></div>
      <div class="dcf-row"><span>Potensi Tambahan Revenue Koperasi (${(estCoops * 15).toLocaleString("id-ID")} ton x ${fmtRp(prem)}/kg)</span><strong>${fmtRp(coopPremiumTotal)}</strong></div>
    </div>
  `;
}

// Wire new interactive controls
const originSel = document.getElementById("origin-selector");
if (originSel) {
  originSel.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      originSel.querySelectorAll("button").forEach(b => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-ghost");
      });
      btn.classList.remove("btn-ghost");
      btn.classList.add("btn-primary");
      renderPassport(btn.dataset.origin);
    });
  });
  renderPassport("gayo");
}

function setRevPreset(b2b, b2g, qr, prem, activeId) {
  document.getElementById("sl-b2b").value = b2b;
  document.getElementById("sl-b2g").value = b2g;
  document.getElementById("sl-qr").value = qr;
  document.getElementById("sl-prem").value = prem;
  ["rev-y1", "rev-y2", "rev-y3"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle("btn-primary", id === activeId);
    el.classList.toggle("btn-ghost", id !== activeId);
  });
  updateRevenueSim();
}

const r1Btn = document.getElementById("rev-y1");
if (r1Btn) {
  r1Btn.addEventListener("click", () => setRevPreset(5, 1, 30000, 5000, "rev-y1"));
  document.getElementById("rev-y2").addEventListener("click", () => setRevPreset(18, 3, 60000, 5000, "rev-y2"));
  document.getElementById("rev-y3").addEventListener("click", () => setRevPreset(40, 6, 150000, 5000, "rev-y3"));
  ["sl-b2b", "sl-b2g", "sl-qr", "sl-prem"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateRevenueSim);
  });
  updateRevenueSim();
}

renderSupplierSvg();

// ==============================================================================
// TAB 1: GLOBAL COFFEE TRADE RADAR, WORLD DISTRIBUTION MAP & AI QUALITY-MATCH
// Data Anchors: USDA FAS (2025/26-2026/27), Eurostat/ECF (2025), ICO (2025-2026)
// ==============================================================================
const GLOBAL_MARKETS = {
  eu: {
    name: "Uni Eropa (EU-27)",
    meta: "Eurostat 2025 & USDA FAS 2025/26",
    consumption_mbags: 42.0,
    imports_mbags: 46.0,
    import_value: "EUR 18,7 miliar (2,9 jt ton)",
    est_stock_mbags: 11.4,
    cif_range: "$3,60 - $7,80 / kg",
    indo_share: "1,6% - 1,7% (~45,7 ribu ton)",
    dominant_need: "Campuran Robusta bersih (espresso/industri) & Arabika Specialty bebas deforestasi EUDR",
    req_species: ["Robusta", "Arabica"],
    req_moisture_max: 12.5,
    req_defect_max: 25,
    req_cup_min: 80,
    req_reg: "EUDR Wajib (30 Des 2026 / 30 Jun 2027) + GeoJSON",
    target_price_max: 7.80,
    mapX: 430, mapY: 96,
    top5: [
      { country: "Brasil", share: "34%", vol: "1.005 rb ton", species: "Arabika & Robusta", price: "$5,90-$7,20/kg", quality: "Grade 2 NY, pasokan masif, konsisten" },
      { country: "Vietnam", share: "20%", vol: "587 rb ton", species: "Robusta", price: "$3,20-$3,95/kg", quality: "Grade 1-2 (<2% black/broken), rawan cuaca" },
      { country: "Uganda", share: "9%", vol: "262 rb ton", species: "Robusta", price: "$3,30-$4,00/kg", quality: "Screen 15-18, ekspansi cepat ke Eropa" },
      { country: "Kolombia", share: "6%", vol: "163 rb ton", species: "Arabika Washed", price: "$7,30-$8,40/kg", quality: "Excelso / Supremo, skor SCA 83-86" },
      { country: "Honduras", share: "5%", vol: "137 rb ton", species: "Arabika SHG", price: "$6,80-$7,90/kg", quality: "High-grown washed, banyak sertifikasi" }
    ],
    opportunity: "Pangsa RI di UE baru ~1,7% padahal 87,9% lahan kopi RI bebas deforestasi. Naik 1% pangsa UE saja setara ~EUR 187 juta (>Rp3 triliun)."
  },
  us: {
    name: "Amerika Serikat",
    meta: "USDA FAS 2025/26 & ICO",
    consumption_mbags: 25.0,
    imports_mbags: 24.5,
    import_value: "~US$ 8,9 miliar",
    est_stock_mbags: 5.8,
    cif_range: "$4,10 - $8,60 / kg",
    indo_share: "~4,1% (Tujuan #1 kopi RI 2024)",
    dominant_need: "Arabika Specialty Single-Origin (SCA >= 83) & basis Cold Brew / RTD",
    req_species: ["Arabica"],
    req_moisture_max: 12.0,
    req_defect_max: 15,
    req_cup_min: 83,
    req_reg: "FDA FSMA & Traceability Specialty Buyer",
    target_price_max: 8.60,
    mapX: 175, mapY: 118,
    top5: [
      { country: "Brasil", share: "30%", vol: "440 rb ton", species: "Arabika Natural", price: "$5,95-$7,30/kg", quality: "Low-acid base untuk komersial & espresso" },
      { country: "Kolombia", share: "19%", vol: "280 rb ton", species: "Arabika Washed", price: "$7,35-$8,50/kg", quality: "Clean cup konsisten, branding kuat" },
      { country: "Vietnam", share: "10%", vol: "145 rb ton", species: "Robusta", price: "$3,25-$4,00/kg", quality: "Bahan kopi instan & RTD ekonomis" },
      { country: "Honduras", share: "8%", vol: "118 rb ton", species: "Arabika SHG", price: "$6,80-$7,80/kg", quality: "Sertifikasi organik & Fairtrade luas" },
      { country: "Guatemala", share: "7%", vol: "102 rb ton", species: "Arabika SHB", price: "$7,20-$8,40/kg", quality: "Specialty body & keasaman seimbang" }
    ],
    opportunity: "AS adalah pasar #1 ekspor kopi RI (18,8% ekspor RI 2024). Permintaan Arabika Gayo/Lintong/Toraja bertanda bebas deforestasi terus tumbuh di roastery independen."
  },
  jp: {
    name: "Jepang",
    meta: "USDA FAS 2025/26 & All Japan Coffee Assoc.",
    consumption_mbags: 6.6,
    imports_mbags: 6.8,
    import_value: "~US$ 2,2 miliar",
    est_stock_mbags: 2.3,
    cif_range: "$4,00 - $8,80 / kg",
    indo_share: "~7,5% (Pemasok Top-4 di Jepang)",
    dominant_need: "Arabika Specialty Clean-Cup (Mandheling/Toraja/Gayo) & Robusta super-bersih untuk kopi kaleng RTD",
    req_species: ["Arabica", "Robusta"],
    req_moisture_max: 12.0,
    req_defect_max: 11,
    req_cup_min: 83,
    req_reg: "Batas MRL Residu Pestisida Ketat & Zero-Defect Sortasi",
    target_price_max: 8.80,
    mapX: 676, mapY: 122,
    top5: [
      { country: "Brasil", share: "31%", vol: "126 rb ton", species: "Arabika Natural", price: "$6,00-$7,40/kg", quality: "Konsistensi rasa tinggi untuk blend" },
      { country: "Vietnam", share: "25%", vol: "102 rb ton", species: "Robusta", price: "$3,30-$4,05/kg", quality: "Grade 1 bersih untuk kopi kaleng RTD" },
      { country: "Kolombia", share: "13%", vol: "53 rb ton", species: "Arabika Washed", price: "$7,40-$8,60/kg", quality: "Standar Emerald Mountain & Excelso" },
      { country: "Indonesia", share: "7,5%", vol: "31 rb ton", species: "Arabika & Robusta", price: "$4,20-$8,20/kg", quality: "Mandheling/Toraja diminati; ketat cek MRL" },
      { country: "Ethiopia", share: "5%", vol: "20 rb ton", species: "Arabika Floral", price: "$7,50-$8,90/kg", quality: "Segmen specialty pour-over premium" }
    ],
    opportunity: "Jepang sangat menghargai cerita asal kebun & ketertelusuran QR. Mengunci sortasi Grade 1 (<11 cacat) dan kepatuhan MRL membuka premi harga tertinggi di Asia."
  },
  cn: {
    name: "Tiongkok",
    meta: "USDA FAS 2025/26 (Pasar Tumbuh Tercepat)",
    consumption_mbags: 6.4,
    imports_mbags: 5.5,
    import_value: "~US$ 1,5 miliar (tumbuh 2 digit)",
    est_stock_mbags: 1.4,
    cif_range: "$3,40 - $7,50 / kg",
    indo_share: "~5,0% (Peluang substitusi besar)",
    dominant_need: "Pasokan massal espresso blend (jaringan kedai kopi modern) + single-origin Asia Tenggara",
    req_species: ["Robusta", "Arabica"],
    req_moisture_max: 12.5,
    req_defect_max: 25,
    req_cup_min: 80,
    req_reg: "Registrasi Fasilitas Ekspor GACC (Decree 248)",
    target_price_max: 7.50,
    mapX: 608, mapY: 132,
    top5: [
      { country: "Brasil", share: "38%", vol: "125 rb ton", species: "Arabika & Robusta", price: "$5,80-$7,00/kg", quality: "Kontrak volume raksasa dengan jaringan kedai" },
      { country: "Kolombia", share: "14%", vol: "46 rb ton", species: "Arabika Washed", price: "$7,20-$8,10/kg", quality: "Segmen kafe tier-1 Shanghai & Beijing" },
      { country: "Vietnam", share: "13%", vol: "43 rb ton", species: "Robusta", price: "$3,15-$3,90/kg", quality: "Basis kopi susu & instan cepat saji" },
      { country: "Ethiopia", share: "10%", vol: "33 rb ton", species: "Arabika Specialty", price: "$7,10-$8,40/kg", quality: "Tren specialty & cold brew anak muda" },
      { country: "Indonesia / MY", share: "6%", vol: "20 rb ton", species: "Robusta & Arabika", price: "$3,50-$7,20/kg", quality: "Keunggulan jarak logistik dekat (ASEAN-China)" }
    ],
    opportunity: "Keunggulan jarak pelayaran Indonesia-Tiongkok lebih singkat dan murah dibanding Brasil/Kolombia, sangat kompetitif untuk Fine Robusta & Arabika Gayo."
  },
  eg: {
    name: "Mesir & Kawasan MENA",
    meta: "BPS 2025 & USDA FAS",
    consumption_mbags: 3.8,
    imports_mbags: 3.9,
    import_value: "~US$ 920 juta",
    est_stock_mbags: 0.9,
    cif_range: "$3,10 - $4,40 / kg",
    indo_share: "Pemasok Dominan (~40%+ pasar Mesir)",
    dominant_need: "Robusta body tebal, aroma kuat, kadar air stabil untuk kopi tradisional Turki/Arab",
    req_species: ["Robusta"],
    req_moisture_max: 12.5,
    req_defect_max: 45,
    req_cup_min: 76,
    req_reg: "Sertifikat Fitosanitari & Standar Kadar Air/Cacat SNI",
    target_price_max: 4.40,
    mapX: 465, mapY: 155,
    top5: [
      { country: "Indonesia", share: "42%", vol: "48 rb ton", species: "Robusta (Lampung/Sumsel)", price: "$3,20-$3,85/kg", quality: "Profil rasa disukai pasar tradisional Mesir" },
      { country: "Vietnam", share: "24%", vol: "27 rb ton", species: "Robusta", price: "$3,15-$3,80/kg", quality: "Pesaing harga langsung pada Grade 2" },
      { country: "Brasil", share: "12%", vol: "14 rb ton", species: "Conilon / Natural", price: "$4,10-$5,20/kg", quality: "Campuran untuk segmen kafe modern Kairo" },
      { country: "India", share: "9%", vol: "10 rb ton", species: "Robusta Cherry", price: "$3,40-$4,10/kg", quality: "Alternatif musiman saat panen RI turun" },
      { country: "Uganda", share: "6%", vol: "7 rb ton", species: "Robusta", price: "$3,25-$3,95/kg", quality: "Akses cepat melalui koridor Afrika Timur" }
    ],
    opportunity: "Indonesia sudah memimpin di Mesir, namun perlu menjaga sortasi Grade 2-3 dan ketahanan pasokan agar tidak tergerus Robusta Vietnam dan Uganda."
  }
};

const INDO_PRODUCTS = {
  gayo_spec: {
    name: "Arabika Gayo Specialty (Aceh)",
    species: "Arabica",
    grade: "Grade 1 (SNI / SCA)",
    moisture: 11.8,
    defects: 6,
    cup_score: 85.0,
    fob_usd: 6.90,
    eudr_ready: true,
    note: "Agroforestri dataran tinggi (>1.350 mdpl), 87,9% zona kopi RI bebas deforestasi."
  },
  semendo_fine: {
    name: "Fine Robusta Semendo (Sumsel)",
    species: "Robusta",
    grade: "Grade 1-2 (Petik Merah)",
    moisture: 12.1,
    defects: 14,
    cup_score: 82.0,
    fob_usd: 3.75,
    eudr_ready: true,
    note: "Body tebal, crema tinggi, kompetitif langsung melawan Robusta Vietnam di UE & Tiongkok."
  },
  lintong_spec: {
    name: "Arabika Lintong / Mandheling (Sumut)",
    species: "Arabica",
    grade: "Grade 1 (Double Pick)",
    moisture: 11.9,
    defects: 8,
    cup_score: 84.5,
    fob_usd: 7.15,
    eudr_ready: true,
    note: "Sangat dikenal di pasar Jepang & AS; produktivitas Sumut tertinggi di Indonesia (914,7 kg/ha)."
  },
  rakyat_g4: {
    name: "Robusta Rakyat Asalan (Grade 4)",
    species: "Robusta",
    grade: "Grade 4 (Belum Sortasi)",
    moisture: 14.2,
    defects: 68,
    cup_score: 73.5,
    fob_usd: 2.95,
    eudr_ready: false,
    note: "Kondisi tipikal petani sebelum pendampingan: kadar air >13%, cacat tinggi, tanpa peta GPS."
  }
};

let activeMarketKey = "eu";
let activeIndoProdKey = "semendo_fine";

function renderWorldDistributionMap() {
  const wrap = document.getElementById("world-map-wrap");
  if (!wrap) return;
  const m = GLOBAL_MARKETS[activeMarketKey];
  const idX = 626, idY = 228;

  // Stylized clean cartographic continent silhouettes (light monochrome #eef0f3)
  const continents = `
    <path d="M55,65 L145,52 L225,68 L238,118 L195,152 L145,158 L112,126 L75,112 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M195,168 L242,175 L268,220 L246,292 L212,302 L196,245 L182,202 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M368,62 L462,56 L485,105 L446,126 L384,122 L365,92 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M376,136 L468,138 L502,194 L478,274 L432,282 L396,216 L368,176 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M482,66 L645,62 L695,118 L660,175 L590,192 L525,180 L488,132 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
    <path d="M590,218 L658,224 L676,238 L610,236 Z" fill="#1e3a5f" fill-opacity="0.18" stroke="#1e3a5f" stroke-width="1"/>
    <path d="M622,256 L706,254 L718,302 L646,306 L618,284 Z" fill="#eef0f3" stroke="#d1d5db" stroke-width="0.9"/>
  `;

  // Competitor hub markers
  const comps = [
    { label: "Brasil", x: 244, y: 235 },
    { label: "Kolombia", x: 204, y: 185 },
    { label: "Vietnam", x: 604, y: 182 },
    { label: "Uganda", x: 468, y: 214 }
  ];

  // Curved arc from Indonesia to selected market
  const midX = (idX + m.mapX) / 2;
  const midY = Math.min(idY, m.mapY) - 42;
  const activeArc = `<path d="M${idX},${idY} Q${midX},${midY} ${m.mapX},${m.mapY}" fill="none" stroke="#1e3a5f" stroke-width="2.2" stroke-dasharray="5,3" />`;

  // Secondary faded arcs to other markets
  let otherArcs = "";
  Object.entries(GLOBAL_MARKETS).forEach(([k, mk]) => {
    if (k === activeMarketKey) return;
    const mx = (idX + mk.mapX) / 2;
    const my = Math.min(idY, mk.mapY) - 26;
    otherArcs += `<path d="M${idX},${idY} Q${mx},${my} ${mk.mapX},${mk.mapY}" fill="none" stroke="#cbd5e1" stroke-width="1" />`;
  });

  // Market clickable nodes
  let marketNodes = "";
  Object.entries(GLOBAL_MARKETS).forEach(([k, mk]) => {
    const isSel = k === activeMarketKey;
    marketNodes += `
      <g class="map-node" data-map-market="${k}">
        <circle cx="${mk.mapX}" cy="${mk.mapY}" r="${isSel ? 7 : 5}" fill="${isSel ? "#111827" : "#ffffff"}" stroke="#1e3a5f" stroke-width="${isSel ? 2.5 : 1.5}" />
        <text x="${mk.mapX}" y="${mk.mapY - 11}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="${isSel ? 11 : 9.8}" font-weight="${isSel ? 700 : 500}" fill="${isSel ? "#111827" : "#4b5563"}">${mk.name.split(" (")[0]}</text>
      </g>
    `;
  });

  const compNodes = comps.map(c => `
    <g>
      <circle cx="${c.x}" cy="${c.y}" r="3.8" fill="#ffffff" stroke="#6b7280" stroke-width="1.3" />
      <text x="${c.x}" y="${c.y + 13}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#6b7280">${c.label}</text>
    </g>
  `).join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 760 330" width="100%" style="display:block;background:#fbfcfd;border:1px solid #e5e7eb;" role="img" aria-label="Peta Distribusi Kopi Dunia">
      ${continents}
      ${otherArcs}
      ${activeArc}
      ${compNodes}
      ${marketNodes}
      <g>
        <circle cx="${idX}" cy="${idY}" r="7.5" fill="#1e3a5f" stroke="#ffffff" stroke-width="2" />
        <text x="${idX + 4}" y="${idY + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#1e3a5f">INDONESIA (RI)</text>
      </g>
      <text x="14" y="318" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#6b7280">Fokus Jalur: Indonesia -&gt; ${m.name} | Konsumsi: ${String(m.consumption_mbags).replace(".", ",")} jt karung/thn | Pangsa RI: ${m.indo_share}</text>
    </svg>
  `;

  wrap.querySelectorAll("[data-map-market]").forEach(el => {
    el.addEventListener("click", () => selectGlobalMarket(el.dataset.mapMarket));
  });
}

function renderGlobalTrendSvg() {
  const wrap = document.getElementById("global-trend-svg");
  if (!wrap) return;
  // Global coffee consumption trend (million 60-kg bags, USDA FAS)
  const pts = [
    { y: "21/22", v: 169.5 },
    { y: "22/23", v: 170.8 },
    { y: "23/24", v: 171.6 },
    { y: "24/25", v: 172.8 },
    { y: "25/26", v: 173.9 },
    { y: "26/27*", v: 179.7 }
  ];
  const W = 440, H = 148, pL = 38, pR = 16, pT = 22, pB = 28;
  const cw = W - pL - pR, ch = H - pT - pB;
  const minV = 166, maxV = 183;

  let grid = "";
  [168, 172, 176, 180].forEach(v => {
    const y = pT + ch - ((v - minV) / (maxV - minV)) * ch;
    grid += `<line x1="${pL}" y1="${y}" x2="${W - pR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="2,2" />`;
    grid += `<text x="${pL - 6}" y="${y + 3}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9" fill="#6b7280">${v}</text>`;
  });

  const coords = pts.map((d, i) => {
    const x = pL + (i / (pts.length - 1)) * cw;
    const y = pT + ch - ((d.v - minV) / (maxV - minV)) * ch;
    return { ...d, x, y };
  });
  const poly = coords.map(c => `${c.x},${c.y}`).join(" ");
  const dots = coords.map(c => `
    <rect x="${c.x - 3}" y="${c.y - 3}" width="6" height="6" fill="#1e3a5f" />
    <text x="${c.x}" y="${c.y - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#111827">${String(c.v).replace(".", ",")}</text>
    <text x="${c.x}" y="${H - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#6b7280">${c.y}</text>
  `).join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;" role="img" aria-label="Tren Konsumsi Kopi Dunia USDA FAS">
      ${grid}
      <line x1="${pL}" y1="${pT + ch}" x2="${W - pR}" y2="${pT + ch}" stroke="#1f2937" stroke-width="1" />
      <polyline points="${poly}" fill="none" stroke="#1e3a5f" stroke-width="1.8" />
      ${dots}
      <text x="${pL}" y="11" font-family="IBM Plex Sans, sans-serif" font-size="9.8" fill="#374151">Konsumsi Kopi Global (juta karung 60 kg) · *Proyeksi USDA FAS (Stok Akhir 26,3 jt)</text>
    </svg>
  `;
}

function renderTop5MarketPanel() {
  const m = GLOBAL_MARKETS[activeMarketKey];
  document.getElementById("top5-pane-title").textContent = `Top-5 Pemasok, Stok & Harga: ${m.name}`;
  document.getElementById("top5-pane-meta").textContent = m.meta;

  const rowsHtml = m.top5.map((s, idx) => `
    <tr>
      <td class="mono">#${idx + 1}</td>
      <td><strong>${s.country}</strong><br/><span style="font-size:11px;color:#6b7280;">${s.species}</span></td>
      <td class="num"><strong>${s.share}</strong><br/><span style="font-size:10.5px;color:#6b7280;">${s.vol}</span></td>
      <td class="num">${s.price}</td>
      <td style="font-size:11.5px;">${s.quality}</td>
    </tr>
  `).join("");

  document.getElementById("top5-market-body").innerHTML = `
    <div class="summary-row">
      <div class="summary-cell"><div class="summary-label">Konsumsi / Thn</div><div class="summary-val val-sm">${String(m.consumption_mbags).replace(".", ",")} jt krg</div></div>
      <div class="summary-cell"><div class="summary-label">Est. Stok Akhir</div><div class="summary-val val-sm">${String(m.est_stock_mbags).replace(".", ",")} jt krg</div></div>
      <div class="summary-cell"><div class="summary-label">Harga Masuk CIF</div><div class="summary-val val-sm">${m.cif_range}</div></div>
    </div>
    <div class="dcf-log" style="margin-top:0;margin-bottom:14px;">
      <div class="dcf-row"><span>Nilai / Volume Impor</span><strong>${m.import_value} (${String(m.imports_mbags).replace(".", ",")} jt karung)</strong></div>
      <div class="dcf-row"><span>Posisi Ekspor RI Saat Ini</span><strong>${m.indo_share}</strong></div>
      <div class="dcf-row"><span>Kebutuhan Mutu Utama</span><strong>${m.dominant_need}</strong></div>
    </div>
    <div class="trace-heading">Top-5 Negara Pemasok Saat Ini &amp; Profil Kualitas Kompetitor</div>
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Pemasok &amp; Jenis</th>
            <th class="num">Pangsa</th>
            <th class="num">Harga Ref.</th>
            <th>Profil Kualitas Kompetitor</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <div class="action-callout mt-12">
      <strong>Celah Peluang Ekspor RI:</strong> ${m.opportunity}
    </div>
  `;
}

function renderQualityMatchPanel() {
  const m = GLOBAL_MARKETS[activeMarketKey];
  const p = INDO_PRODUCTS[activeIndoProdKey];

  const checks = [
    {
      label: "1. Kesesuaian Spesies Kopi",
      target: m.req_species.join(" / "),
      indo: p.species,
      pass: m.req_species.includes(p.species),
      weight: 20,
      gap: `Pasar ${m.name} memprioritaskan ${m.req_species.join("/")}; sesuaikan pemilihan varietas ekspor.`
    },
    {
      label: "2. Kadar Air Maksimum",
      target: `<= ${String(m.req_moisture_max).replace(".", ",")}%`,
      indo: `${String(p.moisture).replace(".", ",")}%`,
      pass: p.moisture <= m.req_moisture_max,
      weight: 15,
      gap: `Kadar air ${String(p.moisture).replace(".", ",")}% terlalu tinggi (rawan jamur/okhratoksin); wajib pengeringan terkontrol <= ${String(m.req_moisture_max).replace(".", ",")}%.`
    },
    {
      label: "3. Batas Cacat Biji (per 300 g)",
      target: `<= ${m.req_defect_max} cacat`,
      indo: `${p.defects} cacat (${p.grade})`,
      pass: p.defects <= m.req_defect_max,
      weight: 20,
      gap: `Jumlah cacat (${p.defects}) melampaui batas pasar (<= ${m.req_defect_max}); perlu sortasi petik merah & ayakan Grade 1-2.`
    },
    {
      label: "4. Skor Cupping (SCA / Fine)",
      target: `>= ${m.req_cup_min}`,
      indo: `${String(p.cup_score).replace(".", ",")}`,
      pass: p.cup_score >= m.req_cup_min,
      weight: 15,
      gap: `Skor cita rasa (${String(p.cup_score).replace(".", ",")}) di bawah ambang (${m.req_cup_min}); tingkatkan fermentasi & pascapanen bersih.`
    },
    {
      label: "5. Kepatuhan Regulasi & Traceability",
      target: m.req_reg,
      indo: p.eudr_ready ? "Siap GeoJSON + Bebas Deforestasi" : "Belum Ada Peta GPS / DDS",
      pass: p.eudr_ready,
      weight: 15,
      gap: `Belum memiliki paket geolokasi & dokumen uji tuntas (${m.req_reg}); jalankan modul mikro PANDU-HIJAU.`
    },
    {
      label: "6. Daya Saing Harga FOB RI",
      target: `<= $${m.target_price_max.toFixed(2).replace(".", ",")}/kg`,
      indo: `$${p.fob_usd.toFixed(2).replace(".", ",")}/kg`,
      pass: p.fob_usd <= m.target_price_max,
      weight: 15,
      gap: `Harga FOB ($${p.fob_usd.toFixed(2).replace(".", ",")}/kg) di atas rentang pasar utama; perlu diferensiasi specialty.`
    }
  ];

  let score = 0;
  const gaps = [];
  checks.forEach(c => {
    if (c.pass) score += c.weight;
    else gaps.push(c.gap);
  });

  document.getElementById("qmatch-score-pill").textContent = `Quality-Fit: ${score}%`;

  let verdict = "COCOK LANGSUNG MASUK PASAR (EXPORT-READY)";
  let vCls = "verdict-ok";
  if (score < 60) {
    verdict = "BELUM COCOK: WAJIB UPGRADE MUTU & DOKUMEN";
    vCls = "verdict-abstain";
  } else if (score < 90) {
    verdict = "COCOK DENGAN PENUTUPAN CELAH TERARAH";
    vCls = "verdict-abstain";
  }

  const rowsHtml = checks.map(c => `
    <tr>
      <td>${c.label}</td>
      <td class="mono" style="font-size:11px;">${c.target}</td>
      <td class="mono" style="font-size:11px;">${c.indo}</td>
      <td><span class="status-chip ${c.pass ? "chip-pass" : "chip-gap"}">${c.pass ? "COCOK" : "CELAH"}</span></td>
    </tr>
  `).join("");

  const gapHtml = gaps.length
    ? `<div class="action-callout mt-12"><strong>Rekomendasi Penutupan Celah oleh PANDU-HIJAU:</strong><ul class="gap-list">${gaps.map(g => `<li>${g}</li>`).join("")}</ul></div>`
    : `<div class="action-callout mt-12"><strong>Siap Ekspor &amp; Paspor QR:</strong> Spesifikasi ${p.name} memenuhi seluruh 6 parameter pasar ${m.name} dan kompetitif terhadap pemasok utama saat ini.</div>`;

  document.getElementById("qmatch-output").innerHTML = `
    <div class="verdict-banner ${vCls}">
      <div class="verdict-head">
        <span>${verdict}</span>
        <span>Skor Kecocokan: ${score}/100</span>
      </div>
    </div>
    <div class="meter-block" style="margin-bottom:12px;">
      <div class="meter-labels">
        <span><strong>${p.name}</strong> &rarr; <strong>${m.name}</strong></span>
        <span>${score}% Sesuai</span>
      </div>
      <div class="meter-track">
        <div class="meter-fill ${score < 60 ? "is-abstain" : ""}" style="width:${score}%"></div>
        <div class="meter-tau-line" style="left:80%" title="Ambang Siap Ekspor 80%"></div>
      </div>
      <div class="meter-tau-caption">
        <span>0%</span>
        <span>Ambang Siap Ekspor (80%)</span>
        <span>100%</span>
      </div>
    </div>
    <div class="table-wrap qmatch-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Parameter Kualitas</th>
            <th>Standar Pasar Tujuan</th>
            <th>Produk RI</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    ${gapHtml}
    <div class="btn-row">
      <button type="button" class="btn btn-primary btn-sm" id="jump-to-rag">Cek Aturan Pasal di Hybrid-RAG &rarr;</button>
      <button type="button" class="btn btn-ghost btn-sm" id="jump-to-diag">Buka Modul Mikro Koperasi &rarr;</button>
    </div>
  `;

  document.getElementById("jump-to-rag").addEventListener("click", () => {
    document.querySelector('.nav-tab[data-tab="rag"]').click();
  });
  document.getElementById("jump-to-diag").addEventListener("click", () => {
    document.querySelector('.nav-tab[data-tab="diagnostic"]').click();
  });
}

function selectGlobalMarket(key) {
  activeMarketKey = key;
  const sel = document.getElementById("market-selector");
  if (sel) {
    sel.querySelectorAll("button").forEach(b => {
      const active = b.dataset.market === key;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-ghost", !active);
    });
  }
  renderWorldDistributionMap();
  renderTop5MarketPanel();
  renderQualityMatchPanel();
}

function selectIndoProduct(key) {
  activeIndoProdKey = key;
  const sel = document.getElementById("indo-product-selector");
  if (sel) {
    sel.querySelectorAll("button").forEach(b => {
      const active = b.dataset.prod === key;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-ghost", !active);
    });
  }
  renderQualityMatchPanel();
}

const mSel = document.getElementById("market-selector");
if (mSel) {
  mSel.querySelectorAll("button").forEach(b => {
    b.addEventListener("click", () => selectGlobalMarket(b.dataset.market));
  });
}
const pSel = document.getElementById("indo-product-selector");
if (pSel) {
  pSel.querySelectorAll("button").forEach(b => {
    b.addEventListener("click", () => selectIndoProduct(b.dataset.prod));
  });
}

renderGlobalTrendSvg();
selectGlobalMarket("eu");
selectIndoProduct("semendo_fine");
