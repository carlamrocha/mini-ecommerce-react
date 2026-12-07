import { Link } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho';

export default function Carrinho() {
  const {
    itens,
    aumentarQuantidade,
    diminuirQuantidade,
    removerProduto,
    limparCarrinho,
    valorTotal
  } = useCarrinho();

  function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Carrinho de compras
      </h1>

      {itens.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-6">
          <p>Seu carrinho está vazio.</p>

          <Link to="/" className="text-blue-600 block mt-4">
            Voltar para a Home
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-4">

            {itens.map(item => (
              <article
                key={item.id}
                className="bg-white rounded-xl shadow p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <h2 className="text-xl font-bold">
                    {item.nome}
                  </h2>

                  <p>Preço: {formatarPreco(item.preco)}</p>

                  <p>Estoque: {item.estoque}</p>

                  <p className="font-bold text-green-700">
                    Subtotal: {formatarPreco(
                      item.preco * item.quantidade
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <button
                    onClick={() => diminuirQuantidade(item.id)}
                    disabled={item.quantidade === 1}
                    aria-label={`Diminuir quantidade de ${item.nome}`}
                    className="bg-gray-200 px-4 py-2 rounded disabled:opacity-50"
                  >
                    -
                  </button>

                  <span>{item.quantidade}</span>

                  <button
                    onClick={() => aumentarQuantidade(item.id)}
                    aria-label={`Aumentar quantidade de ${item.nome}`}
                    className="bg-gray-200 px-4 py-2 rounded"
                  >
                    +
                  </button>

                </div>

                <button
                  onClick={() => removerProduto(item.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Remover
                </button>
              </article>
            ))}

          </div>

          <div className="bg-white rounded-xl shadow p-6 mt-6">

            <h2 className="text-2xl font-bold text-green-700">
              Total: {formatarPreco(valorTotal)}
            </h2>

            <button
              onClick={limparCarrinho}
              className="bg-red-600 text-white px-4 py-2 rounded mt-4"
            >
              Limpar carrinho
            </button>

            <Link to="/" className="block text-blue-600 mt-4">
              Continuar comprando
            </Link>

          </div>
        </>
      )}
    </div>
  );
}