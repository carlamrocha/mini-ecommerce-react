import { createContext, useState } from 'react';

export const CarrinhoContext = createContext();

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  function adicionarProduto(produto) {
    setItens(anterior => {
      const existente = anterior.find(
        item => item.id === produto.id
      );

      if (existente) {
        return anterior.map(item =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }

      return [...anterior, { ...produto, quantidade: 1 }];
    });
  }

  function aumentarQuantidade(id) {
    setItens(anterior =>
      anterior.map(item =>
        item.id === id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )
    );
  }

  function diminuirQuantidade(id) {
    setItens(anterior =>
      anterior.map(item =>
        item.id === id
          ? { ...item, quantidade: Math.max(1, item.quantidade - 1) }
          : item
      )
    );
  }

  function removerProduto(id) {
    setItens(anterior =>
      anterior.filter(item => item.id !== id)
    );
  }

  function limparCarrinho() {
    setItens([]);
  }

  const quantidadeTotal = itens.reduce(
    (total, item) => total + item.quantidade, 0
  );

  const valorTotal = itens.reduce(
    (total, item) => total + item.preco * item.quantidade, 0
  );

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarProduto,
        aumentarQuantidade,
        diminuirQuantidade,
        removerProduto,
        limparCarrinho,
        quantidadeTotal,
        valorTotal
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}