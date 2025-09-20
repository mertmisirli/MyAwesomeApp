import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
// import Svg, { Path } from "react-native-svg";
import BottomTabs from '../../components/BottomTabs'

const BudgetScreen = () => {
  // Örnek bütçe verileri
  const budgets = [
    { id: 1, name: "Genel", remaining: 1250, percent: 75, color: "#137fec" },
    { id: 2, name: "Yiyecek", remaining: 350, percent: 65, color: "#137fec" },
    { id: 3, name: "Ulaşım", remaining: 200, percent: 80, color: "#137fec" },
    { id: 4, name: "Alışveriş", remaining: -150, percent: 110, color: "#e02424", exceeded: true },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/*
         <TouchableOpacity>
           <Svg width={24} height={24} viewBox="0 0 256 256" fill="#000">
             <Path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/>
           </Svg>
         </TouchableOpacity>
        */}
        <Text style={styles.headerTitle}>Bütçeler</Text>
        <View style={{width: 24}} />
      </View>

      {/* İçerik */}
      <ScrollView contentContainerStyle={styles.content}>
        {/* Aylık Bütçe */}
        <Text style={styles.sectionTitle}>Aylık Bütçe</Text>
        <View style={[styles.budgetCard, {backgroundColor: "#fff"}]}>
          <View style={styles.budgetInfo}>
            <View style={[styles.budgetIcon, {backgroundColor: "rgba(19,127,236,0.1)"}]}>
             {/*
               <Svg width={24} height={24} viewBox="0 0 256 256" fill="#137fec">
                 <Path d="M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z"/>
              </Svg>
            */}
            </View>
            <View>
              <Text style={styles.budgetName}>Genel</Text>
              <Text style={styles.budgetRemaining}>Kalan 1.250 TL</Text>
            </View>
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, {width: '75%'}]} />
            </View>
            <Text style={styles.progressText}>75%</Text>
          </View>
        </View>

        {/* Kategoriler */}
        <Text style={styles.sectionTitle}>Kategoriler</Text>
        {budgets.slice(1).map((item) => (
          <View
            key={item.id}
            style={[
              styles.budgetCard,
              item.exceeded
                ? {backgroundColor: "rgba(224,36,36,0.1)", borderColor: "rgba(224,36,36,0.3)", borderWidth: 1}
                : {backgroundColor: "#fff"},
            ]}
          >
            <View style={styles.budgetInfo}>
              <View
                style={[
                  styles.budgetIcon,
                  {backgroundColor: item.exceeded ? "rgba(224,36,36,0.2)" : "rgba(19,127,236,0.1)"},
                ]}
              >
                {/* Basit ikon yerine farklı iconlar koyabilirsin */}
                {/*
                 <Svg width={24} height={24} viewBox="0 0 256 256" fill={item.exceeded ? "#e02424" : "#137fec"}>
                   <Path d="M239.54,63a15.91,15.91,0,0,0-7.25-9.9,201.49,201.49,0,0,0-208.58,0,16,16,0,0,0-5.37,22l96,157.27a16,16,0,0,0,27.36,0l96-157.27A15.82,15.82,0,0,0,239.54,63ZM63.59,118.5a24,24,0,1,1,24.47,40.09Zm87.92,66.95A24,24,0,0,1,176,145.37Zm32.93-53.93a40,40,0,0,0-41.38,67.77L128,224,96.5,172.43a40,40,0,1,0-41.35-67.76L48.8,94.26a152,152,0,0,1,158.39,0Zm31.1-50.93a168.12,168.12,0,0,0-175.08,0L32,66.77a185.6,185.6,0,0,1,192,0Z"/>
                 </Svg>
                 */}
              </View>
              <View>
                <Text style={item.exceeded ? styles.budgetNameExceeded : styles.budgetName}>{item.name}</Text>
                <Text style={item.exceeded ? styles.budgetRemainingExceeded : styles.budgetRemaining}>
                  {item.exceeded ? `Bütçe aşıldı! ${item.remaining} TL` : `Kalan ${item.remaining} TL`}
                </Text>
              </View>
            </View>
            <View style={styles.progressContainer}>
              <View
                style={[
                  styles.progressBarBackground,
                  item.exceeded ? {backgroundColor: "rgba(224,36,36,0.2)"} : {},
                ]}
              >
                <View
                  style={[
                    styles.progressBarFill,
                    {width: `${Math.min(item.percent, 100)}%`},
                    item.exceeded ? {backgroundColor: "#e02424"} : {},
                  ]}
                />
              </View>
              <Text style={item.exceeded ? styles.progressTextExceeded : styles.progressText}>
                {item.percent}%
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Alt menü */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.addButton}>
        {/*
           <Svg width={24} height={24} viewBox="0 0 256 256" fill="#fff">
             <Path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>
           </Svg>
        */}
        </TouchableOpacity>
      </View>


    <BottomTabs activeRoute="Budgets" />

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f7f8" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#f6f7f8",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e293b",
    marginTop: 16,
    marginBottom: 8,
  },
  budgetCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 1,
  },
  budgetInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  budgetIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  budgetName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },
  budgetNameExceeded: {
    fontSize: 16,
    fontWeight: "600",
    color: "#e02424",
  },
  budgetRemaining: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },
  budgetRemainingExceeded: {
    fontSize: 14,
    color: "#e02424",
    marginTop: 4,
  },
  progressContainer: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressBarBackground: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#dbeafe",
    marginRight: 8,
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#137fec",
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#137fec",
  },
  progressTextExceeded: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e02424",
  },
  footer: {
    position: "absolute",
    bottom: 24,
    right: 24,
  },
  addButton: {
    backgroundColor: "#137fec",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#137fec",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
  },
});

export default BudgetScreen;
