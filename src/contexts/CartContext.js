// =============================================
// CONTEXTO DO CARRINHO DE COMPRAS
// Controla os itens que o usuário adiciona ao carrinho
// =============================================
import React, { createContext, useState } from 'react';

// Cria o contexto do carrinho que vai ser compartilhado entre as telas
export const CartContext = createContext();

// Cotação fixa do dólar para converter para reais
const COTACAO_DOLAR = 5.5;

// Função simples para converter dólar para real
export function converterParaReais(valorEmDolar) {
  return (valorEmDolar * COTACAO_DOLAR).toFixed(2);
}

// Função para formatar o valor em reais com "R$"
export function formatarReais(valorEmDolar) {
  const valorReais = (valorEmDolar * COTACAO_DOLAR).toFixed(2);
  // Troca o ponto por vírgula (formato brasileiro)
  return `R$ ${valorReais.replace('.', ',')}`;
}

// Provider é o componente que "envolve" o app e compartilha o carrinho
export function CartProvider({ children }) {
  // Estado que guarda a lista de produtos no carrinho
  const [itensCarrinho, setItensCarrinho] = useState([]);

  // Função para adicionar um produto ao carrinho
  const adicionarAoCarrinho = (produto) => {
    // Verifica se o produto já está no carrinho
    const jaExiste = itensCarrinho.find((item) => item.id === produto.id);

    if (jaExiste) {
      // Se já existe, aumenta a quantidade em 1
      const carrinhoAtualizado = itensCarrinho.map((item) => {
        if (item.id === produto.id) {
          return { ...item, quantidade: item.quantidade + 1 };
        }
        return item;
      });
      setItensCarrinho(carrinhoAtualizado);
    } else {
      // Se não existe, adiciona o produto com quantidade 1
      setItensCarrinho([...itensCarrinho, { ...produto, quantidade: 1 }]);
    }
  };

  // Função para remover um produto do carrinho
  const removerDoCarrinho = (produtoId) => {
    // Filtra a lista tirando o produto com o ID informado
    const carrinhoAtualizado = itensCarrinho.filter((item) => item.id !== produtoId);
    setItensCarrinho(carrinhoAtualizado);
  };

  // Função para limpar todo o carrinho (usada após "finalizar compra")
  const limparCarrinho = () => {
    setItensCarrinho([]);
  };

  // Calcula o total de itens no carrinho (somando as quantidades)
  const totalItens = itensCarrinho.reduce((soma, item) => soma + item.quantidade, 0);

  // Calcula o valor total do carrinho em dólar
  const valorTotalDolar = itensCarrinho.reduce((soma, item) => {
    // Calcula o preço com desconto de cada item
    const precoComDesconto = item.price - (item.price * item.discountPercentage) / 100;
    return soma + precoComDesconto * item.quantidade;
  }, 0);

  // Retorna o Provider passando os valores que as telas vão usar
  return (
    <CartContext.Provider
      value={{
        itensCarrinho,
        adicionarAoCarrinho,
        removerDoCarrinho,
        limparCarrinho,
        totalItens,
        valorTotalDolar,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
