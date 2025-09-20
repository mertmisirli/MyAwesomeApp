import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import BottomTabs from '../../components/BottomTabs'
import { useNavigation, useRoute } from '@react-navigation/native';

const categories = [
  { id: 1, name: 'Yiyecek', description: 'Yiyecek ve içecek harcamaları', icon: 'restaurant', bgColor: 'rgba(239, 68, 68, 0.2)', iconColor: '#f87171' },
  { id: 2, name: 'Ulaşım', description: 'Ulaşım harcamaları', icon: 'directions-car', bgColor: 'rgba(59, 130, 246, 0.2)', iconColor: '#3b82f6' },
  { id: 3, name: 'Eğlence', description: 'Eğlence harcamaları', icon: 'theaters', bgColor: 'rgba(139, 92, 246, 0.2)', iconColor: '#8b5cf6' },
  { id: 4, name: 'Alışveriş', description: 'Alışveriş harcamaları', icon: 'shopping-bag', bgColor: 'rgba(34, 197, 94, 0.2)', iconColor: '#22c55e' },
  { id: 5, name: 'Sağlık', description: 'Sağlık harcamaları', icon: 'favorite', bgColor: 'rgba(236, 72, 153, 0.2)', iconColor: '#ec4899' },
  { id: 6, name: 'Diğer', description: 'Diğer harcamalar', icon: 'help', bgColor: 'rgba(234, 179, 8, 0.2)', iconColor: '#eab308' },
];

export default function CategoriesScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  return (
    <View style={{ flex: 1, backgroundColor: '#111a22' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#1f2937', backgroundColor: '#111a22' }}>
        <View style={{ width: 32 }} /> {/* boşluk için */}
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>Kategoriler</Text>
        <TouchableOpacity>
                  <MaterialIcons name="arrow-back-ios" size={24} color="#fff" />
                </TouchableOpacity>
      </View>

      {/* Liste */}
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {categories.map(({ id, name, description, icon, bgColor, iconColor }) => (
          <View key={id} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(31, 41, 55, 0.5)', borderRadius: 12, padding: 16, marginBottom: 12 }}>
            <View style={{ backgroundColor: bgColor, borderRadius: 24, width: 48, height: 48, justifyContent: 'center', alignItems: 'center', marginRight: 16 }}>
              <MaterialIcons name={icon} size={24} color={iconColor} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>{name}</Text>
              <Text style={{ color: '#92adc9', fontSize: 14 }}>{description}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity style={{ marginHorizontal: 4 }}>
                <MaterialIcons name="edit" size={24} color="rgba(255,255,255,0.7)" />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginHorizontal: 4 }}>
                <MaterialIcons name="delete" size={24} color="rgba(255,255,255,0.7)" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Footer Button */}
    <View style={{ padding: 16, backgroundColor: '#111a22' }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#1380ec',
                borderRadius: 16,
                height: 56,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 8,
              }}
             onPress={() => {
                   // Buraya tıklanınca yapılacak işlemi yaz
                   navigation.navigate("NewCategory")
                 }}
              activeOpacity={0.8}
            >
              <MaterialIcons name="add-circle" size={24} color="#fff" />
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>Yeni Kategori Ekle</Text>
            </TouchableOpacity>
      </View>
      <BottomTabs activeRoute="Expenses" />

    </View>
  );
}
