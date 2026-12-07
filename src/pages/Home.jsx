import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  listarProdutos,
  excluirProduto
} from '../services/produtoService';
import { useCarrinho } from '../hooks/useCarrinho';

export default function Home() {
  const { removerProduto } = useCarrinho();

  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarProdutos() {
    setCarregando(true);
    setErro('');

    try {
      const dados = await listarProdutos();
      setProdutos(dados);
    } catch {
      setErro('Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function handleExcluir(id) {
    const confirmar = window.confirm(
      'Deseja realmente excluir este produto?'
    );

    if (!confirmar) return;

    try {
      await excluirProduto(id);
      removerProduto(id);

      setProdutos(anterior =>
        anterior.filter(produto => produto.id !== id)
      );
    } catch {
      setErro('Não foi possível excluir o produto.');
    }
  }

  if (carregando) {
    return <p>Carregando produtos...</p>;
  }

  if (erro) {
    return (
      <div role="alert">
        <p className="text-red-600">{erro}</p>

        <button
          onClick={carregarProdutos}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Nossos produtos
      </h1>

      {produtos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {produtos.map(produto => (
            <article
              key={produto.id}
              className="bg-white rounded-xl shadow p-4 flex flex-col gap-3"
            >
              <img
                src={produto.imagem}
                alt={produto.nome}
                className="w-full h-44 object-contain rounded"
                onError={evento => {
                  evento.currentTarget.src =
                    'data:image/svg+xml,' +
                    encodeURIComponent(
                      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#eeeeee"/><text x="50%" y="50%" text-anchor="middle">Sem imagem</text></svg>'
                    );
                }}
              />

              <h2 className="text-lg font-bold">
                {produto.nome}
              </h2>

              <p className="text-green-700 font-bold text-xl">
                {produto.preco.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </p>

              {produto.estoque === 0 && (
                <span
                  role="alert"
                  className="bg-red-100 text-red-700 rounded px-3 py-1"
                >
                  Esgotado
                </span>
              )}

              <Link
                to={`/produto/${produto.id}`}
                className="bg-blue-600 hover:bg-blue-700 text-white text-center rounded py-2 mt-auto"
              >
                Ver detalhes
              </Link>

              <button
                onClick={() => handleExcluir(produto.id)}
                className="bg-red-600 hover:bg-red-700 text-white rounded py-2"
              >
                Excluir
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}