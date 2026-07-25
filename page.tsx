'use client';

import { Copy, RotateCcw, Download, Bookmark, FlaskConical, User } from 'lucide-react';
import type { Message } from '@/lib/types';
import { toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

export function MessageBubble({ message, onRegenerate }: { message: Message; onRegenerate?: () => void }) {
  const isUser = message.role === 'USER';

  function copy() {
    navigator.clipboard.writeText(message.content);
    toast('Mensagem copiada', 'success');
  }

  return (
    <div className={cn('flex gap-3 py-4', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <div
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
          isUser ? 'bg-secondary text-white' : 'bg-primary text-white'
        )}
      >
        {isUser ? <User size={15} /> : <FlaskConical size={15} />}
      </div>
      <div className={cn('max-w-[75%]', isUser ? 'items-end text-right' : 'items-start')}>
        <div
          className={cn(
            'inline-block rounded-2xl px-4 py-3 text-sm leading-relaxed',
            isUser ? 'bg-primary text-white' : 'bg-slate-100 text-primary'
          )}
        >
          {message.content}
        </div>
        {!isUser && (
          <div className="mt-1.5 flex gap-1">
            <button onClick={copy} className="rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-primary" title="Copy">
              <Copy size={14} />
            </button>
            <button onClick={onRegenerate} className="rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-primary" title="Regenerate">
              <RotateCcw size={14} />
            </button>
            <button className="rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-primary" title="Export">
              <Download size={14} />
            </button>
            <button className="rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-primary" title="Save">
              <Bookmark size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
