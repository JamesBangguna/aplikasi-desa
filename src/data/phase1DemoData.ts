import type {
  ActivityRecord,
  DemoStatMetric,
  MonthlyServiceChartPoint,
  NotificationItem,
  PermissionMatrixRow,
  RoleDefinition,
  RoleKey,
  SectorDistributionPoint,
} from '../types/smartVillage';

export const ROLES: Record<RoleKey, RoleDefinition> = {
  SUPER_ADMIN: {
    key: 'SUPER_ADMIN',
    label: 'Super Admin',
    description: 'Akses penuh konfigurasi sistem, role, pengguna, dan seluruh modul desa.',
    defaultRedirect: 'dashboard',
    permissions: [
      'users.manage',
      'roles.manage',
      'residents.manage',
      'services.manage',
      'umkm.manage',
      'agriculture.manage',
      'tourism.manage',
      'health.manage',
      'environment.manage',
      'reports.export',
      'audit.read',
    ],
  },
  KEPALA_DESA: {
    key: 'KEPALA_DESA',
    label: 'Kepala Desa',
    description: 'Meninjau dashboard eksekutif, menyetujui surat resmi, dan memantau laporan desa.',
    defaultRedirect: 'dashboard',
    permissions: [
      'dashboard.read',
      'services.approve',
      'residents.read',
      'reports.read',
      'reports.export',
      'audit.read',
    ],
  },
  OPERATOR_DESA: {
    key: 'OPERATOR_DESA',
    label: 'Operator Desa',
    description: 'Mengelola data penduduk, kartu keluarga, verifikasi surat, dan arsip.',
    defaultRedirect: 'dashboard',
    permissions: [
      'residents.manage',
      'families.manage',
      'services.verify',
      'letters.issue',
      'reports.read',
    ],
  },
  PETUGAS_KESEHATAN: {
    key: 'PETUGAS_KESEHATAN',
    label: 'Petugas Kesehatan',
    description: 'Mengelola data Posyandu, balita, ibu hamil, dan rekap kesehatan bulanan.',
    defaultRedirect: 'dashboard',
    permissions: ['health.manage', 'posyandu.manage', 'health.reports.read'],
  },
  PETUGAS_LINGKUNGAN: {
    key: 'PETUGAS_LINGKUNGAN',
    label: 'Petugas Lingkungan',
    description: 'Memverifikasi laporan lingkungan dan memperbarui progres penanganan lapangan.',
    defaultRedirect: 'dashboard',
    permissions: ['environment.manage', 'environment.verify', 'environment.actions'],
  },
  PENGELOLA_EKONOMI: {
    key: 'PENGELOLA_EKONOMI',
    label: 'Pengelola Ekonomi',
    description: 'Mengelola direktori UMKM, kelompok tani, hasil panen, dan wisata desa.',
    defaultRedirect: 'dashboard',
    permissions: ['umkm.manage', 'products.manage', 'agriculture.manage', 'tourism.manage'],
  },
  MASYARAKAT: {
    key: 'MASYARAKAT',
    label: 'Masyarakat',
    description: 'Mengajukan surat mandiri, mendaftarkan UMKM, dan melapor kondisi lingkungan.',
    defaultRedirect: 'citizen',
    permissions: [
      'profile.self',
      'service-requests.create',
      'service-requests.read.self',
      'umkm.register.self',
      'environment.report.create',
    ],
  },
};

export const DEMO_USERS: Record<RoleKey, { name: string; email: string; nik: string; unit: string }> = {
  SUPER_ADMIN: {
    name: 'Hendra Wijaya, S.Kom',
    email: 'admin@desasejahtera.desa.id',
    nik: '3204011205880001',
    unit: 'Sekretariat TI & Tata Kelola Desa',
  },
  KEPALA_DESA: {
    name: 'H. Ahmad Subagyo',
    email: 'kades@desasejahtera.desa.id',
    nik: '3204010407750002',
    unit: 'Pimpinan Pemerintah Desa',
  },
  OPERATOR_DESA: {
    name: 'Siti Aminah, A.Md',
    email: 'operator@desasejahtera.desa.id',
    nik: '3204015509920003',
    unit: 'Pelayanan Administrasi Umum',
  },
  PETUGAS_KESEHATAN: {
    name: 'Bidan Ratna Dewi, S.Keb',
    email: 'kesehatan@desasejahtera.desa.id',
    nik: '3204014803900004',
    unit: 'Kader Posyandu & Kesehatan Desa',
  },
  PETUGAS_LINGKUNGAN: {
    name: 'Dedi Kurniawan',
    email: 'lingkungan@desasejahtera.desa.id',
    nik: '3204011911890005',
    unit: 'Satgas Kebersihan & Sanitasi',
  },
  PENGELOLA_EKONOMI: {
    name: 'Budi Santoso, S.E',
    email: 'ekonomi@desasejahtera.desa.id',
    nik: '3204012206860006',
    unit: 'BUMDes & Pemberdayaan Ekonomi',
  },
  MASYARAKAT: {
    name: 'Rina Kusuma',
    email: 'rina.kusuma@warga.desa.id',
    nik: '3204016108950007',
    unit: 'Dusun Krajan RT 02 / RW 01',
  },
};

