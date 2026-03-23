// =============================================
// CONFIGURAÇÃO DO AXIOS (nossa conexão com a API)
// =============================================
import axios from 'axios';

// Cria uma instância do axios com a URL base da API
// Assim não precisa repetir a URL inteira em toda requisição
const api = axios.create({
  baseURL: 'https://dummyjson.com',
});

export default api;
