import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons"; // react-native-vector-icons kullanabilirsin
import BottomTabs from '../components/BottomTabs'

export default function FinancialTipsScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back-ios-new" size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Finansal Öneriler</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Section 1 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Harcama Alışkanlıklarınız</Text>
          <View style={styles.card}>
            <ImageBackground
              source={{
                uri:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuBf7-WkTQlk4Eh9QjD1l-I3HiX8Jrxc_jcGv5EcCwajiFnzTUcN2A_f-0-MApueobLUZaiVMS-lg9IALqXV9V8m72vLwS3sPy--Plp768NDp6RF-9S8ew-GRQt_KeEBbnBG611pizvzbM8ZC-ubXrm9VjhIaJh_LD5t0aYLLSgMkET1T1CPcg3oE2QuI4msEEzrE2sH-b1wEt3yUpCFReRjVLj2vTSIOQKVBbzBA38NLr0AEVzEc5NrcEbkLDauRzvk8NsLh2o0Js4f",
              }}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Yemek Harcamalarınızı Azaltın</Text>
              <Text style={styles.cardText}>
                Son ayda yemek harcamalarınız ortalamanın üzerinde. Daha fazla tasarruf için evde yemek yapmayı deneyin.
              </Text>
            </View>
          </View>
        </View>

        {/* Section 2 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bütçe Önerileri</Text>
          <View style={styles.card}>
            <ImageBackground
              source={{
                uri:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuCBGvLU9Lhw4O7Zu_x4M0P2bAzl6UUs41Q89OLmi5W6TCKYmzxjGi7x4844QYWXuug3RiVW-EiSCKzzmz5BudvNeVaK2IXoqi_qN_xieGqPrYpkMun-nKsD8n_ygOTGuK98kZiDusWvmJQgZCUwWxYnDw_qay_gu4Pe2jsKezwJ_RGWHH2G1L_JlocAfeXUQ7xBRu27-NOlNfIyKH6f5L3rdJvCZblHcGV7Lw-lvVu8496VU1Vjwd0ytmxORZtL-tjfDUEx2bJnucCL",
              }}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Bütçenizi Güncelleştirin</Text>
              <Text style={styles.cardText}>
                Bütçeniz, son harcamalarınızla uyumlu değil. Bütçenizi güncellemek için tıklayın.
              </Text>
            </View>
          </View>
        </View>

        {/* Section 3 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Finansal Hedefler</Text>
          <View style={styles.card}>
            <ImageBackground
              source={{
                uri:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuCiuayIYLl2Obn_uVj43vN9EuICRswtza6lXik88oPWtEQA5ZGDnjpJBkCcJwvHVGB3pZ-QDipG7dqr0KTxq8ENEjDEorPaxwzvTgDs3y3BSn59h9mBjHCiEnAr3B2gcM9W_3n-4rlpo2o7HJR5ipomjwVc3rezzoPUR9XoYC7_EFWwA1Nrd25bunc5SR9HSaIvDpoi5_N6UJo3C3wB43jSwE3xaIc3oa7V44SwWRRpmWtlXcIxZnnEQ5iiBQH27yfoyWZiT-BWoxcx",
              }}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Tasarruf Hedefinize Ulaşın</Text>
              <Text style={styles.cardText}>
                Tasarruf hedefinize ulaşmak için her ay 500 TL daha tasarruf etmeniz gerekiyor. Öneriler için tıklayın.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Nav */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton}>
          <MaterialIcons name="receipt-long" size={28} color="#6b7280" />
          <Text style={styles.footerText}>Harcamalar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerButton}>
          <MaterialIcons name="add-circle" size={28} color="#6b7280" />
          <Text style={styles.footerText}>Ekle</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerButton}>
          <MaterialIcons name="bar-chart" size={28} color="#6b7280" />
          <Text style={styles.footerText}>Raporlar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerButton}>
          <MaterialIcons name="category" size={28} color="#6b7280" />
          <Text style={styles.footerText}>Kategoriler</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerButton}>
          <MaterialIcons name="settings" size={28} color="#137fec" />
          <Text style={[styles.footerText, { color: "#137fec" }]}>Ayarlar</Text>
        </TouchableOpacity>
      </View>

    <BottomTabs activeRoute="Budgets" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8", // light background
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 48,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "rgba(246,247,248,0.8)",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e293b",
    flex: 1,
    textAlign: "center",
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 12,
  },
  card: {
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.05)",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 8,
  },
  image: {
    height: 160,
    width: "100%",
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
  },
  cardText: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
  },
  footer: {
    flexDirection: "row",
    height: 64,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#f6f7f8",
    justifyContent: "space-around",
    alignItems: "center",
  },
  footerButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6b7280",
    marginTop: 2,
  },
});
