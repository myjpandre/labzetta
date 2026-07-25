'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, BrainCircuit } from 'lucide-react';
import { MessageBubble } from './message-bubble';
import { sendPrompt } from '@/lib/pre-core-client';
import type { Message } from '@/lib/types';
import { mockConversations } from '@/lib/mock-data';

export function ChatWindow({ projectId }: { projectId: string }) {
  const initial = mockConversations.find((c) => c.projectId === projectId)?.messages ?? [];
  const [messages, setMessages] = useState<Message[]>(initial);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  async function handleSend() {
    if (!input.trim() || sending) return;
    const userMsg: Message = {
      id: `m_${Date.now()}`,
      conversationId: 'active',
      role: 'USER',
      content: input,
      timestamp: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setSending(true);

    const res = await sendPrompt({ projectId, prompt: userMsg.content });

    const assistantMsg: Message = {
      id: `m_${Date.now() + 1}`,
      conversationId: res.conversationId,
      role: 'ASSISTANT',
      content: res.content,
      timestamp: new Date().toISOString(),
    };
    setMessages((m) => [...m, assistantMsg]);
    setSending(false);
    // TODO: persist conversation to backend once connected.
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-2">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 text-primary">
              <BrainCircuit size={26} />
            </div>
            <h2 className="text-lg font-semibold text-primary">PRE Core</h2>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Faça uma pergunta interdisciplinar sobre seu projeto de pesquisa para começar.
            </p>
          </div>
        )}
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {sending && (
          <div className="flex items-center gap-2 py-4 text-sm text-muted">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            PRE Core está pensando...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="mt-2 flex items-end gap-2 rounded-2xl border border-border bg-card p-2 shadow-soft">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          rows={1}
          placeholder="Pergunte algo ao PRE Core..."
          className="max-h-40 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-primary placeholder:text-muted focus:outline-none"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || sending}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white disabled:opacity-40"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
