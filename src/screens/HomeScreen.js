// =============================================
// TELA HOME (Com as Tabs de Masculino e Feminino)
// Mostra os produtos separados por categoria
// =============================================
import React, { useState, useEffect, useContext, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Importa os hooks do Redux para disparar ações
import { useDispatch } from 'react-redux';
// Importa a ação de logout do slice de autenticação
import { fazerLogout } from '../store/authSlice';
import { CartContext, formatarReais } from '../contexts/CartContext';
import api from '../services/api';
import { traduzirTexto } from '../services/traducaoApi';
import ModalPersonalizado from '../components/ModalPersonalizado';

// Cria o navegador de tabs (abas inferiores)
const Tab = createBottomTabNavigator();

// =============================================
// COMPONENTE DE LISTA DE PRODUTOS (reutilizado nas duas abas)
// Recebe as categorias e a navegação como parâmetro
// =============================================
function ListaProdutos({ categorias, navigation }) {
  // Estado para guardar os produtos que vieram da API
  const [produtos, setProdutos] = useState([]);

  // Estado para controlar o loading
  const [carregando, setCarregando] = useState(true);

  // Estado para controlar o "puxar para atualizar"
  const [atualizando, setAtualizando] = useState(false);

  // Estado para guardar o texto da busca
  const [textoBusca, setTextoBusca] = useState('');

  // Estado para controlar a ordenação (null, 'menor', 'maior')
  const [ordenacao, setOrdenacao] = useState(null);

  // useEffect roda quando a tela abre para buscar os dados
  useEffect(() => {
    buscarProdutos();
  }, []);

  // Função que busca os produtos de várias categorias na API
  const buscarProdutos = async () => {
    try {
      // Faz várias chamadas na API ao mesmo tempo (uma para cada categoria)
      const respostas = await Promise.all(
        categorias.map((categoria) => api.get(`/products/category/${categoria}`))
      );

      // Junta os produtos de todas as categorias em uma lista só
      const todosProdutos = respostas.flatMap((resposta) => resposta.data.products);

      // Traduz os nomes dos produtos para português
      // Usa Promise.all para traduzir todos ao mesmo tempo (mais rápido)
      const produtosTraduzidos = await Promise.all(
        todosProdutos.map(async (produto) => {
          // Traduz o título do produto de inglês para português
          const tituloTraduzido = await traduzirTexto(produto.title);
          // Retorna o produto com o título já traduzido
          return { ...produto, title: tituloTraduzido };
        })
      );

      // Guarda os produtos traduzidos no estado
      setProdutos(produtosTraduzidos);
    } catch (erro) {
      console.log('Erro ao buscar produtos:', erro);
    } finally {
      // Para o loading
      setCarregando(false);
    }
  };

  // Função chamada quando o usuário puxa a lista para baixo (atualizar)
  const aoAtualizar = useCallback(async () => {
    setAtualizando(true);
    await buscarProdutos();
    setAtualizando(false);
  }, []);

  // Função que renderiza cada item da lista
  const renderizarItem = ({ item }) => {
    // Calcula o preço com desconto para mostrar no card
    const precoComDesconto = item.price - (item.price * item.discountPercentage) / 100;

    return (
      <TouchableOpacity
        style={estilos.card}
        activeOpacity={0.7}
        // Navega para a tela de detalhes passando o ID do produto
        onPress={() => navigation.navigate('Details', { produtoId: item.id })}
      >
        {/* Imagem miniatura do produto */}
        <View style={estilos.imagemContainer}>
          <Image source={{ uri: item.thumbnail }} style={estilos.imagemProduto} />
          {/* Badge de desconto em cima da imagem */}
          <LinearGradient
            colors={['#e74c3c', '#c0392b']}
            style={estilos.descontoBadge}
          >
            <Text style={estilos.descontoTexto}>
              -{item.discountPercentage.toFixed(0)}%
            </Text>
          </LinearGradient>
        </View>

        {/* Informações do produto */}
        <View style={estilos.infoProduto}>
          <Text style={estilos.nomeProduto} numberOfLines={2}>
            {item.title}
          </Text>

          {/* Mostra a avaliação com estrela */}
          <Text style={estilos.avaliacaoProduto}>
            ⭐ {item.rating.toFixed(1)}
          </Text>

          {/* Preço original riscado */}
          <Text style={estilos.precoOriginal}>
            {formatarReais(item.price)}
          </Text>

          {/* Preço com desconto em destaque */}
          <Text style={estilos.precoProduto}>
            {formatarReais(precoComDesconto)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  // Mostra o loading enquanto carrega
  if (carregando) {
    return (
      <View style={estilos.carregandoContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={estilos.carregandoTexto}>Carregando produtos...</Text>
      </View>
    );
  }

  // =============================================
  // FILTRA E ORDENA os produtos antes de mostrar
  // =============================================

  // Primeiro filtra pelo texto da busca (se tiver algo digitado)
  let produtosFiltrados = produtos;
  if (textoBusca.trim() !== '') {
    produtosFiltrados = produtos.filter((produto) =>
      // Verifica se o nome do produto contém o texto digitado (ignora maiúsculas)
      produto.title.toLowerCase().includes(textoBusca.toLowerCase())
    );
  }

  // Depois ordena por preço (se o usuário escolheu alguma ordenação)
  if (ordenacao === 'menor') {
    // Ordena do mais barato para o mais caro
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => a.price - b.price);
  } else if (ordenacao === 'maior') {
    // Ordena do mais caro para o mais barato
    produtosFiltrados = [...produtosFiltrados].sort((a, b) => b.price - a.price);
  }

  // Mostra a lista de produtos
  return (
    <View style={estilos.listaContainer}>
      {/* Barra de busca e filtros */}
      <View style={estilos.filtroContainer}>
        {/* Campo de busca */}
        <View style={estilos.buscaContainer}>
          <Text style={estilos.buscaIcone}>🔍</Text>
          <TextInput
            style={estilos.buscaInput}
            placeholder="Buscar produto..."
            placeholderTextColor="#aaa"
            value={textoBusca}
            onChangeText={setTextoBusca}
          />
          {/* Botão para limpar a busca (só aparece se tiver texto) */}
          {textoBusca !== '' && (
            <TouchableOpacity onPress={() => setTextoBusca('')}>
              <Text style={estilos.buscaLimpar}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Botões de ordenação por preço */}
        <View style={estilos.ordenacaoContainer}>
          <TouchableOpacity
            style={[
              estilos.ordenacaoBotao,
              ordenacao === 'menor' && estilos.ordenacaoAtivo,
            ]}
            onPress={() => setOrdenacao(ordenacao === 'menor' ? null : 'menor')}
          >
            <Text style={[
              estilos.ordenacaoTexto,
              ordenacao === 'menor' && estilos.ordenacaoTextoAtivo,
            ]}>
              Menor preço
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              estilos.ordenacaoBotao,
              ordenacao === 'maior' && estilos.ordenacaoAtivo,
            ]}
            onPress={() => setOrdenacao(ordenacao === 'maior' ? null : 'maior')}
          >
            <Text style={[
              estilos.ordenacaoTexto,
              ordenacao === 'maior' && estilos.ordenacaoTextoAtivo,
            ]}>
              Maior preço
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Mostra quantos produtos foram encontrados */}
      {textoBusca !== '' && (
        <Text style={estilos.resultadoBusca}>
          {produtosFiltrados.length} {produtosFiltrados.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
        </Text>
      )}

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderizarItem}
        contentContainerStyle={estilos.lista}
        showsVerticalScrollIndicator={false}
        // Permite puxar para atualizar a lista
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={aoAtualizar}
            colors={['#667eea']}
            tintColor="#667eea"
          />
        }
        // Mensagem quando não encontra nenhum produto
        ListEmptyComponent={
          <View style={estilos.semResultado}>
            <Text style={estilos.semResultadoIcone}>🔍</Text>
            <Text style={estilos.semResultadoTexto}>
              Nenhum produto encontrado
            </Text>
          </View>
        }
      />
    </View>
  );
}

// =============================================
// ABA MASCULINA - Usa o componente ListaProdutos
// =============================================
function AbaMasculina({ navigation }) {
  return (
    <ListaProdutos
      // Categorias masculinas da API
      categorias={['mens-shirts', 'mens-shoes', 'mens-watches']}
      navigation={navigation}
    />
  );
}

// =============================================
// ABA FEMININA - Usa o componente ListaProdutos
// =============================================
function AbaFeminina({ navigation }) {
  return (
    <ListaProdutos
      // Categorias femininas da API
      categorias={['womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches']}
      navigation={navigation}
    />
  );
}

// =============================================
// TELA HOME PRINCIPAL (Monta as Tabs)
// =============================================
export default function HomeScreen({ navigation }) {
  // useDispatch é o hook do Redux para disparar ações (como fazerLogout)
  const dispatch = useDispatch();

  // Pega o total de itens do carrinho para mostrar no botão
  const { totalItens } = useContext(CartContext);

  // Estado para controlar o popup do cupom de boas-vindas
  const [mostrarCupom, setMostrarCupom] = useState(true);

  // Estado para controlar o popup de confirmação de logout
  const [mostrarLogout, setMostrarLogout] = useState(false);

  // Configura os botões do header (Carrinho e Sair)
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={estilos.headerBotoes}>
          {/* Botão do carrinho no header */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={estilos.botaoCarrinho}
          >
            <Text style={estilos.textoCarrinho}>🛒</Text>
            {/* Mostra o número de itens se tiver algo no carrinho */}
            {totalItens > 0 && (
              <View style={estilos.badge}>
                <Text style={estilos.badgeTexto}>{totalItens}</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Botão de logout no canto direito do header */}
          <TouchableOpacity
            onPress={() => setMostrarLogout(true)}
            style={estilos.botaoSair}
          >
            <Text style={estilos.textoBotaoSair}>Sair</Text>
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, totalItens]);

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#667eea',
          tabBarInactiveTintColor: '#aaa',
          tabBarStyle: {
            height: 65,
            paddingBottom: 10,
            paddingTop: 8,
            backgroundColor: '#fff',
            borderTopWidth: 0,
            elevation: 15,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -3 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
          },
          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: 'bold',
          },
        }}
      >
        {/* Aba 1 - Masculino */}
        <Tab.Screen
          name="Masculino"
          options={{
            tabBarLabel: 'Masculino',
            tabBarIcon: ({ focused }) => (
              <View style={[estilos.tabIcone, focused && estilos.tabIconeAtivo]}>
                <Text style={{ fontSize: 20 }}>👔</Text>
              </View>
            ),
          }}
        >
          {() => <AbaMasculina navigation={navigation} />}
        </Tab.Screen>

        {/* Aba 2 - Feminino */}
        <Tab.Screen
          name="Feminino"
          options={{
            tabBarLabel: 'Feminino',
            tabBarIcon: ({ focused }) => (
              <View style={[estilos.tabIcone, focused && estilos.tabIconeAtivo]}>
                <Text style={{ fontSize: 20 }}>👗</Text>
              </View>
            ),
          }}
        >
          {() => <AbaFeminina navigation={navigation} />}
        </Tab.Screen>
      </Tab.Navigator>

      {/* Popup do cupom de boas-vindas */}
      <ModalPersonalizado
        visivel={mostrarCupom}
        tipo="cupom"
        icone="🎉"
        titulo="Bem-vindo(a)!"
        mensagem={
          'Que bom ter você aqui! Como presente de boas-vindas, ' +
          'ganhe 15% OFF na sua primeira compra.\n\n' +
          '🏷️ Cupom: BEMVINDO15\n\n' +
          'Aproveite as melhores ofertas do nosso catálogo!'
        }
        textoBotao="Começar a comprar"
        aoFechar={() => setMostrarCupom(false)}
      />

      {/* Popup de confirmação de logout */}
      <ModalPersonalizado
        visivel={mostrarLogout}
        tipo="info"
        icone="👋"
        titulo="Já vai?"
        mensagem="Tem certeza que deseja sair? Seu carrinho será esvaziado e você precisará fazer login novamente."
        textoBotao="Sim, sair"
        textoSegundo="Ficar"
        aoFechar={() => {
          setMostrarLogout(false);
          // Dispara a ação de logout no Redux
          dispatch(fazerLogout());
        }}
        aoSegundo={() => {
          setMostrarLogout(false);
        }}
      />
    </View>
  );
}

