import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants';
import { getAllMyCards, setDefaultMyCard, deleteMyCard, updateMyCard } from '@/services/myCardService';
import { MyCard } from '@/types';
import BusinessCard from '@/components/cards/BusinessCard';
import { ProfileStackScreenProps } from '@/navigation/types';
import MemoModal from '@/components/common/MemoModal';

const MyCardsScreen: React.FC<ProfileStackScreenProps<'MyCards'>> = ({ navigation }) => {
  const [cards, setCards] = useState<MyCard[]>([]);
  const [loading, setLoading] = useState(true);

  // Memo Modal State
  const [memoVisible, setMemoVisible] = useState(false);
  const [memoCard, setMemoCard] = useState<MyCard | null>(null);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadCards();
    });
    return unsubscribe;
  }, [navigation]);

  const loadCards = async () => {
    try {
      const allCards = await getAllMyCards();
      setCards(allCards);
    } catch (error) {
      console.error('Failed to load cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await setDefaultMyCard(id);
      loadCards();
    } catch (error) {
      Alert.alert('오류', '대표 명함 설정에 실패했습니다.');
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      '명함 삭제',
      '이 명함을 삭제하시겠습니까? 삭제 후에는 복구할 수 없습니다.',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteMyCard(id);
              loadCards();
            } catch (error) {
              Alert.alert('오류', '명함 삭제에 실패했습니다.');
            }
          }
        }
      ]
    );
  };

  const handleDoublePress = (card: MyCard) => {
    setMemoCard(card);
    setMemoVisible(true);
  };

  const saveMemo = async (text: string) => {
    if (memoCard) {
      try {
        await updateMyCard(memoCard.id, { notes: text });
        setMemoVisible(false);
        loadCards();
        Alert.alert('성공', '메모가 저장되었습니다.');
      } catch (error) {
        console.error('Failed to save memo:', error);
        Alert.alert('오류', '메모 저장에 실패했습니다.');
      }
    }
  };

  const renderCardItem = ({ item }: { item: MyCard }) => (
    <View style={styles.cardWrapper}>
      <BusinessCard
        card={item}
        size="medium"
        onDoublePress={() => handleDoublePress(item)}
      />

      <View style={styles.cardActions}>
        <View style={styles.cardStatus}>
          {item.isDefault ? (
            <View style={styles.defaultBadge}>
              <Ionicons name="sparkles" size={14} color="#ffffff" />
              <Text style={styles.defaultBadgeText}>대표</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.setDefaultButton}
              onPress={() => handleSetDefault(item.id)}
            >
              <Text style={styles.setDefaultText}>대표로 설정</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.shareCountText}>공유 {item.timesShared}회</Text>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate('EditCard', { cardId: item.id, isMyCard: true })}
          >
            <Ionicons name="create-outline" size={22} color={colors.text.secondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.iconButton, { marginLeft: 12 }]}
            onPress={() => handleDelete(item.id)}
          >
            <Ionicons name="trash-outline" size={22} color={colors.error.main} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>내 명함 목록</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('EditCard', { isMyCard: true })}
          style={styles.addButton}
        >
          <Ionicons name="add" size={28} color={colors.primary[500]} />
        </TouchableOpacity>
      </View>

      {cards.length === 0 && !loading ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="card-outline" size={80} color={colors.text.disabled} />
          <Text style={styles.emptyTitle}>등록된 명함이 없습니다</Text>
          <Text style={styles.emptySubtitle}>첫 번째 디지털 명함을 만들어보세요</Text>
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => navigation.navigate('EditCard', { isMyCard: true })}
          >
            <Text style={styles.createButtonText}>첫 명함 만들기</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={cards}
          renderItem={renderCardItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Memo Edit Modal */}
      <MemoModal
        visible={memoVisible}
        initialValue={memoCard?.notes || ''}
        title="명함 메모 수정"
        onClose={() => setMemoVisible(false)}
        onSave={saveMemo}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.background.paper,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  addButton: {
    padding: 4,
  },
  listContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  cardWrapper: {
    backgroundColor: colors.background.paper,
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    alignItems: 'center',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  cardStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  defaultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary[500],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  defaultBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  setDefaultButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.background.default,
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  setDefaultText: {
    fontSize: 12,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  shareCountText: {
    fontSize: 12,
    color: colors.text.disabled,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.primary,
    marginTop: 24,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.text.secondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  createButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default MyCardsScreen;
