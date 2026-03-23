// =============================================
// TRADUÇÕES SIMPLES
// Traduz as categorias e textos da API para português
// =============================================

// Dicionário de categorias em inglês -> português
const categorias = {
  'mens-shirts': 'Camisas Masculinas',
  'mens-shoes': 'Sapatos Masculinos',
  'mens-watches': 'Relógios Masculinos',
  'womens-bags': 'Bolsas Femininas',
  'womens-dresses': 'Vestidos Femininos',
  'womens-jewellery': 'Joias Femininas',
  'womens-shoes': 'Sapatos Femininos',
  'womens-watches': 'Relógios Femininos',
};

// Função que traduz o nome da categoria
// Se não achar a tradução, retorna o nome original
export function traduzirCategoria(categoriaIngles) {
  return categorias[categoriaIngles] || categoriaIngles;
}
