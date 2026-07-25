import { Eye, Pencil, Trash2 } from 'lucide-react';
import type { Paper } from '@/lib/types';
import { mockProjects } from '@/lib/mock-data';

export function LibraryTable({ papers }: { papers: Paper[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border/70 bg-slate-50/60 text-xs uppercase tracking-wide text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Título</th>
            <th className="px-4 py-3 font-medium">Autores</th>
            <th className="px-4 py-3 font-medium">Ano</th>
            <th className="px-4 py-3 font-medium">DOI</th>
            <th className="px-4 py-3 font-medium">Projeto</th>
            <th className="px-4 py-3 font-medium text-right">Ações</th>
          </tr>
        </thead>
        <tbody>
          {papers.map((p) => {
            const project = mockProjects.find((pr) => pr.id === p.projectId);
            return (
              <tr key={p.id} className="border-b border-border/50 last:border-0 hover:bg-slate-50/60">
                <td className="max-w-[280px] truncate px-4 py-3 font-medium text-primary">{p.title}</td>
                <td className="px-4 py-3 text-muted">{p.authors ?? '—'}</td>
                <td className="px-4 py-3 text-muted">{p.year ?? '—'}</td>
                <td className="px-4 py-3 text-muted">{p.doi ?? '—'}</td>
                <td className="px-4 py-3 text-muted">{project?.title ?? '—'}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button className="rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-primary" title="Visualizar">
                      <Eye size={15} />
                    </button>
                    <button className="rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-primary" title="Editar">
                      <Pencil size={15} />
                    </button>
                    <button className="rounded-lg p-1.5 text-muted hover:bg-red-50 hover:text-red-500" title="Excluir">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
