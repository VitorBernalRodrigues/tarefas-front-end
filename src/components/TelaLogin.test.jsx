import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import TelaLogin from './TelaLogin.jsx';

function preencher(email, senha) {
  fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: email } });
  fireEvent.change(screen.getByLabelText('Senha'), { target: { value: senha } });
}

describe('TelaLogin', () => {
  it('mostra validação e não chama a API quando enviado vazio', () => {
    const aoEntrar = vi.fn();
    render(<TelaLogin aoEntrar={aoEntrar} aoIrParaCadastro={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Informe o e-mail.');
    expect(aoEntrar).not.toHaveBeenCalled();
  });

  it('envia e-mail e senha preenchidos', () => {
    const aoEntrar = vi.fn().mockResolvedValue(undefined);
    render(<TelaLogin aoEntrar={aoEntrar} aoIrParaCadastro={() => {}} />);

    preencher('ana@exemplo.com', 'segredo123');
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(aoEntrar).toHaveBeenCalledWith({ email: 'ana@exemplo.com', senha: 'segredo123' });
  });

  it('mostra a mensagem de erro quando o login falha', async () => {
    const aoEntrar = vi.fn().mockRejectedValue(new Error('E-mail ou senha incorretos.'));
    render(<TelaLogin aoEntrar={aoEntrar} aoIrParaCadastro={() => {}} />);

    preencher('ana@exemplo.com', 'senha-errada');
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail ou senha incorretos.');
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled();
  });

  it('leva para o cadastro ao clicar em Criar conta', () => {
    const aoIrParaCadastro = vi.fn();
    render(<TelaLogin aoEntrar={() => {}} aoIrParaCadastro={aoIrParaCadastro} />);

    fireEvent.click(screen.getByRole('button', { name: 'Criar conta' }));

    expect(aoIrParaCadastro).toHaveBeenCalled();
  });
});
