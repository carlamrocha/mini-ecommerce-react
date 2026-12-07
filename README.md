# Tech Store — Mini E-commerce

## 1. Descrição do projeto

O Tech Store é uma aplicação frontend desenvolvida em React que simula uma loja virtual de produtos de tecnologia.

O projeto foi desenvolvido individualmente para a disciplina de Aplicações Front-End do curso de Análise e Desenvolvimento de Sistemas.

## 2. Tecnologias utilizadas

- React
- JavaScript
- Vite 6.4.6
- React Router DOM
- TailwindCSS 3.4.17
- JSON Server 0.17.4
- Context API
- Node.js 24.22.0
- Git e GitHub

## 3. Como executar o projeto

Instalar as dependências:

    npm install

Iniciar a API no primeiro terminal:

    npm run server

Iniciar o frontend no segundo terminal:

    npm run dev

Endereço da aplicação:

    http://localhost:5173

Endereço da API:

    http://localhost:3001/produtos

No PowerShell do Windows, caso necessário, utilizar npm.cmd no lugar de npm.

## 4. Estrutura de pastas

- src/components: componentes reutilizáveis e layout.
- src/context: gerenciamento global do carrinho.
- src/hooks: hook personalizado useCarrinho.
- src/pages: páginas da aplicação.
- src/services: comunicação com a API.
- src/assets: recursos da aplicação.
- db.json: armazenamento dos produtos.
- public: arquivos públicos.

## 5. Rotas da aplicação

| Rota | Funcionalidade |
| --- | --- |
| / | Listagem de produtos |
| /produto/:id | Detalhes do produto |
| /carrinho | Carrinho de compras |
| /cadastro | Cadastro de produtos |
| * | Página 404 |

A navegação é realizada utilizando React Router DOM. O componente Layout utiliza Outlet para manter o cabeçalho presente em todas as páginas.

## 6. Context API

O carrinho utiliza Context API para compartilhar seu estado entre os componentes da aplicação.

O CarrinhoProvider armazena os produtos adicionados e suas quantidades, além de calcular os valores da compra.

O hook personalizado useCarrinho permite acessar as funções de adicionar, aumentar, diminuir, remover e limpar os itens do carrinho.

Os componentes Layout, Home, Detalhes e Carrinho utilizam esse contexto.

## 7. Consumo da API

As requisições são realizadas utilizando fetch nativo e estão centralizadas no arquivo produtoService.js.

| Método | Endpoint | Função |
| --- | --- | --- |
| GET | /produtos | Listar produtos |
| GET | /produtos/:id | Buscar produto |
| POST | /produtos | Cadastrar produto |
| DELETE | /produtos/:id | Excluir produto |

Exemplos de requisições:

    GET http://localhost:3001/produtos

    GET http://localhost:3001/produtos/1

    POST http://localhost:3001/produtos

    DELETE http://localhost:3001/produtos/1

A aplicação possui tratamento de erros, indicadores de carregamento e mensagens para listas vazias.

O método PUT não foi implementado, pois a edição de produtos está dispensada na modalidade individual.

## 8. Funcionalidades implementadas

- Listagem de oito produtos iniciais.
- Visualização dos detalhes dos produtos.
- Identificação de produtos esgotados.
- Carrinho de compras com estado global.
- Alteração de quantidades.
- Remoção de itens.
- Cálculo de subtotal e total geral.
- Contador de itens no cabeçalho.
- Cadastro de produtos.
- Exclusão mediante confirmação.
- Remoção do produto excluído do carrinho.
- Validação de formulários.
- Página 404.
- Layout responsivo.
- Tratamento de erros da API.
- Imagem substituta na listagem em caso de falha.

## 9. Validação dos formulários

O formulário de cadastro verifica:

- Nome com pelo menos três caracteres.
- Descrição obrigatória.
- Preço maior que zero.
- URL da imagem iniciada por HTTP ou HTTPS.
- Estoque inteiro e maior ou igual a zero.

As mensagens são exibidas abaixo dos campos inválidos. O hook useRef direciona o foco para o primeiro campo com erro.

O botão de cadastro é desativado durante o envio dos dados. Em caso de falha na comunicação com a API, os dados digitados são preservados.

## 10. Escopo individual

Conforme o enunciado, a edição de produtos e o gerenciamento completo das regras de estoque não são obrigatórios na modalidade individual.

A aplicação identifica produtos esgotados e impede sua inclusão no carrinho, mas não limita a quantidade adicionada ao estoque disponível.

Não foram implementadas funcionalidades opcionais.

## 11. Estilização e acessibilidade

A interface foi desenvolvida utilizando TailwindCSS, com layout adaptável a celulares, tablets e computadores.

Foram utilizados textos alternativos nas imagens, labels associados aos campos dos formulários e mensagens de feedback para o usuário.

## 12. Decisões técnicas e dificuldades

Durante o desenvolvimento, foram encontrados problemas de compatibilidade com dependências nativas bloqueadas pelo Windows.

Para solucionar esses problemas, foram utilizados o Vite 6, o Rollup WebAssembly e o TailwindCSS 3, mantendo as tecnologias exigidas pela disciplina.

A organização em componentes, páginas, serviços, contexto e hooks facilita a manutenção do código.

## 13. Testes e verificações

Durante o desenvolvimento, foram realizadas verificações de funcionamento da aplicação, incluindo:

- Inicialização do servidor React.
- Inicialização do JSON Server.
- Comunicação entre frontend e API.
- Carregamento e listagem dos produtos.
- Exibição dos nomes e preços.
- Aplicação da estilização com TailwindCSS.
- Exibição do cabeçalho e dos cards.

As demais funcionalidades serão verificadas durante a captura das telas da aplicação.

## 14. Declaração de utilização de inteligência artificial

## 14. Declaração de uso de inteligência artificial

Foi utilizada a ferramenta ChatGPT como apoio ao
desenvolvimento do código, esclarecimento de dúvidas
técnicas e resolução de erros durante o projeto.

## 15. Capturas de tela

## 15. Capturas de tela

### 01 - Home e produto esgotado
![Home](screenshots/01-home.png)

### 02 - Layout responsivo para celular
![Mobile](screenshots/02-home-mobile.png)

### 03 - Detalhes do produto
![Detalhes](screenshots/03-detalhes.png)

### 04 - Cadastro de produto preenchido
![Cadastro](screenshots/04-cadastro.png)

### 05 - Erros de validação do formulário
![Validação](screenshots/05-validacao.png)

### 06 - Confirmação de exclusão
![Exclusão](screenshots/06-exclusao.png)

### 07 - Carrinho com itens e cálculo do total
![Carrinho](screenshots/07-carrinho.png)

### 08 - Tratamento de erro da API
![Erro API](screenshots/08-erro-api.png)

### 09 - Página não encontrada
![Página 404](screenshots/09-pagina-404.png)


## 16. Autora

Carla Magnus Rocha

Curso: Análise e Desenvolvimento de Sistemas

Disciplina: Aplicações Front-End

Modalidade: Individual

Ano: 2026
