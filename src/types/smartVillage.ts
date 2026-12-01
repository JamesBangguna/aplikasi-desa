export type RoleKey =
  | 'SUPER_ADMIN'
  | 'KEPALA_DESA'
  | 'OPERATOR_DESA'
  | 'PETUGAS_KESEHATAN'
  | 'PETUGAS_LINGKUNGAN'
  | 'PENGELOLA_EKONOMI'
  | 'MASYARAKAT';

export interface RoleDefinition {
  key: RoleKey;
  label: string;
  description: string;
  defaultRedirect: 'dashboard' | 'citizen';
  permissions: string[];
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  nik: string;
  role: RoleKey;
  roleLabel: string;
  unit: string;
  avatarUrl?: string;
}

export interface DemoStatMetric {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  delta: string;
  trend: 'up' | 'neutral';
  module: 'Penduduk' | 'Administrasi' | 'Ekonomi' | 'Kesehatan' | 'Lingkungan';
}

export interface MonthlyServiceChartPoint {
  bulan: string;
  pengajuanSurat: number;
  suratSelesai: number;
  laporanLingkungan: number;
}

export interface SectorDistributionPoint {
  sektor: string;
  jumlah: number;
  target: number;
}

export interface ActivityRecord {
  id: string;
  kode: string;
  aktivitas: string;
  pemohon: string;
  modul: 'Administrasi' | 'Ekonomi' | 'Kesehatan' | 'Lingkungan';
  status: 'Disetujui' | 'Menunggu Verifikasi' | 'Dalam Proses' | 'Terjadwal';
  waktu: string;
  isDemo: boolean;
}

export interface NotificationItem {
  id: string;
  judul: string;
  pesan: string;
  waktu: string;
  modul: string;
  dibaca: boolean;
}

export interface PermissionMatrixRow {
  modul: string;
  fitur: string;
  roles: Record<RoleKey, 'Penuh' | 'Baca & Setujui' | 'Baca' | 'Ajukan' | 'Terbatas'>;
}
