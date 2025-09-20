import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useRoute } from '@react-navigation/native';

const bottomTabs = [
  { label: 'Harcamalar', icon: 'receipt-long', route: 'Harcama' },
  { label: 'Raporlar', icon: 'leaderboard', route: 'Dashboard' },
  { label: 'Kategoriler', icon: 'list-alt', route: 'Categories' },
  { label: 'Bütçe', icon: 'account-balance-wallet', route: 'Budgets' },
  { label: 'Ayarlar', icon: 'settings', route: 'Settings' },
];

const BottomTabs = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const activeRoute = route.name; // Hangi rotanın aktif olduğunu dinamik olarak belirle

  return (
    <View style={styles.bottomBar}>
      {bottomTabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={styles.tabItem}
          onPress={() => navigation.navigate(tab.route)}
        >
          <Icon
            name={tab.icon}
            size={24}
            color={activeRoute === tab.route ? '#137fec' : '#ccc'}
          />
          <Text
            style={[
              styles.tabText,
              { color: activeRoute === tab.route ? '#137fec' : '#ccc' },
            ]}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
    backgroundColor: '#111a22',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 12,
    marginTop: 4,
  },
});

export default BottomTabs;