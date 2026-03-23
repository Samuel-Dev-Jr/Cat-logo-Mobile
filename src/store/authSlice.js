// =============================================
// SLICE DE AUTENTICAÇÃO (Redux Toolkit)
// Controla se o usuário está logado ou não
// Um "slice" é um pedaço do estado global do app
// =============================================
import { createSlice } from '@reduxjs/toolkit';

// Cria o slice de autenticação com o estado inicial e as ações
const authSlice = createSlice({
  // Nome do slice (usado internamente pelo Redux)
  name: 'auth',

  // Estado inicial: usuário começa deslogado
  initialState: {
    estaLogado: false,
  },

  // Reducers são as funções que mudam o estado
  reducers: {
    // Ação para fazer login (muda o estado para logado)
    fazerLogin: (state) => {
      state.estaLogado = true;
    },

    // Ação para fazer logout (muda o estado para deslogado)
    fazerLogout: (state) => {
      state.estaLogado = false;
    },
  },
});

// Exporta as ações para usar nos componentes com dispatch
export const { fazerLogin, fazerLogout } = authSlice.actions;

// Exporta o reducer para adicionar na store
export default authSlice.reducer;
