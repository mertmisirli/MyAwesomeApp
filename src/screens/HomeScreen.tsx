import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const HomeScreen = ({ navigation }: any) => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Ana Sayfa</Text>
      <Text style={styles.counter}>Sayaç: {count}</Text>
      <Button title="Artır" onPress={() => setCount(count + 1)} />
      <View style={{ marginTop: 20 }}>
        <Button
          title="İkinci Ekrana Git"
          onPress={() => navigation.navigate('Second')}
        />
      </View>
      <View style={{ marginTop: 20 }}>
              <Button
                title="Harcamalar Ekrana Git"
                onPress={() => navigation.navigate('Harcama')}
              />
        </View>
        <View style={{ marginTop: 20 }}>
                      <Button
                        title="Yeni Harcama Ekrana Git"
                        onPress={() => navigation.navigate('NewExpense')}
                      />
            </View>
            <View style={{ marginTop: 20 }}>
                                  <Button
                                    title="Rapor Ekrana Git"
                                    onPress={() => navigation.navigate('Dashboard')}
                                  />
                        </View>

                        <View style={{ marginTop: 20 }}>
                                                          <Button
                                                            title="Kategori Ekrana Git"
                                                            onPress={() => navigation.navigate('Categories')}
                                                          />
                                                </View>

         <View style={{ marginTop: 20 }}>
                  <Button
                    title="New Kategori Ekrana Git"
                    onPress={() => navigation.navigate('NewCategory')}
                  />
            </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  counter: {
    fontSize: 22,
    marginBottom: 15,
  },
});

export default HomeScreen;
