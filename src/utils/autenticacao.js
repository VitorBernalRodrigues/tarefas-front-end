export const SENHA_MINIMA = 8;

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mensagens em português para os códigos de erro do Better Auth
const MENSAGENS_DO_BETTER_AUTH = {
  INVALID_EMAIL_OR_PASSWORD: 'E-mail ou senha incorretos.',
  USER_ALREADY_EXISTS: 'Já existe uma conta com esse e-mail.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Já existe uma conta com esse e-mail.',
  INVALID_EMAIL: 'Informe um e-mail válido.',
  PASSWORD_TOO_SHORT: `A senha deve ter ao menos ${SENHA_MINIMA} caracteres.`,
  PASSWORD_TOO_LONG: 'A senha é longa demais.',
};

export function validarLogin({ email, senha }) {
  if (!email || email.trim() === '') {
    throw new Error('Informe o e-mail.');
  }
  if (!FORMATO_EMAIL.test(email.trim())) {
    throw new Error('Informe um e-mail válido.');
  }
  if (!senha) {
    throw new Error('Informe a senha.');
  }
  return true;
}

export function validarCadastro({ nome, email, senha, confirmacao }) {
  if (!nome || nome.trim() === '') {
    throw new Error('Informe seu nome.');
  }
  if (nome.trim().length < 2) {
    throw new Error('O nome deve ter ao menos 2 caracteres.');
  }
  validarLogin({ email, senha });
  if (senha.length < SENHA_MINIMA) {
    throw new Error(`A senha deve ter ao menos ${SENHA_MINIMA} caracteres.`);
  }
  if (senha !== confirmacao) {
    throw new Error('As senhas não conferem.');
  }
  return true;
}

// Recebe o "error" que o Better Auth devolve ({ code, status, message }) e escolhe a mensagem da tela
export function mensagemDeErroAuth(erro) {
  if (!erro) return '';
  if (erro.code && MENSAGENS_DO_BETTER_AUTH[erro.code]) {
    return MENSAGENS_DO_BETTER_AUTH[erro.code];
  }
  if (!erro.status) {
    return 'Não foi possível conectar à API. Verifique se ela está rodando.';
  }
  if (erro.status === 429) {
    return 'Muitas tentativas seguidas. Aguarde um pouco e tente de novo.';
  }
  return erro.message || 'Não foi possível concluir. Tente novamente.';
}
