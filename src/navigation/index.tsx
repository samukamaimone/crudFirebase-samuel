import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

import TelaAutenticacao from '../screens/AutenticacaoScreen';
import TelaListaLivros from '../screens/LivrosScreen';
import TelaAdicionarEditarLivro from '../screens/AddEditLivrosScreen';

const Stack = createNativeStackNavigator();

function PilhaPrincipal() {
    return (
        <Stack.Navigator>
            <Stack.Screen 
                name="TelaListaLivros" 
                component={TelaListaLivros}
                options={{ headerShown: false }}
            />
            <Stack.Screen 
                name="TelaAdicionarEditarLivro" 
                component={TelaAdicionarEditarLivro}
                options={{ title: 'Detalhes do Livro' }}
            />
        </Stack.Navigator>
    )
}

export default function Navegacao() {
  const [usuario, definirUsuario] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usuarioFirebase) => {
        definirUsuario(usuarioFirebase);
    });
    return unsubscribe;
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {usuario ? (
          <Stack.Screen name="Principal" component={PilhaPrincipal} options={{ headerShown: false }}/>
        ) : (
          <Stack.Screen name="TelaAutenticacao" component={TelaAutenticacao} options={{ headerShown: false }}/>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}