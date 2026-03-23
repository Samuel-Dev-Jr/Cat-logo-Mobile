# 🛍️ Catálogo Interativo Mobile com Listagem de Produtos por Categoria

Projeto desenvolvido para a disciplina **Mobile Development** do curso de **Análise e Desenvolvimento de Sistemas** do Centro Universitário **UniFECAF**.

**Aluno:** Samuel Nunes

---

## 📋 Sobre o Projeto

Desenvolvi um aplicativo mobile de catálogo de produtos utilizando **React Native** com **Expo**. O app consome dados da API REST pública [dummyjson.com](https://dummyjson.com/) e simula a experiência de uma loja virtual completa, permitindo ao usuário navegar por categorias, buscar produtos, visualizar detalhes e simular compras.

A ideia do projeto foi colocar em prática os conceitos aprendidos em aula, como navegação entre telas, consumo de APIs com Axios, gerenciamento de estado com Redux Toolkit e Context API, e organização de código seguindo boas práticas de desenvolvimento mobile.

---

## 🚀 Funcionalidades

- **Tela de Login** — Simulação de login com validação de campos (email e senha) e popups personalizados para erros
- **Cupom de Boas-vindas** — Ao fazer login, o usuário recebe um popup com cupom de 15% de desconto (BEMVINDO15)
- **Listagem por Categorias** — Produtos organizados em abas: Masculino (camisas, sapatos, relógios) e Feminino (bolsas, vestidos, joias, sapatos, relógios)
- **Busca e Ordenação** — Barra de busca para filtrar produtos por nome e botões para ordenar por menor/maior preço
- **Tradução Automática** — Nomes e descrições dos produtos traduzidos do inglês para português via API MyMemory
- **Preços em R$** — Valores convertidos de dólar para real com formatação brasileira
- **Detalhes do Produto** — Tela com nome, descrição, preço original, preço com desconto, avaliação por estrelas, marca, categoria e estoque
- **Carrinho de Compras** — Adicionar e remover produtos, visualizar quantidade e total do pedido
- **Simulação de Compra** — Popup animado com confetes ao finalizar o pedido
- **Logout** — Botão que limpa os dados e retorna à tela de login com confirmação

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso no projeto |
|---|---|
| **React Native** | Base do desenvolvimento mobile |
| **Expo** | Framework para facilitar o desenvolvimento e testes |
| **Axios** | Requisições HTTP para consumir a API REST |
| **Redux Toolkit** | Gerenciamento de estado da autenticação (login/logout) |
| **Context API** | Gerenciamento de estado do carrinho de compras |
| **React Navigation** | Navegação entre telas (Stack Navigator e Bottom Tabs) |
| **Expo Linear Gradient** | Degradês visuais nas telas e botões |

---

## 📁 Estrutura de Pastas

```
CatalogoMobile/
├── App.js                          # Arquivo principal (rotas e providers)
├── src/
│   ├── components/
│   │   └── ModalPersonalizado.js   # Componente de popup reutilizável
│   ├── contexts/
│   │   ├── AuthContext.js          # Arquivo legado (migrado para Redux)
│   │   └── CartContext.js          # Context API do carrinho de compras
│   ├── screens/
│   │   ├── LoginScreen.js          # Tela de login
│   │   ├── HomeScreen.js           # Tela principal com tabs e busca
│   │   ├── DetailsScreen.js        # Tela de detalhes do produto
│   │   └── CartScreen.js           # Tela do carrinho de compras
│   ├── services/
│   │   ├── api.js                  # Configuração do Axios
│   │   └── traducaoApi.js          # Serviço de tradução automática
│   ├── store/
│   │   ├── index.js                # Configuração da store do Redux
│   │   └── authSlice.js            # Slice de autenticação (Redux Toolkit)
│   └── utils/
│       └── traducao.js             # Dicionário de tradução de categorias
├── package.json
├── app.json
└── babel.config.js
```

---

## ⚙️ Como Executar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior)
- [Expo Go](https://expo.dev/client) instalado no celular (disponível na Play Store / App Store)
- Celular e computador na **mesma rede Wi-Fi**

### Passo a passo

1. Clone o repositório:
```bash
git clone https://github.com/SEU-USUARIO/CatalogoMobile.git
```

2. Acesse a pasta do projeto:
```bash
cd CatalogoMobile
```

3. Instale as dependências:
```bash
npm install
```

4. Inicie o projeto:
```bash
npx expo start
```

5. Escaneie o **QR Code** que aparece no terminal com o app **Expo Go** no celular.

---

## 📱 Telas do Aplicativo

### Tela de Login
Simulação de login com validação de email e senha. Fundo com degradê e popups personalizados.

### Tela de Produtos (Tabs)
Produtos divididos em abas Masculino e Feminino. Barra de busca e ordenação por preço.

### Tela de Detalhes
Informações completas do produto: nome, descrição, preço com desconto, avaliação e estoque.

### Carrinho de Compras
Itens adicionados com quantidade e valor total. Popup animado ao finalizar a compra.

---

## 🌐 API Utilizada

O projeto consome a API pública **DummyJSON**:

- Listar por categoria: `https://dummyjson.com/products/category/{categoria}`
- Detalhes do produto: `https://dummyjson.com/products/{id}`
- Documentação: [https://dummyjson.com/docs](https://dummyjson.com/docs)

### Categorias consumidas:

**Masculino:** mens-shirts, mens-shoes, mens-watches

**Feminino:** womens-bags, womens-dresses, womens-jewellery, womens-shoes, womens-watches

---

## 📌 Observações

- O login é uma **simulação** — qualquer email válido e senha com 4+ caracteres funciona
- Os preços são convertidos de dólar para real com cotação fixa de R$ 5,50
- A tradução dos produtos utiliza a API gratuita **MyMemory** e possui cache para otimizar
- O projeto **não inclui** funcionalidades de adicionar, editar ou excluir produtos, conforme as regras da atividade

---

## 👨‍💻 Autor

**Samuel Nunes** — Estudante de Análise e Desenvolvimento de Sistemas na UniFECAF

Projeto desenvolvido como trabalho da disciplina Mobile Development — 2026
