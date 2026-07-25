'use client';

import { useEffect, useState } from 'react';
import { Check, Cloud } from 'lucide-react';
import { Textarea, Input } from '@/components/ui/input';
import type { Paper } from '@/lib/types';

const sections: { key: keyof NonNullable<Paper['content']>; label: string }[] = [
  { key: 'introduction', label: 'Introdução' },
  { key: 'methods', label: 'Métodos' },
  { key: 'results', label: 'Resultados' },
  { key: 'discussion', label: 'Discussão' },
  { key: 'conclusion', label: 'Conclusão' },
  { key: 'references', label: 'Referências' },
];

export function PaperEditor({ paper }: { paper: Paper }) {
  const [title, setTitle] = useState(paper.title);
  const [abstract, setAbstract] = useState(paper.abstract ?? '');
  const [content, setContent] = useState(paper.content ?? {});
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    setStatus('saving');
    const t = setTimeout(() => {
      // TODO: PATCH /api/papers/:id once a real backend is connected.
      setStatus('saved');
    }, 700);
    return () => clearTimeout(t);
  }, [title, abstract, content]);

  return (
    <div className="mx-auto max-w-3xl animate-fade-in pb-24">
      <div className="mb-4 flex items-center justify-end gap-1.5 text-xs text-muted">
        {status === 'saving' ? (
          <>
            <Cloud size={13} className="animate-pulse" /> Salvando...
          </>
        ) : status === 'saved' ? (
          <>
            <Check size={13} className="text-secondary" /> Salvo automaticamente
          </>
        ) : null}
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título do paper"
        className="mb-4 w-full border-none bg-transparent text-3xl font-semibold text-primary placeholder:text-muted/50 focus:outline-none"
      />

      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Resumo</p>
        <Textarea
          value={abstract}
          onChange={(e) => setAbstract(e.target.value)}
          rows={3}
          placeholder="Escreva o resumo do artigo..."
        />
      </div>

      <div className="space-y-8">
        {sections.map((s) => (
          <div key={s.key}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{s.label}</p>
            <Textarea
              value={content[s.key] ?? ''}
              onChange={(e) => setContent((c) => ({ ...c, [s.key]: e.target.value }))}
              rows={s.key === 'references' ? 4 : 6}
              placeholder={`Escreva a seção "${s.label}"...`}
              className="border-transparent bg-transparent px-0 leading-relaxed focus:border-transparent focus:bg-slate-50/60 focus:px-3 focus:ring-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
