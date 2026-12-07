import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { cadastrarProduto } from '../services/produtoService';

const campos = [
  { nome: 'nome', label: 'Nome do produto', tipo: 'text' },
  { nome: 'descricao', label: 'Descrição', tipo: 'text' },
  { nome: 'preco', label: 'Preço', tipo: 'number' },
  { nome: 'imagem', label: 'URL da imagem', tipo: 'text' },
  { nome: 'estoque', label: 'Estoque', tipo: 'number' }
];

export default function Cadastro() {
  const navigate = useNavigate();
  const referencias = useRef({});

  const [produto, setProduto] = useState({
    nome: '',
    descricao: '',
    preco: '',
    imagem: '',
    estoque: ''
  });

  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [erroApi, setErroApi] = useState('');

  function handleChange(evento) {
    const { name, value } = evento.target;

    setProduto(anterior => ({
      ...anterior,
      [name]: value
    }));
  }

  function validar() {
    const novosErros = {};

    if (produto.nome.trim().length < 3) {
      novosErros.nome = 'Informe pelo menos 3 caracteres.';
    }

    if (!produto.descricao.trim()) {
      novosErros.descricao = 'Informe a descrição.';
    }

    if (!produto.preco.trim() ||
        !Number.isFinite(Number(produto.preco)) ||
        Number(produto.preco) <= 0) {
      novosErros.preco = 'Informe um preço maior que zero.';
    }

    if (!/^https?:\/\/\S+$/i.test(produto.imagem.trim())) {
      novosErros.imagem = 'Informe uma URL iniciada por http:// ou https://.';
    }

    if (produto.estoque.trim() === '' ||
        !Number.isInteger(Number(produto.estoque)) ||
        Number(produto.estoque) < 0) {
      novosErros.estoque = 'Informe um número inteiro maior ou igual a zero.';
    }

    return novosErros;
  }

  async function handleSubmit(evento) {
    evento.preventDefault();

    const novosErros = validar();
    setErros(novosErros);
    setErroApi('');

    const primeiroErro = Object.keys(novosErros)[0];

    if (primeiroErro) {
      referencias.current[primeiroErro]?.focus();
      return;
    }

    setEnviando(true);

    try {
      await cadastrarProduto({
        nome: produto.nome.trim(),
        descricao: produto.descricao.trim(),
        preco: Number(produto.preco),
        imagem: produto.imagem.trim(),
        estoque: Number(produto.estoque)
      });

      navigate('/');
    } catch {
      setErroApi('Não foi possível cadastrar o produto.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6">

      <h1 className="text-3xl font-bold mb-6">
        Novo produto
      </h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4"
      >

        {campos.map(campo => (
          <div key={campo.nome}>

            <label
              htmlFor={campo.nome}
              className="block font-semibold mb-1"
            >
              {campo.label}
            </label>

            <input
              id={campo.nome}
              name={campo.nome}
              type={campo.tipo}
              step={campo.nome === 'preco' ? '0.01' : '1'}
              value={produto[campo.nome]}
              onChange={handleChange}
              ref={elemento => {
                referencias.current[campo.nome] = elemento;
              }}
              aria-invalid={Boolean(erros[campo.nome])}
              aria-describedby={
                erros[campo.nome]
                  ? `erro-${campo.nome}`
                  : undefined
              }
              className={`w-full border rounded p-3
                focus:outline-none focus:ring-2 focus:ring-blue-500
                ${erros[campo.nome]
                  ? 'border-red-500'
                  : 'border-gray-300'}`}
            />

            {erros[campo.nome] && (
              <p
                id={`erro-${campo.nome}`}
                role="alert"
                className="text-red-600 text-sm mt-1"
              >
                {erros[campo.nome]}
              </p>
            )}

          </div>
        ))}

        {erroApi && (
          <p role="alert" className="text-red-600">
            {erroApi}
          </p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded py-3 disabled:bg-gray-400"
        >
          {enviando ? 'Salvando...' : 'Cadastrar produto'}
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="bg-gray-200 rounded py-3"
        >
          Cancelar
        </button>

      </form>
    </div>
  );
}