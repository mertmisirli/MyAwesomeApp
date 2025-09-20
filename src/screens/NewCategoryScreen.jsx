import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function NewCategoryScreen() {
  const [categoryName, setCategoryName] = useState('');
  const [selectedColor, setSelectedColor] = useState('red');
  const [selectedIcon, setSelectedIcon] = useState('shopping-cart');

  const colors = [
    '#ef4444', // red-500
    '#f97316', // orange-500
    '#eab308', // yellow-500
    '#22c55e', // green-500
    '#14b8a6', // teal-500
    '#06b6d4', // cyan-500
    '#3b82f6', // blue-500
    '#6366f1', // indigo-500
    '#8b5cf6', // purple-500
    '#ec4899', // pink-500
    '#9ca3af', // gray-400
    '#374151', // gray-700
  ];

  const icons = [
    'shopping-cart',
    'restaurant',
    'local-cafe',
    'directions-car',
    'train',
    'flight',
    'home',
    'theaters',
    'sports-esports',
    'favorite',
    'fitness-center',
    'school',
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#111a22', paddingHorizontal: 16, paddingTop: 32 }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back-ios" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>Yeni Kategori</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView>
        {/* Kategori Adı */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ color: '#92adc9', fontSize: 14, marginBottom: 8 }}>Kategori Adı</Text>
          <TextInput
            placeholder="Örn: Market"
            placeholderTextColor="#92adc9"
            style={{
              backgroundColor: '#233648',
              color: '#fff',
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
            }}
            value={categoryName}
            onChangeText={setCategoryName}
          />
        </View>

        {/* Renk Seçimi */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ color: '#92adc9', fontSize: 14, marginBottom: 8 }}>Renk</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {colors.map((color) => (
              <TouchableOpacity
                key={color}
                onPress={() => setSelectedColor(color)}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: color,
                  margin: 6,
                  borderWidth: selectedColor === color ? 3 : 0,
                  borderColor: selectedColor === color ? '#fff' : 'transparent',
                }}
              />
            ))}
          </View>
        </View>

        {/* İkon Seçimi */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ color: '#92adc9', fontSize: 14, marginBottom: 8 }}>İkon</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {icons.map((icon) => (
              <TouchableOpacity
                key={icon}
                onPress={() => setSelectedIcon(icon)}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: selectedIcon === icon ? '#1380ec' : '#233648',
                  margin: 6,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MaterialIcons
                  name={icon}
                  size={24}
                  color={selectedIcon === icon ? '#fff' : 'rgba(255,255,255,0.7)'}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Kaydet Butonu */}
      <TouchableOpacity
        style={{
          backgroundColor: '#1380ec',
          borderRadius: 16,
          height: 56,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
        }}
        onPress={() => {
          // Kaydet butonuna tıklandığında işlemler buraya
          console.log('Kategori kaydedildi:', { categoryName, selectedColor, selectedIcon });
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>Kaydet</Text>
      </TouchableOpacity>
    </View>
  );
}
