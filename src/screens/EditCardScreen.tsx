import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, sizes } from '@/constants';
import { getMyCardById, updateMyCard, createMyCard } from '@/services/myCardService';
import { MyCard, CardTemplate, BadgeType } from '@/types';
import BusinessCard from '@/components/cards/BusinessCard';
import { RootStackScreenProps } from '@/navigation/types';

const EditCardScreen: React.FC<RootStackScreenProps<'EditCard'>> = ({ route, navigation }) => {
  const { cardId, isMyCard } = route.params;
  const isEditing = !!cardId;

  const [loading, setLoading] = useState(isEditing);
  const [formData, setFormData] = useState<Partial<MyCard>>({
    name: '',
    company: '',
    position: '',
    email: '',
    phone: '',
    bio: '',
    template: 'professional',
    badge: 'Work',
    isDefault: false,
  });

  useEffect(() => {
    if (isEditing && cardId) {
      loadCardData(cardId);
    }
  }, [cardId]);

  const loadCardData = async (id: string) => {
    try {
      const card = await getMyCardById(id);
      if (card) {
        setFormData(card);
      } else {
        Alert.alert('오류', '명함을 찾을 수 없습니다.');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Failed to load card:', error);
      Alert.alert('오류', '데이터를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.company) {
      Alert.alert('알림', '이름과 회사는 필수 입력 항목입니다.');
      return;
    }

    try {
      if (isEditing && cardId) {
        await updateMyCard(cardId, formData);
        Alert.alert('성공', '명함이 수정되었습니다.', [
          { text: '확인', onPress: () => navigation.goBack() }
        ]);
      } else {
        // Create new card
        await createMyCard(formData as any);
        Alert.alert('성공', '새 명함이 생성되었습니다.', [
          { text: '확인', onPress: () => navigation.goBack() }
        ]);
      }
    } catch (error) {
      console.error('Failed to save card:', error);
      Alert.alert('오류', '저장에 실패했습니다.');
    }
  };

  const updateField = (field: keyof MyCard, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderSectionHeader = (title: string) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );

  const renderInputField = (
    label: string,
    value: string | undefined,
    onChange: (text: string) => void,
    placeholder: string,
    keyboardType: any = 'default'
  ) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.text.disabled}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <Ionicons name="close" size={28} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEditing ? '명함 수정' : '새 명함 만들기'}</Text>
        <TouchableOpacity onPress={handleSave} style={styles.headerButton}>
          <Text style={styles.saveButtonText}>저장</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Card Preview Area */}
          <View style={styles.previewArea}>
            <BusinessCard
              card={{ ...formData, id: 'preview' } as MyCard}
              size="large"
            />
            <Text style={styles.previewHint}>실제 명함 디자인 미리보기</Text>
          </View>

          <View style={styles.formContainer}>
            {/* Template Selection */}
            {renderSectionHeader('디자인 템플릿')}
            <View style={styles.templateGrid}>
              {(['minimalist', 'professional', 'creative'] as CardTemplate[]).map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[
                    styles.templateButton,
                    formData.template === t && styles.templateButtonActive,
                  ]}
                  onPress={() => updateField('template', t)}
                >
                  <Text style={[
                    styles.templateButtonText,
                    formData.template === t && styles.templateButtonTextActive
                  ]}>
                    {t === 'minimalist' ? '심플' : t === 'professional' ? '프로' : '크리에이티브'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Basic Info */}
            {renderSectionHeader('기본 정보')}
            {renderInputField('이름 *', formData.name, (t) => updateField('name', t), '이름을 입력하세요')}
            {renderInputField('회사 *', formData.company, (t) => updateField('company', t), '회사명을 입력하세요')}
            {renderInputField('직함', formData.position, (t) => updateField('position', t), '직함을 입력하세요 (예: 팀장, 개발자)')}

            {/* Contact Info */}
            {renderSectionHeader('연락처')}
            {renderInputField('휴대전화', formData.phone, (t) => updateField('phone', t), '010-0000-0000', 'phone-pad')}
            {renderInputField('이메일', formData.email, (t) => updateField('email', t), 'email@address.com', 'email-address')}

            {/* Additional Info */}
            {renderSectionHeader('기타 정보')}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>한 줄 소개</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.bio}
                onChangeText={(t) => updateField('bio', t)}
                placeholder="나를 소개하는 한 줄을 입력하세요"
                placeholderTextColor={colors.text.disabled}
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.badgeSection}>
              <Text style={styles.inputLabel}>배지</Text>
              <View style={styles.badgeGrid}>
                {(['Work', 'Side Project', 'Personal'] as BadgeType[]).map((b) => (
                  <TouchableOpacity
                    key={b}
                    style={[
                      styles.badgeButton,
                      formData.badge === b && styles.badgeButtonActive,
                    ]}
                    onPress={() => updateField('badge', b)}
                  >
                    <Text style={[
                      styles.badgeButtonText,
                      formData.badge === b && styles.badgeButtonTextActive
                    ]}>
                      {b === 'Work' ? '직장' : b === 'Side Project' ? '사이드' : '개인'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={{ height: 40 }} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
    backgroundColor: colors.background.paper,
  },
  headerButton: {
    padding: 8,
    minWidth: 50,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text.primary,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary[500],
    textAlign: 'right',
  },
  scrollView: {
    flex: 1,
  },
  previewArea: {
    paddingVertical: 32,
    alignItems: 'center',
    backgroundColor: colors.background.paper,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  previewHint: {
    marginTop: 16,
    fontSize: 13,
    color: colors.text.disabled,
    fontWeight: '500',
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionHeader: {
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: colors.background.paper,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  templateGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  templateButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.background.paper,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  templateButtonActive: {
    backgroundColor: colors.primary[500],
    borderColor: colors.primary[500],
  },
  templateButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  templateButtonTextActive: {
    color: '#ffffff',
  },
  badgeSection: {
    marginTop: 12,
  },
  badgeGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  badgeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.background.paper,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  badgeButtonActive: {
    backgroundColor: colors.secondary[500],
    borderColor: colors.secondary[500],
  },
  badgeButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  badgeButtonTextActive: {
    color: '#ffffff',
  },
});

export default EditCardScreen;
