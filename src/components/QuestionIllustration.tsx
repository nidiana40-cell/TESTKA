import React from 'react';

interface QuestionIllustrationProps {
  illustrationId?: string;
  compact?: boolean;
}

/**
 * Ilustrasi vektor edukatif untuk soal IPAS yang memiliki stimulus gambar
 * (Ketapel, Magnet Batang, Kompas, Gravitasi Pohon Apel, Simbol Gunung Peta, Alat Listrik)
 */
export const QuestionIllustration: React.FC<QuestionIllustrationProps> = ({
  illustrationId,
  compact = false,
}) => {
  if (!illustrationId) return null;

  const wrapperClass = compact
    ? 'my-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 inline-flex items-center gap-3'
    : 'mb-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center';

  switch (illustrationId) {
    case 'ketapel':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 220 150"
            className={compact ? 'w-24 h-16' : 'w-48 h-32'}
            aria-label="Ilustrasi anak menarik ketapel"
          >
            {/* Latar langit lembut */}
            <rect x="4" y="4" width="212" height="142" rx="14" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
            {/* Pegangan ketapel (bentuk Y) */}
            <path
              d="M115 130 L115 88 L95 55 M115 88 L138 52"
              fill="none"
              stroke="#78350F"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Karet ketapel ditarik */}
            <path
              d="M95 55 L52 78 L138 52"
              fill="none"
              stroke="#DC2626"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Bantalan kulit & batu kecil */}
            <ellipse cx="52" cy="78" rx="8" ry="6" fill="#451A03" />
            <circle cx="54" cy="78" r="4.5" fill="#64748B" />
            {/* Panah arah tarikan */}
            <line x1="78" y1="108" x2="38" y2="108" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="38,108 46,103 46,113" fill="#2563EB" />
            <text x="110" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E3A8A">
              Karet ketapel ditarik
            </text>
          </svg>
        </div>
      );

    case 'magnet':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 260 120"
            className={compact ? 'w-28 h-14' : 'w-56 h-28'}
            aria-label="Ilustrasi dua magnet batang"
          >
            <rect x="4" y="4" width="252" height="112" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Magnet 1 */}
            <rect x="28" y="34" width="44" height="32" rx="3" fill="#DC2626" />
            <rect x="72" y="34" width="44" height="32" rx="3" fill="#2563EB" />
            <text x="50" y="55" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">U</text>
            <text x="94" y="55" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">S</text>
            {/* Garis gaya tarik */}
            <path d="M122 42 C128 42, 132 42, 138 42" stroke="#64748B" strokeWidth="2" strokeDasharray="3 2" />
            <path d="M122 50 C128 50, 132 50, 138 50" stroke="#64748B" strokeWidth="2" strokeDasharray="3 2" />
            <path d="M122 58 C128 58, 132 58, 138 58" stroke="#64748B" strokeWidth="2" strokeDasharray="3 2" />
            {/* Magnet 2 */}
            <rect x="144" y="34" width="44" height="32" rx="3" fill="#DC2626" />
            <rect x="188" y="34" width="44" height="32" rx="3" fill="#2563EB" />
            <text x="166" y="55" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">U</text>
            <text x="210" y="55" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">S</text>
            <text x="130" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
              Dua Magnet Batang (Kutub U - S)
            </text>
          </svg>
        </div>
      );

    case 'kompas':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 180 180"
            className={compact ? 'w-20 h-20' : 'w-40 h-40'}
            aria-label="Ilustrasi kompas penunjuk arah mata angin"
          >
            {/* Casing kompas */}
            <circle cx="90" cy="90" r="78" fill="#E2E8F0" stroke="#475569" strokeWidth="4" />
            <circle cx="90" cy="90" r="66" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
            {/* Garis arah */}
            <line x1="90" y1="36" x2="90" y2="144" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="36" y1="90" x2="144" y2="90" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Huruf Arah Mata Angin */}
            <text x="90" y="42" textAnchor="middle" fontSize="15" fontWeight="900" fill="#DC2626">N</text>
            <text x="90" y="150" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B">S</text>
            <text x="143" y="95" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B">E</text>
            <text x="37" y="95" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B">W</text>
            {/* Jarum kompas */}
            <polygon points="90,48 97,90 83,90" fill="#DC2626" />
            <polygon points="90,132 97,90 83,90" fill="#334155" />
            <circle cx="90" cy="90" r="5" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'gravitasi':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 220 155"
            className={compact ? 'w-24 h-16' : 'w-48 h-36'}
            aria-label="Ilustrasi buah apel jatuh dari pohon"
          >
            <rect x="4" y="4" width="212" height="147" rx="14" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1.5" />
            {/* Tanah */}
            <rect x="12" y="124" width="196" height="18" rx="6" fill="#86EFAC" />
            {/* Batang pohon */}
            <path d="M74 128 L78 72 L94 72 L98 128 Z" fill="#78350F" />
            {/* Tajuk daun */}
            <circle cx="86" cy="52" r="34" fill="#16A34A" />
            <circle cx="62" cy="60" r="22" fill="#22C55E" />
            <circle cx="110" cy="60" r="22" fill="#22C55E" />
            {/* Buah di pohon */}
            <circle cx="72" cy="48" r="5" fill="#DC2626" />
            <circle cx="98" cy="54" r="5" fill="#DC2626" />
            {/* Buah sedang jatuh ke tanah */}
            <circle cx="148" cy="96" r="7" fill="#DC2626" />
            <path d="M148 89 Q151 84 155 86" stroke="#15803D" strokeWidth="2" fill="none" />
            {/* Panah gerak jatuh ke bawah */}
            <line x1="168" y1="68" x2="168" y2="114" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="4 3" />
            <polygon points="168,118 163,110 173,110" fill="#DC2626" />
            <text x="150" y="137" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#14532D">
              Buah jatuh ke tanah
            </text>
          </svg>
        </div>
      );

    case 'simbol_gunung':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 220 110"
            className={compact ? 'w-24 h-12' : 'w-48 h-24'}
            aria-label="Ilustrasi simbol segitiga hitam dan merah pada peta"
          >
            <rect x="4" y="4" width="212" height="102" rx="14" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
            {/* Segitiga Hitam (Gunung Tidak Berapi) */}
            <polygon points="75,24 52,72 98,72" fill="#0F172A" />
            {/* Segitiga Merah (Gunung Berapi) */}
            <polygon points="145,24 122,72 168,72" fill="#DC2626" />
            <text x="110" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F">
              Simbol Segitiga Hitam &amp; Merah pada Peta
            </text>
          </svg>
        </div>
      );

    case 'alat_energi':
      return (
        <div className={wrapperClass}>
          <svg
            viewBox="0 0 280 95"
            className={compact ? 'w-32 h-11' : 'w-64 h-22'}
            aria-label="Ilustrasi benda perubahan energi listrik"
          >
            <rect x="4" y="4" width="272" height="87" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* 1. Setrika */}
            <g transform="translate(18, 16)">
              <path d="M6 40 L48 40 L42 26 L16 26 Z" fill="#2563EB" />
              <path d="M18 26 L18 16 L36 16 L40 26" fill="none" stroke="#1E293B" strokeWidth="3" />
              <rect x="4" y="40" width="46" height="4" rx="2" fill="#94A3B8" />
              <text x="27" y="58" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155">Setrika</text>
            </g>
            {/* 2. Radio */}
            <g transform="translate(86, 16)">
              <rect x="4" y="18" width="44" height="28" rx="4" fill="#475569" />
              <circle cx="17" cy="32" r="7" fill="#94A3B8" />
              <rect x="29" y="25" width="14" height="12" rx="2" fill="#CBD5E1" />
              <line x1="10" y1="18" x2="26" y2="8" stroke="#334155" strokeWidth="2" />
              <text x="26" y="58" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155">Radio</text>
            </g>
            {/* 3. Kipas Angin */}
            <g transform="translate(152, 16)">
              <circle cx="26" cy="24" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <circle cx="26" cy="24" r="3.5" fill="#0284C7" />
              <line x1="26" y1="38" x2="26" y2="46" stroke="#334155" strokeWidth="3" />
              <rect x="16" y="45" width="20" height="4" rx="2" fill="#334155" />
              <text x="26" y="58" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155">Kipas</text>
            </g>
            {/* 4. Kompor Gas */}
            <g transform="translate(214, 16)">
              <rect x="4" y="26" width="44" height="18" rx="3" fill="#DC2626" />
              <rect x="14" y="20" width="24" height="6" rx="1" fill="#334155" />
              <circle cx="40" cy="35" r="3" fill="#FDE047" />
              <text x="26" y="58" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155">Kompor Gas</text>
            </g>
          </svg>
        </div>
      );

    default:
      return null;
  }
};
