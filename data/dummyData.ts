import { MataKuliah, Pertemuan, JadwalSection } from '../types';

export const mataKuliah: MataKuliah[] = [
  {
    id: 'mk-001',
    namaMatkul: 'NLP',
    kodeMatkul: 'TIF-401',
    sks: 3,
    dosen: 'Dr. Budi Santoso, M.Kom',
  },
  {
    id: 'mk-002',
    namaMatkul: 'Machine Learning',
    kodeMatkul: 'TIF-302',
    sks: 3,
    dosen: 'Siti Rahayu, S.T., M.T.',
  },
  {
    id: 'mk-003',
    namaMatkul: 'Kecerdasan Buatan',
    kodeMatkul: 'TIF-403',
    sks: 3,
    dosen: 'Prof. Ahmad Fauzi, Ph.D',
  },
  {
    id: 'mk-004',
    namaMatkul: 'Rekayasa Perangkat Lunak',
    kodeMatkul: 'TIF-305',
    sks: 2,
    dosen: 'Dewi Puspita, M.Cs',
  },
  {
    id: 'mk-005',
    namaMatkul: 'Jaringan Komputer',
    kodeMatkul: 'TIF-306',
    sks: 3,
    dosen: 'Ir. Hendra Kusuma, M.T.',
  },
  {
    id: 'mk-006',
    namaMatkul: 'Big Data',
    kodeMatkul: 'TIF-404',
    sks: 2,
    dosen: 'Rina Marlina, M.Sc',
  },
];

export const pertemuan: Pertemuan[] = [
  {
    id: 'pt-001',
    namaMatkul: 'NLP',
    pertemuanKe: 1,
    topik: 'Pengenalan NLP & Text Processing',
    tanggal: '03 Februari 2025',
  },
  {
    id: 'pt-002',
    namaMatkul: 'NLP',
    pertemuanKe: 2,
    topik: 'Word Embeddings & Vektor Teks',
    tanggal: '10 Februari 2025',
  },
  {
    id: 'pt-003',
    namaMatkul: 'NLP',
    pertemuanKe: 3,
    topik: 'Klasifikasi Teks dengan LSTM',
    tanggal: '17 Februari 2025',
  },
  {
    id: 'pt-004',
    namaMatkul: 'Machine Learning',
    pertemuanKe: 1,
    topik: 'Konsep Dasar & Neural Network',
    tanggal: '04 Februari 2025',
  },
  {
    id: 'pt-005',
    namaMatkul: 'Machine Learning',
    pertemuanKe: 2,
    topik: 'Algoritma Klasifikasi',
    tanggal: '11 Februari 2025',
  },
  {
    id: 'pt-006',
    namaMatkul: 'Kecerdasan Buatan',
    pertemuanKe: 1,
    topik: 'Sejarah & Ruang Lingkup AI',
    tanggal: '05 Februari 2025',
  },
  {
    id: 'pt-007',
    namaMatkul: 'Kecerdasan Buatan',
    pertemuanKe: 2,
    topik: 'Algoritma Pencarian Heuristik',
    tanggal: '12 Februari 2025',
  },
  {
    id: 'pt-008',
    namaMatkul: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 1,
    topik: 'SDLC & Model Waterfall',
    tanggal: '06 Februari 2025',
  },
  {
    id: 'pt-009',
    namaMatkul: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 2,
    topik: 'Agile & Scrum Framework',
    tanggal: '13 Februari 2025',
  },
  {
    id: 'pt-010',
    namaMatkul: 'Jaringan Komputer',
    pertemuanKe: 1,
    topik: 'Model OSI & TCP/IP Stack',
    tanggal: '07 Februari 2025',
  },
  {
    id: 'pt-011',
    namaMatkul: 'Jaringan Komputer',
    pertemuanKe: 2,
    topik: 'Pengalamatan IP & Subnetting',
    tanggal: '14 Februari 2025',
  },
  {
    id: 'pt-012',
    namaMatkul: 'Big Data',
    pertemuanKe: 1,
    topik: 'Pengenalan Big Data & Ekosistem Hadoop',
    tanggal: '07 Februari 2025',
  },
];

export const jadwalPerHari: JadwalSection[] = [
  {
    title: 'Senin',
    data: [
      {
        id: 'j-001',
        namaMatkul: 'NLP',
        ruangan: 'Lab Komputer A - Lt. 3',
        jamMulai: '07:30',
        jamSelesai: '10:00',
      },
      {
        id: 'j-002',
        namaMatkul: 'Machine Learning',
        ruangan: 'Ruang 204 - Gedung B',
        jamMulai: '10:30',
        jamSelesai: '13:00',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 'j-003',
        namaMatkul: 'Kecerdasan Buatan',
        ruangan: 'Aula Serbaguna - Lt. 1',
        jamMulai: '08:00',
        jamSelesai: '10:30',
      },
      {
        id: 'j-004',
        namaMatkul: 'Rekayasa Perangkat Lunak',
        ruangan: 'Ruang 301 - Gedung C',
        jamMulai: '13:00',
        jamSelesai: '14:40',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'j-005',
        namaMatkul: 'Jaringan Komputer',
        ruangan: 'Lab Jaringan - Basement',
        jamMulai: '09:00',
        jamSelesai: '11:30',
      },
    ],
  },
  {
    title: 'Kamis',
    data: [
      {
        id: 'j-006',
        namaMatkul: 'NLP',
        ruangan: 'Lab Komputer A - Lt. 3',
        jamMulai: '07:30',
        jamSelesai: '10:00',
      },
      {
        id: 'j-007',
        namaMatkul: 'Big Data',
        ruangan: 'Ruang 105 - Gedung A',
        jamMulai: '10:30',
        jamSelesai: '12:10',
      },
      {
        id: 'j-008',
        namaMatkul: 'Kecerdasan Buatan',
        ruangan: 'Lab AI - Lt. 2',
        jamMulai: '13:00',
        jamSelesai: '15:30',
      },
    ],
  },
  {
    title: 'Jumat',
    data: [
      {
        id: 'j-009',
        namaMatkul: 'Machine Learning',
        ruangan: 'Lab Komputer B - Lt. 3',
        jamMulai: '08:00',
        jamSelesai: '10:30',
      },
      {
        id: 'j-010',
        namaMatkul: 'Rekayasa Perangkat Lunak',
        ruangan: 'Ruang 301 - Gedung C',
        jamMulai: '10:30',
        jamSelesai: '12:10',
      },
    ],
  },
];
