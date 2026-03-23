// =============================================
// TELA DE DETALHES DO PRODUTO
// Mostra todas as informações de um produto em português
// =============================================
import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import api from '../services/api';
import { CartContext, formatarReais } from '../contexts/CartContext';
import { traduzirCategoria } from '../utils/traducao';
import { traduzirTexto } from '../services/traducaoApi';
import ModalPersonalizado from '../components/ModalPersonalizado';

// Pega a largura da tela para a imagem ficar responsiva
const larguraTela = Dimensions.get('window').width;

export default function DetailsScreen({ route, navigation }) {
  // Pega o ID do produto que veio da tela anterior
  const { produtoId } = route.params;

  // Estado para guardar os dados do produto
  const [produto, setProduto] = useState(null);

  // Estado para controlar o carregamento
  const [carregando, setCarregando] = useState(true);

  // Estado para controlar o popup de sucesso ao adicionar
  const [mostrarSucesso, setMostrarSucesso] = useState(false);

  // Pega a função de adicionar ao carrinho do contexto
  const { adicionarAoCarrinho } = useContext(CartContext);

  // useEffect roda quando a tela abre para buscar os dados
  useEffect(() => {
    buscarProduto();
  }, []);

  // Função que busca os detalhes do produto na API
  const buscarProduto = async () => {
    try {
      // Aqui faz a chamada na API passando o ID do produto
      const resposta = await api.get(`/products/${produtoId}`);
      const dados = resposta.data;

      // Traduz o nome e a descrição do produto para português
      const [tituloTraduzido, descricaoTraduzida] = await Promise.all([
        traduzirTexto(dados.title),
        traduzirTexto(dados.description),
      ]);

      // Guarda o produto com os textos já traduzidos
      setProduto({
        ...dados,
        title: tituloTraduzido,
        description: descricaoTraduzida,
      });
    } catch (erro) {
      console.log('Erro ao buscar produto:', erro);
    } finally {
      setCarregando(false);
    }
  };

  // Função chamada quando o usuário clica em "Adicionar ao Carrinho"
  const handleAdicionarCarrinho = () => {
    adicionarAoCarrinho(produto);
    setMostrarSucesso(true);
  };

  // Mostra o loading enquanto carrega
  if (carregando) {
    return (
      <View style={estilos.carregandoContainer}>
        <ActivityIndicator size="large" color="#667eea" />
        <Text style={estilos.carregandoTexto}>Carregando produto...</Text>
      </View>
    );
  }

  // Se não encontrou o produto, mostra mensagem de erro
  if (!produto) {
    return (
      <View style={estilos.carregandoContainer}>
        <Text style={estilos.erroTexto}>Produto não encontrado.</Text>
      </View>
    );
  }

  // Calcula o preço com desconto
  const precoComDescontoDolar =
    produto.price - (produto.price * produto.discountPercentage) / 100;

  // Calcula a economia em reais
  const economiaReais = produto.price - precoComDescontoDolar;

  // Pega a primeira imagem do array (maior qualidade)
  const imagemPrincipal =
    produto.images && produto.images.length > 0
      ? produto.images[0]
      : produto.thumbnail;

  // Gera as estrelas de avaliação (cheias e vazias)
  const estrelas = '★'.repeat(Math.round(produto.rating)) + '☆'.repeat(5 - Math.round(produto.rating));

  return (
    <View style={estilos.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagem grande do produto com fundo suave */}
        <View style={estilos.imagemFundo}>
          <Image
            source={{ uri: imagemPrincipal }}
            style={estilos.imagem}
            resizeMode="contain"
          />
          {/* Badge de desconto flutuante */}
          <LinearGradient
            colors={['#e74c3c', '#c0392b']}
            style={estilos.descontoBadgeImagem}
          >
            <Text style={estilos.descontoBadgeTexto}>
              -{produto.discountPercentage.toFixed(0)}% OFF
            </Text>
          </LinearGradient>
        </View>

        {/* Informações do produto */}
        <View style={estilos.infoContainer}>
          {/* Nome do produto */}
          <Text style={estilos.nome}>{produto.title}</Text>

          {/* Marca e categoria */}
          <View style={estilos.tagContainer}>
            {produto.brand && (
              <View style={estilos.tag}>
                <Text style={estilos.tagTexto}>{produto.brand}</Text>
              </View>
            )}
            <View style={[estilos.tag, estilos.tagCategoria]}>
              <Text style={estilos.tagCategoriaTexto}>
                {traduzirCategoria(produto.category)}
              </Text>
            </View>
          </View>

          {/* Avaliação com estrelas visuais */}
          <View style={estilos.avaliacaoContainer}>
            <Text style={estilos.estrelas}>{estrelas}</Text>
            <Text style={estilos.avaliacaoNumero}>
              {produto.rating.toFixed(1)}
            </Text>
          </View>

          {/* Card de preços */}
          <LinearGradient
            colors={['#f0f7ff', '#e8f4fd']}
            style={estilos.precosContainer}
          >
            <Text style={estilos.precoLabel}>Preço original:</Text>
            <Text style={estilos.precoOriginal}>
              {formatarReais(produto.price)}
            </Text>
            <Text style={estilos.precoLabel}>Preço com desconto:</Text>
            <Text style={estilos.precoDesconto}>
              {formatarReais(precoComDescontoDolar)}
            </Text>
            <View style={estilos.economiaContainer}>
              <Text style={estilos.economiaTexto}>
                💰 Você economiza {formatarReais(economiaReais)}
              </Text>
            </View>
          </LinearGradient>

          {/* Descrição */}
          <Text style={estilos.descricaoTitulo}>📋 Descrição</Text>
          <Text style={estilos.descricao}>{produto.description}</Text>

          {/* Estoque */}
          <View style={estilos.estoqueContainer}>
            <Text style={estilos.estoqueTexto}>
              📦 {produto.stock} unidades em estoque
            </Text>
            {produto.stock > 0 && (
              <View style={estilos.disponivelBadge}>
                <Text style={estilos.disponivelTexto}>Disponível</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Barra fixa de compra no rodapé */}
      <View style={estilos.rodape}>
        <View style={estilos.rodapePreco}>
          <Text style={estilos.rodapeLabel}>Preço final</Text>
          <Text style={estilos.rodapeValor}>
            {formatarReais(precoComDescontoDolar)}
          </Text>
        </View>
        <TouchableOpacity onPress={handleAdicionarCarrinho} activeOpacity={0.8}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={estilos.botaoCarrinho}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={estilos.textoBotaoCarrinho}>🛒 Adicionar</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Popup de sucesso ao adicionar */}
      <ModalPersonalizado
        visivel={mostrarSucesso}
        tipo="sucesso"
        icone="✅"
        titulo="Produto adicionado!"
        mensagem={`"${produto.title}" está no seu carrinho. Continue comprando ou finalize seu pedido!`}
        textoBotao="Ir para o carrinho"
        textoSegundo="Continuar"
        aoFechar={() => {
          setMostrarSucesso(false);
          navigation.navigate('Cart');
        }}
        aoSegundo={() => {
          setMostrarSucesso(false);
        }}
      />
    </View>
  );
}

