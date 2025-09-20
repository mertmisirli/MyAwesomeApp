import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BottomTabs from '../../components/BottomTabs'

const DashboardScreen = () => {
    const [period, setPeriod] = useState('weekly');
  const bars = [
    { label: 'Gıda', heightPercent: 90 },
    { label: 'Ulaşım', heightPercent: 70 },
    { label: 'Eğlence', heightPercent: 40 },
    { label: 'Fatura', heightPercent: 30 },
    { label: 'Diğer', heightPercent: 10 },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.icon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Raporlar</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Period Selector */}
      <View style={styles.periodSelector}>
        {['weekly', 'monthly', 'yearly'].map((p) => {
          const label = p === 'weekly' ? 'Haftalık' : p === 'monthly' ? 'Aylık' : 'Yıllık';
          return (
            <TouchableOpacity
              key={p}
              style={[styles.periodButton, period === p && styles.periodButtonActive]}
              onPress={() => setPeriod(p)}  // Burada sadece p kullan
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{label}</Text>
            </TouchableOpacity>
          );
        })}

      </View>

      {/* Spending Distribution */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Harcama Dağılımı</Text>
          <View style={{ flexDirection: 'row', marginLeft: 8 }}>
            <TouchableOpacity style={styles.chartButton}>
              <Text style={styles.icon}>📊</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.chartButton, styles.chartButtonActive]}>
              <Text style={styles.icon}>📈</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.barChart}>
          {bars.map(({ label, heightPercent }) => (
            <View key={label} style={styles.barContainer}>
              <View style={styles.barBackground} />
              <View style={[styles.barFill, { height: `${heightPercent}%` }]} />
              <Text style={styles.barLabel}>{label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Spending Trends */}
      <View style={{ paddingHorizontal: 16, marginTop: 24 }}>
        <Text style={styles.sectionTitle}>Harcama Trendleri</Text>
        <View style={styles.card}>
          <View style={styles.trendRow}>
            <Text style={styles.trendLabel}>Bu Ay</Text>
            <Text style={styles.trendValue}>₺1,250</Text>
          </View>
          <View style={styles.trendRow}>
            <Text style={styles.trendLabel}>Geçen Ay</Text>
            <Text style={styles.trendValue}>₺1,100</Text>
          </View>
          <View style={[styles.trendRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.trendLabel}>Ortalama</Text>
            <Text style={styles.trendValue}>₺1,175</Text>
          </View>
        </View>
      </View>

    <BottomTabs style={{  }} activeRoute="Dashboard" />

      {/* Footer Navigation */}
{/*       <View style={styles.footer}> */}
{/*         <TouchableOpacity style={styles.footerItem}> */}
{/*           <Text style={styles.icon}>📄</Text> */}
{/*           <Text style={styles.footerText}>Harcamalar</Text> */}
{/*         </TouchableOpacity> */}

{/*         <TouchableOpacity style={styles.footerItem}> */}
{/*           <View style={styles.addButton}> */}
{/*             <Text style={[styles.icon, { fontSize: 28 }]}>＋</Text> */}
{/*           </View> */}
{/*         </TouchableOpacity> */}

{/*         <TouchableOpacity style={styles.footerItemActive}> */}
{/*           <Text style={styles.icon}>📊</Text> */}
{/*           <Text style={[styles.footerText, { color: '#3b82f6' }]}>Raporlar</Text> */}
{/*         </TouchableOpacity> */}

{/*         <TouchableOpacity style={styles.footerItem}> */}
{/*           <Text style={styles.icon}>📋</Text> */}
{/*           <Text style={styles.footerText}>Kategoriler</Text> */}
{/*         </TouchableOpacity> */}

{/*         <TouchableOpacity style={styles.footerItem}> */}
{/*           <Text style={styles.icon}>⚙️</Text> */}
{/*           <Text style={styles.footerText}>Ayarlar</Text> */}
{/*         </TouchableOpacity> */}
{/*       </View> */}


    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  headerButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: 'white' },
  icon: { fontSize: 20, color: 'white' },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#27272a',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: 'hidden',
  },
  periodButton: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  periodButtonActive: { backgroundColor: '#3b82f6' },
  periodText: { color: '#9ca3af', fontWeight: '600' },
  periodTextActive: { color: 'white' },
  card: {
    backgroundColor: '#27272a',
    borderRadius: 16,
    marginHorizontal: 16,
    padding: 16,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  cardTitle: { color: 'white', fontSize: 18, fontWeight: '700' },
  chartButton: {
    width: 32,
    height: 32,
    backgroundColor: '#3f3f46',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  chartButtonActive: { backgroundColor: '#111827' },
  barChart: { flexDirection: 'row', justifyContent: 'space-between', height: 192 },
  barContainer: { flex: 1, alignItems: 'center', marginHorizontal: 4 },
  barBackground: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#3f3f46',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  barFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#3b82f6',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  barLabel: { marginTop: 6, color: '#9ca3af', fontSize: 12, fontWeight: '500' },
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3f3f46',
  },
  trendLabel: { color: '#9ca3af', fontSize: 14 },
  trendValue: { color: 'white', fontWeight: '600' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#3f3f46',
    backgroundColor: '#111827',
    paddingVertical: 10,
  },
  footerItem: { flex: 1, alignItems: 'center' },
  footerItemActive: { flex: 1, alignItems: 'center' },
  footerText: { fontSize: 10, color: '#9ca3af', fontWeight: '600', marginTop: 2 },
  addButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 100,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DashboardScreen;
