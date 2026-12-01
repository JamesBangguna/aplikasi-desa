import { useState } from 'react';
import { AuthGateway } from './components/auth/AuthGateway';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { LandingPage } from './components/public/LandingPage';
import { DEMO_USERS, ROLES } from './data/phase1DemoData';
import type { RoleKey, UserSession } from './types/smartVillage';

type AppView = 'public' | 'auth' | 'dashboard';

export default function App() {
  const [view, setView] = useState<AppView>('public');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [session, setSession] = useState<UserSession | null>(null);

  const createSessionForRole = (role: RoleKey): UserSession => {
    const profile = DEMO_USERS[role];
    return {
      id: `usr-${role.toLowerCase()}`,
      name: profile.name,
      email: profile.email,
      nik: profile.nik,
      role,
      roleLabel: ROLES[role].label,
      unit: profile.unit,
      avatarUrl:
        role === 'SUPER_ADMIN' || role === 'KEPALA_DESA'
          ? '/src/assets/images/avatar_kepala_desa_1796094850221.jpg'
          : undefined,
    };
  };

  const handleOpenAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setView('auth');
  };

  const handleQuickDemoDashboard = (role: RoleKey = 'SUPER_ADMIN') => {
    setSession(createSessionForRole(role));
    setView('dashboard');
  };

  const handleAuthenticated = (newSession: UserSession) => {
    setSession(newSession);
    setView('dashboard');
  };

  const handleSwitchRole = (role: RoleKey) => {
    setSession(createSessionForRole(role));
  };

  const handleLogout = () => {
    setSession(null);
    setView('public');
  };

  if (view === 'auth') {
    return (
      <AuthGateway
        initialMode={authMode}
        onBackToPublic={() => setView('public')}
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  if (view === 'dashboard' && session) {
    return (
      <AdminDashboard
        session={session}
        onSwitchRole={handleSwitchRole}
        onGoPublic={() => setView('public')}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <LandingPage
      onOpenAuth={handleOpenAuth}
      onQuickDemoDashboard={handleQuickDemoDashboard}
    />
  );
}
