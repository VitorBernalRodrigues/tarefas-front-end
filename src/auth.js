import { createAuthClient } from 'better-auth/react';
import { mensagemDeErroAuth } from './utils/autenticacao.js';

// Cliente do Better Auth: conversa com as rotas /api/auth/* da API Express.
// Ele já envia o cookie de sessão (credentials: 'include') em todas as chamadas.
export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_AUTH_URL ?? 'http://localhost:3333',
});

// Executa uma chamada do Better Auth e transforma o { error } em exceção com mensagem em português
async function chamar(acao) {
  let resultado;
  try {
    resultado = await acao();
  } catch {
    throw new Error(mensagemDeErroAuth({ status: 0 }));
  }
  if (resultado?.error) {
    throw new Error(mensagemDeErroAuth(resultado.error));
  }
  return resultado?.data;
}

export function entrar({ email, senha }) {
  return chamar(() => authClient.signIn.email({ email: email.trim(), password: senha }));
}

export function cadastrar({ nome, email, senha }) {
  return chamar(() => authClient.signUp.email({ name: nome.trim(), email: email.trim(), password: senha }));
}

export function sair() {
  return chamar(() => authClient.signOut());
}