export const DEMO_METRICS: DemoStatMetric[] = [
  {
    id: 'penduduk',
    label: 'Total Penduduk',
    value: '3.842',
    sublabel: '1.946 Laki-laki · 1.896 Perempuan',
    delta: '+1,4% semester ini',
    trend: 'up',
    module: 'Penduduk',
  },
  {
    id: 'kk',
    label: 'Kepala Keluarga',
    value: '1.124',
    sublabel: 'Tersebar di 4 Dusun · 16 RW',
    delta: '+12 KK baru',
    trend: 'up',
    module: 'Penduduk',
  },
  {
    id: 'surat',
    label: 'Pengajuan Surat',
    value: '142',
    sublabel: '118 selesai · 24 dalam proses',
    delta: 'Rata-rata 4 jam selesai',
    trend: 'up',
    module: 'Administrasi',
  },
  {
    id: 'umkm',
    label: 'UMKM Terdaftar',
    value: '68',
    sublabel: '214 produk lokal terverifikasi',
    delta: '+9 unit usaha kuartal ini',
    trend: 'up',
    module: 'Ekonomi',
  },
  {
    id: 'tani',
    label: 'Kelompok Tani',
    value: '14',
    sublabel: '312 anggota aktif · 245 Ha lahan',
    delta: 'Musim tanam II berjalan',
    trend: 'neutral',
    module: 'Ekonomi',
  },
  {
    id: 'wisata',
    label: 'Destinasi Wisata',
    value: '6',
    sublabel: '1.480 kunjungan bulan berjalan',
    delta: '+18% kunjungan',
    trend: 'up',
    module: 'Ekonomi',
  },
  {
    id: 'kesehatan',
    label: 'Kegiatan Posyandu',
    value: '18',
    sublabel: '286 balita · 42 ibu hamil terpantau',
    delta: '94,2% cakupan imunisasi',
    trend: 'up',
    module: 'Kesehatan',
  },
  {
    id: 'lingkungan',
    label: 'Laporan Lingkungan',
    value: '27',
    sublabel: '21 ditangani · 6 tahap tindak lanjut',
    delta: '77,8% rasio penyelesaian',
    trend: 'up',
    module: 'Lingkungan',
  },
];

export const DEMO_MONTHLY_CHART: MonthlyServiceChartPoint[] = [
  { bulan: 'Jun', pengajuanSurat: 96, suratSelesai: 92, laporanLingkungan: 14 },
  { bulan: 'Jul', pengajuanSurat: 112, suratSelesai: 108, laporanLingkungan: 19 },
  { bulan: 'Agu', pengajuanSurat: 128, suratSelesai: 121, laporanLingkungan: 16 },
  { bulan: 'Sep', pengajuanSurat: 118, suratSelesai: 115, laporanLingkungan: 22 },
  { bulan: 'Okt', pengajuanSurat: 134, suratSelesai: 129, laporanLingkungan: 24 },
  { bulan: 'Nov', pengajuanSurat: 142, suratSelesai: 118, laporanLingkungan: 27 },
];

export const DEMO_SECTOR_CHART: SectorDistributionPoint[] = [
  { sektor: 'Kuliner & Olahan', jumlah: 26, target: 30 },
  { sektor: 'Kerajinan & Batik', jumlah: 18, target: 20 },
  { sektor: 'Agribisnis', jumlah: 14, target: 18 },
  { sektor: 'Jasa & Niaga', jumlah: 10, target: 15 },
];

