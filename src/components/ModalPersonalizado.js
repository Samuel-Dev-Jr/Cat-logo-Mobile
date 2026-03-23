// =============================================
// COMPONENTE DE MODAL PERSONALIZADO (Popup bonito)
// Substitui os Alert.alert padrões por popups visuais
// =============================================
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Cores para cada tipo de popup (degradê no topo)
const CORES_TIPO = {
  sucesso: { gradiente: ['#2ecc71', '#27ae60'] },
  erro: { gradiente: ['#e74c3c', '#c0392b'] },
  info: { gradiente: ['#667eea', '#764ba2'] },
  cupom: { gradiente: ['#f39c12', '#e67e22'] },
  compra: { gradiente: ['#2ecc71', '#27ae60'] },
};

// =============================================
// COMPONENTE DE ÍCONE ANIMADO
// Faz o ícone pulsar quando o popup aparece
// =============================================
function IconeAnimado({ icone, animar }) {
  // Cria um valor de animação que vai de 0 a 1
  const escala = useRef(new Animated.Value(0)).current;

  // Quando o popup aparece, roda a animação
  useEffect(() => {
    if (animar) {
      // Reseta a escala para 0
      escala.setValue(0);

      // Cria a animação: começa pequeno, cresce com efeito "bounce"
      Animated.spring(escala, {
        toValue: 1,
        friction: 3,
        tension: 80,
        useNativeDriver: true,
      }).start();
    }
  }, [animar]);

  return (
    <Animated.View style={{ transform: [{ scale: animar ? escala : 1 }] }}>
      <Text style={estilos.icone}>{icone}</Text>
    </Animated.View>
  );
}

// =============================================
// COMPONENTE DE CONFETES SIMPLES
// Mostra bolinhas coloridas caindo atrás do ícone
// Usado no popup de compra realizada
// =============================================
function Confetes() {
  // Cria várias animações para as bolinhas caírem
  const animacoes = useRef(
    Array.from({ length: 12 }, () => new Animated.Value(0))
  ).current;

  // Quando o componente monta, inicia as animações
  useEffect(() => {
    animacoes.forEach((anim, index) => {
      // Cada bolinha começa com um atraso diferente
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 100),
          Animated.timing(anim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  // Cores das bolinhas de confete
  const coresConfete = ['#e74c3c', '#f39c12', '#2ecc71', '#667eea', '#e91e63', '#9b59b6'];

  return (
    <View style={estilos.confetesContainer}>
      {animacoes.map((anim, index) => {
        // Posição horizontal aleatória baseada no index
        const posicaoX = -60 + (index * 25) % 130;

        return (
          <Animated.View
            key={index}
            style={[
              estilos.confete,
              {
                backgroundColor: coresConfete[index % coresConfete.length],
                left: posicaoX,
                // A bolinha cai de cima para baixo
                transform: [
                  {
                    translateY: anim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-20, 80],
                    }),
                  },
                ],
                // A bolinha vai sumindo enquanto cai
                opacity: anim.interpolate({
                  inputRange: [0, 0.7, 1],
                  outputRange: [1, 0.8, 0],
                }),
              },
            ]}
          />
        );
      })}
    </View>
  );
}

export default function ModalPersonalizado({
  visivel,        // Se o modal está visível ou não
  tipo,           // Tipo do popup: 'sucesso', 'erro', 'info', 'cupom', 'compra'
  icone,          // Emoji que aparece no topo
  titulo,         // Título do popup
  mensagem,       // Mensagem principal
  textoBotao,     // Texto do botão principal
  textoSegundo,   // Texto do segundo botão (opcional)
  aoFechar,       // Função chamada ao apertar o botão principal
  aoSegundo,      // Função do segundo botão (opcional)
}) {
  // Pega as cores de acordo com o tipo do popup
  const cores = CORES_TIPO[tipo] || CORES_TIPO.info;

  // Verifica se é o tipo "compra" para mostrar confetes e animação
  const ehCompra = tipo === 'compra';

  return (
    <Modal
      visible={visivel}
      transparent={true}
      animationType="fade"
      onRequestClose={aoFechar}
    >
      {/* Fundo escuro semi-transparente */}
      <View style={estilos.overlay}>
        {/* Caixa do popup */}
        <View style={estilos.container}>
          {/* Faixa colorida com degradê no topo */}
          <LinearGradient
            colors={cores.gradiente}
            style={estilos.topo}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {/* Mostra confetes no popup de compra */}
            {ehCompra && <Confetes />}

            {/* Ícone animado (pulsa ao aparecer) */}
            <IconeAnimado icone={icone} animar={visivel} />
          </LinearGradient>

          {/* Conteúdo do popup */}
          <View style={estilos.conteudo}>
            {/* Título */}
            <Text style={estilos.titulo}>{titulo}</Text>

            {/* Mensagem */}
            <Text style={estilos.mensagem}>{mensagem}</Text>

            {/* Área dos botões */}
            <View style={estilos.botoesContainer}>
              {/* Se tem segundo botão (ex: Cancelar), mostra ele */}
              {textoSegundo && aoSegundo && (
                <TouchableOpacity
                  style={estilos.botaoSecundario}
                  onPress={aoSegundo}
                  activeOpacity={0.7}
                >
                  <Text style={estilos.textoBotaoSecundario}>{textoSegundo}</Text>
                </TouchableOpacity>
              )}

              {/* Botão principal com degradê */}
              <TouchableOpacity
                style={[
                  textoSegundo ? { flex: 1 } : { width: '100%' },
                ]}
                onPress={aoFechar}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={cores.gradiente}
                  style={estilos.botaoPrincipal}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={estilos.textoBotaoPrincipal}>
                    {textoBotao || 'OK'}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// Estilos do popup
const estilos = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  container: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#fff',
    borderRadius: 20,
    overflow: 'hidden',
    // Sombra para Android
    elevation: 15,
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  topo: {
    paddingVertical: 30,
    alignItems: 'center',
    overflow: 'hidden',
  },
  icone: {
    fontSize: 60,
  },
  confetesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confete: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  conteudo: {
    padding: 22,
  },
  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  mensagem: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 22,
  },
  botoesContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  botaoPrincipal: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  textoBotaoPrincipal: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  botaoSecundario: {
    flex: 1,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textoBotaoSecundario: {
    color: '#666',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
