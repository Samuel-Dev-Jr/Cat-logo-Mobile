// =============================================
// APP.JS - Arquivo principal que configura as rotas
// =============================================
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importa o Redux (Provider e hook para ler o estado)
import { Provider } from 'react-redux';
import { useSelector } from 'react-redux';
import store from './src/store';

// Importa as telas
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import CartScreen from './src/screens/CartScreen';

// Importa o contexto do carrinho (carrinho usa Context API)
import { CartProvider } from './src/contexts/CartContext';

// Cria o navegador de pilha (Stack Navigator)
const Stack = createNativeStackNavigator();

// =============================================
// COMPONENTE DE ROTAS
// Decide qual tela mostrar baseado no estado de login (Redux)
// =============================================
function Rotas() {
  // Pega o estado de login da store do Redux
  // useSelector lê um valor do estado global
  const estaLogado = useSelector((state) => state.auth.estaLogado);

  return (
    <NavigationContainer>
      {/* Deixa a barra de status com fundo escuro e texto branco */}
      <StatusBar barStyle="light-content" backgroundColor="#5a67d8" />

      <Stack.Navigator>
        {/* Se NÃO está logado, mostra a tela de Login */}
        {!estaLogado ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            {/* Se ESTÁ logado, mostra as telas do app */}
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{
                title: 'Catálogo de Produtos',
                headerStyle: { backgroundColor: '#5a67d8' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
              }}
            />
            <Stack.Screen
              name="Details"
              component={DetailsScreen}
              options={{
                title: 'Detalhes do Produto',
                headerStyle: { backgroundColor: '#5a67d8' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
              }}
            />
            {/* Tela do Carrinho */}
            <Stack.Screen
              name="Cart"
              component={CartScreen}
              options={{
                title: 'Meu Carrinho',
                headerStyle: { backgroundColor: '#5a67d8' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// =============================================
// COMPONENTE PRINCIPAL DO APP
// Envolve tudo com o Provider do Redux e o CartProvider
// =============================================
export default function App() {
  return (
    // O Provider do Redux envolve tudo para compartilhar a store global
    // Autenticação: controlada pelo Redux Toolkit (store/authSlice)
    // Carrinho: controlado pelo Context API (contexts/CartContext)
    <Provider store={store}>
      <CartProvider>
        <Rotas />
      </CartProvider>
    </Provider>
  );
}
