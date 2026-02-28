import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Share,
  Alert,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants';
import { getMyCardById, updateMyCard } from '@/services/myCardService';
import { MyCard } from '@/types';
import BusinessCard from '@/components/cards/BusinessCard';
import { RootStackScreenProps } from '@/navigation/types';
import MemoModal from '@/components/common/MemoModal';

const CardDetailScreen: React.FC<RootStackScreenProps<'CardDetail'>> = ({ route, navigation }) => {
  const { cardId } = route.params;
  const [card, setCard] = useState<MyCard | null>(null);
  const [loading, setLoading] = useState(true);

  // Memo Modal State
  const [memoVisible, setMemoVisible] = useState(false);

  useEffect(() => {
    loadCard();
  }, [cardId]);

  const loadCard = async () => {
    try {
      const foundCard = await getMyCardById(cardId);
      if (foundCard) {
        setCard(foundCard);
      } else {
        Alert.alert('알림', '명함을 찾을 수 없습니다.');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Failed to load card:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (!card) return;
    try {
      await Share.share({
        message: `${card.name}님의 명함\n회사: ${card.company}\n직함: ${card.position}\n연락처: ${card.phone || '없음'}`,
      });
    } catch (error) {
      console.error('Sharing failed:', error);
    }
  };

  const handleCall = () => {
    if (card?.phone) {
      Linking.openURL(`tel:${card.phone}`);
    }
  };

  const handleEmail = () => {
    if (card?.email) {
      Linking.openURL(`mailto:${card.email}`);
    }
  };

  const handleDoublePress = () => {
    setMemoVisible(true);
  };

  const saveMemo = async (text: string) => {
    if (card) {
      try {
        await updateMyCard(card.id, { notes: text });
        setMemoVisible(false);
        loadCard();
        Alert.alert('성공', '메모가 저장되었습니다.');
      } catch (error) {
        console.error('Failed to save memo:', error);
        Alert.alert('오류', '메모 저장에 실패했습니다.');
      }
    }
  };

  if (loading) return null;
  if (!card) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>명함 상세</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('EditCard', { cardId, isMyCard: true })}
          style={styles.editButton}
        >
          <Text style={styles.editButtonText}>편집</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.cardContainer}>
          <BusinessCard
            card={card}
            size="large"
            onDoublePress={handleDoublePress}
          />
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionItem} onPress={handleCall}>
            <View style={[styles.actionIcon, { backgroundColor: '#e8f3ff' }]}>
              <Ionicons name="call" size={24} color="#3182f6" />
            </View>
            <Text style={styles.actionText}>전화</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={handleEmail}>
            <View style={[styles.actionIcon, { backgroundColor: '#eafff1' }]}>
              <Ionicons name="mail" size={24} color="#00d540" />
            </View>
            <Text style={styles.actionText}>메일</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={handleShare}>
            <View style={[styles.actionIcon, { backgroundColor: '#f2f4f6' }]}>
              <Ionicons name="share-social" size={24} color="#4e5968" />
            </View>
            <Text style={styles.actionText}>공유</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>상세 정보</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>이름</Text>
            <Text style={styles.infoValue}>{card.name}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>회사</Text>
            <Text style={styles.infoValue}>{card.company}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>직함</Text>
            <Text style={styles.infoValue}>{card.position || '-'}</Text>
          </View>

          {card.phone && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>연락처</Text>
              <Text style={styles.infoValue}>{card.phone}</Text>
            </View>
          )}

          {card.email && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>이메일</Text>
              <Text style={styles.infoValue}>{card.email}</Text>
            </View>
          )}

          {card.notes && (
            <View style={[styles.infoRow, { flexDirection: 'column', alignItems: 'flex-start' }]}>
              <Text style={[styles.infoLabel, { marginBottom: 8 }]}>메모</Text>
              <Text style={styles.notesText}>{card.notes}</Text>
            </View>
          )}

          {card.bio && (
            <View style={[styles.infoRow, { flexDirection: 'column', alignItems: 'flex-start' }]}>
              <Text style={[styles.infoLabel, { marginBottom: 8 }]}>한 줄 소개</Text>
              <Text style={styles.bioText}>{card.bio}</Text>
            </View>
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Memo Edit Modal */}
      <MemoModal
        visible={memoVisible}
        initialValue={card.notes || ''}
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
  editButton: {
    padding: 4,
  },
  editButtonText: {
    fontSize: 16,
    color: colors.primary[500],
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  cardContainer: {
    paddingVertical: 32,
    alignItems: 'center',
    backgroundColor: colors.background.paper,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 24,
    backgroundColor: colors.background.paper,
    marginBottom: 12,
  },
  actionItem: {
    alignItems: 'center',
    gap: 8,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  infoSection: {
    backgroundColor: colors.background.paper,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  infoLabel: {
    fontSize: 15,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 15,
    color: colors.text.primary,
    fontWeight: '600',
  },
  notesText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text.primary,
  },
  bioText: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.text.primary,
  },
});

export default CardDetailScreen;
