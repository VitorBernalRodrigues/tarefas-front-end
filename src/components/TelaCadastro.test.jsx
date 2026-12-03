import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import TelaCadastro from './TelaCadastro.jsx';

function preencher({ nome, email, senha, confirmacao }) {
  fireEvent.change(screen.getByLabelText('Nome'), { target: { value: nome } });
  fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: email } });
  fireEvent.change(screen.getByLabelText(/^Senha/), { target: { value: senha } });
  fireEvent.change(screen.getByLabelText('Confirmar senha'), { target: { value: confirmacao } });
}

describe('TelaCadastro', () => {
  it('avisa quando as senhas não conferem e não chama a API', () => {
    const aoCadastrar = vi.fn();
    render(<TelaCadastro aoCadastrar={aoCadastrar} aoIrParaLogin={() => {}} />);

    preencher({ nome: 'Ana', email: 'ana@exemplo.com', senha: 'segredo123', confirmacao: 'segredo456' });
    fireEvent.click(screen.getByRole('button', { name: 'Criar conta' }));

    expect(screen.getByRole('alert')).toHaveTextContent('As senhas não conferem.');
    expect(aoCadastrar).not.toHaveBeenCalled();
  });

  it('envia nome, e-mail e senha sem a confirmação', () => {
    const aoCadastrar = vi.fn().mockResolvedValue(undefined);
    render(<TelaCadastro aoCadastrar={aoCadastrar} aoIrParaLogin={() => {}} />);

    preencher({ nome: 'Ana', email: 'ana@exemplo.com', senha: 'segredo123', confirmacao: 'segredo123' });
    fireEvent.click(screen.getByRole('button', { name: 'Criar conta' }));

    expect(aoCadastrar).toHaveBeenCalledWith({ nome: 'Ana', email: 'ana@exemplo.com', senha: 'segredo123' });
  });

  it('mostra o erro da API quando o e-mail já existe', async () => {
    const aoCadastrar = vi.fn().mockRejectedValue(new Error('Já existe uma conta com esse e-mail.'));
    render(<TelaCadastro aoCadastrar={aoCadastrar} aoIrParaLogin={() => {}} />);

    preencher({ nome: 'Ana', email: 'ana@exemplo.com', senha: 'segredo123', confirmacao: 'segredo123' });
    fireEvent.click(screen.getByRole('button', { name: 'Criar conta' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Já existe uma conta com esse e-mail.');
  });
});
