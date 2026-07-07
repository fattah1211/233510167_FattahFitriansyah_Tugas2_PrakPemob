export interface MataKuliah {
  id: string;
  namaMatkul: string;
  kodeMatkul: string;
  sks: number;
  dosen: string;
}

export interface Pertemuan {
  id: string;
  namaMatkul: string;
  pertemuanKe: number;
  topik: string;
  tanggal: string;
}

export interface JadwalItem {
  id: string;
  namaMatkul: string;
  ruangan: string;
  jamMulai: string;
  jamSelesai: string;
}

export interface JadwalSection {
  title: string;
  data: JadwalItem[];
}
