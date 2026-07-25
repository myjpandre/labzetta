'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  BrainCircuit,
  Library,
  Lightbulb,
  LineChart,
  Shapes,
  FileText,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  FlaskConical,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/pre-core', label: 'PRE Core', icon: BrainCircuit },
  { href: '/library', label: 'Library', icon: Library },
  { href: '/hypotheses', label: 'Hypotheses', icon: Lightbulb },
  { href: '/models', label: 'Models', icon: LineChart },
  { href: '/diagrams', label: 'Diagrams', icon: Shapes },
  { href: '/papers', label: 'Papers', icon: FileText },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-border/70 bg-card transition-all duration-200',
        collapsed ? 'w-[72px]' : 'w-64'
      )}
    >
      <div className="flex items-center gap-2 px-4 py-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
          <FlaskConical size={18} />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-primary">LabZetta PolyMind</p>
            <p className="truncate text-[11px] text-muted">Where Science Thinks Beyond</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {nav.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + '/');
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-primary text-white shadow-soft'
                  : 'text-primary/70 hover:bg-slate-100 hover:text-primary'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => setCollapsed((c) => !c)}
        className="m-3 flex items-center justify-center gap-2 rounded-xl border border-border py-2 text-xs font-medium text-muted hover:bg-slate-50"
      >
        {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
        {!collapsed && 'Recolher'}
      </button>
    </aside>
  );
}
