import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export default function AddEditLivrosScreen({ navigation, route }: any) {
  const [titulo, definirTitulo] = useState('');
  const [autor, definirAutor] = useState('');
  const [idLivro, definirIdLivro] = useState<string | null>(null);

  const livroParaEditar = route.params?.livro;

  useEffect(() => {
    if (livroParaEditar) {
      definirTitulo(livroParaEditar.titulo);
      definirAutor(livroParaEditar.autor);
      definirIdLivro(livroParaEditar.id);
    }
  }, [livroParaEditar]);

  const salvarLivro = async () => {
    if (titulo === '' || autor === '') {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    try {
      if (idLivro) {
        const referenciaLivro = doc(db, "livros", idLivro);
        await updateDoc(referenciaLivro, {
          titulo: titulo,
          autor: autor,
        });
        Alert.alert("Sucesso", "Livro atualizado com sucesso!");
      } else {
        await addDoc(collection(db, "livros"), {
          titulo: titulo,
          autor: autor,
        });
        Alert.alert("Sucesso", "Livro adicionado com sucesso!");
      }
      navigation.goBack();
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível salvar o livro.");
    }
  };

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>{idLivro ? "Editar Livro" : "Adicionar Novo Livro"}</Text>
      <TextInput
        style={estilos.input}
        placeholder="Título do Livro"
        value={titulo}
        onChangeText={definirTitulo}
      />
      <TextInput
        style={estilos.input}
        placeholder="Autor do Livro"
        value={autor}
        onChangeText={definirAutor}
      />
      <Button title="Salvar Livro" onPress={salvarLivro} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
});