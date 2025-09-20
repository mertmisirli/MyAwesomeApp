import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
  useColorScheme,
} from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import BottomTabs from '../components/BottomTabs'

const groups = [
  {
    id: "1",
    name: "Aile",
    members: 4,
    debt: -150.0,
    status: "Borçlusun",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCH-47fkm7l4l0jA62-IMiQwohMGvNeFVKsjV7ip7TcfGgOsYdQBHDjHN5gBpOh01foodJiqycsRdvSGEX21kej2q1kaiyap-delcCRHpXItxXq43anyGsnIA7NjYpv_qrGRClTQ89Myh9HIZU9RPR0duogx-tZOiPCHg3VEjgd6wIegJS5lHFKPR7i1xny2E7mEeS2SQa4aQYz1544Rj3VuoDXl3KVeRUxTN1MteHoAfuyUscb-UncdVhNf26rXBbdwnTBgRM2Ytm-",
  },
  {
    id: "2",
    name: "Tatil",
    members: 3,
    debt: 75.5,
    status: "Alacaklısın",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCczU2kC6ZcLZXYPumofbV0bCl5gTviLMdwtAhDb28uXsI_9Y48tt8oW1Y0kfLTUIHM3M6G-0UKiV40HyZWMhvKi65SunXKQWoH7Zr2AcFe9XJMrPI4QqhYNXwmBRXTtqT-5a_gEM9eey7kQZyXc3HzVbJo5pP0mIq2ZNFaKxii9wq1_XVpzK3Jj29BoHc4v0hQQIQCO7d89HzVD7pAvKdF3FzF1Z5CNQYZuNMCaIgG7LLfoQBxoglw6Qi9rqzBFeYJOm3Rn2TMuoUs",
  },
  {
    id: "3",
    name: "Ev Arkadaşları",
    members: 2,
    debt: 0,
    status: "Hesap Eşit",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3cY5M1nY3aq_H8cApJEJZ5LKI4GYZfc6pZMXIJpU4LKEE5yfEYPGZ9HiL4eUad2nOEkv6a3Tgzd7tXcc4Z_hrv3gpeH___TmSa-b5P6MG749UD0IH4P1i8WecySLUUqIl1nURO2mHkys1U9WuFsEo0j4rzomDv4o4WaZKn7rTPuMP2DwTtbcNCMRPVthEyZD-GmIuf1unJdej0K0tWKEpgLO40h-TkFwZbOI6WYNar0ypdKVnLVJELFA7jfVc5J__VGan-4Vzc9NT",
  },
];

export default function GroupsScreen() {
  const isDark = useColorScheme() === "dark";

  return (
    <SafeAreaView style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
      {/* Header
      <View style={[styles.header, isDark ? styles.darkBg : styles.lightBg, styles.shadow]}>
        <View style={{ width: 40 }} />
        <Text style={[styles.headerTitle, isDark ? styles.darkText : styles.lightText]}>
          Gruplar
        </Text>
        <Pressable
          style={[styles.addButton, { backgroundColor: "#137fec" }]}
          onPress={() => {
            // Add button action
          }}
        >
          <MaterialIcons name="add" size={24} color="white" />
        </Pressable>
      </View>*/}

      {/* Main Content */}
      <ScrollView style={styles.content} contentContainerStyle={{ paddingVertical: 8 }}>
        {groups.map((group) => {
          const isDebtNegative = group.debt < 0;
          const debtColor = isDebtNegative ? "#dc2626" : group.debt > 0 ? "#22c55e" : "#6b7280";

          return (
            <Pressable
              key={group.id}
              style={[
                styles.groupItem,
                isDark ? styles.darkHover : styles.lightHover,
              ]}
            >
              <Image source={{ uri: group.image }} style={styles.groupImage} />
              <View style={styles.groupInfo}>
                <Text style={[styles.groupName, isDark ? styles.darkText : styles.lightText]}>
                  {group.name}
                </Text>
                <Text style={[styles.groupMembers, isDark ? styles.darkSubText : styles.lightSubText]}>
                  {group.members} Kişi
                </Text>
              </View>
              <View style={styles.groupDebt}>
                <Text style={[styles.debtAmount, { color: debtColor }]}>
                  {group.debt === 0
                    ? "₺0,00"
                    : `${isDebtNegative ? "-" : "+"}₺${Math.abs(group.debt).toFixed(2).replace('.', ',')}`}
                </Text>
                <Text style={[styles.debtStatus, isDark ? styles.darkSubText : styles.lightSubText]}>
                  {group.status}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Navigation Bar */}
      <View style={[styles.navBar, isDark ? styles.darkNavBg : styles.lightNavBg, isDark ? styles.darkBorder : styles.lightBorder]}>
        {[
          { icon: "receipt-long", label: "Harcamalar", active: true },
          { icon: "groups", label: "Gruplar", active: false },
          { icon: "bar-chart", label: "Raporlar", active: false },
          { icon: "person", label: "Profil", active: false },
        ].map(({ icon, label, active }) => (
          <Pressable key={label} style={styles.navItem}>
            <MaterialIcons
              name={icon}
              size={24}
              color={active ? "#137fec" : isDark ? "#9ca3af" : "#6b7280"}
            />
            <Text
              style={[
                styles.navLabel,
                { color: active ? "#137fec" : isDark ? "#9ca3af" : "#6b7280" },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
    <BottomTabs />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  lightBg: { backgroundColor: "#f6f7f8" },
  darkBg: { backgroundColor: "#101922" },

  header: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  shadow: {
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  lightText: { color: "#111827" },
  darkText: { color: "#fff" },

  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    flex: 1,
  },

  groupItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
  },
  lightHover: {
    backgroundColor: "#f9fafb",
  },
  darkHover: {
    backgroundColor: "#1f2937",
  },

  groupImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontWeight: "600",
    fontSize: 16,
  },
  groupMembers: {
    fontSize: 14,
  },
  lightSubText: {
    color: "#6b7280",
  },
  darkSubText: {
    color: "#9ca3af",
  },

  groupDebt: {
    alignItems: "flex-end",
    minWidth: 80,
  },
  debtAmount: {
    fontWeight: "600",
    fontSize: 16,
  },
  debtStatus: {
    fontSize: 12,
  },

  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    height: 64,
    borderTopWidth: 1,
  },
  lightNavBg: {
    backgroundColor: "#f6f7f8",
  },
  darkNavBg: {
    backgroundColor: "#101922",
  },
  lightBorder: {
    borderTopColor: "#d1d5db",
  },
  darkBorder: {
    borderTopColor: "#374151",
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  navLabel: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
  },
});
