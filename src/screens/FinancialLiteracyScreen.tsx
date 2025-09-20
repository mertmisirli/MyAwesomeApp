import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

export default function FinancialLiteracyScreen() {
  // Veri, HTML'deki gibi
  const sections = [
    {
      title: "Temel Bilgiler",
      items: [
        {
          category: "Bütçeleme",
          title: "Gelir ve Gider Takibi",
          description: "Finansal sağlığınızı iyileştirmek için ilk adım.",
          image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuD5To9Q3_5TVBsl42HNi3EPIF7nxv0uUp2gOodL0fHey88BVswKQiU5289No_JpJWYVQ_unR6qWC5Z_tk3n7A4frhE8I4mW0TF3qAJIaIQ44sCCwyR75czdmzWRd_xyupuQMi2NKa6hcXc50kUVaAs8B9SloUCRZCV_vnsmetxeZsZ_z9ErPjNWRgmRQE7hXKn3jRJcM5aJtRT_qjcG5HtSKJBbKma8uawFhjhM5Szd9Rb1OVdJyOcIIhYWyfs1Q_yBsgms3_IibvPq",
        },
        {
          category: "Tasarruf",
          title: "Acil Durum Fonu Oluşturma",
          description: "Beklenmedik durumlar için güvenli bir yastık.",
          image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuD4c6sBFgbZUGajrNREM96Y4LvTTzUlCGSgb4hIBA5vggvdjpB6EOcHs7OBJR3CcVudxYYVxdjOwrvxVmNgSe6ONEzZlKCR5ACIuLYy3IDShJTMEy7rvVT1NB4tvCY9V3HcYk2alOjYPiB1r0PUO5fd5mrPP7-tavataryMPYLd7SOJbvver1Hwfg1PwY2Hc1rmwbYoECqnby80Z_l13hnbtP5WC4kMEG00En1KPUcJPE6oLP33h53U2D6Rksy-IvHqJlIThrwpTs7m",
        },
      ],
    },
    {
      title: "Orta Düzey",
      items: [
        {
          category: "Yatırım",
          title: "Yatırıma Giriş",
          description: "Temel yatırım araçları ve stratejileri.",
          image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDQHnVe9Yr4tQMJEudYv0OgNqNvjSrswHaXijhqh1oA2JmL9ocKlg94RDy-ax19qpmnE7dKQ_bILL3FMRABBoW8kFHb8_Fek2U-NBX1u6EKahMIZ4giXyG4BWWQVAjVcTSS57gBv8iZbglg9uJuLKh8VgBCMyOZ9hTxkf-t1lF89DWcGNF_seTRLLKTpec3guERnk34SWSL-vsBtkFDGS74_H2AjVDgVvMbjDO0bf9Sc2qGb1gAoQojGSDLJnF6WQ2oJ1Nk3tfgISQK",
        },
        {
          category: "Borç Yönetimi",
          title: "Borç Azaltma Stratejileri",
          description: "Borçlarınızı nasıl daha hızlı ödeyeceğinizi öğrenin.",
          image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDaRzdI_3kLUtAZ8LfKersN4i9QZhGNqUjFfJFp3PQ9KYtxSJoEZVi4gRTQev9FWysJy86V1qd1BMKE2NLLgWh089e6BkPzNKzINvE8HuXVM0Q4lI3-FL9B74hP8V6VeejT1skG87TE4VltJk4gZGqJPezx7nCCGtYhjUn_dXRZJoZ8GHdBrqtGaXquR9oHE0G85HWBIwXhUvn2x3IBvKMqYvdt5WRWX4VUEn-GtJW42EqKvKGEkbydSwJGMMDQenofLmiVrrUdiQVg",
        },
      ],
    },
  ];

  const footerItems = [
    { icon: "receipt-long", label: "Harcamalar", active: false },
    { icon: "add-circle", label: "Ekle", active: false },
    { icon: "bar-chart", label: "Raporlar", active: false },
    { icon: "school", label: "Eğitim", active: true },
    { icon: "settings", label: "Ayarlar", active: false },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <MaterialIcons name="arrow-back-ios-new" size={24} color="#e0e7ff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Finansal Okuryazarlık</Text>
        <View style={{ width: 24 }} />
      </View>*/}

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item) => (
              <View key={item.title} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.category}>{item.category}</Text>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDescription}>{item.description}</Text>
                </View>
                <ImageBackground
                  source={{ uri: item.image }}
                  style={styles.cardImage}
                  imageStyle={styles.cardImageRadius}
                />
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        {footerItems.map(({ icon, label, active }) => (
          <TouchableOpacity key={label} style={styles.footerItem}>
            <MaterialIcons
              name={icon}
              size={28}
              color={active ? "#137fec" : "#a0aec0"}
            />
            <Text style={[styles.footerLabel, active && { color: "#137fec" }]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#101922", // dark background as default (can be adjusted or themed)
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "rgba(16, 25, 34, 0.8)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    justifyContent: "space-between",
  },
  headerButton: {
    padding: 6,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: "700",
    color: "#e0e7ff",
    textAlign: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#e0e7ff",
    paddingBottom: 12,
    paddingLeft: 8,
  },
  card: {
    backgroundColor: "rgba(19,127,236,0.1)",
    borderRadius: 12,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 16,
    alignItems: "center",
  },
  cardContent: {
    flex: 1,
    padding: 12,
  },
  category: {
    fontSize: 14,
    fontWeight: "600",
    color: "#137fec",
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#e0e7ff",
  },
  cardDescription: {
    fontSize: 14,
    color: "rgba(224,231,255,0.6)",
    marginTop: 4,
  },
  cardImage: {
    width: 96,
    height: 96,
  },
  cardImageRadius: {
    borderRadius: 12,
  },
  footer: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(16, 25, 34, 0.8)",
    paddingVertical: 8,
    justifyContent: "space-around",
  },
  footerItem: {
    alignItems: "center",
  },
  footerLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#a0aec0",
    marginTop: 2,
  },
});
