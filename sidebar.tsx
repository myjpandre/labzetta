'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Input, Label, Textarea } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

export function NewProjectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [title, setTitle] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: POST to /api/projects once a real backend is connected.
    const id = `p_${Date.now()}`;
    toast('Projeto criado com sucesso', 'success');
    onClose();
    router.push(`/projects/${id}`);
  }

  return (
    <Modal open={open} onClose={onClose} title="Novo Projeto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Modelagem de Redes Neurais Biológicas"
          />
        </div>
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" rows={3} placeholder="Descreva brevemente o objetivo do projeto" />
        </div>
        <div>
          <Label htmlFor="area">Area</Label>
          <Input id="area" placeholder="Ex: Neurociência Computacional" />
        </div>
        <div>
          <Label htmlFor="tags">Tags</Label>
          <Input id="tags" placeholder="Separadas por vírgula" />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={!title}>
            Create
          </Button>
        </div>
      </form>
    </Modal>
  );
}