export const DEMO_ACTIVITIES: ActivityRecord[] = [
  {
    id: 'act-1',
    kode: 'REG-2026-1142',
    aktivitas: 'Pengajuan Surat Keterangan Domisili',
    pemohon: 'Rina Kusuma (Dusun Krajan)',
    modul: 'Administrasi',
    status: 'Menunggu Verifikasi',
    waktu: '14 menit lalu',
    isDemo: true,
  },
  {
    id: 'act-2',
    kode: 'UMKM-068',
    aktivitas: 'Pendaftaran Produk Madu Hutan Desa',
    pemohon: 'Koperasi Tani Mulya',
    modul: 'Ekonomi',
    status: 'Disetujui',
    waktu: '1 jam lalu',
    isDemo: true,
  },
  {
    id: 'act-3',
    kode: 'ENV-2026-027',
    aktivitas: 'Laporan Saluran Drainase Tersumbat RW 04',
    pemohon: 'Slamet Riyadi',
    modul: 'Lingkungan',
    status: 'Dalam Proses',
    waktu: '3 jam lalu',
    isDemo: true,
  },
  {
    id: 'act-4',
    kode: 'POS-11-04',
    aktivitas: 'Penimbangan Balita & Imunisasi Posyandu Melati',
    pemohon: 'Bidan Ratna Dewi',
    modul: 'Kesehatan',
    status: 'Terjadwal',
    waktu: 'Besok, 08:00 WIB',
    isDemo: true,
  },
  {
    id: 'act-5',
    kode: 'REG-2026-1141',
    aktivitas: 'Pengajuan Surat Keterangan Usaha (SKU)',
    pemohon: 'Wahyu Pratama (Dusun Selatan)',
    modul: 'Administrasi',
    status: 'Disetujui',
    waktu: 'Kemarin, 15:20 WIB',
    isDemo: true,
  },
  {
    id: 'act-6',
    kode: 'ENV-2026-026',
    aktivitas: 'Pembersihan Titik Sampah Liar Jalan Melati',
    pemohon: 'Satgas Lingkungan Desa',
    modul: 'Lingkungan',
    status: 'Disetujui',
    waktu: '2 hari lalu',
    isDemo: true,
  },
];

export const DEMO_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    judul: 'Permohonan Surat Baru (DEMO)',
    pesan: 'REG-2026-1142 Surat Domisili atas nama Rina Kusuma menunggu verifikasi operator.',
    waktu: '14 menit lalu',
    modul: 'Administrasi',
    dibaca: false,
  },
  {
    id: 'notif-2',
    judul: 'Laporan Drainase Diterima (DEMO)',
    pesan: 'ENV-2026-027 telah ditugaskan ke Petugas Lingkungan wilayah RW 04.',
    waktu: '3 jam lalu',
    modul: 'Lingkungan',
    dibaca: false,
  },
  {
    id: 'notif-3',
    judul: 'Jadwal Posyandu Melati (DEMO)',
    pesan: 'Rekap persiapan penimbangan balita periode November siap ditinjau.',
    waktu: 'Kemarin',
    modul: 'Kesehatan',
    dibaca: true,
  },
];

export const PERMISSION_MATRIX: PermissionMatrixRow[] = [
  {
    modul: 'Sistem & RBAC',
    fitur: 'Manajemen Pengguna, Role & Audit Log',
    roles: {
      SUPER_ADMIN: 'Penuh',
      KEPALA_DESA: 'Baca',
      OPERATOR_DESA: 'Terbatas',
      PETUGAS_KESEHATAN: 'Terbatas',
      PETUGAS_LINGKUNGAN: 'Terbatas',
      PENGELOLA_EKONOMI: 'Terbatas',
      MASYARAKAT: 'Terbatas',
    },
  },
  {
    modul: 'Administrasi Mandiri',
    fitur: 'Verifikasi, Persetujuan & Penerbitan Surat PDF',
    roles: {
      SUPER_ADMIN: 'Penuh',
      KEPALA_DESA: 'Baca & Setujui',
      OPERATOR_DESA: 'Penuh',
      PETUGAS_KESEHATAN: 'Terbatas',
      PETUGAS_LINGKUNGAN: 'Terbatas',
      PENGELOLA_EKONOMI: 'Terbatas',
      MASYARAKAT: 'Ajukan',
    },
  },
  {
    modul: 'Kependudukan',
    fitur: 'Data Penduduk & Kartu Keluarga (KK)',
    roles: {
      SUPER_ADMIN: 'Penuh',
      KEPALA_DESA: 'Baca',
      OPERATOR_DESA: 'Penuh',
      PETUGAS_KESEHATAN: 'Baca',
      PETUGAS_LINGKUNGAN: 'Terbatas',
      PENGELOLA_EKONOMI: 'Terbatas',
      MASYARAKAT: 'Terbatas',
    },
  },
  {
    modul: 'Ekonomi Lokal',
    fitur: 'Direktori UMKM, Kelompok Tani & Wisata Desa',
    roles: {
      SUPER_ADMIN: 'Penuh',
      KEPALA_DESA: 'Baca',
      OPERATOR_DESA: 'Baca',
      PETUGAS_KESEHATAN: 'Terbatas',
      PETUGAS_LINGKUNGAN: 'Terbatas',
      PENGELOLA_EKONOMI: 'Penuh',
      MASYARAKAT: 'Ajukan',
    },
  },
  {
    modul: 'Kesehatan Masyarakat',
    fitur: 'Data Posyandu, Balita & Ibu Hamil (Rahasia)',
    roles: {
      SUPER_ADMIN: 'Penuh',
      KEPALA_DESA: 'Baca',
      OPERATOR_DESA: 'Terbatas',
      PETUGAS_KESEHATAN: 'Penuh',
      PETUGAS_LINGKUNGAN: 'Terbatas',
      PENGELOLA_EKONOMI: 'Terbatas',
      MASYARAKAT: 'Terbatas',
    },
  },
  {
    modul: 'Lingkungan Desa',
    fitur: 'Pelaporan Sampah, Drainase & Peta Tindak Lanjut',
    roles: {
      SUPER_ADMIN: 'Penuh',
      KEPALA_DESA: 'Baca',
      OPERATOR_DESA: 'Baca',
      PETUGAS_KESEHATAN: 'Terbatas',
      PETUGAS_LINGKUNGAN: 'Penuh',
      PENGELOLA_EKONOMI: 'Terbatas',
      MASYARAKAT: 'Ajukan',
    },
  },
];

