/**
 * Wallet Screen
 * Main screen displaying user's collection of business cards
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { groupBy } from 'lodash';
import { Ionicons } from '@expo/vector-icons';
import { MyCard } from '@/types';
import { colors } from '@/constants';
import { getAllMyCards } from '@/services/myCardService';
import { MOCK_MY_CARDS } from '@/constants/mockData';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import MyCardSection from '@/components/myCard/MyCardSection';
import MemoModal from '@/components/common/MemoModal';
import { updateMyCard } from '@/services/myCardService';
import { Alert } from 'react-native';

const WalletScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [myCards, setMyCards] = useState<MyCard[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollY = useRef(new Animated.Value(0)).current;

  // Memo Modal State
  const [memoVisible, setMemoVisible] = useState(false);
  const [memoCard, setMemoCard] = useState<MyCard | null>(null);

  const loadMyCards = async () => {
    try {
      const storedCards = await getAllMyCards();

      const cardMap = new Map<string, MyCard>();
      storedCards.forEach(card => cardMap.set(card.id, card));
      MOCK_MY_CARDS.forEach(card => cardMap.set(card.id, card));

      const combined = Array.from(cardMap.values()).sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setMyCards(combined);
    } catch (error) {
      console.error('Failed to load My Cards:', error);
      setMyCards(MOCK_MY_CARDS);
    }
  };

  useEffect(() => {
    loadMyCards();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadMyCards();
    setRefreshing(false);
  };

  const handleOpenDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const filteredCards = myCards.filter(card =>
    card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.position?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedCards = groupBy(filteredCards, card => {
    const firstChar = card.name.charAt(0).toUpperCase();
    return firstChar;
  });

  const sortedGroups = Object.keys(groupedCards).sort();

  const handleSaveMemo = async (text: string) => {
    if (memoCard) {
      try {
        await updateMyCard(memoCard.id, { notes: text });
        setMemoVisible(false);
        loadMyCards();
        Alert.alert('성공', '메모가 저장되었습니다.');
      } catch (error) {
        console.error('Failed to save memo:', error);
        Alert.alert('오류', '메모 저장에 실패했습니다.');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={handleOpenDrawer} style={styles.menuButton}>
          <Ionicons name="menu" size={28} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>지갑</Text>
        <TouchableOpacity
          onPress={() => (navigation as any).navigate('ExchangeTab')}
          style={styles.menuButton}
        >
          <Ionicons name="swap-horizontal" size={24} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.text.disabled} />
          <TextInput
            style={styles.searchInput}
            placeholder="이름, 회사, 직함으로 검색"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.text.disabled}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={colors.text.disabled} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <Animated.ScrollView
        style={styles.scrollView}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* My Cards Section (Overlapping Stack for Home) */}
        <MyCardSection
          myCards={myCards}
          scrollY={scrollY}
          onPreview={() => {
            // BusinessCard handles flipping now
          }}
          onDoublePress={(card) => {
            setMemoCard(card);
            setMemoVisible(true);
          }}
          onCreateNew={() => (navigation as any).navigate('EditCard', { isMyCard: true })}
        />

        {/* Regular Cards Section (Phonebook style) */}
        <View style={styles.phonebookSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>명함첩</Text>
            <Text style={styles.cardCount}>{filteredCards.length}개</Text>
          </View>

          {sortedGroups.length > 0 ? (
            sortedGroups.map(group => (
              <View key={group} style={styles.groupContainer}>
                <View style={styles.groupHeader}>
                  <Text style={styles.groupLetter}>{group}</Text>
                </View>
                {groupedCards[group]?.map(card => (
                  <TouchableOpacity
                    key={card.id}
                    style={styles.contactItem}
                    onPress={() => (navigation as any).navigate('CardDetail', { cardId: card.id })}
                  >
                    <View style={[styles.contactAvatar, { backgroundColor: card.backgroundColor || colors.primary[500] }]}>
                      <Text style={styles.contactAvatarText}>{card.name.charAt(0)}</Text>
                    </View>
                    <View style={styles.contactInfo}>
                      <Text style={styles.contactName}>{card.name}</Text>
                      <Text style={styles.contactCompany}>{card.company} · {card.position}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={colors.text.disabled} />
                  </TouchableOpacity>
                ))}
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={64}
                color={colors.text.disabled}
              />
              <Text style={styles.emptyStateText}>검색 결과가 없습니다</Text>
              <Text style={styles.emptyStateSubtext}>
                다른 검색어를 입력해보세요
              </Text>
            </View>
          )}
        </View>
      </Animated.ScrollView>

      {/* Memo Edit Modal */}
      <MemoModal
        visible={memoVisible}
        initialValue={memoCard?.notes || ''}
        title="명함 메모 수정"
        onClose={() => setMemoVisible(false)}
        onSave={handleSaveMemo}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: colors.background.paper,
  },
  menuButton: {
    padding: 8,
  },
  topTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.background.paper,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.default,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: colors.text.primary,
    paddingVertical: 8,
  },
  scrollView: {
    flex: 1,
  },
  phonebookSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text.primary,
  },
  cardCount: {
    fontSize: 14,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  groupContainer: {
    marginBottom: 20,
  },
  groupHeader: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.main,
    marginBottom: 8,
  },
  groupLetter: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary[500],
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  contactAvatar: {
    width: 44,
    height: 44,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactAvatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  contactCompany: {
    fontSize: 13,
    color: colors.text.secondary,
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default WalletScreen;
