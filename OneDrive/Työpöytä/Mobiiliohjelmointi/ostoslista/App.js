import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, SafeAreaView, Button } from 'react-native';

export default function App() {
  const [ostos, setOstos] = useState('');
  const [lista, setLista] = useState([]);

  function lisaaOstosListaan() {
    setLista([...lista, ostos]);
    setOstos('');
  }

  function tyhjennaOstosLista() {
    setLista([]);
  }

  return (

    <SafeAreaView style={styles.container}>

    <TextInput 
    style={styles.input}
    placeholder="Lisää tuote ostoslistaan:"
    value={ostos}
    onChangeText={setOstos}
    />

    <View style={styles.buttonRow}>
      <Button title="ADD" onPress={lisaaOstosListaan} />
      <Button title="CLEAR" onPress={tyhjennaOstosLista} />
    </View>

    <Text style={styles.shoppinglist}>Shopping List</Text>

    <FlatList
      data={lista}
      renderItem={
        ({item}) => <Text style={styles.listItem}>{item}</Text>
      }
      ></FlatList>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 12 },
  listItem: {
    backgroundColor: '#fff',
    borderRadius: 15,
    fontSize: 15,
    marginTop: 2
  },
  input: {
    width: "80%",
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 8,
      padding: 12,
      marginBottom: 8,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  shoppinglist: { 
    fontSize: 20,
    color: "rgba(0, 21, 255, 1)",
    fontWeight: "bold", 
    marginTop: 16},
});
