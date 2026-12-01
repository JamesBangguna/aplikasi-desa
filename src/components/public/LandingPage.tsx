import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  FileText,
  HeartPulse,
  Leaf,
  Menu,
  Sprout,
  Store,
  X,
} from 'lucide-react';
import { ResilientImage } from '../shared/ResilientImage';
import type { RoleKey } from '../../types/smartVillage';

interface LandingPageProps {
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onQuickDemoDashboard: (role?: RoleKey) => void;
}

const VILLAGE_PILLARS = [
  {
    number: '01',
    title: 'Pelayanan Administrasi Mandiri',
    summary:
      'Pengajuan 12 jenis surat resmi desa secara daring dengan nomor registrasi otomatis, alur verifikasi operator, persetujuan Kepala Desa, dan arsip terintegrasi.',
    meta: 'Domisili · Usaha · KTP · KK · Kelahiran',
    icon: FileText,
  },
  {
    number: '02',
    title: 'Penguatan Ekonomi Lokal',
    summary:
      'Direktori UMKM desa terverifikasi, pencatatan kelompok tani beserta jadwal tanam dan panen, serta etalase potensi destinasi wisata lokal.',
    meta: 'UMKM · Kelompok Tani · Pariwisata',
    icon: Store,
  },
  {
    number: '03',
    title: 'Pemantauan Kesehatan Masyarakat',
    summary:
      'Pencatatan kegiatan Posyandu, penimbangan balita, ibu hamil, dan cakupan imunisasi dengan pembatasan akses data rahasia berbasis peran petugas.',
    meta: 'Posyandu · Imunisasi · Statistik Agregat',
    icon: HeartPulse,
  },
  {
    number: '04',
    title: 'Pemantauan Lingkungan Desa',
    summary:
      'Kanal pelaporan warga untuk titik sampah liar, drainase, sanitasi, dan kerusakan jalan lingkungan lengkap dengan tindak lanjut petugas lapangan.',
    meta: 'Sanitasi · Drainase · Pemetaan Titik',
    icon: Leaf,
  },
];

const NEWS_ITEMS = [
  {
    id: 'news-1',
    category: 'Administrasi',
    date: '28 Nov 2026',
    title: 'Uji Coba Pelayanan Surat Domisili dan SKU Daring Mulai Diterapkan di Balai Desa',
    excerpt:
      'Warga kini dapat memantau status permohonan surat secara bertahap mulai dari pengajuan hingga persetujuan Kepala Desa.',
  },
  {
    id: 'news-2',
    category: 'Kesehatan',
    date: '24 Nov 2026',
    title: 'Jadwal Posyandu Serentak RW 01 hingga RW 08 dan Pemantauan Gizi Balita',
    excerpt:
      'Kader kesehatan desa menyiapkan layanan penimbangan berkala dan imunisasi dasar untuk memastikan cakupan merata.',
  },
  {
    id: 'news-3',
    category: 'Ekonomi',
    date: '19 Nov 2026',
    title: 'Pendataan Ulang Produk Unggulan UMKM dan Kelompok Tani Musim Tanam Kedua',
    excerpt:
      'BUMDes membuka pendaftaran verifikasi katalog bagi pelaku usaha kuliner, kerajinan bambu, dan kelompok tani padi organik.',
  },
];

