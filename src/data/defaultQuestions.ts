import { Question } from '../types';

/**
 * Bank Soal Asesmen Sumatif Akhir Semester (SAS)
 * Mata Pelajaran: IPAS - Kelas IV SD Negeri 1 Yehkuning
 * Distribusi: 20 Pilihan Ganda (PG), 3 Pilihan Ganda Kompleks (PGK), 7 PGK Kategori (Benar/Salah)
 */
export const INITIAL_QUESTIONS: Question[] = [
  // --- PILIHAN GANDA (20 SOAL SESUAI NASKAH PDF) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Bab 1: Sumber dan Bentuk Energi',
    difficulty: 'Mudah',
    text: 'Energi yang berasal dari matahari disebut energi ....',
    options: [
      { id: 'A', text: 'Panas' },
      { id: 'B', text: 'Listrik' },
      { id: 'C', text: 'Bunyi' },
      { id: 'D', text: 'Gerak' },
    ],
    correctAnswer: 'A',
    explanation:
      'Matahari merupakan sumber energi panas dan cahaya terbesar bagi bumi. Energi yang berasal dari panas matahari disebut energi panas (kalor).',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Bab 1: Perubahan Bentuk Energi',
    difficulty: 'Mudah',
    text: 'Perubahan energi pada kipas angin adalah dari energi listrik menjadi ....',
    options: [
      { id: 'A', text: 'Cahaya' },
      { id: 'B', text: 'Panas' },
      { id: 'C', text: 'Gerak' },
      { id: 'D', text: 'Bunyi' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ketika kipas angin dihubungkan ke sumber listrik, motor di dalamnya memutar baling-baling sehingga menghasilkan angin. Jadi, energi listrik berubah menjadi energi gerak.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Bab 1: Perubahan Energi Listrik',
    difficulty: 'Sedang',
    text: 'Perhatikan gambar beberapa benda berikut! Benda yang mengalami perubahan energi listrik menjadi energi panas yaitu ....',
    illustrationId: 'alat_energi',
    options: [
      { id: 'A', text: 'Setrika listrik' },
      { id: 'B', text: 'Radio' },
      { id: 'C', text: 'Kipas angin' },
      { id: 'D', text: 'Kompor gas' },
    ],
    correctAnswer: 'A',
    explanation:
      'Setrika listrik mengubah energi listrik menjadi energi panas untuk merapikan pakaian. Radio mengubah listrik menjadi bunyi, kipas angin menjadi gerak, dan kompor gas mengubah energi kimia (gas) menjadi panas.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Bab 1: Fotosintesis Tumbuhan',
    difficulty: 'Mudah',
    text: 'Fotosintesis terjadi pada tumbuhan bagian ....',
    options: [
      { id: 'A', text: 'Batang' },
      { id: 'B', text: 'Daun' },
      { id: 'C', text: 'Akar' },
      { id: 'D', text: 'Bunga' },
    ],
    correctAnswer: 'B',
    explanation:
      'Proses fotosintesis pada tumbuhan terutama terjadi di bagian daun karena daun mengandung zat hijau daun (klorofil) yang berperan menangkap energi cahaya matahari.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Bab 1: Sumber Energi Utama',
    difficulty: 'Mudah',
    text: 'Sumber energi utama di bumi adalah ....',
    options: [
      { id: 'A', text: 'Angin' },
      { id: 'B', text: 'Air' },
      { id: 'C', text: 'Api' },
      { id: 'D', text: 'Matahari' },
    ],
    correctAnswer: 'D',
    explanation:
      'Matahari adalah sumber energi utama di bumi yang memancarkan cahaya dan panas untuk kelangsungan hidup manusia, hewan, dan proses fotosintesis tumbuhan.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Bab 1: Alasan Mengubah Energi',
    difficulty: 'Mudah',
    text: 'Manusia mengubah energi agar ....',
    options: [
      { id: 'A', text: 'Membuang energi' },
      { id: 'B', text: 'Mempermudah pekerjaan' },
      { id: 'C', text: 'Membuat panas berlebihan' },
      { id: 'D', text: 'Mengurangi listrik' },
    ],
    correctAnswer: 'B',
    explanation:
      'Manusia mengubah bentuk energi (misalnya listrik menjadi panas pada setrika atau gerak pada kipas angin) agar lebih bermanfaat dan mempermudah pekerjaan sehari-hari.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Bab 1: Teknologi Ramah Lingkungan',
    difficulty: 'Sedang',
    text: 'Contoh alat yang mengubah energi cahaya menjadi listrik adalah ....',
    options: [
      { id: 'A', text: 'Senter' },
      { id: 'B', text: 'Setrika' },
      { id: 'C', text: 'Panel surya' },
      { id: 'D', text: 'Kipas' },
    ],
    correctAnswer: 'C',
    explanation:
      'Panel surya (solar panel) menangkap energi cahaya matahari dan mengubahnya menjadi energi listrik yang ramah lingkungan.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Bab 2: Pengertian Gaya',
    difficulty: 'Mudah',
    text: 'Pengertian dari gaya adalah ....',
    options: [
      { id: 'A', text: 'Tarikan atau dorongan' },
      { id: 'B', text: 'Benda diam' },
      { id: 'C', text: 'Panas dari matahari' },
      { id: 'D', text: 'Alat untuk bergerak' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dalam IPAS, gaya didefinisikan sebagai tarikan atau dorongan yang dapat memengaruhi gerak, arah, kecepatan, maupun bentuk suatu benda.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Bab 2: Gaya Pegas',
    difficulty: 'Mudah',
    text: 'Perhatikan gambar di bawah ini! Gaya yang dilakukan anak saat menarik karet ketapel pada gambar adalah gaya ....',
    illustrationId: 'ketapel',
    options: [
      { id: 'A', text: 'Tarikan' },
      { id: 'B', text: 'Pegas' },
      { id: 'C', text: 'Gesek' },
      { id: 'D', text: 'Magnet' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ketapel menggunakan bahan karet elastis yang dapat meregang dan kembali ke bentuk semula. Gaya yang dihasilkan oleh benda elastis tersebut disebut gaya pegas.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Bab 2: Gaya Gesek',
    difficulty: 'Mudah',
    text: 'Gaya gesek terjadi ketika dua benda ....',
    options: [
      { id: 'A', text: 'Bersinar' },
      { id: 'B', text: 'Bersentuhan' },
      { id: 'C', text: 'Berjauhan' },
      { id: 'D', text: 'Memantul' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gaya gesek muncul ketika dua permukaan benda saling bersentuhan atau bergesekan satu sama lain, yang arahnya berlawanan dengan arah gerak benda.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Bab 2: Benda Magnetis',
    difficulty: 'Mudah',
    text: 'Benda yang dapat ditarik magnet adalah ....',
    options: [
      { id: 'A', text: 'Kertas' },
      { id: 'B', text: 'Plastik' },
      { id: 'C', text: 'Besi' },
      { id: 'D', text: 'Kayu' },
    ],
    correctAnswer: 'C',
    explanation:
      'Benda yang terbuat dari bahan logam tertentu seperti besi, baja, nikel, dan kobalt bersifat magnetis sehingga dapat ditarik oleh magnet. Kertas, plastik, dan kayu bersifat nonmagnetis.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Bab 2: Gaya Magnet',
    difficulty: 'Mudah',
    text: 'Perhatikan gambar di bawah ini! Gaya yang terjadi pada gambar tersebut adalah gaya ....',
    illustrationId: 'magnet',
    options: [
      { id: 'A', text: 'Magnet' },
      { id: 'B', text: 'Listrik' },
      { id: 'C', text: 'Panas' },
      { id: 'D', text: 'Dorongan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Gambar menunjukkan dua buah magnet batang dengan kutub utara (U) dan selatan (S). Gaya tarik-menarik atau tolak-menolak antarmagnet disebut gaya magnet.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Bab 3: Mengenal Peta',
    difficulty: 'Mudah',
    text: 'Peta digunakan untuk mengetahui ....',
    options: [
      { id: 'A', text: 'Warna rumah' },
      { id: 'B', text: 'Letak suatu tempat' },
      { id: 'C', text: 'Bentuk hewan' },
      { id: 'D', text: 'Jenis tumbuhan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Peta adalah gambaran permukaan bumi pada bidang datar yang diperkecil dengan skala tertentu, digunakan untuk mengetahui letak suatu tempat atau wilayah.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Bab 3: Simbol pada Peta',
    difficulty: 'Mudah',
    text: 'Simbol gunung pada peta menunjukkan daerah ....',
    options: [
      { id: 'A', text: 'Dataran rendah' },
      { id: 'B', text: 'Sungai' },
      { id: 'C', text: 'Pantai' },
      { id: 'D', text: 'Pegunungan' },
    ],
    correctAnswer: 'D',
    explanation:
      'Pada peta, simbol berbentuk segitiga (hitam untuk gunung tidak berapi dan merah untuk gunung berapi) menunjukkan daerah dataran tinggi atau pegunungan.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Bab 3: Bentang Alam Dataran Tinggi',
    difficulty: 'Mudah',
    text: 'Dataran tinggi biasanya digunakan untuk ....',
    options: [
      { id: 'A', text: 'Sawah' },
      { id: 'B', text: 'Tambak ikan' },
      { id: 'C', text: 'Perkebunan' },
      { id: 'D', text: 'Pelabuhan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dataran tinggi memiliki udara yang sejuk dan tanah yang subur sehingga sangat cocok dimanfaatkan untuk lahan perkebunan seperti teh, kopi, buah-buahan, dan sayuran.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Bab 3: Pengaruh Bentang Alam Terhadap Pekerjaan',
    difficulty: 'Mudah',
    text: 'Kegiatan nelayan banyak dilakukan di daerah ....',
    options: [
      { id: 'A', text: 'Pegunungan' },
      { id: 'B', text: 'Pantai' },
      { id: 'C', text: 'Dataran tinggi' },
      { id: 'D', text: 'Hutan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Masyarakat yang tinggal di daerah pantai atau pesisir laut memanfaatkan sumber daya laut dengan bekerja sebagai nelayan penangkap ikan.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Bab 3: Arah Mata Angin pada Kompas',
    difficulty: 'Sedang',
    text: 'Perhatikan gambar kompas di bawah ini! Arah utara pada kompas ditunjukkan oleh huruf ....',
    illustrationId: 'kompas',
    options: [
      { id: 'A', text: 'S' },
      { id: 'B', text: 'E' },
      { id: 'C', text: 'N' },
      { id: 'D', text: 'W' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada kompas standar internasional: N (North) menunjukkan arah Utara, E (East) arah Timur, S (South) arah Selatan, dan W (West) arah Barat.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Bab 4: Musim di Indonesia',
    difficulty: 'Mudah',
    text: 'Indonesia memiliki dua musim, yaitu ....',
    options: [
      { id: 'A', text: 'Panas dan dingin' },
      { id: 'B', text: 'Hujan dan kemarau' },
      { id: 'C', text: 'Salju dan gugur' },
      { id: 'D', text: 'Tropis dan subtropis' },
    ],
    correctAnswer: 'B',
    explanation:
      'Karena terletak di wilayah beriklim tropis dekat garis khatulistiwa, Indonesia hanya mengalami dua musim utama yaitu musim hujan dan musim kemarau.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Bab 4: Penyebab Efek Rumah Kaca',
    difficulty: 'Mudah',
    text: 'Efek rumah kaca terjadi karena terlalu banyak gas ....',
    options: [
      { id: 'A', text: 'Oksigen' },
      { id: 'B', text: 'Nitrogen' },
      { id: 'C', text: 'Karbon dioksida' },
      { id: 'D', text: 'Hidrogen' },
    ],
    correctAnswer: 'C',
    explanation:
      'Penumpukan gas rumah kaca di atmosfer, terutama gas karbon dioksida (CO₂) dari asap kendaraan dan industri, memerangkap panas matahari sehingga memicu efek rumah kaca.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Bab 4: Dampak Perubahan Iklim',
    difficulty: 'Mudah',
    text: 'Perubahan iklim menyebabkan ....',
    options: [
      { id: 'A', text: 'Udara lebih sejuk' },
      { id: 'B', text: 'Hujan selalu turun' },
      { id: 'C', text: 'Cuaca tidak menentu' },
      { id: 'D', text: 'Matahari tidak bersinar' },
    ],
    correctAnswer: 'C',
    explanation:
      'Perubahan iklim global mengakibatkan pola cuaca menjadi tidak menentu (ekstrem), seperti musim kemarau yang lebih panjang atau hujan deras yang tidak terduga.',
  },

  // --- PILIHAN GANDA KOMPLEKS (3 SOAL DARI MATERI ISIAN & URAIAN PDF) ---
  {
    id: 21,
    type: 'pgk',
    topic: 'Bab 1: Energi, Fotosintesis & Listrik',
    difficulty: 'Sedang',
    text: 'Pilihlah SEMUA pernyataan yang BENAR mengenai perubahan bentuk energi dan fotosintesis! (Pilihan benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Energi matahari digunakan oleh tumbuhan hijau untuk proses fotosintesis',
      },
      {
        id: 'B',
        text: 'Setrika listrik merupakan contoh perubahan energi listrik menjadi energi panas',
      },
      {
        id: 'C',
        text: 'Manusia membutuhkan energi listrik untuk mempersulit pekerjaan sehari-hari',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '1. Tumbuhan menggunakan energi cahaya matahari untuk proses fotosintesis (Benar - A).\n2. Setrika mengubah energi listrik menjadi energi panas (Benar - B).\n3. Manusia membutuhkan energi listrik justru untuk mempermudah pekerjaan sehari-hari (C Salah).',
  },
  {
    id: 22,
    type: 'pgk',
    topic: 'Bab 2: Macam-Macam Gaya & Pengaruhnya',
    difficulty: 'Sedang',
    text: 'Pilihlah SEMUA pernyataan yang BENAR mengenai macam-macam gaya dan sifatnya dalam kehidupan sehari-hari! (Pilihan benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Gaya gesek dapat membuat benda yang bergerak menjadi lebih lambat',
      },
      {
        id: 'B',
        text: 'Magnet dapat menarik benda-benda yang terbuat dari besi',
      },
      {
        id: 'C',
        text: 'Gaya otot, gaya gesek, gaya listrik, gaya pegas, gaya magnet, dan gaya gravitasi bumi adalah contoh macam-macam gaya',
      },
    ],
    correctAnswer: ['A', 'B', 'C'],
    explanation:
      'Ketiga pernyataan bernilai benar:\n- Gaya gesek menghambat gerak sehingga benda bergerak lebih lambat (A Benar).\n- Magnet menarik benda logam seperti besi (B Benar).\n- Macam-macam gaya antara lain gaya otot, gesek, listrik, pegas, magnet, dan gravitasi bumi (C Benar).',
  },
  {
    id: 23,
    type: 'pgk',
    topic: 'Bab 3 & 4: Geografis Indonesia & Menjaga Iklim',
    difficulty: 'Sedang',
    text: 'Pilihlah SEMUA pernyataan yang BENAR mengenai wilayah geografis Indonesia dan cara mengurangi efek rumah kaca! (Pilihan benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Selat Bali, Selat Malaka, Selat Sunda, dan Selat Madura adalah contoh selat yang ada di Indonesia',
      },
      {
        id: 'B',
        text: 'Menanam pohon dan mengurangi penggunaan kendaraan bermotor dapat mengurangi dampak efek rumah kaca',
      },
      {
        id: 'C',
        text: 'Perbatasan antara daerah daratan dan lautan disebut dataran tinggi',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '1. Selat Bali, Selat Malaka, Selat Sunda, dan Selat Madura merupakan contoh selat di Indonesia (A Benar).\n2. Menanam pohon menyerap CO₂ dan mengurangi kendaraan bermotor menekan emisi gas buang (B Benar).\n3. Perbatasan antara daerah daratan dan lautan disebut pantai, bukan dataran tinggi (C Salah).',
  },

  // --- PILIHAN GANDA KOMPLEKS KATEGORI / BENAR-SALAH (7 SOAL) ---
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Bab 1: Fotosintesis & Pemanfaatan Energi',
    difficulty: 'Sedang',
    text: 'Energi matahari dan energi listrik sangat penting bagi kehidupan makhluk hidup di bumi. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Faktor penting yang dibutuhkan tumbuhan untuk fotosintesis adalah air, karbon dioksida (CO₂), dan cahaya matahari.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Manusia membutuhkan energi listrik dalam kehidupan sehari-hari untuk mempermudah berbagai pekerjaan.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Panel surya adalah alat yang mengubah energi panas setrika menjadi energi bunyi.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Air, CO₂, dan cahaya matahari adalah bahan utama fotosintesis (BENAR).\n2. Energi listrik mempermudah aktivitas manusia sehari-hari seperti penerangan, menyetrika, dan belajar (BENAR).\n3. Panel surya mengubah energi cahaya matahari menjadi energi listrik (SALAH).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Bab 2: Gaya Gravitasi & Gaya Gesek',
    difficulty: 'Sedang',
    text: 'Perhatikan gambar buah jatuh dari pohon menuju ke tanah berikut ini! Tentukan kebenaran dari masing-masing pernyataan mengenai gaya gravitasi dan gaya gesek:',
    illustrationId: 'gravitasi',
    statements: [
      {
        id: 's1',
        text: 'Gambar buah yang jatuh dari pohon ke tanah menunjukkan adanya gaya gravitasi bumi.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Gaya gesek yang terjadi antara dua benda bersentuhan dapat membuat gerak benda menjadi lebih lambat.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Gaya gesek sama sekali tidak memiliki manfaat bagi kehidupan manusia.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Buah jatuh menuju permukaan bumi karena tarikan gaya gravitasi bumi (BENAR).\n2. Gaya gesek menghambat gerakan benda sehingga menjadi lebih lambat (BENAR).\n3. Gaya gesek memiliki banyak manfaat, misalnya membuat alas sepatu tidak licin saat berjalan dan membantu rem sepeda menghentikan laju (SALAH).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Bab 2: Gaya Magnet & Pemanfaatannya',
    difficulty: 'Mudah',
    text: 'Gaya magnet memiliki sifat khusus terhadap benda di sekitarnya dan sering dimanfaatkan pada berbagai peralatan elektronik. Tentukan kebenaran pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Magnet dapat menarik benda-benda yang terbuat dari besi atau baja.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Benda yang terbuat dari kertas, plastik, dan kayu tidak dapat ditarik oleh magnet.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Gaya magnet tidak dapat dimanfaatkan pada alat elektronik maupun penunjuk arah seperti kompas.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Besi dan baja adalah benda magnetis yang dapat ditarik magnet (BENAR).\n2. Kertas, plastik, dan kayu adalah benda nonmagnetis (BENAR).\n3. Magnet banyak dimanfaatkan pada pintu kulkas, pengeras suara (speaker), dinamo, dan jarum kompas (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Bab 3: Simbol Peta & Pantai',
    difficulty: 'Mudah',
    text: 'Perhatikan gambar simbol peta di atas serta kenampakan alam wilayah pesisir! Tentukan kebenaran dari masing-masing pernyataan berikut:',
    illustrationId: 'simbol_gunung',
    statements: [
      {
        id: 's1',
        text: 'Gambar simbol segitiga berwarna hitam dan merah pada peta menunjukkan simbol gunung.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Perbatasan antara daerah daratan dan lautan disebut pantai.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Simbol dalam peta tidak memiliki arti apa pun dan hanya dibuat sebagai hiasan warna.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Simbol segitiga hitam (gunung tidak aktif) dan merah (gunung berapi) pada peta merupakan simbol gunung (BENAR).\n2. Pantai merupakan daerah perbatasan antara daratan dan lautan (BENAR).\n3. Simbol pada peta berfungsi mewakili kenampakan alam atau objek nyata di permukaan bumi agar peta mudah dibaca (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Bab 3: Letak Geografis & Bentang Alam',
    difficulty: 'Sedang',
    text: 'Letak geografis dan bentuk permukaan bumi (dataran tinggi, pantai, dan selat) sangat memengaruhi kondisi alam serta mata pencaharian penduduk. Tentukan kebenaran pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Pengaruh letak geografis di daerah pantai membuat banyak penduduknya bekerja sebagai nelayan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Daerah dataran tinggi umumnya dimanfaatkan masyarakat untuk perkebunan teh, kopi, dan sayuran.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Selat Bali dan Selat Sunda bukanlah contoh perairan selat yang ada di Indonesia.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Penduduk pesisir/pantai banyak bermata pencaharian sebagai nelayan karena dekat dengan laut (BENAR).\n2. Udara sejuk di dataran tinggi sangat cocok untuk kegiatan perkebunan (BENAR).\n3. Selat Bali (antara Pulau Bali dan Jawa) serta Selat Sunda (antara Pulau Jawa dan Sumatra) adalah contoh selat di Indonesia (SALAH).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Bab 4: Iklim Tropis & Musim Indonesia',
    difficulty: 'Mudah',
    text: 'Indonesia memiliki kondisi iklim dan musim yang berbeda dengan negara-negara di belahan bumi utara atau selatan yang jauh dari garis khatulistiwa. Tentukan kebenaran pernyataan berikut:',
    statements: [
      {
        id: 's1',
        text: 'Indonesia beriklim tropis karena wilayahnya banyak mendapat sinar matahari sepanjang tahun.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Indonesia memiliki dua musim utama yaitu musim hujan dan musim kemarau.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Negara beriklim tropis seperti Indonesia mengalami musim salju dan musim gugur setiap tahun.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Letak Indonesia di garis khatulistiwa membuat Indonesia mendapat banyak sinar matahari sehingga beriklim tropis (BENAR).\n2. Musim di Indonesia terdiri dari musim hujan dan musim kemarau (BENAR).\n3. Musim salju dan gugur terjadi di daerah beriklim sedang/subtropis/dingin, bukan di Indonesia (SALAH).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Bab 4: Efek Rumah Kaca & Perubahan Iklim',
    difficulty: 'Sukar',
    text: 'Aktivitas manusia sangat berkaitan dengan perubahan iklim global. Tentukan kebenaran dari masing-masing pernyataan mengenai efek rumah kaca dan perubahan iklim berikut:',
    statements: [
      {
        id: 's1',
        text: 'Gas karbon dioksida (CO₂) yang berlebihan di udara dapat menyebabkan efek rumah kaca dan pemanasan global.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Perubahan iklim dapat menyebabkan petani kesulitan menentukan waktu tanam karena cuaca tidak menentu.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Memperbanyak penggunaan kendaraan bermotor berbahan bakar fosil adalah cara tepat mengurangi efek rumah kaca.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Gas karbon dioksida yang menumpuk memerangkap panas bumi sehingga menimbulkan efek rumah kaca (BENAR).\n2. Ketidakpastian musim hujan dan kemarau membuat petani sulit menentukan jadwal tanam yang tepat (BENAR).\n3. Upaya mengurangi dampak efek rumah kaca justru dilakukan dengan menanam pohon dan mengurangi penggunaan kendaraan bermotor (SALAH).',
  },
];
