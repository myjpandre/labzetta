'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire up to /api/auth/signup once a real backend is connected.
    setTimeout(() => {
      setLoading(false);
      toast('Conta criada. Verifique seu email.', 'success');
      router.push('/verify-email');
    }, 600);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-primary">Criar conta</h1>
        <p className="mt-1 text-sm text-muted">Comece a construir conhecimento interdisciplinar.</p>
      </div>

      <div>
        <Label htmlFor="name">Nome completo</Label>
        <Input id="name" placeholder="Seu nome" required />
      </div>

      <div>
        <Label htmlFor="institution">Instituição</Label>
        <Input id="institution" placeholder="Universidade / Empresa" />
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="voce@instituicao.edu" required />
      </div>

      <div>
        <Label htmlFor="password">Senha</Label>
        <Input id="password" type="password" placeholder="Mínimo 8 caracteres" required minLength={8} />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Criando conta...' : 'Criar conta'}
      </Button>

      <p className="text-center text-sm text-muted">
        Já tem uma conta?{' '}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </form>
  );
}
