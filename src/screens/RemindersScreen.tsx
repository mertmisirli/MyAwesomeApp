import React from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function ReminderScreen() {
  const upcomingReminders = [
    { id: 1, title: "Kira", date: "15 Mayıs", amount: "1.200 TL" },
    { id: 2, title: "Elektrik Faturası", date: "20 Mayıs", amount: "250 TL" },
    { id: 3, title: "Su Faturası", date: "25 Mayıs", amount: "150 TL" },
  ];

  const allReminders = [
    { id: 1, title: "Kira", date: "Her ayın 15'i", amount: "1.200 TL" },
    { id: 2, title: "Elektrik Faturası", date: "Her ayın 20'si", amount: "250 TL" },
    { id: 3, title: "Su Faturası", date: "Her ayın 25'i", amount: "150 TL" },
    { id: 4, title: "Telefon Faturası", date: "Her ayın 1'i", amount: "100 TL" },
  ];

  return (
    <View style={styles.container}>
      {/* Header
      <View style={styles.header}>
        <TouchableOpacity onPress={() => { }} style={styles.backButton}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hatırlatıcılar</Text>
        <View style={{ width: 24 }} />
      </View>*/}

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.sectionTitle}>Yaklaşanlar</Text>
        {upcomingReminders.map(reminder => (
          <View key={reminder.id} style={styles.card}>
            <View style={styles.cardContent}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{reminder.title}</Text>
                <Text style={styles.cardSubtitle}>{reminder.date}</Text>
              </View>
              <Text style={styles.cardTitle}>{reminder.amount}</Text>
            </View>
          </View>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Tüm Hatırlatıcılar</Text>
        {allReminders.map(reminder => (
          <View key={reminder.id} style={styles.card}>
            <View style={styles.cardContent}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{reminder.title}</Text>
                <Text style={styles.cardSubtitle}>{reminder.date}</Text>
              </View>
              <Text style={styles.cardTitle}>{reminder.amount}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={() => { /* yeni hatırlatıcı ekle */ }}
          style={styles.addButton}
        >
          <Text style={styles.addButtonText}>+ Yeni Hatırlatıcı Ekle</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f8' },

  header: {
    height: 56,
    backgroundColor: '#137fec',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  backButton: {
    width: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },

  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
    color: '#6b7280', // gri ton
    textTransform: 'uppercase',
    marginBottom: 8,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 4,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2, // android gölge
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    fontWeight: '600',
    fontSize: 16,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },

  footer: {
    padding: 16,
    backgroundColor: '#f6f7f8',
  },
  addButton: {
    backgroundColor: '#137fec',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
