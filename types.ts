'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire up to /api/auth/login once a real backend is connected.
    setTimeout(() => {
      setLoading(false);
      toast('Login realizado com sucesso', 'success');
      router.push('/dashboard');
    }, 600);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-primary">Entrar</h1>
        <p className="mt-1 text-sm text-muted">Acesse sua conta para continuar sua pesquisa.</p>
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="voce@instituicao.edu" required />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Senha</Label>
          <Link href="/forgot-password" className="text-xs font-medium text-accent hover:underline">
            Esqueceu a senha?
          </Link>
        </div>
        <Input id="password" type="password" placeholder="••••••••" required />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Entrando...' : 'Entrar'}
      </Button>

      <p className="text-center text-sm text-muted">
        Não tem uma conta?{' '}
        <Link href="/signup" className="font-medium text-primary hover:underline">
          Criar conta
        </Link>
      </p>
    </form>
  );
}
