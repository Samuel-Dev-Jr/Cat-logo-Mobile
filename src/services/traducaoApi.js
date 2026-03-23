// =============================================
// SERVIÇO DE TRADUÇÃO
// Traduz textos do inglês para português usando API gratuita
// =============================================
import axios from 'axios';

// Cache para guardar as traduções que já foram feitas
// Assim não precisa chamar a API de novo para o mesmo texto
const cacheTraducao = {};

// Função que traduz um texto de inglês para português brasileiro
export async function traduzirTexto(texto) {
  // Se não tem texto, retorna vazio
  if (!texto || texto.trim() === '') return texto;

  // Se já traduziu esse texto antes, pega do cache (mais rápido)
  if (cacheTraducao[texto]) return cacheTraducao[texto];

  try {
    // Chama a API gratuita de tradução MyMemory
    const resposta = await axios.get(
      'https://api.mymemory.translated.net/get',
      {
        params: {
          q: texto,
          langpair: 'en|pt-br',
        },
      }
    );

    // Pega o texto traduzido da resposta
    const traduzido = resposta.data.responseData.translatedText;

    // Salva no cache para não precisar traduzir de novo
    cacheTraducao[texto] = traduzido;

    return traduzido;
  } catch (erro) {
    console.log('Erro ao traduzir:', erro);
    // Se der erro na tradução, retorna o texto original em inglês
    return texto;
  }
}

// Função que traduz vários textos de uma vez (em paralelo)
// Usada para traduzir a lista de produtos de uma só vez
export async function traduzirVarios(textos) {
  // Traduz todos os textos ao mesmo tempo usando Promise.all
  const traduzidos = await Promise.all(
    textos.map((texto) => traduzirTexto(texto))
  );
  return traduzidos;
}
