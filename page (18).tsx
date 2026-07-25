'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire up to /api/auth/forgot-password once a real backend is connected.
    setSent(true);
    toast('Instruções enviadas para o seu email', 'success');
  }

  if (sent) {
    return (
      <div className="text-center">
        <h1 className="text-xl font-semibold text-primary">Verifique seu email</h1>
        <p className="mt-2 text-sm text-muted">
          Enviamos um link de recuperação de senha. Ele expira em 30 minutos.
        </p>
        <Link href="/login" className="mt-6 inline-block text-sm font-medium text-accent hover:underline">
          Voltar para login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-primary">Recuperar senha</h1>
        <p className="mt-1 text-sm text-muted">Enviaremos um link de redefinição para o seu email.</p>
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="voce@instituicao.edu" required />
      </div>

      <Button type="submit" className="w-full">
        Enviar link
      </Button>

      <p className="text-center text-sm text-muted">
        <Link href="/login" className="font-medium text-primary hover:underline">
          Voltar para login
        </Link>
      </p>
    </form>
  );
}
