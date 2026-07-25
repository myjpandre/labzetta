import { Shapes } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Diagram } from '@/lib/types';
import { mockProjects } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

export function DiagramCard({ diagram }: { diagram: Diagram }) {
  const project = mockProjects.find((p) => p.id === diagram.projectId);

  return (
    <Card className="overflow-hidden p-0 transition-transform hover:-translate-y-0.5">
      <div className="flex aspect-video items-center justify-center bg-slate-100 text-muted">
        {diagram.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={diagram.imageUrl} alt={diagram.title} className="h-full w-full object-cover" />
        ) : (
          <Shapes size={28} />
        )}
      </div>
      <div className="p-4">
        <h3 className="truncate font-semibold text-primary">{diagram.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{diagram.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted">{project?.title}</span>
          <span className="text-xs text-muted">{formatDate(diagram.createdAt)}</span>
        </div>
        <button className="mt-3 w-full rounded-xl border border-border py-2 text-xs font-medium text-primary hover:bg-slate-50">
          Abrir
        </button>
      </div>
    </Card>
  );
}
