import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@/lib/types';
import { formatDate } from '@/lib/utils';

const statusTone = {
  ACTIVE: 'success',
  ARCHIVED: 'muted',
  COMPLETED: 'info',
} as const;

const statusLabel = {
  ACTIVE: 'Ativo',
  ARCHIVED: 'Arquivado',
  COMPLETED: 'Concluído',
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="h-full p-5 transition-transform hover:-translate-y-0.5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-primary">{project.title}</h3>
          <Badge tone={statusTone[project.status]}>{statusLabel[project.status]}</Badge>
        </div>
        <p className="mb-4 line-clamp-2 text-sm text-muted">{project.description}</p>
        <div className="flex flex-wrap items-center gap-2">
          {project.field && <Badge tone="default">{project.field}</Badge>}
          {project.tags?.slice(0, 2).map((t) => (
            <Badge key={t} tone="muted">
              #{t}
            </Badge>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">Atualizado em {formatDate(project.updatedAt)}</p>
      </Card>
    </Link>
  );
}
