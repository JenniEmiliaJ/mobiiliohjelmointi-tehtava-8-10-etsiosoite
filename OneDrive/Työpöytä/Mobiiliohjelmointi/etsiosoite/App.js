import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Button, TextInput, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { GOOGLE_MAPS_API_KEY } from '@env';
import * as Location from 'expo-location';

export default function App() {
  const [address, setAddress] = useState('');
  const [mapRegion, setMapRegion] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      let currentLocation = await Location.getCurrentPositionAsync({});
      setMapRegion({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      });
    })();
  }, []);

  const handleFetch = () => {
    if (!address) {
      Alert.alert('Osoite puuttuu :)');
      return;
    }

    fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        address
      )}&key=${GOOGLE_MAPS_API_KEY}`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error('Virhe osoitteen haussa: ' + response.statusText);
        }
        return response.json();
      })
      .then((data) => {
        if (data.status === 'OK') {
          const coords = data.results[0].geometry.location;
          setMapRegion({
            latitude: coords.lat,
            longitude: coords.lng,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
        } else {
          console.error('Osoitetta ei löytynyt');
          setMapRegion(null);
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <View style={styles.container}>
      <MapView
        style={{ width: '100%', height: '80%' }}
        initialRegion={mapRegion}
        region={mapRegion}
      >
        {mapRegion && <Marker coordinate={mapRegion} />}
      </MapView>

      <TextInput
        style={styles.textInput}
        placeholder="Address"
        value={address}
        onChangeText={(text) => setAddress(text)}
      />

      <Button title="SHOW" onPress={handleFetch} />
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
  },
  textInput: {
    fontSize: 18,
    width: 200,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 8,
    marginVertical: 10,
  },
});

// käytetty tutoriaalia:
// https://www.youtube.com/watch?v=mKVHi6gtHUA
