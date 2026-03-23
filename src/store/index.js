// =============================================
// CONFIGURAÇÃO DA STORE (Redux Toolkit)
// A store é o "depósito central" de todos os estados do app
// Aqui juntamos todos os slices (pedaços de estado)
// =============================================
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

// Cria a store com todos os reducers do app
const store = configureStore({
  reducer: {
    // Adiciona o reducer de autenticação na store
    // Agora o estado de login fica em state.auth
    auth: authReducer,
  },
});

export default store;
