import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useColorScheme } from 'react-native';
import BottomTabs from '../../components/BottomTabs'

const SettingsScreen = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={[styles.container, isDarkMode ? styles.darkBg : styles.lightBg]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={[styles.header, isDarkMode ? styles.headerDark : styles.headerLight]}>
          <TouchableOpacity style={styles.headerButton}>
            <Icon name="arrow-back-ios" size={24} color={isDarkMode ? '#fff' : '#000'} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: isDarkMode ? '#fff' : '#000' }]}>
            Ayarlar
          </Text>
        </View>

        {/* Profil */}
        <Text style={styles.sectionTitle}>Profil</Text>
        <View style={[styles.card, isDarkMode ? styles.cardDark : styles.cardLight]}>
          <View style={styles.profileContainer}>
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSvykzpp0P799bbo438EtPIdu-ul4KpQ0Sf-6wSRgKYzPHuEr9AAiwihLho9nU3YC778l_wnz54naxm3_FoavPdZq6DFZ-IZblg5QfaeziI-a8grGK_gPSplm54trSlLDNVxJibrc7wMoGJJ4ZJ1WOMc5dLatmVM3wHXDKUswuHsUC4fQMIQ8uhDguBPHngG40ClniYzoH9avlSB-KOVNKJF-toKxH9sqZKVdRKow0rPEyUo25v92ox5hwIhJ3OtVsoP3wl-IVIQOa',
              }}
              style={styles.avatar}
            />
            <View>
              <Text style={[styles.name, { color: isDarkMode ? '#fff' : '#000' }]}>
                Jane Doe
              </Text>
              <Text style={styles.email}>jane.doe@email.com</Text>
            </View>
          </View>
        </View>

        {/* Ayarlar */}
        <Text style={styles.sectionTitle}>Ayarlar</Text>
        <View style={[styles.card, isDarkMode ? styles.cardDark : styles.cardLight]}>
          <TouchableOpacity style={styles.listItem}>
            <Text style={[styles.listText, { color: isDarkMode ? '#fff' : '#000' }]}>Parolayı Değiştir</Text>
            <Icon name="arrow-forward-ios" size={16} color="#888" />
          </TouchableOpacity>

          <View style={styles.listItem}>
            <View>
              <Text style={[styles.listText, { color: isDarkMode ? '#fff' : '#000' }]}>Bildirimler</Text>
              <Text style={styles.listSubText}>Açık</Text>
            </View>
            <Switch value={true} />
          </View>

          <TouchableOpacity style={styles.listItem}>
            <Text style={[styles.listText, { color: isDarkMode ? '#fff' : '#000' }]}>Para Birimi</Text>
            <View style={styles.currencyRight}>
              <Text style={styles.currencyText}>USD</Text>
              <Icon name="arrow-forward-ios" size={16} color="#888" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.listItem}>
            <Text style={[styles.listText, { color: isDarkMode ? '#fff' : '#000' }]}>Verileri Yedekle</Text>
            <Icon name="arrow-forward-ios" size={16} color="#888" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.listItem}>
            <Text style={[styles.listText, { color: isDarkMode ? '#fff' : '#000' }]}>Verileri Geri Yükle</Text>
            <Icon name="arrow-forward-ios" size={16} color="#888" />
          </TouchableOpacity>
        </View>

        {/* Hakkında */}
        <Text style={styles.sectionTitle}>Hakkında</Text>
        <View style={[styles.card, isDarkMode ? styles.cardDark : styles.cardLight]}>
          <TouchableOpacity style={styles.listItem}>
            <Text style={[styles.listText, { color: isDarkMode ? '#fff' : '#000' }]}>Uygulama Hakkında</Text>
            <Icon name="arrow-forward-ios" size={16} color="#888" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            <Text style={[styles.listText, { color: isDarkMode ? '#fff' : '#000' }]}>Gizlilik Politikası</Text>
            <Icon name="arrow-forward-ios" size={16} color="#888" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomTabs activeRoute="Expenses" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  lightBg: { backgroundColor: '#f6f7f8' },
  darkBg: { backgroundColor: '#101922' },
  header: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerLight: {
    backgroundColor: 'rgba(246, 247, 248, 0.9)',
  },
  headerDark: {
    backgroundColor: 'rgba(16, 25, 34, 0.9)',
  },
  headerButton: { marginRight: 8 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 'bold' },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#137fec',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 8,
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardLight: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  cardDark: {
    backgroundColor: 'rgba(30,41,59,0.5)',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  name: {
    fontWeight: '600',
    fontSize: 16,
  },
  email: {
    color: '#94a3b8',
    fontSize: 13,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  listText: {
    fontSize: 15,
  },
  listSubText: {
    fontSize: 13,
    color: '#94a3b8',
  },
  currencyRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  currencyText: {
    color: '#94a3b8',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  footerLight: {
    backgroundColor: 'rgba(246,247,248,0.9)',
    borderTopColor: '#e2e8f0',
  },
  footerDark: {
    backgroundColor: 'rgba(16,25,34,0.9)',
    borderTopColor: '#1e293b',
  },
  footerItem: {
    alignItems: 'center',
    width: '20%',
  },
  footerItemActive: {
    alignItems: 'center',
    width: '20%',
  },
  footerText: {
    fontSize: 12,
    color: '#94a3b8',
  },
  footerTextActive: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#137fec',
  },
});

export default SettingsScreen;
