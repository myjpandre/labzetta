import { Pencil, Trash2, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Hypothesis } from '@/lib/types';
import { mockProjects } from '@/lib/mock-data';

export function HypothesisCard({ hypothesis }: { hypothesis: Hypothesis }) {
  const project = mockProjects.find((p) => p.id === hypothesis.projectId);
  const confidenceTone = hypothesis.confidence >= 66 ? 'success' : hypothesis.confidence >= 33 ? 'warning' : 'muted';

  return (
    <Card className="p-5">
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="font-semibold text-primary">{hypothesis.title}</h3>
        <Badge tone={confidenceTone}>{hypothesis.confidence}% confiança</Badge>
      </div>
      <p className="mb-3 line-clamp-3 text-sm text-muted">{hypothesis.description}</p>
      {project && <Badge tone="default">{project.title}</Badge>}
      <div className="mt-4 flex gap-2 border-t border-border/60 pt-3">
        <button className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-primary hover:bg-slate-100">
          <ExternalLink size={13} /> Open
        </button>
        <button className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-primary hover:bg-slate-100">
          <Pencil size={13} /> Edit
        </button>
        <button className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-red-500 hover:bg-red-50">
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </Card>
  );
}