// Estilos da tela de detalhes
const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  carregandoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  carregandoTexto: {
    marginTop: 12,
    fontSize: 16,
    color: '#888',
  },
  erroTexto: {
    fontSize: 16,
    color: '#e74c3c',
  },
  imagemFundo: {
    backgroundColor: '#f8f9fe',
    position: 'relative',
  },
  imagem: {
    width: larguraTela,
    height: 320,
  },
  descontoBadgeImagem: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  descontoBadgeTexto: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  infoContainer: {
    padding: 20,
  },
  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    lineHeight: 32,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tag: {
    backgroundColor: '#eef0fb',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 5,
  },
  tagTexto: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: 'bold',
  },
  tagCategoria: {
    backgroundColor: '#fff0f0',
  },
  tagCategoriaTexto: {
    fontSize: 12,
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  avaliacaoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  estrelas: {
    fontSize: 20,
    color: '#f39c12',
    marginRight: 8,
  },
  avaliacaoNumero: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f39c12',
  },
  precosContainer: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  precoLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 2,
  },
  precoOriginal: {
    fontSize: 16,
    color: '#aaa',
    textDecorationLine: 'line-through',
    marginBottom: 8,
  },
  precoDesconto: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 10,
  },
  economiaContainer: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  economiaTexto: {
    fontSize: 13,
    color: '#2ecc71',
    fontWeight: 'bold',
  },
  descricaoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  descricao: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },
  estoqueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9fe',
    padding: 14,
    borderRadius: 12,
    marginBottom: 100,
  },
  estoqueTexto: {
    fontSize: 14,
    color: '#555',
    fontWeight: '500',
  },
  disponivelBadge: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  disponivelTexto: {
    fontSize: 12,
    color: '#2ecc71',
    fontWeight: 'bold',
  },
  rodape: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 14,
    borderTopWidth: 0,
    alignItems: 'center',
    elevation: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  rodapePreco: {
    flex: 1,
  },
  rodapeLabel: {
    fontSize: 12,
    color: '#888',
  },
  rodapeValor: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  botaoCarrinho: {
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  textoBotaoCarrinho: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
