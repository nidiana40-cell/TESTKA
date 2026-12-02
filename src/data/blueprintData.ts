import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Asesmen Sumatif Akhir Semester (SAS)
 * Kurikulum Merdeka - Fase B (Kelas IV) Mata Pelajaran IPAS
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan 30 butir soal IPAS Kelas IV sesuai Kisi-Kisi PDF
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan berbagai bentuk energi dan perubahan energi di sekitar kita.',
    indikatorSoal:
      'Mengidentifikasi sumber energi matahari dan bentuk energi yang dihasilkannya (energi panas).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan berbagai bentuk energi dan perubahan energi di sekitar kita.',
    indikatorSoal:
      'Mengidentifikasi perubahan bentuk energi yang terjadi pada kipas angin (listrik menjadi gerak).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan proses perubahan energi pada peristiwa dan peralatan sehari-hari.',
    indikatorSoal:
      'Disajikan gambar beberapa peralatan rumah tangga, peserta didik dapat menentukan benda yang mengubah energi listrik menjadi energi panas.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan proses fotosintesis dan perannya bagi kehidupan di bumi.',
    indikatorSoal:
      'Menentukan bagian tumbuhan tempat berlangsungnya proses fotosintesis (daun).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan proses fotosintesis dan sumber energi utama bagi kehidupan di bumi.',
    indikatorSoal:
      'Menyebutkan matahari sebagai sumber energi utama di bumi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan alasan manusia mengubah bentuk energi dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Menjelaskan tujuan manusia mengubah bentuk energi untuk mempermudah pekerjaan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Mengaitkan perubahan bentuk energi dengan teknologi ramah lingkungan.',
    indikatorSoal:
      'Mengidentifikasi panel surya sebagai alat yang mengubah energi cahaya menjadi energi listrik.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menjelaskan pengertian gaya dan pengaruhnya terhadap benda.',
    indikatorSoal:
      'Mendefinisikan pengertian gaya sebagai tarikan atau dorongan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menjelaskan pengertian gaya dan mengidentifikasi berbagai jenis gaya di sekitar kita.',
    indikatorSoal:
      'Disajikan gambar anak yang menarik karet ketapel, peserta didik dapat mengidentifikasi gaya pegas.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menyelidiki gaya gesek melalui peristiwa dan percobaan sederhana.',
    indikatorSoal:
      'Menjelaskan kondisi terjadinya gaya gesek saat dua permukaan benda saling bersentuhan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menyelidiki gaya magnet dan sifat benda magnetis serta nonmagnetis.',
    indikatorSoal:
      'Mengidentifikasi benda yang dapat ditarik oleh magnet (besi).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menjelaskan cara kerja gaya magnet dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan gambar dua magnet batang, peserta didik dapat mengidentifikasi gaya magnet.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Mengenal peta, fungsi peta, dan komponen simbol-simbolnya.',
    indikatorSoal:
      'Menjelaskan kegunaan peta untuk mengetahui letak suatu tempat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Mengenal peta dan simbol-simbol kenampakan alam pada peta.',
    indikatorSoal:
      'Mengidentifikasi arti simbol gunung pada peta sebagai penunjuk daerah pegunungan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Menjelaskan ragam bentang alam di daerah sekitar beserta pemanfaatannya.',
    indikatorSoal:
      'Menentukan pemanfaatan utama bentang alam dataran tinggi sebagai lahan perkebunan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Menjelaskan pengaruh bentang alam terhadap kegiatan ekonomi masyarakat.',
    indikatorSoal:
      'Mengidentifikasi daerah pantai sebagai lokasi utama kegiatan nelayan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Menjelaskan letak geografis dan pembacaan arah mata angin pada kompas.',
    indikatorSoal:
      'Disajikan gambar kompas, peserta didik dapat menentukan huruf penunjuk arah utara (N).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bab 4: Iklim dan Perubahannya',
    tujuanPembelajaran:
      'Menjelaskan perbedaan antara musim dan iklim di Indonesia.',
    indikatorSoal:
      'Mengidentifikasi dua musim utama di Indonesia (musim hujan dan kemarau).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Bab 4: Iklim dan Perubahannya',
    tujuanPembelajaran:
      'Menjelaskan penyebab terjadinya efek rumah kaca dan dampaknya.',
    indikatorSoal:
      'Menentukan gas karbon dioksida sebagai penyebab utama meningkatnya efek rumah kaca.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bab 4: Iklim dan Perubahannya',
    tujuanPembelajaran:
      'Menjelaskan perubahan iklim dan dampaknya terhadap kehidupan.',
    indikatorSoal:
      'Menyebutkan contoh dampak perubahan iklim berupa cuaca yang tidak menentu.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan hubungan energi matahari dengan fotosintesis dan pemanfaatan energi listrik sehari-hari.',
    indikatorSoal:
      'Peserta didik dapat memilih beberapa pernyataan benar mengenai peran cahaya matahari dalam fotosintesis, perubahan energi pada setrika, dan fungsi listrik.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menjelaskan macam-macam gaya, pengaruh gaya gesek terhadap gerak benda, dan sifat magnet.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi beberapa pernyataan benar mengenai perlambatan benda akibat gaya gesek, tarikan magnet terhadap besi, dan macam-macam gaya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Menguraikan letak geografis Indonesia (selat dan pantai) serta upaya mengurangi dampak efek rumah kaca.',
    indikatorSoal:
      'Peserta didik dapat memilih pernyataan benar terkait contoh selat di Indonesia, pengertian pantai, dan upaya penghijauan mengurangi efek rumah kaca.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Bab 1: Mengubah Bentuk Energi',
    tujuanPembelajaran:
      'Menjelaskan faktor penting fotosintesis dan alasan manusia mengubah bentuk energi.',
    indikatorSoal:
      'Peserta didik dapat mengevaluasi kebenaran (Benar/Salah) pernyataan tentang faktor fotosintesis (air, CO₂, cahaya matahari), manfaat listrik, dan fungsi panel surya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menjelaskan pengaruh gaya gravitasi dan menganalisis manfaat serta pengaruh gaya gesek.',
    indikatorSoal:
      'Disajikan gambar buah jatuh dari pohon, peserta didik dapat menentukan kebenaran (Benar/Salah) terkait gaya gravitasi, perlambatan oleh gaya gesek, dan manfaat gaya gesek.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Bab 2: Gaya di Sekitar Kita',
    tujuanPembelajaran:
      'Menyelidiki benda magnetis dan contoh pemanfaatan gaya magnet dalam alat elektronik.',
    indikatorSoal:
      'Peserta didik dapat menentukan kebenaran (Benar/Salah) mengenai benda yang ditarik magnet, benda nonmagnetis, dan penggunaan magnet pada alat elektronik serta kompas.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Menyebutkan fungsi simbol dalam peta dan mengenal perbatasan daratan dan lautan.',
    indikatorSoal:
      'Disajikan gambar simbol segitiga pada peta, peserta didik dapat menentukan kebenaran (Benar/Salah) arti simbol gunung, istilah pantai, dan fungsi simbol peta.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Bab 3: Di Sini Tempat Tinggalku!',
    tujuanPembelajaran:
      'Menguraikan hubungan letak geografis dan bentang alam dengan kondisi alam serta kegiatan penduduk.',
    indikatorSoal:
      'Peserta didik dapat mengevaluasi kebenaran (Benar/Salah) terkait pekerjaan nelayan di pantai, pemanfaatan dataran tinggi, dan contoh selat di Indonesia.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Bab 4: Iklim dan Perubahannya',
    tujuanPembelajaran:
      'Menjelaskan perbedaan iklim tropis Indonesia dengan daerah beriklim lainnya.',
    indikatorSoal:
      'Peserta didik dapat menentukan kebenaran (Benar/Salah) mengenai penyebab Indonesia beriklim tropis, jumlah musim di Indonesia, dan musim di negara subtropis.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bab 4: Iklim dan Perubahannya',
    tujuanPembelajaran:
      'Menjelaskan keterkaitan gas karbon, perubahan iklim, aktivitas manusia, dan upaya mengurangi efek rumah kaca.',
    indikatorSoal:
      'Peserta didik dapat menganalisis kebenaran (Benar/Salah) dampak gas karbon dioksida terhadap efek rumah kaca, pengaruh perubahan iklim bagi petani, dan upaya penanggulangannya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / C1-C2)';
    case 'L2':
      return 'L2 (Aplikasi / C3)';
    case 'L3':
      return 'L3 (Penalaran / C4 HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep materi ${q.topic} pada mata pelajaran IPAS.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus permasalahan tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('bab 1') || t.includes('energi') || t.includes('fotosintesis') || t.includes('listrik') || t.includes('surya')) {
    return 'Bab 1: Mengubah Bentuk Energi';
  }
  if (t.includes('bab 2') || t.includes('gaya') || t.includes('magnet') || t.includes('gesek') || t.includes('pegas') || t.includes('gravitasi')) {
    return 'Bab 2: Gaya di Sekitar Kita';
  }
  if (t.includes('bab 3') || t.includes('peta') || t.includes('kompas') || t.includes('bentang') || t.includes('pantai') || t.includes('selat') || t.includes('geografis')) {
    return 'Bab 3: Di Sini Tempat Tinggalku!';
  }
  if (t.includes('bab 4') || t.includes('iklim') || t.includes('musim') || t.includes('rumah kaca') || t.includes('cuaca')) {
    return 'Bab 4: Iklim dan Perubahannya';
  }
  return 'Bab 1: Mengubah Bentuk Energi';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4 HOTS)',
      desc: 'Menganalisis & mengaitkan konsep',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
