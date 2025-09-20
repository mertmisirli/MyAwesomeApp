// src/screens/SecondScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const SecondScreen = ({ navigation }: any) => {
    const [value, setValue] = useState(0);

    const addFunc = () => {
        setValue(value +1)
    }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧭 İkinci Ekran</Text>
      <Text style={styles.title}> Merhaba</Text>
      <Button title="Geri Dön" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default SecondScreen;
