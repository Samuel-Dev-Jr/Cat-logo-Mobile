// =============================================
// TELA DO CARRINHO DE COMPRAS
// Mostra os produtos adicionados e simula uma compra
// =============================================
import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CartContext, formatarReais } from '../contexts/CartContext';
import ModalPersonalizado from '../components/ModalPersonalizado';

export default function CartScreen({ navigation }) {
  // Pega os dados e funções do carrinho do contexto
  const {
    itensCarrinho,
    removerDoCarrinho,
    limparCarrinho,
    totalItens,
    valorTotalDolar,
  } = useContext(CartContext);

  // Estado para controlar o popup de confirmação de compra
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);

  // Estado para controlar o popup de compra realizada (com animação)
  const [mostrarSucesso, setMostrarSucesso] = useState(false);

  // Estado para controlar o popup de remoção
  const [mostrarRemover, setMostrarRemover] = useState(false);
  const [itemParaRemover, setItemParaRemover] = useState(null);

  // Guarda o resumo da compra para mostrar no popup de sucesso
  // (porque o carrinho é limpo antes do popup aparecer)
  const [resumoCompra, setResumoCompra] = useState({ itens: 0, valor: '' });

  // Função chamada ao clicar no botão de remover um item
  const confirmarRemocao = (item) => {
    setItemParaRemover(item);
    setMostrarRemover(true);
  };

  // Função chamada ao confirmar a compra
  const confirmarCompra = () => {
    // Salva o resumo ANTES de limpar o carrinho
    setResumoCompra({
      itens: totalItens,
      valor: formatarReais(valorTotalDolar),
    });
    // Fecha o popup de confirmação
    setMostrarConfirmacao(false);
    // Limpa o carrinho
    limparCarrinho();
    // Mostra o popup de sucesso com animação
    setMostrarSucesso(true);
  };

  // Função que renderiza cada item do carrinho
  const renderizarItem = ({ item }) => {
    const precoComDesconto = item.price - (item.price * item.discountPercentage) / 100;

    return (
      <View style={estilos.card}>
        {/* Imagem do produto */}
        <Image source={{ uri: item.thumbnail }} style={estilos.imagem} />

        {/* Informações do produto */}
        <View style={estilos.info}>
          <Text style={estilos.nome} numberOfLines={2}>{item.title}</Text>
          <Text style={estilos.preco}>{formatarReais(precoComDesconto)}</Text>
          <View style={estilos.quantidadeContainer}>
            <Text style={estilos.quantidadeTexto}>Qtd: {item.quantidade}</Text>
          </View>
        </View>

        {/* Botão para remover o item */}
        <TouchableOpacity
          style={estilos.botaoRemover}
          onPress={() => confirmarRemocao(item)}
          activeOpacity={0.7}
        >
          <Text style={estilos.textoRemover}>✕</Text>
        </TouchableOpacity>
      </View>
    );
  };

  // =============================================
  // MONTA O CONTEÚDO DA TELA (com itens ou vazio)
  // =============================================
  const renderizarConteudo = () => {
    // Se o carrinho está vazio, mostra tela bonita
    if (itensCarrinho.length === 0) {
      return (
        <View style={estilos.vazioContainer}>
          <View style={estilos.vazioCirculo}>
            <Text style={estilos.vazioIcone}>🛒</Text>
          </View>
          <Text style={estilos.vazioTexto}>Carrinho vazio!</Text>
          <Text style={estilos.vazioSubtexto}>
            Explore nosso catálogo e adicione produtos incríveis ao seu carrinho.
          </Text>

          {/* Botão para voltar ao catálogo com degradê */}
          <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.8}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={estilos.botaoVoltar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={estilos.textoBotaoVoltar}>Explorar produtos</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      );
    }

    // Se tem itens, mostra a lista normalmente
    return (
      <>
        {/* Cabeçalho com resumo */}
        <LinearGradient
          colors={['#eef0fb', '#f4f6fc']}
          style={estilos.cabecalho}
        >
          <Text style={estilos.cabecalhoTexto}>
            🛍️ {totalItens} {totalItens === 1 ? 'item' : 'itens'} no carrinho
          </Text>
        </LinearGradient>

        {/* Lista dos itens */}
        <FlatList
          data={itensCarrinho}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderizarItem}
          contentContainerStyle={estilos.lista}
          showsVerticalScrollIndicator={false}
        />

        {/* Rodapé com resumo e botão de comprar */}
        <View style={estilos.rodape}>
          <View style={estilos.resumo}>
            <View>
              <Text style={estilos.resumoTexto}>Total do pedido</Text>
              <Text style={estilos.resumoTotal}>
                {formatarReais(valorTotalDolar)}
              </Text>
            </View>
            <View style={estilos.resumoItensBadge}>
              <Text style={estilos.resumoItensTexto}>
                {totalItens} {totalItens === 1 ? 'item' : 'itens'}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setMostrarConfirmacao(true)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#2ecc71', '#27ae60']}
              style={estilos.botaoComprar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={estilos.textoBotaoComprar}>Finalizar Compra</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </>
    );
  };

  // =============================================
  // RETORNO PRINCIPAL
  // O conteúdo muda, mas os MODAIS ficam SEMPRE montados
  // Isso garante que o popup de sucesso aparece mesmo com carrinho vazio
  // =============================================
  return (
    <View style={estilos.container}>
      {/* Conteúdo da tela (lista de itens ou tela de vazio) */}
      {renderizarConteudo()}

      {/* ======================================= */}
      {/* TODOS OS POPUPS FICAM AQUI FORA         */}
      {/* Assim eles SEMPRE renderizam, mesmo      */}
      {/* quando o carrinho está vazio              */}
      {/* ======================================= */}

      {/* Popup de confirmação de compra */}
      <ModalPersonalizado
        visivel={mostrarConfirmacao}
        tipo="info"
        icone="🛒"
        titulo="Finalizar pedido?"
        mensagem={
          `Você está comprando ${totalItens} ` +
          `${totalItens === 1 ? 'item' : 'itens'} ` +
          `por ${formatarReais(valorTotalDolar)}.\n\nDeseja confirmar?`
        }
        textoBotao="Confirmar pedido"
        textoSegundo="Revisar"
        aoFechar={confirmarCompra}
        aoSegundo={() => setMostrarConfirmacao(false)}
      />

      {/* Popup de COMPRA REALIZADA COM ANIMAÇÃO */}
      <ModalPersonalizado
        visivel={mostrarSucesso}
        tipo="compra"
        icone="🎊"
        titulo="Pedido confirmado!"
        mensagem={
          `Parabéns! Sua compra de ${resumoCompra.itens} ` +
          `${resumoCompra.itens === 1 ? 'item' : 'itens'} ` +
          `no valor de ${resumoCompra.valor} foi realizada!\n\n` +
          '📧 Email de confirmação enviado.\n' +
          '📦 Entrega em 3 a 7 dias úteis.\n\n' +
          '(Pedido fictício - ambiente de demonstração)'
        }
        textoBotao="Voltar ao catálogo"
        aoFechar={() => {
          setMostrarSucesso(false);
          navigation.goBack();
        }}
      />

      {/* Popup de remoção */}
      <ModalPersonalizado
        visivel={mostrarRemover}
        tipo="erro"
        icone="🗑️"
        titulo="Remover produto?"
        mensagem={
          itemParaRemover
            ? `Deseja remover "${itemParaRemover.title}" do carrinho?`
            : ''
        }
        textoBotao="Remover"
        textoSegundo="Manter"
        aoFechar={() => {
          if (itemParaRemover) removerDoCarrinho(itemParaRemover.id);
          setMostrarRemover(false);
          setItemParaRemover(null);
        }}
        aoSegundo={() => {
          setMostrarRemover(false);
          setItemParaRemover(null);
        }}
      />
    </View>
  );
}

