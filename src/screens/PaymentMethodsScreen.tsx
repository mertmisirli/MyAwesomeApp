import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  useColorScheme,
} from "react-native";

const PaymentMethods = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const colors = {
    background: isDark ? "#101922" : "#f6f7f8",
    cardBackground: isDark ? "rgba(0,0,0,0.2)" : "#fff",
    primary: "#137fec",
    textPrimary: isDark ? "#fff" : "#000",
    textSecondary: isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)",
    buttonBackground: isDark ? "rgba(19,127,236,0.2)" : "rgba(19,127,236,0.1)",
    buttonText: "#137fec",
    headerBackground: isDark ? "rgba(16,25,34,0.8)" : "rgba(246,247,248,0.8)",
  };

  const paymentMethods = [
    { id: 1, title: "Cash", subtitle: "Cash", icon: "💵" },
    { id: 2, title: "Credit Card", subtitle: "Credit Card", icon: "💳" },
    { id: 3, title: "Bank Account", subtitle: "Bank Account", icon: "🏦" },
    { id: 4, title: "Mobile Payment", subtitle: "Mobile Payment", icon: "📱" },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
    {/*
      <View style={[styles.header, { backgroundColor: colors.headerBackground }]}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={[styles.icon, { color: colors.textPrimary }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Payment Methods</Text>
        <View style={{ width: 40 }} />
      </View>*/}

      <ScrollView contentContainerStyle={styles.main}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Your Payment Methods</Text>

        {paymentMethods.map((method) => (
          <View
            key={method.id}
            style={[styles.card, { backgroundColor: colors.cardBackground }]}
          >
            <View style={[styles.iconWrapper, { backgroundColor: colors.buttonBackground }]}>
              <Text style={[styles.icon, { color: colors.primary, fontSize: 24 }]}>
                {method.icon}
              </Text>
            </View>
            <View style={styles.textWrapper}>
              <Text style={[styles.methodTitle, { color: colors.textPrimary }]}>
                {method.title}
              </Text>
              <Text style={[styles.methodSubtitle, { color: colors.textSecondary }]}>
                {method.subtitle}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.filterButton, { backgroundColor: colors.buttonBackground }]}
            >
              <Text style={[styles.filterButtonText, { color: colors.buttonText }]}>
                Filter
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.headerBackground }]}>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.primary }]}>
          <Text style={styles.addButtonIcon}>＋</Text>
          <Text style={styles.addButtonText}>Add Payment Method</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    // android elevation
    elevation: 5,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 28,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
  main: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    paddingVertical: 8,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textWrapper: {
    flex: 1,
  },
  methodTitle: {
    fontWeight: "600",
    fontSize: 16,
  },
  methodSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  filterButton: {
    width: 80,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  filterButtonText: {
    fontWeight: "600",
    fontSize: 14,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 16,
    // shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  addButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 12,
  },
  addButtonIcon: {
    color: "#fff",
    fontSize: 22,
    marginRight: 8,
    fontWeight: "bold",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default PaymentMethods;
