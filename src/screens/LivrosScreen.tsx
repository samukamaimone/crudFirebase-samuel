import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, getDocs, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../../firebaseConfig';
import { signOut } from 'firebase/auth';

type Livro = {
  id: string;
  titulo: string;
  autor: string;
};

export default function LivrosScreen({ navigation }: any) {
  const [listaDeLivros, definirListaDeLivros] = useState<Livro[]>([]);

  useEffect(() => {
    const colecaoDeLivros = collection(db, "livros");
    const unsubscribe = onSnapshot(colecaoDeLivros, (instantaneoConsulta) => {
        const livros: Livro[] = [];
        instantaneoConsulta.forEach((doc) => {
            livros.push({ id: doc.id, ...doc.data() } as Livro);
        });
        definirListaDeLivros(livros);
    });

    return () => unsubscribe();
  }, []);

  const excluirLivro = async (idDoLivro: string) => {
    try {
      await deleteDoc(doc(db, "livros", idDoLivro));
      Alert.alert("Sucesso", "Livro excluído com sucesso!");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível excluir o livro.");
    }
  };

  const lidarComLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível sair.");
    }
  }

  const renderizarItem = ({ item }: { item: Livro }) => (
    <View style={estilos.itemContainer}>
      <TouchableOpacity style={estilos.itemInfo} onPress={() => navigation.navigate('TelaAdicionarEditarLivro', { livro: item })}>
          <Text style={estilos.itemTitulo}>{item.titulo}</Text>
          <Text style={estilos.itemAutor}>{item.autor}</Text>
      </TouchableOpacity>
      <Button title="Excluir" color="red" onPress={() => excluirLivro(item.id)} />
    </View>
  );

  return (
    <View style={estilos.container}>
      <View style={estilos.cabecalho}>
          <Text style={estilos.titulo}>Meus Livros</Text>
          <Button title="Logout" onPress={lidarComLogout} />
      </View>
      <FlatList
        data={listaDeLivros}
        renderItem={renderizarItem}
        keyExtractor={(item) => item.id}
      />
      <Button title="Adicionar Novo Livro" onPress={() => navigation.navigate('TelaAdicionarEditarLivro')} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemAutor: {
    fontSize: 14,
    color: '#666',
  },
});