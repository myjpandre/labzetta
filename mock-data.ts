'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire up to /api/auth/reset-password (token from query string) once connected.
    setTimeout(() => {
      setLoading(false);
      toast('Senha alterada com sucesso', 'success');
      router.push('/login');
    }, 600);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-primary">Alterar senha</h1>
        <p className="mt-1 text-sm text-muted">Defina uma nova senha para sua conta.</p>
      </div>

      <div>
        <Label htmlFor="password">Nova senha</Label>
        <Input id="password" type="password" placeholder="Mínimo 8 caracteres" required minLength={8} />
      </div>

      <div>
        <Label htmlFor="confirm">Confirmar nova senha</Label>
        <Input id="confirm" type="password" placeholder="Repita a senha" required minLength={8} />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Salvando...' : 'Salvar nova senha'}
      </Button>
    </form>
  );
}
