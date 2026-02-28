import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants';
import { RootStackScreenProps } from '@/navigation/types';

const SettingsScreen: React.FC<RootStackScreenProps<'Settings'>> = ({ navigation }) => {
  const [config, setConfig] = useState({
    notifications: true,
    nfcSharing: true,
    autoSave: false,
    analytics: true,
    biometrics: false,
  });

  const toggleSwitch = (key: keyof typeof config) => {
    setConfig(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSettingItem = (
    title: string,
    key: keyof typeof config,
    description?: string,
    icon?: string
  ) => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <View style={styles.settingTitleRow}>
          {icon && <Ionicons name={icon as any} size={20} color={colors.text.secondary} style={{ marginRight: 8 }} />}
          <Text style={styles.settingTitle}>{title}</Text>
        </View>
        {description && <Text style={styles.settingDescription}>{description}</Text>}
      </View>
      <Switch
        value={config[key]}
        onValueChange={() => toggleSwitch(key)}
        trackColor={{ false: colors.border.main, true: colors.primary[500] }}
        ios_backgroundColor={colors.border.main}
      />
    </View>
  );

  const renderLinkItem = (title: string, onPress: () => void, icon?: string, isDestructive?: boolean) => (
    <TouchableOpacity style={styles.linkItem} onPress={onPress}>
      <View style={styles.linkContent}>
        {icon && <Ionicons name={icon as any} size={20} color={isDestructive ? colors.error.main : colors.text.secondary} style={{ marginRight: 12 }} />}
        <Text style={[styles.linkTitle, isDestructive && { color: colors.error.main }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.text.disabled} />
    </TouchableOpacity>
  );

  const handleDeleteAccount = () => {
    Alert.alert(
      '계정 탈퇴',
      '정말로 탈퇴하시겠습니까? 모든 명함 데이터가 영구 삭제됩니다.',
      [
        { text: '취소', style: 'cancel' },
        { text: '탈퇴', style: 'destructive', onPress: () => Alert.alert('알림', '탈퇴 처리가 완료되었습니다.') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>설정</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>일반</Text>
          {renderSettingItem('푸시 알림', 'notifications', '새로운 명함 수신 시 알림을 받습니다', 'notifications-outline')}
          {renderSettingItem('마주대기(NFC) 공유', 'nfcSharing', '기기를 가까이 대어 명함을 교환합니다', 'phone-portrait-outline')}
          {renderSettingItem('명함 자동 저장', 'autoSave', '수신된 명함을 자동으로 보관합니다', 'save-outline')}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>보안 및 데이터</Text>
          {renderSettingItem('생체 인증 사용', 'biometrics', '앱 실행 시 Face ID/지문을 사용합니다', 'finger-print-outline')}
          {renderSettingItem('데이터 분석 활용', 'analytics', '앱 개선을 위해 익명 데이터를 제공합니다', 'stats-chart-outline')}
          {renderLinkItem('데이터 백업 및 복구', () => { }, 'cloud-upload-outline')}
          {renderLinkItem('캐시 데이터 삭제', () => Alert.alert('알림', '캐시가 삭제되었습니다.'), 'trash-outline')}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>정보</Text>
          {renderLinkItem('이용약관', () => { }, 'document-text-outline')}
          {renderLinkItem('개인정보 처리방침', () => { }, 'eye-outline')}
          <View style={styles.versionRow}>
            <Text style={styles.versionLabel}>버전 정보</Text>
            <Text style={styles.versionValue}>v1.0.0 (Latest)</Text>
          </View>
        </View>

        <View style={styles.section}>
          {renderLinkItem('계정 탈퇴', handleDeleteAccount, 'person-remove-outline', true)}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 12,
    backgroundColor: '#ffffff',
    paddingVertical: 8,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.disabled,
    textTransform: 'uppercase',
    paddingHorizontal: 20,
    paddingVertical: 12,
    letterSpacing: 1,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  settingInfo: {
    flex: 1,
    paddingRight: 16,
  },
  settingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  settingDescription: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  versionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  versionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  versionValue: {
    fontSize: 14,
    color: colors.text.disabled,
  },
});

export default SettingsScreen;
