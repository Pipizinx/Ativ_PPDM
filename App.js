import { useEffect, useState } from "react";

import {View, Text, FlatList, StyleSheet, Image } from "react-native"

import axios from "axios";

export default function App() {
  const [characters, setCharacters] = useState([]);

  async function fetchCharacters() {
    try {
      const response = await axios.get("https://dragonball-api.com/api/characters")
      setCharacters(response.data.items);
      console.log(response.data.items);
    } catch (error) {
      console.log("Erro ao buscar produto")
    }
  }
  
  // Executa apenas uma vez ao montar o componente
  useEffect(() => { 
    fetchCharacters();
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Lista de Guerreiros!</Text>
      <FlatList
      data={characters}
      keyExtractor={(item) => String(item.id)}
      renderItem={({item}) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Image 
              source={{uri: item.image}}
              style={styles.image}
              /> 
          <Text style={styles.race}>Race: {item.race}</Text>
          <Text style={styles.ki}>Ki: {item.ki}</Text>
        </View>
      )}
        />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    marginTop: 40,
  },
  
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  card: {
    flex: 1,
    backgroundColor: '#DDD',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    width: 500,

  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  race: {
    marginTop: 10,
    fontWeight: 'bold',
    color: 'brown'
  },

  image: {
    height: 400,
    width: 200,
    alignSelf: "center",
  },
});
