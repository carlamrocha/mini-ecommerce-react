import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { buscarProduto } from '../services/produtoService';
import { useCarrinho } from '../hooks/useCarrinho';

export default function Detalhes() {
  const { id } = useParams();
  const { adicionarProduto } = useCarrinho();

  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');

  async function carregarProduto() {
    setCarregando(true);
    setErro('');
    setProduto(null);

    try {
      const dados = await buscarProduto(id);
      setProduto(dados);
    } catch {
      setErro('Produto não encontrado ou API indisponível.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProduto();
  }, [id]);

  function handleAdicionar() {
    adicionarProduto(produto);
    setMensagem('Produto adicionado ao carrinho!');
  }

  if (carregando) {
    return <p>Carregando produto...</p>;
  }

  if (erro || !produto) {
    return (
      <div role="alert">
        <p className="text-red-600">
          {erro || 'Produto não encontrado.'}
        </p>

        <button
          onClick={carregarProduto}
          className="bg-blue-600 text-white rounded px-4 py-2 mt-4"
        >
          Tentar novamente
        </button>

        <Link to="/" className="block text-blue-600 mt-4">
          Voltar para a Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <img
          src={produto.imagem}
          alt={produto.nome}
          className="w-full h-80 object-contain"
        />

        <div className="flex flex-col gap-4">

          <h1 className="text-3xl font-bold">
            {produto.nome}
          </h1>

          <p className="text-gray-600">
            {produto.descricao}
          </p>

          <p className="text-2xl font-bold text-green-700">
            {produto.preco.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            })}
          </p>

          <p>Estoque: {produto.estoque} unidades</p>

          {produto.estoque === 0 && (
            <p role="alert" className="text-red-600 font-bold">
              Produto esgotado
            </p>
          )}

          <button
            onClick={handleAdicionar}
            disabled={produto.estoque === 0}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded py-3 disabled:bg-gray-400"
          >
            Adicionar ao carrinho
          </button>

          {mensagem && (
            <p role="status" className="text-green-700 font-bold">
              {mensagem}
            </p>
          )}

          <Link to="/carrinho" className="text-blue-600">
            Ver carrinho
          </Link>

          <Link to="/" className="text-blue-600">
            Voltar para a Home
          </Link>

        </div>
      </div>
    </div>
  );
}