export const PHASE1_FOLDER_TREE = `smart-village/
├── prisma/
│   ├── schema.prisma          # Skema awal PostgreSQL (UUID, RBAC, Resident, ServiceRequest, AuditLog)
│   └── seed.ts                # Seeder role default & akun demonstrasi terenkripsi bcrypt
├── src/
│   ├── app/
│   │   ├── (public)/          # Layout & halaman publik desa (/, /profil-desa, /layanan, dll.)
│   │   ├── (auth)/            # Route autentikasi (/login, /register, /forgot-password)
│   │   ├── (dashboard)/       # Route pemerintah desa (/dashboard, /dashboard/*)
│   │   ├── (citizen)/         # Portal warga (/akun, /akun/pengajuan, /akun/riwayat)
│   │   └── api/
│   │       ├── auth/[...nextauth]/route.ts
│   │       └── health/route.ts
│   ├── components/
│   │   ├── ui/                # Komponen dasar (Button, Card, Input, Table, Dialog)
│   │   ├── layout/            # Sidebar, TopNavbar, Breadcrumb, PublicHeader
│   │   └── dashboard/         # StatisticCards, OverviewCharts, RecentActivities
│   ├── features/              # Business logic per domain (auth, residents, administration, dll.)
│   ├── lib/
│   │   ├── prisma/client.ts   # Singleton PrismaClient untuk Next.js Server Components
│   │   ├── auth/options.ts    # Konfigurasi Auth.js v5 Credentials + bcrypt + JWT session
│   │   ├── permissions/rbac.ts# Helper validasi role & permission server-side
│   │   └── validations/       # Skema validasi Zod
│   └── types/                 # Definisi TypeScript & deklarasi session
├── .env.example
├── next.config.ts
└── package.json`;

export const PHASE1_PRISMA_PREVIEW = `generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum RoleCode {
  SUPER_ADMIN
  KEPALA_DESA
  OPERATOR_DESA
  PETUGAS_KESEHATAN
  PETUGAS_LINGKUNGAN
  PENGELOLA_EKONOMI
  MASYARAKAT
}

model Role {
  id          String           @id @default(uuid()) @db.Uuid
  code        RoleCode         @unique
  name        String
  description String?
  users       User[]
  permissions RolePermission[]
  createdAt   DateTime         @default(now())
  updatedAt   DateTime         @updatedAt
}

model Permission {
  id          String           @id @default(uuid()) @db.Uuid
  code        String           @unique
  module      String
  description String?
  roles       RolePermission[]
  createdAt   DateTime         @default(now())
}

model User {
  id           String     @id @default(uuid()) @db.Uuid
  email        String     @unique
  passwordHash String
  fullName     String
  nik          String?    @unique @db.VarChar(16)
  isActive     Boolean    @default(true)
  roleId       String     @db.Uuid
  role         Role       @relation(fields: [roleId], references: [id])
  resident     Resident?
  auditLogs    AuditLog[]
  deletedAt    DateTime?
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  @@index([email])
  @@index([roleId])
}`;
