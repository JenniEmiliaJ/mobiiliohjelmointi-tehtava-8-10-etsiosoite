import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  TextInput,
  Text,
  View,
  Button,
  FlatList,
  Image,
} from 'react-native';
import { useState } from 'react';

export default function App() {
  // hakusana
  const [keyword, setKeyword] = useState('');
  const [repositories, setRepositories] = useState([]);

  const handleFetch = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${keyword}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error in fetch ' + response.statusText);
        }
        return response.json();
      })
      .then((data) => setRepositories(data.meals ||[] ))
      .catch((err) => console.error(err));
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.textInput}
        placeholder="Keyword"
        value={keyword}
        onChangeText={(text) => setKeyword(text)}
      />

      <Button title="Hae" onPress={handleFetch} />

      <FlatList
        data={repositories}
        keyExtractor={(item) => item.idMeal}
         renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.repoText}>{item.strMeal}</Text>
            <Image source={{ uri: item.strMealThumb }} style={styles.thumbnail} />
          </View>
         )}
         />
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  textInput: {
    fontSize: 18,
    width: 200,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 8,
    marginBottom: 10,
  },
   itemContainer: {
    flexDirection: 'column',
    alignItems: 'baseline',
    marginVertical: 6,
    paddingHorizontal: 10,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10,
  },
  repoText: {
    fontSize: 16,
    marginVertical: 4,
  },
});
