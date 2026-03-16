# Sistema de Pedidos - Teste Técnico Lift

Este projeto foi desenvolvido como parte de um teste técnico para processo seletivo de estágio em desenvolvimento.

O objetivo da aplicação é consumir a API do Sistema Lift para listar pedidos e exibir os detalhes de um pedido selecionado, incluindo dados do cliente e itens do pedido.

---

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- Fetch API
- Consumo de API REST

---

## Funcionalidades

A aplicação possui duas principais funcionalidades:

### 1. Listagem de Pedidos

A tela inicial exibe uma lista com todos os pedidos retornados pela API.

Para cada pedido são exibidos:

- ID do pedido
- Nome do cliente
- Data do pedido

Ao clicar em um pedido da lista, os detalhes do pedido são carregados no painel ao lado.

---

### 2. Detalhes do Pedido

Ao selecionar um pedido, o sistema realiza requisições para a API e exibe:

**Dados do cliente**
- Nome
- CPF
- E-mail
- Data do pedido

**Itens do pedido**
- Código do produto
- Nome do produto
- Quantidade
- Subtotal

O valor total do pedido é calculado dinamicamente com base na quantidade e valor de cada produto.

---

## API utilizada

Base URL:
https://sistemalift1.com.br/lift_ps/api/

---

## Endpoints utilizados:

- GET /Clientes
- GET /Clientes/{id}

- GET /Pedidos
- GET /Pedidos/{id}

- GET /Produtos
- GET /Produtos/{id}

- GET /ItensPedido/{pedido}

---

## Como executar o projeto

1. Abra a pasta do projeto

2. Execute o arquivo:

index.html

A aplicação irá consumir diretamente a API do Sistema Lift.

---

## Estrutura do projeto

lift-sistema-pedidos
│
├── index.html
├── style.css
├── script.js
├── scressnshot.png
└── README.md

---

## Autor

Desenvolvido por **[João gabriel de Oliveira Macêdo]**

Estudante de Análise e Desenvolvimento de Sistemas.


