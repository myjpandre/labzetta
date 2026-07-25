'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Search, Bell } from 'lucide-react';
import { mockUser } from '@/lib/mock-data';
import { initials } from '@/lib/utils';

const labels: Record<string, string> = {
  dashboard: 'Dashboard',
  projects: 'Projects',
  'pre-core': 'PRE Core',
  library: 'Library',
  hypotheses: 'Hypotheses',
  models: 'Models',
  diagrams: 'Diagrams',
  papers: 'Papers',
  settings: 'Settings',
  profile: 'Profile',
};

export function Topbar() {
  const pathname = usePathname() ?? '';
  const segments = pathname.split('/').filter(Boolean);

  return (
    <header className="flex h-16 items-center justify-between border-b border-border/70 bg-card/70 px-6 backdrop-blur">
      <div className="flex items-center gap-1.5 text-sm text-muted">
        <Link href="/dashboard" className="hover:text-primary">
          LabZetta
        </Link>
        {segments.map((seg, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <span>/</span>
            <span className={i === segments.length - 1 ? 'font-medium text-primary' : ''}>
              {labels[seg] ?? seg}
            </span>
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            placeholder="Pesquisar..."
            className="w-64 rounded-xl border border-border bg-white py-2 pl-9 pr-3 text-sm placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
        <button className="rounded-xl p-2 text-muted hover:bg-slate-100 hover:text-primary">
          <Bell size={18} />
        </button>
        <Link
          href="/profile"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-white"
        >
          {initials(mockUser.name)}
        </Link>
      </div>
    </header>
  );
}
