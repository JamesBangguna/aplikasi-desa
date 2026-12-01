import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { DEMO_USERS, ROLES } from '../../data/phase1DemoData';
import type { RoleKey, UserSession } from '../../types/smartVillage';

interface AuthGatewayProps {
  initialMode?: 'login' | 'register';
  onBackToPublic: () => void;
  onAuthenticated: (session: UserSession) => void;
}

const ROLE_ORDER: RoleKey[] = [
  'SUPER_ADMIN',
  'KEPALA_DESA',
  'OPERATOR_DESA',
  'PETUGAS_KESEHATAN',
  'PETUGAS_LINGKUNGAN',
  'PENGELOLA_EKONOMI',
  'MASYARAKAT',
];

export function AuthGateway({
  initialMode = 'login',
  onBackToPublic,
  onAuthenticated,
}: AuthGatewayProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('admin@desasejahtera.desa.id');
  const [password, setPassword] = useState('SmartVillage2026!');
  const [fullName, setFullName] = useState('');
  const [nik, setNik] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Masukkan alamat email resmi atau email warga yang valid.');
      return;
    }

    if (password.length < 8) {
      setErrorMsg('Kata sandi minimal terdiri dari 8 karakter.');
      return;
    }

    if (mode === 'register') {
      if (fullName.trim().length < 3) {
        setErrorMsg('Nama lengkap wajib diisi minimal 3 karakter.');
        return;
      }
      if (!/^\d{16}$/.test(nik.trim())) {
        setErrorMsg('NIK harus terdiri dari tepat 16 digit angka.');
        return;
      }

      setSuccessMsg(
        'Akun warga berhasil divalidasi (simulasi Phase 1). Masuk sebagai Masyarakat...'
      );
      setTimeout(() => {
        onAuthenticated({
          id: `usr-${Date.now()}`,
          name: fullName.trim(),
          email: email.trim(),
          nik: nik.trim(),
          role: 'MASYARAKAT',
          roleLabel: ROLES.MASYARAKAT.label,
          unit: 'Warga Terdaftar (DEMO)',
        });
      }, 450);
      return;
    }

    const matchedRole =
      (Object.keys(DEMO_USERS) as RoleKey[]).find(
        (key) => DEMO_USERS[key].email.toLowerCase() === email.trim().toLowerCase()
      ) || 'SUPER_ADMIN';

    const profile = DEMO_USERS[matchedRole];
    onAuthenticated({
      id: `usr-${matchedRole.toLowerCase()}`,
      name: profile.name,
      email: profile.email,
      nik: profile.nik,
      role: matchedRole,
      roleLabel: ROLES[matchedRole].label,
      unit: profile.unit,
      avatarUrl:
        matchedRole === 'SUPER_ADMIN' || matchedRole === 'KEPALA_DESA'
          ? '/src/assets/images/avatar_kepala_desa_1796094850221.jpg'
          : undefined,
    });
  };

  const handleQuickRoleLogin = (roleKey: RoleKey) => {
    const profile = DEMO_USERS[roleKey];
    onAuthenticated({
      id: `usr-${roleKey.toLowerCase()}`,
      name: profile.name,
      email: profile.email,
      nik: profile.nik,
      role: roleKey,
      roleLabel: ROLES[roleKey].label,
      unit: profile.unit,
      avatarUrl:
        roleKey === 'SUPER_ADMIN' || roleKey === 'KEPALA_DESA'
          ? '/src/assets/images/avatar_kepala_desa_1796094850221.jpg'
          : undefined,
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToPublic}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#166534] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Portal Publik</span>
        </button>
        <span className="text-sm font-bold text-[#166534]">SMART VILLAGE</span>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Login / Register */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-6 w-fit">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'login' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-slate-600'
              }`}
            >
              Masuk Sistem
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg('');
                setEmail('');
                setPassword('');
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'register' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-slate-600'
              }`}
            >
              Registrasi Warga
            </button>
          </div>

          <h1 className="text-2xl font-bold text-[#1E293B]">
            {mode === 'login' ? 'Autentikasi Portal Desa' : 'Pendaftaran Akun Masyarakat'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {mode === 'login'
              ? 'Masuk dengan kredensial terverifikasi atau pilih peran demonstrasi di panel kanan.'
              : 'Lengkapi identitas kependudukan sesuai KTP untuk mengakses layanan mandiri desa.'}
          </p>

          {errorMsg && (
            <div
              role="alert"
              className="mt-5 p-3.5 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-700"
            >
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="mt-5 p-3.5 rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800"
            >
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Nama Lengkap Sesuai KTP
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Rina Kusuma"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#166534]/30 focus:border-[#166534]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Nomor Induk Kependudukan (NIK 16 Digit)
                  </label>
                  <input
                    type="text"
                    maxLength={16}
                    value={nik}
                    onChange={(e) => setNik(e.target.value.replace(/\D/g, ''))}
                    placeholder="320401xxxxxxxxxx"
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#166534]/30 focus:border-[#166534]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Alamat Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@desasejahtera.desa.id"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#166534]/30 focus:border-[#166534]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  className="w-full px-3.5 py-2.5 pr-10 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#166534]/30 focus:border-[#166534]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Tampilkan kata sandi"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532d] rounded-lg transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{mode === 'login' ? 'Masuk ke SMART VILLAGE' : 'Buat Akun Warga'}</span>
            </button>
          </form>

          <p className="mt-5 text-xs text-slate-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0" />
            <span>
              Pada arsitektur Next.js produksi, autentikasi menggunakan Auth.js session HTTP-only
              cookie dan hashing bcrypt.
            </span>
          </p>
        </section>

        {/* Quick RBAC Demo Switcher */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-lg font-bold text-[#1E293B]">
                Uji Peran Pengguna (RBAC DEMO)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Klik salah satu dari 7 peran untuk menguji kontrol akses dashboard Phase 1
              </p>
            </div>
            <UserCheck className="w-5 h-5 text-[#166534] shrink-0" />
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {ROLE_ORDER.map((roleKey) => {
              const role = ROLES[roleKey];
              const demoUser = DEMO_USERS[roleKey];
              return (
                <button
                  key={roleKey}
                  type="button"
                  onClick={() => handleQuickRoleLogin(roleKey)}
                  className="w-full py-3.5 px-3 -mx-3 rounded-lg hover:bg-slate-50 transition-colors text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]">
                      <span>{role.label}</span>
                      <span className="text-xs font-normal text-slate-400">·</span>
                      <span className="text-xs font-normal text-slate-500 truncate">
                        {demoUser.name}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{role.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#166534] whitespace-nowrap shrink-0">
                    Masuk →
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
