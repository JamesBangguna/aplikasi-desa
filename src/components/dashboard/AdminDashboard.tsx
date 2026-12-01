import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Database,
  ExternalLink,
  FolderTree,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Search,
  Shield,
  Users,
  X,
} from 'lucide-react';
import {
  DEMO_ACTIVITIES,
  DEMO_METRICS,
  DEMO_MONTHLY_CHART,
  DEMO_NOTIFICATIONS,
  DEMO_SECTOR_CHART,
  DEMO_USERS,
  PERMISSION_MATRIX,
  PHASE1_FOLDER_TREE,
  PHASE1_PRISMA_PREVIEW,
  ROLES,
} from '../../data/phase1DemoData';
import { ResilientImage } from '../shared/ResilientImage';
import type { ActivityRecord, NotificationItem, RoleKey, UserSession } from '../../types/smartVillage';

interface AdminDashboardProps {
  session: UserSession;
  onSwitchRole: (role: RoleKey) => void;
  onGoPublic: () => void;
  onLogout: () => void;
}

type DashboardTab = 'overview' | 'architecture' | 'rbac' | 'roadmap';

const PHASE_ROADMAP = [
  {
    phase: 'Phase 1',
    title: 'Project Foundation & Dashboard DEMO',
    status: 'Aktif Saat Ini',
    items: 'Next.js 15 App Router, TypeScript, Tailwind CSS, Prisma + PostgreSQL, Auth.js + bcrypt, Layout & Dashboard DEMO.',
  },
  {
    phase: 'Phase 2',
    title: 'Core System & User Management',
    status: 'Berikutnya',
    items: 'CRUD Pengguna, Manajemen Role & Permission dinamis, Middleware otorisasi API, Audit Log aktivitas.',
  },
  {
    phase: 'Phase 3',
    title: 'Pelayanan Administrasi Mandiri',
    status: 'Terjadwal',
    items: 'Data Penduduk & KK, 12 Jenis Pengajuan Surat, Verifikasi Operator, Approval Kepala Desa, PDF + QR Code.',
  },
  {
    phase: 'Phase 4',
    title: 'Penguatan Ekonomi Lokal',
    status: 'Terjadwal',
    items: 'Direktori & Katalog UMKM, Kelompok Tani & Jadwal Panen, Direktori Wisata Desa.',
  },
  {
    phase: 'Phase 5',
    title: 'Kesehatan Masyarakat & Lingkungan',
    status: 'Terjadwal',
    items: 'Data Posyandu & Penimbangan Balita (akses terbatas), Pelaporan Lingkungan & Peta Leaflet OpenStreetMap.',
  },
  {
    phase: 'Phase 6',
    title: 'Reporting & Export',
    status: 'Terjadwal',
    items: 'Analitik Lintas Sektor, Export PDF & ExcelJS, Pusat Notifikasi Real-time.',
  },
  {
    phase: 'Phase 7',
    title: 'Testing & Production Deployment',
    status: 'Terjadwal',
    items: 'Unit & Integration Test, API & RBAC Security Audit, Optimasi Responsif, Deploy Vercel + Managed PostgreSQL.',
  },
];

