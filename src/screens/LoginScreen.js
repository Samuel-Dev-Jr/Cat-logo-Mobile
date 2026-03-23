// =============================================
// TELA DE LOGIN
// Simula um login com email e senha
// =============================================
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
// Importa os hooks do Redux para disparar ações
import { useDispatch } from 'react-redux';
// Importa a ação de login do slice de autenticação
import { fazerLogin } from '../store/authSlice';
import ModalPersonalizado from '../components/ModalPersonalizado';

export default function LoginScreen() {
  // Estados para guardar o que o usuário digita
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // Estado para controlar o popup de erro
  const [modalErro, setModalErro] = useState(false);
  const [mensagemErro, setMensagemErro] = useState('');

  // useDispatch é o hook do Redux para disparar ações (como fazerLogin)
  const dispatch = useDispatch();

  // Função que mostra o popup de erro personalizado
  const mostrarErro = (mensagem) => {
    setMensagemErro(mensagem);
    setModalErro(true);
  };

  // Função chamada quando o usuário aperta o botão "Entrar"
  const handleLogin = () => {
    // Verifica se os campos não estão vazios
    if (email.trim() === '' || senha.trim() === '') {
      mostrarErro('Por favor, preencha todos os campos para continuar.');
      return;
    }

    // Verifica se o email tem um formato básico válido
    if (!email.includes('@')) {
      mostrarErro('O email digitado não parece válido. Verifique se contém "@" e tente novamente.');
      return;
    }

    // Verifica se a senha tem pelo menos 4 caracteres
    if (senha.length < 4) {
      mostrarErro('Sua senha precisa ter pelo menos 4 caracteres para garantir a segurança.');
      return;
    }

    // Se passou nas validações, dispara a ação de login no Redux
    dispatch(fazerLogin());
  };

  return (
    // Fundo com degradê bonito
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={estilos.gradiente}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView
        style={estilos.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Título acima do card */}
        <Text style={estilos.logoIcone}>🛍️</Text>
        <Text style={estilos.logoTexto}>Catálogo Mobile</Text>

        <View style={estilos.caixaLogin}>
          {/* Subtítulo dentro do card */}
          <Text style={estilos.subtitulo}>Entre na sua conta</Text>

          {/* Campo de email */}
          <Text style={estilos.label}>Email</Text>
          <View style={estilos.inputContainer}>
            <Text style={estilos.inputIcone}>📧</Text>
            <TextInput
              style={estilos.input}
              placeholder="seu@email.com"
              placeholderTextColor="#aaa"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Campo de senha */}
          <Text style={estilos.label}>Senha</Text>
          <View style={estilos.inputContainer}>
            <Text style={estilos.inputIcone}>🔒</Text>
            <TextInput
              style={estilos.input}
              placeholder="Digite sua senha"
              placeholderTextColor="#aaa"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={true}
            />
          </View>

          {/* Botão de entrar com degradê */}
          <TouchableOpacity onPress={handleLogin} activeOpacity={0.8}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={estilos.botao}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={estilos.textoBotao}>Entrar</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Texto informativo embaixo */}
          <Text style={estilos.textoInfo}>
            Use qualquer email e senha para entrar
          </Text>
        </View>
      </KeyboardAvoidingView>

      {/* Popup de erro personalizado */}
      <ModalPersonalizado
        visivel={modalErro}
        tipo="erro"
        icone="😕"
        titulo="Ops! Algo deu errado"
        mensagem={mensagemErro}
        textoBotao="Tentar novamente"
        aoFechar={() => setModalErro(false)}
      />
    </LinearGradient>
  );
}

// Estilos da tela de login
const estilos = StyleSheet.create({
  gradiente: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logoIcone: {
    fontSize: 60,
    textAlign: 'center',
    marginBottom: 5,
  },
  logoTexto: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 25,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  caixaLogin: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    // Sombra para Android
    elevation: 12,
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 22,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 6,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7f8fc',
    borderWidth: 1.5,
    borderColor: '#e8e8e8',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  inputIcone: {
    fontSize: 18,
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
  },
  botao: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  textoInfo: {
    fontSize: 12,
    color: '#bbb',
    textAlign: 'center',
    marginTop: 16,
  },
});
