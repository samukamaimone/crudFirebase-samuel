import React, { useState } from 'react';
import { Text, TextInput, Button, StyleSheet, Alert, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

export default function TelaAutenticacao() {
  const [email, definirEmail] = useState('');
  const [senha, definirSenha] = useState('');

  const lidarComCadastro = async () => {
    if (email === '' || senha === '') {
        Alert.alert("Erro", "Por favor, preencha email e senha.");
        return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, senha);
      Alert.alert("Sucesso", "Usuário cadastrado com sucesso!");
    } catch (erro: any) {
      Alert.alert("Erro de Cadastro", erro.message);
    }
  };

  const lidarComLogin = async () => {
    if (email === '' || senha === '') {
        Alert.alert("Erro", "Por favor, preencha email e senha.");
        return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, senha);
    } catch (erro: any) {
      Alert.alert("Erro de Login", erro.message);
    }
  };


  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Meu App de Livros</Text>
      <TextInput
        style={estilos.input}
        placeholder="Email"
        value={email}
        onChangeText={definirEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={estilos.input}
        placeholder="Senha"
        value={senha}
        onChangeText={definirSenha}
        secureTextEntry
      />
      <View style={estilos.botoesContainer}>
        <Button title="Login" onPress={lidarComLogin} />
        <Button title="Cadastrar" onPress={lidarComCadastro} />
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    width: '100%',
    borderWidth: 1,
  },
  botoesContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 20,
  },
});