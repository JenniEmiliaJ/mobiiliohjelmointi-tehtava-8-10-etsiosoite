import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, View, Alert, Button } from 'react-native';

export default function App() {
  //arvattava numero
  const [randomNumber, setRandomNumber] = useState(Math.floor(Math.random() * 100) + 1);
  //arvaus
  const [guess, setGuess] = useState("");

  //arvausten määrä
  const [attempts, setAttempts] = useState(0);
  //näytöllä näkyvä viesti
  const [message, setMessage] = useState("Guess a number between 1-100");

  //muuttaa arvauksen numeroksi
  const checkGuess = () => {
    const num = parseInt(guess);
  

  //jos arvaus on tyhjä
  if (isNaN(num)) {
      setMessage("Please enter a valid number!");
      return;
    }

    //lisää arvausten lukumäärää
    setAttempts(attempts + 1);

    //tarkastetaan onko numero isompi/pienempi/oikea
    if (num < randomNumber) {
      setMessage(`Your guess ${num} is too low`);
    } else if (num > randomNumber) {
      setMessage(`Your guess ${num} is too high`);
    } else {
      Alert.alert(
        "You guessed the number in " + (attempts + 1) + " guesses");
        setRandomNumber(Math.floor(Math.random() * 100) + 1);
        setAttempts(0);
        setMessage("Guess a number between 1-100");
    }

    
  }
  
  
  return (
    <SafeAreaView style={styles.container}>
    
    <Text style={styles.result}>{message}</Text>

    <TextInput
    style={styles.input}
      placeholder="1-100"
    keyboardType="numeric"
      value={guess}
      onChangeText={setGuess}
      />

    <View style={styles.buttonRow}>
      <Button title="MAKE GUESS" onPress={checkGuess} />
      </View>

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
  result: { fontSize: 20, fontWeight: "bold", marginTop: 16},
});