// Estilos da tela Home e da lista de produtos
const estilos = StyleSheet.create({
  listaContainer: {
    flex: 1,
    backgroundColor: '#f4f6fc',
  },
  filtroContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eef0fb',
  },
  buscaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f6fc',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  buscaIcone: {
    fontSize: 16,
    marginRight: 8,
  },
  buscaInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 15,
    color: '#333',
  },
  buscaLimpar: {
    fontSize: 14,
    color: '#aaa',
    padding: 4,
  },
  ordenacaoContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  ordenacaoBotao: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#f4f6fc',
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  ordenacaoAtivo: {
    backgroundColor: '#667eea',
    borderColor: '#667eea',
  },
  ordenacaoTexto: {
    fontSize: 13,
    color: '#888',
    fontWeight: '600',
  },
  ordenacaoTextoAtivo: {
    color: '#fff',
  },
  resultadoBusca: {
    fontSize: 13,
    color: '#888',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  semResultado: {
    alignItems: 'center',
    paddingTop: 60,
  },
  semResultadoIcone: {
    fontSize: 40,
    marginBottom: 10,
  },
  semResultadoTexto: {
    fontSize: 16,
    color: '#aaa',
  },
  lista: {
    padding: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    padding: 12,
    // Sombra para Android
    elevation: 4,
    // Sombra para iOS
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  imagemContainer: {
    position: 'relative',
  },
  imagemProduto: {
    width: 105,
    height: 105,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  descontoBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  descontoTexto: {
    fontSize: 11,
    color: '#fff',
    fontWeight: 'bold',
  },
  infoProduto: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  nomeProduto: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  avaliacaoProduto: {
    fontSize: 13,
    color: '#f39c12',
    marginBottom: 6,
  },
  precoOriginal: {
    fontSize: 13,
    color: '#aaa',
    textDecorationLine: 'line-through',
  },
  precoProduto: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  carregandoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6fc',
  },
  carregandoTexto: {
    marginTop: 12,
    fontSize: 16,
    color: '#888',
  },
  tabIcone: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconeAtivo: {
    backgroundColor: '#eef0fb',
  },
  headerBotoes: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  botaoCarrinho: {
    marginRight: 14,
    position: 'relative',
  },
  textoCarrinho: {
    fontSize: 22,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: '#e74c3c',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#5a67d8',
  },
  badgeTexto: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  botaoSair: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  textoBotaoSair: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
