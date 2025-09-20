import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const subscriptions = {
  active: [
    {
      id: "1",
      name: "Netflix",
      price: "129,99 TL",
      type: "Aylık Ödeme",
      nextDate: "15.08",
      icon: "movie",
      status: "Aktif",
      statusColor: "#22c55e", // green-500
    },
    {
      id: "2",
      name: "Spotify",
      price: "29,99 TL",
      type: "Aylık Ödeme",
      nextDate: "22.08",
      icon: "music-note",
      status: "Aktif",
      statusColor: "#22c55e",
    },
    {
      id: "3",
      name: "Adobe Creative Cloud",
      price: "499,99 TL",
      type: "Yıllık Ödeme",
      nextDate: "01.01",
      icon: "brush",
      status: "Aktif",
      statusColor: "#22c55e",
    },
  ],
  passive: [
    {
      id: "4",
      name: "Spor Salonu",
      price: "89,99 TL",
      type: "Aylık Ödeme",
      nextDate: "İptal Edildi",
      icon: "fitness-center",
      status: "Pasif",
      statusColor: "#ef4444", // red-500
    },
  ],
};

export default function SubscriptionsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="arrow-back-ios" size={24} color="#137fec" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Abonelikler</Text>
        <TouchableOpacity>
          <MaterialIcons name="add" size={24} color="#137fec" />
        </TouchableOpacity>
      </View>*/}

      {/* Content */}
      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Active Subscriptions */}
        <Text style={styles.sectionTitle}>Aktif</Text>
        {subscriptions.active.map((sub) => (
          <View key={sub.id} style={styles.subscriptionCard}>
            <View style={styles.leftSection}>
              <View style={[styles.iconContainer, { backgroundColor: "rgba(19,127,236,0.1)" }]}>
                <MaterialIcons name={sub.icon} size={24} color="#137fec" />
              </View>
              <View>
                <Text style={styles.subscriptionName}>{sub.name}</Text>
                <Text style={styles.subscriptionDetails}>
                  {sub.type}: {sub.price}
                </Text>
              </View>
            </View>
            <View style={styles.rightSection}>
              <Text style={[styles.statusText, { color: sub.statusColor }]}>{sub.status}</Text>
              <Text style={styles.nextDateText}>Sonraki: {sub.nextDate}</Text>
            </View>
          </View>
        ))}

        {/* Passive Subscriptions */}
        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Pasif</Text>
        {subscriptions.passive.map((sub) => (
          <View
            key={sub.id}
            style={[styles.subscriptionCard, { opacity: 0.6, backgroundColor: "#1e293b" }]}
          >
            <View style={styles.leftSection}>
              <View style={[styles.iconContainer, { backgroundColor: "#cbd5e1" }]}>
                <MaterialIcons name={sub.icon} size={24} color="#6b7280" />
              </View>
              <View>
                <Text style={styles.subscriptionName}>{sub.name}</Text>
                <Text style={styles.subscriptionDetails}>
                  {sub.type}: {sub.price}
                </Text>
              </View>
            </View>
            <View style={styles.rightSection}>
              <Text style={[styles.statusText, { color: sub.statusColor }]}>{sub.status}</Text>
              <Text style={styles.nextDateText}>{sub.nextDate}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Footer Navigation */}
      <View style={styles.footer}>
        {[
          { label: "Harcamalar", icon: "receipt-long", active: false },
          { label: "Abonelikler", icon: "subscriptions", active: true },
          { label: "Raporlar", icon: "bar-chart", active: false },
          { label: "Ayarlar", icon: "settings", active: false },
        ].map(({ label, icon, active }) => (
          <TouchableOpacity key={label} style={styles.navItem}>
            <MaterialIcons
              name={icon}
              size={24}
              color={active ? "#137fec" : "#6b7280"}
            />
            <Text style={[styles.navLabel, active && { color: "#137fec" }]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8", // background-light
  },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#f6f7f8",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827", // gray-900
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },
  subscriptionCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f6f7f8",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconContainer: {
    padding: 12,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  subscriptionName: {
    fontWeight: "700",
    fontSize: 16,
    color: "#111827",
  },
  subscriptionDetails: {
    fontSize: 14,
    color: "#6b7280",
  },
  rightSection: {
    alignItems: "flex-end",
  },
  statusText: {
    fontWeight: "600",
    fontSize: 14,
  },
  nextDateText: {
    fontSize: 12,
    color: "#6b7280",
  },
  footer: {
    height: 64,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "#f6f7f8",
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  navLabel: {
    fontSize: 10,
    color: "#6b7280",
    marginTop: 2,
  },
});
