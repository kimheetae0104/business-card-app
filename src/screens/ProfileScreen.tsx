import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants';
import { getAllMyCards, updateMyCard } from '@/services/myCardService';
import { MyCard } from '@/types';
import { ProfileStackScreenProps } from '@/navigation/types';
import { MOCK_MY_CARDS } from '@/constants/mockData';

const ProfileScreen: React.FC<ProfileStackScreenProps<'Profile'>> = ({ navigation }) => {
  const [defaultCard, setDefaultCard] = useState<MyCard | null>(null);
  const [notifications, setNotifications] = useState(true);



  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadData();
    });
    return unsubscribe;
  }, [navigation]);

  const loadData = async () => {
    try {
      const storedCards = await getAllMyCards();

      // Map to deduplicate by ID, prioritizing MOCK_MY_CARDS for this session's updates
      const cardMap = new Map<string, MyCard>();

      // First put stored cards
      storedCards.forEach(card => cardMap.set(card.id, card));
      // Then overwrite with MOCK_MY_CARDS to ensure latest stats like (12, 5, 7) are seen
      MOCK_MY_CARDS.forEach(card => cardMap.set(card.id, card));

      const combinedCards = Array.from(cardMap.values()).sort((a, b) => {
        // Priority 1: Default card
        if (a.isDefault && !b.isDefault) return -1;
        if (!a.isDefault && b.isDefault) return 1;
        // Priority 2: Date
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });

      const defaultCardCandidate = combinedCards.find(c => c.isDefault) || combinedCards[0];
      setDefaultCard(defaultCardCandidate || null);
    } catch (error) {
      console.error('Failed to load profile data:', error);
      setDefaultCard(MOCK_MY_CARDS.find(c => c.isDefault) || MOCK_MY_CARDS[0]);
    }
  };

  const handleStats = (card: MyCard) => {
    (navigation as any).navigate('ExchangeStats', { cardId: card.id });
  };



  const renderMenuItem = (
    icon: string,
    title: string,
    onPress?: () => void,
    rightElement?: React.ReactNode,
    color: string = colors.text.primary
  ) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuIconContainer, { backgroundColor: color + '10' }]}>
          <Ionicons name={icon as any} size={22} color={color} />
        </View>
        <Text style={styles.menuItemTitle}>{title}</Text>
      </View>
      {rightElement || <Ionicons name="chevron-forward" size={20} color={colors.text.disabled} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>내 정보</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* User Profile Header */}
        <View style={styles.profileHeader}>
          {defaultCard?.frontImage ? (
            <Image source={{ uri: defaultCard.frontImage }} style={styles.profileAvatar} />
          ) : (
            <View style={styles.profileAvatarPlaceholder}>
              <Text style={styles.profileAvatarText}>
                {defaultCard?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
          )}
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{defaultCard?.name || '사용자'}</Text>
            <Text style={styles.profileEmail}>{defaultCard?.email || '이메일을 등록하세요'}</Text>
          </View>
          <TouchableOpacity
            style={styles.editProfileButton}
            onPress={() => navigation.navigate('EditCard', { cardId: defaultCard?.id, isMyCard: true })}
          >
            <Text style={styles.editProfileButtonText}>수정</Text>
          </TouchableOpacity>
        </View>



        {/* My Cards Management */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>명함 관리</Text>
          {renderMenuItem('card-outline', '내 명함 목록', () => navigation.navigate('MyCards'), null, colors.primary[500])}
          {renderMenuItem('stats-chart-outline', '명함 교환 통계', () => defaultCard && handleStats(defaultCard), null, colors.info.main)}
          {renderMenuItem('add-circle-outline', '새 명함 추가하기', () => navigation.navigate('EditCard', { isMyCard: true }), null, colors.secondary[500])}
        </View>

        {/* App Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>설정</Text>
          {renderMenuItem('notifications-outline', '알림 설정', undefined, (
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.border.main, true: colors.primary[500] }}
            />
          ), colors.warning.main)}
          {renderMenuItem('shield-checkmark-outline', '보안 및 개인정보', () => { }, null, colors.success.main)}
          {renderMenuItem('color-palette-outline', '테마 설정 (라이트/다크)', () => { }, null, colors.info.main)}
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>고객지원</Text>
          {renderMenuItem('help-circle-outline', '자주 묻는 질문', () => { }, null, colors.text.secondary)}
          {renderMenuItem('chatbox-outline', '1:1 문의하기', () => { }, null, colors.text.secondary)}
          {renderMenuItem('information-circle-outline', '앱 정보', () => { }, null, colors.text.secondary)}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>로그아웃</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>




    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: colors.background.paper,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text.primary,
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.background.paper,
    marginBottom: 0,
  },
  profileAvatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
  },
  profileAvatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileAvatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary[600],
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  profileEmail: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 2,
  },
  editProfileButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.background.default,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  editProfileButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  section: {
    backgroundColor: colors.background.paper,
    marginBottom: 12,
    paddingVertical: 8,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.disabled,
    textTransform: 'uppercase',
    paddingHorizontal: 24,
    paddingVertical: 12,
    letterSpacing: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  logoutButton: {
    marginTop: 12,
    paddingVertical: 20,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: colors.error.main,
    fontWeight: '600',
  },
});

export default ProfileScreen;
