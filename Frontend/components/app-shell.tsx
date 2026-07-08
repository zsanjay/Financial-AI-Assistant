"use client";

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronRight,
  FileUp,
  LayoutDashboard,
  LogOut,
  MessageSquareMore,
  ShieldCheck,
} from 'lucide-react';
import { clearActiveSession } from '@/lib/auth-store';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/upload', label: 'Upload docs', icon: FileUp },
  { href: '/kyc-result', label: 'KYC result', icon: ShieldCheck },
  { href: '/chat', label: 'Assistant', icon: MessageSquareMore },
];

export function AppShell({
  active,
  children,
}: Readonly<{
  active: string;
  children: ReactNode;
}>) {
  const router = useRouter();

  function handleLogout() {
    clearActiveSession();
    router.push('/login');
  }

  return (
    <main className="page-shell">
      <div className="shell-grid">
        <aside className="sidebar glass-card">
          <div>
            <p className="eyebrow">Financial AI Assistant</p>
            <strong className="brand">KYC Ops</strong>
          </div>
          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.href.replace('/', '');
              return (
                <Link key={item.href} href={item.href} className={cn('nav-item', isActive && 'active')}>
                  <Icon className="icon" />
                  <span>{item.label}</span>
                  <ChevronRight className="icon chevron" />
                </Link>
              );
            })}
          </nav>

          <button type="button" className="logout-button" onClick={handleLogout}>
            <LogOut className="icon" />
            Logout
          </button>
        </aside>

        <div className="content-stack">{children}</div>
      </div>
    </main>
  );
}
