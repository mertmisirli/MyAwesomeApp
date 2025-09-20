import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const GoalCard = ({ title, target, remaining, progress, image }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardSubtitle}>Hedef: {target} TL</Text>
          <TouchableOpacity style={styles.detailsButton}>
            <Text style={styles.detailsButtonText}>Detaylar</Text>
          </TouchableOpacity>
        </View>
        <ImageBackground source={{ uri: image }} style={styles.cardImage} />
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.remainingText}>Kalan: {remaining} TL</Text>
          <Text style={styles.progressText}>{progress}</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: getProgressWidth(progress) }]} />
        </View>
      </View>
    </View>
  );
};

const getProgressWidth = (progress) => {
  const parts = progress.split('/');
  if (parts.length !== 2) return '0%';
  const current = parseFloat(parts[0].trim().replace('TL', ''));
  const total = parseFloat(parts[1].trim().replace('TL', ''));
  return `${(current / total) * 100}%`;
};

const TargetsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Finansal Hedefler</Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Hedeflerim</Text>

        <GoalCard
          title="Ev Peşinatı"
          target="50.000"
          remaining="20.000"
          progress="30.000 TL / 50.000 TL"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuDYE0OS2IHH2NoG82uNy-fEvk5IUnXvaGYRRQf2wq_tfKKrOt32SowAQxjJlaJB0x5z3l8qXGGz_pRsO443MrVJHlnJRlCVQBUC8bU3XmehB3m5YLAZO7rIKNerTKaKdfJXkIMWUx-Mje2_bNXWOoJZ0rDD6-WA9MkxfvJxvfFsbvBA1mAYmlrIyC7xW2pF32y6F2HgL6UgWbpbtualSj4kLn76h5jBsodp5IH1FSpHCDpooB477h0YVvLSg34AuFJQOz6wMBWtPgEt"
        />

        <GoalCard
          title="Tatil"
          target="10.000"
          remaining="2.000"
          progress="8.000 TL / 10.000 TL"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCnl47O3mVIsIVmt7Zbe7xXt331mhJ3yl2Al9m65sEzFWQRyLoADlsqXTiJ2e7Zsl6VMybXxmDKX299nioyMHRkT0cYAQCyOMSUkLneZ0mS7Qnczw39hVWhZHIxvEv8-uIIGFtk-PUobXUtUnwyCUdTnxbtlfgsMF0RcSKK4YtwhAczOOSNe7sDlgmdyPTC9OVdMPZF_9nfIr7XP_4Gxu5jj5RNhW-WLRtrktZipTqPoq4Tn2Rcoxz277XsgjRaAy3m0iR7GzzCCuiD"
        />

        <GoalCard
          title="Borç Ödeme"
          target="20.000"
          remaining="12.000"
          progress="8.000 TL / 20.000 TL"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCMBKNFux2bttw-C6J1MyLgdXHYk0Wyd9ZxLPjnLYf1LZ1bpdXb5GRqy_EBZjnqVsHZqtiTKXLaP-HcDkbpkhDpIXptUzTqle4iPD-YG480tS9zQRQKs9OibJpK5zM_UJkinpIbm1AwN83NOVIXNdZdS_cRWWdugMs5RJCcZAlO021xnlNAURonyykxOrxM8Qwvvf0_tL7FdI07rcrw9jdxa0QbPiP3AEnK-t5ZY9TkfzhmVpEjtcEu3lkSFoybNqm2GAvVCw3wE8F_"
        />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.addGoalButton}>
          <Icon name="add" size={20} color="#fff" />
          <Text style={styles.addGoalText}>Yeni Hedef Ekle</Text>
        </TouchableOpacity>

        <View style={styles.bottomNav}>
          {[
            { icon: 'receipt-long', label: 'Harcamalar' },
            { icon: 'add-box', label: 'Ekle' },
            { icon: 'insights', label: 'Hedefler', active: true },
            { icon: 'category', label: 'Kategoriler' },
            { icon: 'settings', label: 'Ayarlar' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.navItem}>
              <Icon name={item.icon} size={22} color={item.active ? '#137fec' : '#94a3b8'} />
              <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TargetsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101922', // dark mode
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#101922',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 32,
  },
  content: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    gap: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    color: '#94a3b8',
    fontSize: 14,
    marginTop: 2,
  },
  cardImage: {
    width: 96,
    height: 96,
    borderRadius: 12,
    overflow: 'hidden',
  },
  detailsButton: {
    marginTop: 12,
    backgroundColor: '#137fec33',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  detailsButtonText: {
    color: '#137fec',
    fontWeight: '500',
    fontSize: 14,
  },
  progressSection: {
    marginTop: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  remainingText: {
    color: '#fff',
    fontWeight: '500',
  },
  progressText: {
    color: '#94a3b8',
    fontSize: 13,
  },
  progressBar: {
    height: 8,
    borderRadius: 8,
    backgroundColor: '#334155',
    marginTop: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#137fec',
    borderRadius: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#101922',
  },
  addGoalButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#137fec',
    paddingVertical: 14,
    margin: 16,
    borderRadius: 16,
  },
  addGoalText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 16,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  navItem: {
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 2,
  },
  navLabelActive: {
    color: '#137fec',
    fontWeight: 'bold',
  },
});
