import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  useColorScheme,
  SafeAreaView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import BottomTabs from '../components/BottomTabs'

export default function ExportScreen() {
  const isDarkMode = useColorScheme() === 'dark';

  const [dateRange, setDateRange] = useState("last30Days");
  const [category, setCategory] = useState("all");
  const [format, setFormat] = useState("csv");

  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header
      <View style={[styles.header, { backgroundColor: colors.headerBg }]}>
        <Pressable >
          <MaterialIcons name="arrow-back-ios" size={24} color={colors.text}  onPress={() => navigation.openDrawer()}/>
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Dışa Aktar</Text>
        <View style={{ width: 24 }} />
      </View>*/}

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Dışa Aktarılacak Veri */}
        <View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Dışa Aktarılacak Veri</Text>

          {/* Tarih Aralığı */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.label }]}>Tarih Aralığı</Text>
            <View style={[styles.pickerWrapper, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
              <Picker
                selectedValue={dateRange}
                onValueChange={setDateRange}
                dropdownIconColor={colors.text}
                style={[styles.picker, { color: colors.text }]}
              >
                <Picker.Item label="Son 30 gün" value="last30Days" />
                <Picker.Item label="Bu Ay" value="thisMonth" />
                <Picker.Item label="Geçen Ay" value="lastMonth" />
                <Picker.Item label="Tüm Zamanlar" value="allTime" />
              </Picker>
            </View>
          </View>

          {/* Kategori */}
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.label }]}>Kategori</Text>
            <View style={[styles.pickerWrapper, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
              <Picker
                selectedValue={category}
                onValueChange={setCategory}
                dropdownIconColor={colors.text}
                style={[styles.picker, { color: colors.text }]}
              >
                <Picker.Item label="Tüm Kategoriler" value="all" />
                <Picker.Item label="Market" value="market" />
                <Picker.Item label="Fatura" value="bill" />
                <Picker.Item label="Ulaşım" value="transport" />
              </Picker>
            </View>
          </View>
        </View>

        {/* Dışa Aktarma Formatı */}
        <View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Dışa Aktarma Formatı</Text>

          {["csv", "pdf", "excel"].map((val) => (
            <Pressable
              key={val}
              onPress={() => setFormat(val)}
              style={[
                styles.radioOption,
                { backgroundColor: colors.inputBg, borderColor: format === val ? colors.primary : colors.border },
              ]}
            >
              <Text style={[styles.radioLabel, { color: colors.text }]}>
                {val === "csv"
                  ? "CSV"
                  : val === "pdf"
                  ? "PDF"
                  : "Excel (XLSX)"}
              </Text>
              <View style={[styles.radioCircle, format === val && { borderColor: colors.primary }]}>
                {format === val && <View style={[styles.radioChecked, { backgroundColor: colors.primary }]} />}
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* Dışa Aktar Butonu */}
      <View style={[styles.footer, { backgroundColor: colors.footerBg }]}>
        <Pressable style={[styles.exportButton, { backgroundColor: colors.primary }]}>
          <MaterialIcons name="ios-share" size={20} color="#fff" />
          <Text style={styles.exportButtonText}>Dışa Aktar</Text>
        </Pressable>
      </View>

        <BottomTabs />
    </SafeAreaView>


  );
}

const lightColors = {
  primary: "#137fec",
  background: "#f6f7f8",
  headerBg: "#f6f7f8",
  footerBg: "#f6f7f8",
  navBg: "rgba(246,247,248,0.95)",
  inputBg: "#fff",
  border: "#d1d5db",
  text: "#111827",
  label: "#4b5563",
  inactive: "#6b7280",
};

const darkColors = {
  primary: "#137fec",
  background: "#101922",
  headerBg: "rgba(16,25,34,0.8)",
  footerBg: "#101922",
  navBg: "rgba(16,25,34,0.8)",
  inputBg: "#1f2937",
  border: "#4b5563",
  text: "#e5e7eb",
  label: "#9ca3af",
  inactive: "#6b7280",
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    flex: 1,
    textAlign: "center",
    paddingRight: 32,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 140,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderRadius: 10,
    overflow: "hidden",
  },
  picker: {
    height: 44,
  },
  radioOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  radioLabel: {
    fontWeight: "600",
    fontSize: 16,
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  radioChecked: {
    height: 10,
    width: 10,
    borderRadius: 5,
  },
  footer: {
    position: "absolute",
    bottom: 88,
    left: 0,
    right: 0,
    padding: 16,
  },
  exportButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  exportButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
    borderTopWidth: 1,
  },
  navItem: {
    alignItems: "center",
  },
  navLabel: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
  },
});
