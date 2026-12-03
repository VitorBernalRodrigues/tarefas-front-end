import { describe, expect, it } from 'vitest';
import { mensagemDeErroAuth, validarCadastro, validarLogin } from './autenticacao.js';

const cadastroValido = { nome: 'Ana Souza', email: 'ana@exemplo.com', senha: 'segredo123', confirmacao: 'segredo123' };

describe('validarLogin', () => {
  it('aceita e-mail e senha preenchidos', () => {
    expect(validarLogin({ email: 'ana@exemplo.com', senha: 'qualquer' })).toBe(true);
  });

  it('exige o e-mail', () => {
    expect(() => validarLogin({ email: '  ', senha: 'x' })).toThrow('Informe o e-mail.');
  });

  it('recusa e-mail sem formato válido', () => {
    expect(() => validarLogin({ email: 'ana.exemplo.com', senha: 'x' })).toThrow('Informe um e-mail válido.');
  });

  it('exige a senha', () => {
    expect(() => validarLogin({ email: 'ana@exemplo.com', senha: '' })).toThrow('Informe a senha.');
  });
});

describe('validarCadastro', () => {
  it('aceita um cadastro completo', () => {
    expect(validarCadastro(cadastroValido)).toBe(true);
  });

  it('exige o nome', () => {
    expect(() => validarCadastro({ ...cadastroValido, nome: '' })).toThrow('Informe seu nome.');
  });

  it('recusa senha com menos de 8 caracteres', () => {
    expect(() => validarCadastro({ ...cadastroValido, senha: '1234567', confirmacao: '1234567' })).toThrow(
      'A senha deve ter ao menos 8 caracteres.'
    );
  });

  it('aceita senha com exatamente 8 caracteres', () => {
    expect(validarCadastro({ ...cadastroValido, senha: '12345678', confirmacao: '12345678' })).toBe(true);
  });

  it('recusa quando a confirmação é diferente', () => {
    expect(() => validarCadastro({ ...cadastroValido, confirmacao: 'outra-senha' })).toThrow('As senhas não conferem.');
  });
});

describe('mensagemDeErroAuth', () => {
  it('traduz o código de login inválido do Better Auth', () => {
    expect(mensagemDeErroAuth({ code: 'INVALID_EMAIL_OR_PASSWORD', status: 401 })).toBe('E-mail ou senha incorretos.');
  });

  it('traduz o código de e-mail já cadastrado', () => {
    expect(mensagemDeErroAuth({ code: 'USER_ALREADY_EXISTS', status: 422 })).toBe('Já existe uma conta com esse e-mail.');
  });

  it('avisa quando não há resposta da API', () => {
    expect(mensagemDeErroAuth({ status: 0 })).toBe('Não foi possível conectar à API. Verifique se ela está rodando.');
  });

  it('usa a mensagem do servidor para códigos desconhecidos', () => {
    expect(mensagemDeErroAuth({ code: 'OUTRO', status: 400, message: 'Algo deu errado' })).toBe('Algo deu errado');
  });
});
