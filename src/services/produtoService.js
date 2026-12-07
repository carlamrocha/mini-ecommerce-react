const API_URL = 'http://localhost:3001/produtos';

async function requisicao(url, opcoes = {}) {
  const resposta = await fetch(url, opcoes);

  if (!resposta.ok) {
    throw new Error('Erro na comunicação com a API.');
  }

  return resposta.json();
}

export function listarProdutos() {
  return requisicao(API_URL);
}

export function buscarProduto(id) {
  return requisicao(`${API_URL}/${id}`);
}

export function cadastrarProduto(produto) {
  return requisicao(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(produto)
  });
}

export function excluirProduto(id) {
  return requisicao(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
}