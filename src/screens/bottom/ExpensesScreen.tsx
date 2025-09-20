// src/screens/ExpensesScreen.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BottomTabs from '../../components/BottomTabs'
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { BackHandler, Alert } from 'react-native';

const ExpensesScreen = ({ }: any) => {
  const navigation = useNavigation();
  const route = useRoute();

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert('Çıkmak istiyor musun?', '', [
          { text: 'İptal', style: 'cancel' },
          { text: 'Evet', onPress: () => BackHandler.exitApp() },
        ]);
        return true;
      };

      const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => backHandler.remove();
    }, [])
  );


  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity >
          <Icon name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Harcamalar</Text>

      </View>

      {/* Bakiye */}
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Toplam Bakiye</Text>
        <Text style={styles.balanceValue}>10.350 ₺</Text>

        <View style={styles.incomeExpenseContainer}>
          <View style={styles.incomeExpenseBlock}>
            <Text style={styles.incomeExpenseLabel}>Aylık Gelir</Text>
            <Text style={styles.incomeText}>+15.000 ₺</Text>
          </View>
          <View style={styles.incomeExpenseBlock}>
            <Text style={styles.incomeExpenseLabel}>Aylık Gider</Text>
            <Text style={styles.expenseText}>-4.650 ₺</Text>
          </View>
        </View>
      </View>

      {/* İşlem Geçmişi */}
      <ScrollView contentContainerStyle={styles.transactionContainer}>
        <View style={styles.transactionHeader}>
          <Text style={styles.sectionTitle}>İşlem Geçmişi</Text>
        </View>

        {transactions.map((tx, i) => (
          <TouchableOpacity
            key={i}
            style={styles.transactionItem}
            onPress={() => navigation.navigate('ExpenseDetail', { id: tx.id })}
          >
            <View style={[styles.iconCircle, { backgroundColor: tx.iconBg }]}>
              <Icon name={tx.icon} size={20} color={tx.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.transactionTitle}>{tx.title}</Text>
              <Text style={styles.transactionCategory}>{tx.category}</Text>
            </View>
            <Text style={[styles.transactionAmount, { color: tx.color }]}>
              {tx.amount}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* FAB */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate("NewExpense")}>
          <Icon name="add" size={32} color="#fff" />
        </TouchableOpacity>

      </View>

      {/* Bottom Navigation (Mock) */}
      <BottomTabs activeRoute="Expenses" />
    </View>

  );
};

export default ExpensesScreen;

// --- Statik veriler ---

const transactions = [
  {
    title: 'Maaş',
    category: 'Gelir',
    amount: '+15.000 ₺',
    icon: 'account-balance-wallet',
    color: '#4ade80',
    iconBg: 'rgba(74, 222, 128, 0.2)',
  },
  {
    title: 'Market',
    category: 'Gıda',
    amount: '-2.500 ₺',
    icon: 'shopping-cart',
    color: '#f87171',
    iconBg: 'rgba(248, 113, 113, 0.2)',
  },
  {
    title: 'Fatura',
    category: 'Ev',
    amount: '-1.200 ₺',
    icon: 'home',
    color: '#f87171',
    iconBg: 'rgba(248, 113, 113, 0.2)',
  },
  {
    title: 'Benzin',
    category: 'Ulaşım',
    amount: '-800 ₺',
    icon: 'directions-car',
    color: '#f87171',
    iconBg: 'rgba(248, 113, 113, 0.2)',
  },
  {
    title: 'Kahve',
    category: 'Yeme-İçme',
    amount: '-150 ₺',
    icon: 'coffee',
    color: '#f87171',
    iconBg: 'rgba(248, 113, 113, 0.2)',
  },
  {
    title: 'Sinema',
    category: 'Eğlence',
    amount: '-100 ₺',
    icon: 'theaters',
    color: '#f87171',
    iconBg: 'rgba(248, 113, 113, 0.2)',
  },
];



const bottomTabs = [
  { label: 'Harcamalar', icon: 'receipt-long', route: 'Harcama' },
  { label: 'Raporlar', icon: 'leaderboard', route: 'Dashboard' },
  { label: 'Kategoriler', icon: 'list-alt', route: 'Categories' },
  //{ label: 'Ayarlar', icon: 'settings', route: 'Settings' },
];

// --- Stiller ---

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    padding: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  balanceContainer: {
    backgroundColor: '#1F2937',
    padding: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  balanceLabel: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
  balanceValue: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 8,
  },
  incomeExpenseContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  incomeExpenseBlock: {
    alignItems: 'center',
    flex: 1,
  },
  incomeExpenseLabel: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  incomeText: {
    color: '#4ade80',
    fontWeight: '600',
    fontSize: 16,
    marginTop: 4,
  },
  expenseText: {
    color: '#f87171',
    fontWeight: '600',
    fontSize: 16,
    marginTop: 4,
  },
  transactionContainer: {
    padding: 16,
    paddingBottom: 120,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionItem: {
    flexDirection: 'row',
    backgroundColor: '#1F2937',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    padding: 10,
    borderRadius: 999,
    marginRight: 12,
  },
  transactionTitle: {
    color: '#fff',
    fontWeight: '500',
  },
  transactionCategory: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  transactionAmount: {
    fontWeight: '600',
    fontSize: 14,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 72,
    right: 24,
  },
  fab: {
    backgroundColor: '#137fec',
    borderRadius: 32,
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1F2937',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: '#374151',
  },
  tabItem: {
    alignItems: 'center',
  },
  tabText: {
    fontSize: 11,
    marginTop: 2,
  },
});
