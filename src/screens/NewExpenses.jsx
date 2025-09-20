// src/screens/NewExpenseScreen.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import BottomTabs from '../components/BottomTabs'

const NewExpenseScreen = () => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [description, setDescription] = useState('');

  const handleSave = () => {
    // Kaydetme işlemleri
    console.log({ amount, category, date, description });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Icon name="close" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Yeni Harcama</Text>
          <View style={{ width: 24 }} /> {/* Boş alan, simetri için */}
        </View>

        {/* Amount Input */}
        <View style={styles.inputWrapper}>
          <Icon name="payments" size={24} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput
            placeholder="Miktar"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        {/* Category Select (basit metin girişli versiyon, picker yerine) */}
        <View style={styles.inputWrapper}>
          <Icon name="category" size={24} color="#9CA3AF" style={styles.inputIcon} />
          <TextInput
            placeholder="Kategori (ör: Gıda, Ulaşım)"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
            value={category}
            onChangeText={setCategory}
          />
        </View>

        {/* Date Picker */}
        <TouchableOpacity
          style={styles.inputWrapper}
          onPress={() => setShowDatePicker(true)}
        >
          <Icon name="calendar-today" size={24} color="#9CA3AF" style={styles.inputIcon} />
          <Text style={styles.dateText}>
            {date.toLocaleDateString('tr-TR')}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => {
              const currentDate = selectedDate || date;
              setShowDatePicker(Platform.OS === 'ios');
              setDate(currentDate);
            }}
          />
        )}

        {/* Description */}
        <View style={styles.textAreaWrapper}>
          <Icon name="edit-note" size={24} color="#9CA3AF" style={styles.inputIconTop} />
          <TextInput
            placeholder="Açıklama"
            placeholderTextColor="#9CA3AF"
            style={styles.textArea}
            multiline
            numberOfLines={5}
            value={description}
            onChangeText={setDescription}
          />
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Kaydet</Text>
        </TouchableOpacity>
      </View>
      <BottomTabs activeRoute="NewExpense" />

    </View>
  );
};

export default NewExpenseScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111a22',
  },
  content: {
    padding: 16,
    paddingBottom: 80,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#233648',
    borderRadius: 12,
    height: 56,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  dateText: {
    color: '#fff',
    fontSize: 16,
  },
  textAreaWrapper: {
    flexDirection: 'row',
    backgroundColor: '#233648',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingTop: 12,
    marginBottom: 16,
    minHeight: 120,
  },
  inputIconTop: {
    marginRight: 8,
    marginTop: 4,
  },
  textArea: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    textAlignVertical: 'top',
  },
  footer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  saveButton: {
    backgroundColor: '#137fec',
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
