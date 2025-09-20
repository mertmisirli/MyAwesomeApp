// NotificationScreen.js
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  useColorScheme,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Swipeable } from 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const initialNotifications = [
  {
    id: '1',
    title: 'Harcama Özeti',
    description: 'Haftalık harcama özetiniz hazır.',
    time: '2 gün önce',
    icon: 'receipt-long',
    unread: true,
  },
  {
    id: '2',
    title: 'Kategori Limiti',
    description: 'Giyim kategorisi limitinizi aştınız.',
    time: '1 hafta önce',
    icon: 'warning',
    unread: true,
  },
  {
    id: '3',
    title: 'Yeni Özellik',
    description: 'Yeni raporlama özelliği yayında!',
    time: '2 hafta önce',
    icon: 'auto-awesome',
    unread: false,
  },
];

const NotificationScreen = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const swipeableRefs = useRef({});

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
    // Swipeable'ı kapat (bildirim ID'sine göre)
    swipeableRefs.current[id]?.close();
  };

    const deleteNotification = (id) => {
      setNotifications((prev) => prev.filter((item) => item.id !== id));
    };

  const renderLeftActions = () => (
    <View style={styles.leftAction}>
      <Icon name="done" size={24} color="#fff" />
      <Text style={styles.actionText}>Okundu</Text>
    </View>
  );

  const renderRightActions = () => (
    <View style={styles.rightAction}>
      <Icon name="delete" size={24} color="#fff" />
      <Text style={styles.actionText}>Sil</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <Swipeable
     ref={(ref) => {
              if (ref && !swipeableRefs.current[item.id]) {
                swipeableRefs.current[item.id] = ref;
              }
      }}
      renderLeftActions={renderLeftActions}
      renderRightActions={renderRightActions}
      onSwipeableLeftOpen={() => markAsRead(item.id)}
      onSwipeableRightOpen={() => deleteNotification(item.id)}
//       onSwipeableLeftOpen={() => console.log(`Okundu: ${item.title}`)}
//       onSwipeableRightOpen={() => console.log(`Silindi: ${item.title}`)}
    >
      <View
        style={[
          styles.notificationItem,
          { backgroundColor: isDark ? '#1a1a1a' : '#fff' },
        ]}
      >
        {item.unread && <View style={styles.unreadDot} />}
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isDark ? '#285a8c' : '#e6f0fc' },
          ]}
        >
          <Icon name={item.icon} size={24} color="#137fec" />
        </View>
        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
              {item.title}
            </Text>
            <Text style={[styles.timeText, { color: isDark ? '#bbb' : '#888' }]}>
              {item.time}
            </Text>
          </View>
          <Text style={[styles.description, { color: isDark ? '#aaa' : '#444' }]}>
            {item.description}
          </Text>
        </View>
      </View>
    </Swipeable>
  );

  return (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? '#101922' : '#f6f7f8' }]}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: isDark ? '#101922cc' : '#f6f7f8cc',
            borderBottomColor: isDark ? '#ffffff1a' : '#00000010',
          },
        ]}
      >
        <TouchableOpacity>
          <Icon name="arrow-back-ios-new" size={24} color={isDark ? '#fff' : '#000'} />
        </TouchableOpacity>
        <Text style={[styles.headerText, { color: isDark ? '#fff' : '#000' }]}>
          Bildirimler
        </Text>
        <TouchableOpacity>
          <Icon name="delete-sweep" size={24} color={isDark ? '#fff' : '#000'} />
        </TouchableOpacity>
      </View>

      {/* Bildirim Listesi */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      {/* Footer */}
      <View
        style={[
          styles.footer,
          {
            backgroundColor: isDark ? '#101922cc' : '#f6f7f8cc',
            borderTopColor: isDark ? '#ffffff1a' : '#00000010',
          },
        ]}
      >
        <TouchableOpacity style={styles.markAllButton}>
          <Text style={styles.markAllButtonText}>Tümünü Okundu Olarak İşaretle</Text>
        </TouchableOpacity>
      </View>
        </SafeAreaView>
    </GestureHandlerRootView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  markAllButton: {
    backgroundColor: '#137fec',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  markAllButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    position: 'relative',
    gap: 12,
  },
  unreadDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#137fec',
    top: 18,
    left: 18,
    zIndex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
  },
  timeText: {
    fontSize: 12,
  },
  description: {
    marginTop: 4,
    fontSize: 14,
  },

  leftAction: {
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 20,
    flex: 1,
    borderRadius: 8,
  },
  rightAction: {
    backgroundColor: '#F44336',
    justifyContent: 'center',
    alignItems: 'flex-end',
    padding: 20,
    flex: 1,
    borderRadius: 8,
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 4,
  },

});

export default NotificationScreen;
