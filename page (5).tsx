import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ResearchModel } from '@/lib/types';
import { mockProjects } from '@/lib/mock-data';

const statusTone = {
  DRAFT: 'muted',
  IN_REVIEW: 'warning',
  VALIDATED: 'success',
} as const;

const statusLabel = {
  DRAFT: 'Rascunho',
  IN_REVIEW: 'Em revisão',
  VALIDATED: 'Validado',
};

export function ModelCard({ model }: { model: ResearchModel }) {
  const project = mockProjects.find((p) => p.id === model.projectId);

  return (
    <Card className="p-5">
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="font-semibold text-primary">{model.title}</h3>
        <Badge tone={statusTone[model.status]}>{statusLabel[model.status]}</Badge>
      </div>
      <p className="mb-3 text-sm text-muted">{model.description}</p>
      {model.equations && (
        <div className="mb-2 rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-primary">
          {model.equations}
        </div>
      )}
      {model.variables && <p className="mb-3 text-xs text-muted">{model.variables}</p>}
      {project && <Badge tone="default">{project.title}</Badge>}
    </Card>
  );
}
