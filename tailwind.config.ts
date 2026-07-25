import { FlaskConical } from 'lucide-react';
import Link from 'next/link';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-md animate-fade-in">
        <Link href="/dashboard" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
            <FlaskConical size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-primary">LabZetta PolyMind</p>
            <p className="text-[11px] text-muted">Where Science Thinks Beyond Disciplines</p>
          </div>
        </Link>
        <div className="rounded-2xl border border-border/70 bg-card p-8 shadow-soft-lg">{children}</div>
      </div>
    </div>
  );
}
