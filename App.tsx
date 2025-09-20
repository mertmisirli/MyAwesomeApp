import React, { JSX } from 'react';
import { StatusBar, TouchableOpacity, Text, useColorScheme } from 'react-native';
import { NavigationContainer, useNavigation, DrawerActions, DarkTheme as NavigationDarkTheme, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Ekranlar
import HomeScreen from './src/screens/HomeScreen';
import SecondScreen from './src/screens/SecondScreen';
import ExpensesScreen from './src/screens/bottom/ExpensesScreen';
import NewExpenses from './src/screens/NewExpenses';
import Dashboard from './src/screens/bottom/DashboardScreen';
import Categories from './src/screens/bottom/CategoriesScreen';
import NewCategory from './src/screens/NewCategoryScreen';
import Settings from './src/screens/bottom/SettingsScreen';
import Budgets from './src/screens/bottom/BudgetsScreen';
import ExpenseDetail from './src/screens/ExpenseDetailScreen';
import Notification from './src/screens/NotificationScreen';
import Reminders from './src/screens/RemindersScreen';
import Export from './src/screens/ExportScreen';
import Literacy from './src/screens/FinancialLiteracyScreen';
import Groups from './src/screens/GroupsScreen';
import PaymentMethods from './src/screens/PaymentMethodsScreen';
import Subscriptions from './src/screens/SubscriptionsScreen';


const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Drawer'ı açmak için özel buton bileşeni
const CustomDrawerButton = () => {
  const navigation = useNavigation();
  const isDarkMode = useColorScheme() === 'dark'; // Dark mode durumunu alıyoruz
  const iconColor = isDarkMode ? '#fff' : '#000'; // İkon rengini moda göre ayarla

  return (
    <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())} style={{ marginLeft: 15 }}>
      <Text style={{ fontSize: 30, color: iconColor }}>☰</Text>
    </TouchableOpacity>

  );
};

// Stack navigasyonunu ana içerik olarak tanımlayan fonksiyon
const MainStack = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const backgroundColor = isDarkMode ? '#121212' : '#f0f0f0'; // Arka plan rengini moda göre ayarla
  const headerColor = isDarkMode ? '#fff' : '#000'; // Header yazı rengini moda göre ayarla

  return (
    <Stack.Navigator
      initialRouteName="Harcama"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: backgroundColor },
        headerTintColor: headerColor
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Ana Sayfa' }} />
      <Stack.Screen name="Second" component={SecondScreen} options={{ title: 'İkinci Sayfa' }} />
      <Stack.Screen name="Harcama" component={ExpensesScreen} options={{ title: 'Expenses Sayfa' }} />
      <Stack.Screen name="NewExpense" component={NewExpenses} options={{ title: 'Yeni Harcama' }} />
      <Stack.Screen name="Dashboard" component={Dashboard} options={{ title: 'Dashboard' }} />
      <Stack.Screen name="Categories" component={Categories} options={{ title: 'Kategoriler' }} />
      <Stack.Screen name="NewCategory" component={NewCategory} options={{ title: 'Yeni Kategori' }} />
      <Stack.Screen name="Settings" component={Settings} options={{ title: 'Ayarlar' }} />
      <Stack.Screen name="Budgets" component={Budgets} options={{ title: 'Bütçeler' }} />
      <Stack.Screen name="ExpenseDetail" component={ExpenseDetail} options={{ title: 'Harcama Detayı' }} />
      <Stack.Screen name="Notification" component={Notification} options={{ title: 'Bildirimler' }} />
      <Stack.Screen name="Reminders" component={Reminders} options={{ title: 'Hatırlatıcılar' }} />
      <Stack.Screen name="Export" component={Export} options={{ title: 'Export' }} />
      <Stack.Screen name="Literacy" component={Literacy} options={{ title: 'Literacy' }} />
      <Stack.Screen name="Groups" component={Groups} options={{ title: 'Groups' }} />
      <Stack.Screen name="PaymentMethods" component={PaymentMethods} options={{ title: 'PaymentMethods' }} />
      <Stack.Screen name="Subscriptions" component={Subscriptions} options={{ title: 'Subscriptions' }} />

    </Stack.Navigator>
  );
};

function App(): JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const theme = isDarkMode ? NavigationDarkTheme : DefaultTheme; // Dark/light tema seçimi

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={isDarkMode ? '#000' : '#fff'} />
      <NavigationContainer theme={theme}>
        <Drawer.Navigator
          initialRouteName="MainStack"
          screenOptions={{
            headerShown: true,
            headerTitle: '',
            headerLeft: () => <CustomDrawerButton />,
            headerStyle: {
              backgroundColor: isDarkMode ? '#1a1a1a' : '#fff', // Header arka planı
            },
            headerTintColor: isDarkMode ? '#fff' : '#000', // Header ikon ve yazı rengi
            drawerStyle: {
              backgroundColor: isDarkMode ? '#1c1c1c' : '#fff', // Drawer'ın arka plan rengini moda göre ayarla
            },
            drawerActiveTintColor: '#fff',
            drawerActiveBackgroundColor: '#5e5e5e',
            drawerInactiveTintColor: '#ccc',
            drawerItemStyle: { marginVertical: 5 },
            drawerLabelStyle: { fontSize: 16 },
          }}
        >
          {/* Tüm sayfaların yer aldığı Stack yapısı */}
          <Drawer.Screen
            name="MainStack"
            component={MainStack}
            options={{
              title: 'Ana Sayfa',
              headerShown: true,
              drawerItemStyle: { display: 'none' }, // Drawer'da gizlemek için
            }}
          />
          <Drawer.Screen name="Harcama" component={ExpensesScreen} options={{ title: 'Harcama' }} />
          <Drawer.Screen name="Reminders" component={Reminders} options={{ title: 'Reminders' }} />
          <Drawer.Screen name="Export" component={Export} options={{ title: 'Export' }} />
          <Drawer.Screen name="Literacy" component={Literacy} options={{ title: 'Literacy' }} />
          <Drawer.Screen name="Groups" component={Groups} options={{ title: 'Groups' }} />
          <Drawer.Screen name="PaymentMethods" component={PaymentMethods} options={{ title: 'PaymentMethods' }} />
          <Drawer.Screen name="Subscriptions" component={Subscriptions} options={{ title: 'Subscriptions' }} />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;