export function AdminDashboard({
  session,
  onSwitchRole,
  onGoPublic,
  onLogout,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(DEMO_NOTIFICATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<
    'Semua' | 'Administrasi' | 'Ekonomi' | 'Kesehatan' | 'Lingkungan'
  >('Semua');
  const [isSimulatingLoading, setIsSimulatingLoading] = useState(false);
  const [copiedTarget, setCopiedTarget] = useState<'tree' | 'prisma' | null>(null);

  const unreadCount = notifications.filter((n) => !n.dibaca).length;

  const filteredActivities = useMemo(() => {
    return DEMO_ACTIVITIES.filter((item) => {
      const matchesModule = moduleFilter === 'Semua' || item.modul === moduleFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.kode.toLowerCase().includes(q) ||
        item.aktivitas.toLowerCase().includes(q) ||
        item.pemohon.toLowerCase().includes(q);
      return matchesModule && matchesSearch;
    });
  }, [moduleFilter, searchQuery]);

  const handleCopy = async (text: string, target: 'tree' | 'prisma') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 1800);
    } catch {
      setCopiedTarget(null);
    }
  };

  const triggerLoadingPreview = () => {
    setIsSimulatingLoading(true);
    setTimeout(() => setIsSimulatingLoading(false), 750);
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, dibaca: true })));
  };

  const activeTabLabel =
    activeTab === 'overview'
      ? 'Ringkasan Desa (DEMO)'
      : activeTab === 'architecture'
        ? 'Arsitektur & Prisma'
        : activeTab === 'rbac'
          ? 'Hak Akses & Pengguna'
          : 'Tahapan Pengembangan';

  const renderStatus = (status: ActivityRecord['status']) => {
    if (status === 'Disetujui') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    if (status === 'Menunggu Verifikasi') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
        <RefreshCw className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  };

  const navItems: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Ringkasan DEMO', icon: LayoutDashboard },
    { id: 'architecture', label: 'Arsitektur & Prisma', icon: Database },
    { id: 'rbac', label: 'RBAC & Pengguna', icon: Shield },
    { id: 'roadmap', label: 'Tahapan Phase 1–7', icon: Layers },
  ];

  const isCitizenRole = session.role === 'MASYARAKAT';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar 260px */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[260px] bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-16 px-6 border-b border-slate-200 flex items-center justify-between">
            <span className="text-base font-bold tracking-tight text-[#166534] whitespace-nowrap">
              SMART VILLAGE
            </span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-500 hover:text-slate-700 cursor-pointer"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4 py-5">
            <p className="px-3 text-xs font-medium text-slate-400 mb-2">Navigasi Phase 1</p>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#166534] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="px-3 text-xs font-medium text-slate-400 mb-2">Akses Cepat</p>
              <button
                type="button"
                onClick={onGoPublic}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-[#1E293B] cursor-pointer"
              >
                <span>Portal Publik Desa</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 mb-3">
            {session.avatarUrl ? (
              <ResilientImage
                src={session.avatarUrl}
                alt={session.name}
                className="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-lg bg-[#166534]/10 text-[#166534] font-bold text-xs flex items-center justify-center shrink-0">
                {session.name
                  .split(' ')
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join('')}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#1E293B] truncate">{session.name}</p>
              <p className="text-xs text-slate-500 truncate">{session.roleLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 cursor-pointer"
              aria-label="Buka menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm truncate">
              <span className="text-slate-400">Dashboard</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#1E293B] truncate">{activeTabLabel}</span>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Active Role Switcher for Testing RBAC */}
            <div className="relative">
              <label htmlFor="role-switcher" className="sr-only">
                Ganti Peran Uji RBAC
              </label>
              <select
                id="role-switcher"
                value={session.role}
                onChange={(e) => onSwitchRole(e.target.value as RoleKey)}
                className="appearance-none bg-slate-50 border border-slate-200 rounded-lg pl-3 pr-8 py-1.5 text-xs font-semibold text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#166534]/30 cursor-pointer"
              >
                {(Object.keys(ROLES) as RoleKey[]).map((key) => (
                  <option key={key} value={key}>
                    Peran: {ROLES[key].label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Notification Center */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Pusat notifikasi"
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#166534] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-lg p-4 z-50">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-xs font-bold text-[#1E293B]">Notifikasi (DEMO)</span>
                    <button
                      type="button"
                      onClick={markAllRead}
                      className="text-xs font-medium text-[#166534] hover:underline cursor-pointer"
                    >
                      Tandai dibaca
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <div key={n.id} className="py-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#1E293B]">{n.judul}</span>
                          <span className="text-slate-400">{n.waktu}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.pesan}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Role Access Notice if Citizen */}
          {isCitizenRole && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-amber-900">
                  Mode Pengujian Peran Masyarakat (RBAC Terbatas)
                </p>
                <p className="text-xs text-amber-800 mt-0.5">
                  Peran Masyarakat hanya berwenang melihat statistik publik agregat dan mengajukan
                  surat mandiri. Ganti peran di pojok kanan atas untuk menguji akses Perangkat Desa.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSwitchRole('SUPER_ADMIN')}
                className="px-3.5 py-2 text-xs font-semibold text-amber-950 bg-amber-200/70 hover:bg-amber-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Kembali ke Super Admin
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <>
              {/* Header + DEMO Notice */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#166534]">DATA DEMONSTRASI (DEMO)</span>
                    <span aria-hidden="true">·</span>
                    <span>Phase 1: Fondasi Sistem</span>
                    <span aria-hidden="true">·</span>
                    <span>Aktif sebagai {session.roleLabel}</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold text-[#1E293B] mt-1">
                    Dashboard Pemerintah Desa Sejahtera
                  </h1>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={triggerLoadingPreview}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Simulasi Muat Data</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('architecture')}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#166534] hover:bg-[#14532d] rounded-lg transition-colors cursor-pointer"
                  >
                    <Database className="w-3.5 h-3.5" />
                    <span>Lihat Prisma Schema</span>
                  </button>
                </div>
              </div>

              {/* 8 KPI Statistic Cards */}
              <section aria-label="Statistik Utama Desa (DEMO)">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {DEMO_METRICS.map((metric) => (
                    <div
                      key={metric.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-600">{metric.label}</span>
                        <span className="font-mono text-[11px] text-slate-400">DEMO</span>
                      </div>
                      <p className="mt-3 text-2xl font-bold text-[#1E293B] tabular-nums">
                        {isCitizenRole && metric.module === 'Kesehatan' ? 'Agregat 94,2%' : metric.value}
                      </p>
                      <div className="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-500 space-y-0.5">
                        <p className="truncate">
                          {isCitizenRole && metric.module === 'Kesehatan'
                            ? 'Detail individu dirahasiakan (RBAC)'
                            : metric.sublabel}
                        </p>
                        <p className="text-[#166534] font-medium">{metric.delta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 2 Recharts Visualizations */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                    <div>
                      <h2 className="text-base font-bold text-[#1E293B]">
                        Tren Pelayanan Administrasi & Laporan Lingkungan
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Statistik bulanan Juni–November 2026 · Data DEMO
                      </p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Recharts Area</span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={DEMO_MONTHLY_CHART}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="bulan" tick={{ fontSize: 12, fill: '#64748B' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #E2E8F0',
                            fontSize: '12px',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="pengajuanSurat"
                          name="Pengajuan Surat"
                          stroke="#166534"
                          fill="#166534"
                          fillOpacity={0.14}
                          strokeWidth={2}
                        />
                        <Area
                          type="monotone"
                          dataKey="suratSelesai"
                          name="Surat Selesai"
                          stroke="#10B981"
                          fill="#10B981"
                          fillOpacity={0.12}
                          strokeWidth={2}
                        />
                        <Area
                          type="monotone"
                          dataKey="laporanLingkungan"
                          name="Laporan Lingkungan"
                          stroke="#EAB308"
                          fill="#EAB308"
                          fillOpacity={0.15}
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div>
                      <h2 className="text-base font-bold text-[#1E293B]">
                        Sebaran Sektor UMKM Desa
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Unit usaha terverifikasi vs target pembinaan · DEMO
                      </p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Recharts Bar</span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={DEMO_SECTOR_CHART}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="sektor" tick={{ fontSize: 11, fill: '#64748B' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #E2E8F0',
                            fontSize: '12px',
                          }}
                        />
                        <Bar
                          dataKey="jumlah"
                          name="UMKM Terdaftar"
                          fill="#166534"
                          radius={[4, 4, 0, 0]}
                        />
                        <Bar
                          dataKey="target"
                          name="Target Pembinaan"
                          fill="#EAB308"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </section>

              {/* Recent Activities Table */}
              <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-bold text-[#1E293B]">
                      Aktivitas Terkini Lintas Modul (DEMO)
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Pratinjau tabel operasional untuk verifikasi dan tindak lanjut perangkat desa
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari kode atau pemohon..."
                        className="pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg w-full sm:w-56 focus:outline-none focus:ring-2 focus:ring-[#166534]/30"
                      />
                    </div>
                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
                      {(['Semua', 'Administrasi', 'Ekonomi', 'Kesehatan', 'Lingkungan'] as const).map(
                        (mod) => (
                          <button
                            key={mod}
                            type="button"
                            onClick={() => setModuleFilter(mod)}
                            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              moduleFilter === mod
                                ? 'bg-white text-[#1E293B] shadow-sm'
                                : 'text-slate-600 hover:text-[#1E293B]'
                            }`}
                          >
                            {mod}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {isSimulatingLoading ? (
                  <div className="p-6 space-y-3" aria-busy="true">
                    {[1, 2, 3, 4].map((row) => (
                      <div
                        key={row}
                        className="h-10 bg-slate-100 rounded-lg animate-pulse"
                      />
                    ))}
                  </div>
                ) : filteredActivities.length === 0 ? (
                  <div className="p-10 text-center">
                    <p className="text-sm font-semibold text-[#1E293B]">
                      Tidak ada aktivitas yang cocok dengan filter
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Ubah kata kunci pencarian atau pilih kategori modul lainnya.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setModuleFilter('Semua');
                      }}
                      className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#166534] rounded-lg cursor-pointer"
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
                          <th className="py-3 px-5">Kode</th>
                          <th className="py-3 px-4">Aktivitas</th>
                          <th className="py-3 px-4">Pemohon / Pelaksana</th>
                          <th className="py-3 px-4">Modul</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-5 text-right">Waktu</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {filteredActivities.map((row) => (
                          <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3 px-5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                              {row.kode}
                            </td>
                            <td className="py-3 px-4 font-medium text-[#1E293B]">
                              {row.aktivitas}
                            </td>
                            <td className="py-3 px-4 text-slate-600">{row.pemohon}</td>
                            <td className="py-3 px-4 text-xs text-slate-500">{row.modul}</td>
                            <td className="py-3 px-4 whitespace-nowrap">{renderStatus(row.status)}</td>
                            <td className="py-3 px-5 text-right text-xs text-slate-500 tabular-nums whitespace-nowrap">
                              {row.waktu}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h1 className="text-xl font-bold text-[#1E293B]">
                  Arsitektur Next.js 15+ App Router & Skema Prisma PostgreSQL (Phase 1)
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Struktur modular menggunakan Route Groups App Router, Route Handlers REST API,
                  Prisma ORM dengan UUID primary key, serta Auth.js + bcrypt.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                  <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FolderTree className="w-4 h-4 text-[#166534]" />
                      <h2 className="text-sm font-bold text-[#1E293B]">Struktur Folder Proyek</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(PHASE1_FOLDER_TREE, 'tree')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534] cursor-pointer"
                    >
                      {copiedTarget === 'tree' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-5 text-xs font-mono text-slate-700 overflow-x-auto leading-relaxed bg-slate-50/50 flex-1">
                    {PHASE1_FOLDER_TREE}
                  </pre>
                </div>

                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                  <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-[#166534]" />
                      <h2 className="text-sm font-bold text-[#1E293B]">
                        Cuplikan prisma/schema.prisma (UUID & RBAC)
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(PHASE1_PRISMA_PREVIEW, 'prisma')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534] cursor-pointer"
                    >
                      {copiedTarget === 'prisma' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-5 text-xs font-mono text-slate-700 overflow-x-auto leading-relaxed bg-slate-50/50 flex-1">
                    {PHASE1_PRISMA_PREVIEW}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rbac' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-bold text-[#1E293B]">
                    Matriks Role-Based Access Control (RBAC)
                  </h1>
                  <p className="text-sm text-slate-600 mt-1">
                    Sesi aktif saat ini: <span className="font-semibold">{session.roleLabel}</span>{' '}
                    ({DEMO_USERS[session.role].unit})
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Users className="w-4 h-4 text-[#166534]" />
                  <span className="tabular-nums">
                    {ROLES[session.role].permissions.length} permission aktif
                  </span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="text-sm font-bold text-[#1E293B] mb-3">
                  Permission yang Dimiliki {session.roleLabel}
                </h2>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-700">
                  {ROLES[session.role].permissions.map((perm, idx) => (
                    <span key={perm} className="inline-flex items-center gap-2">
                      <span>{perm}</span>
                      {idx < ROLES[session.role].permissions.length - 1 && (
                        <span className="text-slate-300">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-semibold">
                        <th className="py-3 px-4">Modul</th>
                        <th className="py-3 px-4">Hak Akses</th>
                        {(Object.keys(ROLES) as RoleKey[]).map((key) => (
                          <th
                            key={key}
                            className={`py-3 px-3 whitespace-nowrap ${
                              session.role === key ? 'text-[#166534] bg-[#166534]/5' : ''
                            }`}
                          >
                            {ROLES[key].label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {PERMISSION_MATRIX.map((row) => (
                        <tr key={row.modul} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 font-semibold text-[#1E293B] whitespace-nowrap">
                            {row.modul}
                          </td>
                          <td className="py-3 px-4 text-slate-600">{row.fitur}</td>
                          {(Object.keys(ROLES) as RoleKey[]).map((key) => (
                            <td
                              key={key}
                              className={`py-3 px-3 whitespace-nowrap font-medium ${
                                session.role === key ? 'bg-[#166534]/5 text-[#166534]' : 'text-slate-600'
                              }`}
                            >
                              {row.roles[key]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'roadmap' && (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              <div className="p-6">
                <h1 className="text-xl font-bold text-[#1E293B]">
                  Peta Jalan Pengembangan SMART VILLAGE (Phase 1–7)
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Pengembangan dilaksanakan bertahap dan teruji sebelum melangkah ke fase berikutnya.
                </p>
              </div>
              {PHASE_ROADMAP.map((item) => (
                <div key={item.phase} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-[#166534]">{item.phase}</span>
                      <span className="text-slate-300">·</span>
                      <span
                        className={
                          item.status === 'Aktif Saat Ini'
                            ? 'font-semibold text-[#10B981]'
                            : 'text-slate-500'
                        }
                      >
                        {item.status}
                      </span>
                    </div>
                    <h2 className="text-base font-semibold text-[#1E293B] mt-1">{item.title}</h2>
                    <p className="text-sm text-slate-600 mt-1">{item.items}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
