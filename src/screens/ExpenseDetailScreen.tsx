import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Image,
  useColorScheme,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const ExpenseDetailScreen = () => {
  const isDark = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#101922' : '#f6f7f8' }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: isDark ? '#444' : '#ddd' }]}>
        <TouchableOpacity>
          <Icon name="arrow-back-ios-new" size={24} color={isDark ? '#fff' : '#000'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: isDark ? '#fff' : '#000' }]}>Harcama Detayı</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Content */}
      <ScrollView style={{ flex: 1 }}>
        {/* Toplam Harcama */}
        <View style={styles.totalContainer}>
          <Text style={[styles.subText, { color: isDark ? '#bbb' : '#666' }]}>Toplam Harcama</Text>
          <Text style={[styles.amountText, { color: isDark ? '#fff' : '#000' }]}>120,00 TL</Text>
        </View>

        <View style={styles.contentWrapper}>
          {/* Kategori / Tarih / Açıklama */}
          <View style={[styles.card, { backgroundColor: isDark ? '#1a1a1a' : '#fff' }]}>
            <View style={styles.row}>
              <Text style={[styles.label, { color: isDark ? '#aaa' : '#555' }]}>Kategori</Text>
              <Text style={[styles.value, { color: isDark ? '#fff' : '#000' }]}>Yemek</Text>
            </View>
            <View style={styles.row}>
              <Text style={[styles.label, { color: isDark ? '#aaa' : '#555' }]}>Tarih</Text>
              <Text style={[styles.value, { color: isDark ? '#fff' : '#000' }]}>15 May 2024, 14:30</Text>
            </View>
            <View style={{ marginTop: 16 }}>
              <Text style={[styles.label, { color: isDark ? '#aaa' : '#555', marginBottom: 4 }]}>Açıklama</Text>
              <Text style={[styles.value, { color: isDark ? '#fff' : '#000' }]}>Akşam yemeği</Text>
            </View>
          </View>

          {/* Notlar */}
          <View style={[styles.card, { backgroundColor: isDark ? '#1a1a1a' : '#fff' }]}>
            <View style={styles.row}>
              <Text style={[styles.label, { fontSize: 14, color: isDark ? '#aaa' : '#555' }]}>Notlar</Text>
              <TouchableOpacity>
                <Text style={styles.editButton}>Düzenle</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              multiline
              numberOfLines={4}
              placeholder="Bu harcama için bir not ekleyin..."
              placeholderTextColor={isDark ? '#666' : '#999'}
              style={[styles.textArea, { color: isDark ? '#fff' : '#000' }]}
              defaultValue="Arkadaşlarla buluşup keyifli bir akşam yemeği yedik. Mekan çok güzeldi, tekrar gidilebilir."
            />
          </View>

          {/* Belgeler */}
          <View style={styles.section}>
            <View style={styles.row}>
              <Text style={[styles.label, { fontSize: 14, color: isDark ? '#aaa' : '#555' }]}>Belgeler</Text>
              <TouchableOpacity style={styles.belgeEkle}>
                <Icon name="add-circle" size={18} color="#137fec" />
                <Text style={styles.editButton}>Belge Ekle</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.imageGrid}>
              {[
                {
                  src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYk14jWzdh7OuS0nJtvNy4oVqUPaOvllRiStukL6NGCoBQvsPBnjtoZ4Q0zfage_GdaPf5icVLhhvCRTF6VoSp4IOBMrVGWZiSX2nuklg-hPqbAXW57Ycu-o-tb1GtEVicIz5w8-gQZa71pE8bVI7bfgS5dGdCMur55zs2877bitPWUUxRao3k_F_hfosGtu6ZgfosLMDoIxtcCTdYzyUstUU_vb-LrGSRNkhw4WySpI7lf6qVeH-kcnaMSe44ACAqseKbjnr1YyaW',
                  title: 'Yemek Fişi.jpg',
                },
                {
                  src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeLvCHq1FAtorkNG14bK9-shX7zyibMGFdBJOU3XfoWU41EDjg2cWzfGGt5YYLM0g2r3_ihbU78qBpussNPvrUbrwL1TI63EID9SrKwQGHj1ER12cFkt9pyE3m9x5AP3QjeWqmNA0rU9wziKhzGVeQOcDMysYRX-Lm8W9NWxxdt6tvlkdLUQSTT7-qagzPr2rhDA8lBMEqDgA3xKeiSidw9NKCuRF7XRn29AxQ2H4_9snxdSZa5EEE3ITQN4MsS-jmBvY1x1Xmo1m6',
                  title: 'Fatura.pdf',
                },
              ].map((item, index) => (
                <View key={index} style={styles.imageCard}>
                  <Image
                    source={{ uri: item.src }}
                    style={styles.image}
                    resizeMode="cover"
                  />
                  <View style={styles.imageOverlay}>
                    <Text style={styles.imageText} numberOfLines={1}>{item.title}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { borderTopColor: isDark ? '#444' : '#ddd' }]}>
        <TouchableOpacity style={[styles.footerButton, { backgroundColor: '#137fec20' }]}>
          <Text style={styles.primaryText}>Düzenle</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.footerButton, { backgroundColor: '#f4433680' }]}>
          <Text style={styles.deleteText}>Sil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  headerTitle: { flex: 1, textAlign: 'center', fontWeight: 'bold', fontSize: 18 },
  totalContainer: { alignItems: 'center', paddingVertical: 24 },
  subText: { fontSize: 14 },
  amountText: { fontSize: 32, fontWeight: 'bold', marginTop: 4 },
  contentWrapper: { paddingHorizontal: 16, gap: 24 },
  card: { borderRadius: 12, padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  label: { fontSize: 13 },
  value: { fontSize: 15, fontWeight: '600' },
  editButton: { color: '#137fec', fontWeight: '600', fontSize: 13 },
  textArea: { marginTop: 8, textAlignVertical: 'top' },
  section: { gap: 16 },
  belgeEkle: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  imageGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  imageCard: { width: '48%', position: 'relative' },
  image: { height: 160, width: '100%', borderRadius: 12 },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0008',
    padding: 6,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  imageText: { color: '#fff', fontSize: 12 },
  footer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    backgroundColor: 'transparent',
  },
  footerButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryText: { color: '#137fec', fontWeight: 'bold' },
  deleteText: { color: '#fff', fontWeight: 'bold' },
});

export default ExpenseDetailScreen;