export function LandingPage({ onOpenAuth, onQuickDemoDashboard }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsFilter, setNewsFilter] = useState<'Semua' | 'Administrasi' | 'Kesehatan' | 'Ekonomi'>('Semua');

  const filteredNews =
    newsFilter === 'Semua'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === newsFilter);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#beranda"
            className="text-lg font-bold tracking-tight text-[#166534] whitespace-nowrap shrink-0"
          >
            SMART VILLAGE
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#profil"
              className="hover:text-[#166534] transition-colors whitespace-nowrap shrink-0"
            >
              Profil Desa
            </a>
            <a
              href="#layanan"
              className="hover:text-[#166534] transition-colors whitespace-nowrap shrink-0"
            >
              Layanan
            </a>
            <a
              href="#ekonomi"
              className="hover:text-[#166534] transition-colors whitespace-nowrap shrink-0"
            >
              Ekonomi
            </a>
            <a
              href="#kesehatan"
              className="hover:text-[#166534] transition-colors whitespace-nowrap shrink-0"
            >
              Kesehatan
            </a>
            <a
              href="#lingkungan"
              className="hover:text-[#166534] transition-colors whitespace-nowrap shrink-0"
            >
              Lingkungan
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532d] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Masuk Portal
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigasi"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-medium text-slate-700">
              <a href="#profil" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Profil Desa
              </a>
              <a href="#layanan" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Layanan
              </a>
              <a href="#ekonomi" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Ekonomi
              </a>
              <a href="#kesehatan" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Kesehatan
              </a>
              <a href="#lingkungan" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Lingkungan
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('login');
              }}
              className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#166534] rounded-lg cursor-pointer"
            >
              Masuk Portal
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="beranda" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-medium text-[#166534] tracking-wide mb-4">
                  Pemerintah Desa Sejahtera · Sistem Informasi Terpadu · Phase 1 DEMO
                </p>
                <h1
                  className="font-bold text-[#1E293B] tracking-tight leading-[1.12] max-w-xl"
                  style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.4rem)', textWrap: 'balance' }}
                >
                  Tata Kelola Desa Digital yang Transparan dan Terukur
                </h1>
                <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
                  Satu platform terpadu untuk melayani pengajuan surat warga secara mandiri,
                  memperkuat ekonomi UMKM dan pertanian lokal, memantau kesehatan Posyandu, serta
                  menjaga kualitas lingkungan desa.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onQuickDemoDashboard('SUPER_ADMIN')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532d] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Buka Dashboard Admin DEMO</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#1E293B] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Registrasi Akun Warga
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src="/src/assets/images/hero_smart_village_1796094849271.jpg"
                  alt="Balai Desa Sejahtera dikelilingi terasering sawah hijau"
                  fallbackTitle="Balai Desa Digital Sejahtera"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                  <p className="text-xs font-medium text-[#EAB308]">
                    Portal Layanan Pemerintah Desa
                  </p>
                  <p className="text-sm text-white/95 mt-1">
                    Pusat Pelayanan Terpadu Balai Desa Sejahtera · Buka Senin–Jumat 08:00–15:30 WIB
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column Civic KPI strip below hero */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500">Total Penduduk · DEMO</p>
              <p className="text-2xl font-bold text-[#1E293B] tabular-nums mt-1">3.842 Jiwa</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Kepala Keluarga · DEMO</p>
              <p className="text-2xl font-bold text-[#1E293B] tabular-nums mt-1">1.124 KK</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Pelaku UMKM Aktif · DEMO</p>
              <p className="text-2xl font-bold text-[#1E293B] tabular-nums mt-1">68 Usaha</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Jenis Surat Mandiri · DEMO</p>
              <p className="text-2xl font-bold text-[#1E293B] tabular-nums mt-1">12 Layanan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Profil & 4 Pilar Layanan */}
      <section id="profil" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div id="layanan" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#166534] mb-2">Arsitektur Layanan Desa</p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#1E293B] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Empat Pilar Terintegrasi dalam Satu Basis Data
            </h2>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Setiap modul dirancang saling terhubung dengan pengendalian hak akses berbasis peran
              (RBAC) agar keamanan data kependudukan dan kesehatan masyarakat tetap terjaga.
            </p>
            <div className="mt-6 p-5 bg-white border border-slate-200 rounded-xl">
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-[#166534] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#1E293B]">Kantor Desa Sejahtera</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Jl. Raya Balai Desa No. 01, Kec. Harmoni
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl">
            {VILLAGE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.number} className="p-6 flex items-start gap-5">
                  <div className="w-10 h-10 rounded-lg bg-[#166534]/10 text-[#166534] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#1E293B]">
                        {pillar.number}. {pillar.title}
                      </h3>
                      <span className="text-xs text-slate-500">{pillar.meta}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pillar.summary}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ekonomi Lokal Showcase */}
      <section id="ekonomi" className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#166534] mb-2">
                Penguatan Ekonomi Lokal · DEMO
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E293B] tracking-tight">
                Potensi UMKM, Pertanian, dan Wisata Desa
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onQuickDemoDashboard('PENGELOLA_EKONOMI')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#166534] hover:text-[#14532d] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Kelola Data Ekonomi DEMO</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <ResilientImage
                  src="/src/assets/images/village_umkm_craft_1796094849552.jpg"
                  alt="Produk kerajinan anyaman bambu, batik indigo, dan madu hutan UMKM desa"
                  fallbackTitle="Produk Unggulan UMKM Desa"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-500">UMKM Desa · 68 Unit Usaha</p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#1E293B]">
                    Direktori Produk & Katalog Lokal
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Batik tulis alami, anyaman bambu, dan madu hutan siap dipasarkan langsung dengan
                    kontak WhatsApp pelaku usaha.
                  </p>
                </div>
              </div>
            </article>

            <article className="bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <ResilientImage
                  src="/src/assets/images/village_agriculture_harvest_1796094849990.jpg"
                  alt="Lahan pertanian terasering padi organik desa"
                  fallbackTitle="Pertanian & Kelompok Tani"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-500">Pertanian · 14 Kelompok Tani</p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#1E293B]">
                    Kalender Tanam & Hasil Panen
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Pemantauan komoditas padi organik, kebutuhan pupuk bersubsidi, serta proyeksi
                    hasil panen per dusun.
                  </p>
                </div>
              </div>
            </article>

            <article className="bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <ResilientImage
                  src="/src/assets/images/village_eco_tourism_1796094850013.jpg"
                  alt="Destinasi ekowisata sungai dan lembah hijau desa"
                  fallbackTitle="Destinasi Wisata Desa"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-500">Pariwisata · 6 Destinasi</p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#1E293B]">
                    Ekowisata & Agenda Budaya
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Informasi titik lokasi wisata, tarif retribusi resmi, fasilitas penginapan
                    warga, dan jadwal acara desa.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Kesehatan, Lingkungan & Berita */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Ringkasan Kesehatan & Lingkungan Publik */}
          <div className="lg:col-span-5 space-y-6">
            <div id="kesehatan" className="p-6 bg-white border border-slate-200 rounded-xl">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-[#1E293B]">
                  Ringkasan Kesehatan Publik
                </h3>
                <span className="text-xs text-slate-500">Agregat Anonim · DEMO</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Rekapitulasi terbuka kegiatan Posyandu tanpa membuka data identitas medis individu.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">Balita Terpantau</p>
                  <p className="text-xl font-bold text-[#1E293B] tabular-nums mt-0.5">286 Anak</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Cakupan Imunisasi</p>
                  <p className="text-xl font-bold text-[#166534] tabular-nums mt-0.5">94,2%</p>
                </div>
              </div>
            </div>

            <div id="lingkungan" className="p-6 bg-white border border-slate-200 rounded-xl">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-[#1E293B]">
                  Pemantauan Lingkungan Desa
                </h3>
                <span className="text-xs text-slate-500">Laporan Warga · DEMO</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Kolaborasi pelaporan sampah liar, saluran drainase, dan pemeliharaan fasilitas
                sanitasi desa.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">Laporan Selesai</p>
                  <p className="text-xl font-bold text-[#1E293B] tabular-nums mt-0.5">
                    21 dari 27
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Waktu Respons Rata-rata</p>
                  <p className="text-xl font-bold text-[#166534] tabular-nums mt-0.5">18 Jam</p>
                </div>
              </div>
            </div>
          </div>

          {/* Berita & Pengumuman */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-bold text-[#1E293B]">Berita & Pengumuman Desa</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Informasi resmi pemerintah desa dan agenda masyarakat
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
                {(['Semua', 'Administrasi', 'Kesehatan', 'Ekonomi'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setNewsFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      newsFilter === tab
                        ? 'bg-white text-[#1E293B] shadow-sm'
                        : 'text-slate-600 hover:text-[#1E293B]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredNews.map((item) => (
                <article key={item.id} className="py-5 first:pt-4 last:pb-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#166534]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>
                  <h4 className="mt-1.5 text-base font-semibold text-[#1E293B]">{item.title}</h4>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Civic Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Sprout className="w-5 h-5 text-[#166534]" />
            <div>
              <p className="text-sm font-bold text-[#1E293B]">SMART VILLAGE — Desa Sejahtera</p>
              <p className="text-xs text-slate-500">
                Sistem Informasi Desa Terpadu · Phase 1 Fondasi Arsitektur & Dashboard DEMO
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="hover:text-[#166534] cursor-pointer"
            >
              Login Perangkat Desa
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="hover:text-[#166534] cursor-pointer"
            >
              Pendaftaran Warga
            </button>
            <span>© 2026 Pemerintah Desa Sejahtera</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