// Estilos da tela do carrinho
const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fc',
  },
  cabecalho: {
    padding: 14,
    alignItems: 'center',
  },
  cabecalhoTexto: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: 'bold',
  },
  lista: {
    padding: 12,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 10,
    padding: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  imagem: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  preco: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 4,
  },
  quantidadeContainer: {
    backgroundColor: '#f4f6fc',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  quantidadeTexto: {
    fontSize: 12,
    color: '#667eea',
    fontWeight: 'bold',
  },
  botaoRemover: {
    backgroundColor: '#fff0f0',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ffe0e0',
  },
  textoRemover: {
    color: '#e74c3c',
    fontSize: 14,
    fontWeight: 'bold',
  },
  rodape: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 0,
    elevation: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  resumo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  resumoTexto: {
    fontSize: 13,
    color: '#888',
  },
  resumoTotal: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  resumoItensBadge: {
    backgroundColor: '#eef0fb',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  resumoItensTexto: {
    fontSize: 13,
    color: '#667eea',
    fontWeight: 'bold',
  },
  botaoComprar: {
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  textoBotaoComprar: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  vazioContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  vazioCirculo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#eef0fb',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  vazioIcone: {
    fontSize: 50,
  },
  vazioTexto: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  vazioSubtexto: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  botaoVoltar: {
    borderRadius: 14,
    paddingHorizontal: 35,
    paddingVertical: 15,
  },
  textoBotaoVoltar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
