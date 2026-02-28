/**
 * Share Modal Component
 * Modal for sharing My Card via QR code or link with privacy controls
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Share as RNShare,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';
import { MyCard, PrivacyLevel } from '@/types';
import { colors, sizes } from '@/constants';
import { generateQRData, getPrivacyDescription } from '@/services/qrService';
import { logExchange } from '@/services/exchangeService';

interface ShareModalProps {
  visible: boolean;
  myCard: MyCard;
  onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({
  visible,
  myCard,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'qr' | 'link'>('qr');
  const [privacyLevel, setPrivacyLevel] =
    useState<PrivacyLevel>('professional');

  const qrData = generateQRData(myCard, privacyLevel);

  const handleShareViaLink = async (platform: 'sms' | 'email' | 'kakaotalk' | 'copy') => {
    try {
      const shareUrl = `https://businesscard.app/c/${myCard.id}`; // TODO: Generate actual short link
      const message = `Here's my business card: ${shareUrl}`;

      if (platform === 'copy') {
        // TODO: Implement clipboard copy
        Alert.alert('Copied!', 'Link copied to clipboard');
      } else if (platform === 'kakaotalk') {
        // TODO: Integrate KakaoTalk SDK
        Alert.alert('KakaoTalk', 'KakaoTalk integration coming soon!');
      } else {
        await RNShare.share({
          message,
          title: `${myCard.name}'s Business Card`,
        });
      }

      // Log exchange
      await logExchange(myCard, platform === 'copy' ? 'link_share' : `link_${platform}` as any);

      Alert.alert('Success', 'Card shared successfully!');
      onClose();
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Share My Card</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={colors.text.primary} />
            </TouchableOpacity>
          </View>

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'qr' && styles.tabActive]}
              onPress={() => setActiveTab('qr')}
            >
              <Ionicons
                name="qr-code-outline"
                size={20}
                color={activeTab === 'qr' ? colors.primary[600] : colors.text.secondary}
              />
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'qr' && styles.tabTextActive,
                ]}
              >
                QR Code
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === 'link' && styles.tabActive]}
              onPress={() => setActiveTab('link')}
            >
              <Ionicons
                name="link-outline"
                size={20}
                color={activeTab === 'link' ? colors.primary[600] : colors.text.secondary}
              />
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'link' && styles.tabTextActive,
                ]}
              >
                Share Link
              </Text>
            </TouchableOpacity>
          </View>

          {/* Privacy Selector */}
          <View style={styles.privacyContainer}>
            <Text style={styles.privacyLabel}>Privacy Level:</Text>
            <View style={styles.privacyOptions}>
              {(['full', 'professional', 'minimal'] as PrivacyLevel[]).map(
                level => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.privacyOption,
                      privacyLevel === level && styles.privacyOptionActive,
                    ]}
                    onPress={() => setPrivacyLevel(level)}
                  >
                    <Text
                      style={[
                        styles.privacyOptionText,
                        privacyLevel === level && styles.privacyOptionTextActive,
                      ]}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </Text>
                  </TouchableOpacity>
                )
              )}
            </View>
            <Text style={styles.privacyDescription}>
              {getPrivacyDescription(privacyLevel)}
            </Text>
          </View>

          {/* Content */}
          <View style={styles.content}>
            {activeTab === 'qr' ? (
              <View style={styles.qrContainer}>
                <View style={styles.qrCodeWrapper}>
                  <QRCode value={qrData} size={250} />
                </View>
                <Text style={styles.instruction}>
                  Point camera here to save my card
                </Text>
                <TouchableOpacity style={styles.secondaryButton}>
                  <Ionicons name="share-outline" size={20} color={colors.primary[600]} />
                  <Text style={styles.secondaryButtonText}>
                    Share QR as Image
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.linkContainer}>
                <Text style={styles.linkTitle}>Choose sharing method:</Text>

                <TouchableOpacity
                  style={styles.platformButton}
                  onPress={() => handleShareViaLink('kakaotalk')}
                >
                  <Ionicons name="chatbubble" size={24} color="#FFE812" />
                  <Text style={styles.platformButtonText}>KakaoTalk</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.platformButton}
                  onPress={() => handleShareViaLink('sms')}
                >
                  <Ionicons name="chatbox" size={24} color={colors.primary[600]} />
                  <Text style={styles.platformButtonText}>SMS</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.platformButton}
                  onPress={() => handleShareViaLink('email')}
                >
                  <Ionicons name="mail" size={24} color={colors.error.main} />
                  <Text style={styles.platformButtonText}>Email</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.platformButton}
                  onPress={() => handleShareViaLink('copy')}
                >
                  <Ionicons name="copy" size={24} color={colors.text.secondary} />
                  <Text style={styles.platformButtonText}>Copy Link</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: colors.background.paper,
    borderTopLeftRadius: sizes.borderRadius.xl,
    borderTopRightRadius: sizes.borderRadius.xl,
    paddingBottom: sizes.spacing.xl,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: sizes.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  title: {
    fontSize: sizes.fontSize.xl,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  closeButton: {
    padding: sizes.spacing.xs,
  },
  tabContainer: {
    flexDirection: 'row',
    padding: sizes.spacing.md,
    gap: sizes.spacing.sm,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: sizes.spacing.md,
    borderRadius: sizes.borderRadius.md,
    backgroundColor: colors.background.default,
    gap: sizes.spacing.xs,
  },
  tabActive: {
    backgroundColor: colors.primary[50],
  },
  tabText: {
    fontSize: sizes.fontSize.md,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.primary[600],
    fontWeight: '600',
  },
  privacyContainer: {
    padding: sizes.spacing.lg,
    backgroundColor: colors.background.default,
    marginHorizontal: sizes.spacing.md,
    borderRadius: sizes.borderRadius.md,
  },
  privacyLabel: {
    fontSize: sizes.fontSize.md,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: sizes.spacing.sm,
  },
  privacyOptions: {
    flexDirection: 'row',
    gap: sizes.spacing.sm,
    marginBottom: sizes.spacing.sm,
  },
  privacyOption: {
    flex: 1,
    paddingVertical: sizes.spacing.sm,
    paddingHorizontal: sizes.spacing.xs,
    borderRadius: sizes.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border.main,
    alignItems: 'center',
  },
  privacyOptionActive: {
    borderColor: colors.primary[600],
    backgroundColor: colors.primary[50],
  },
  privacyOptionText: {
    fontSize: sizes.fontSize.sm,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  privacyOptionTextActive: {
    color: colors.primary[600],
    fontWeight: '600',
  },
  privacyDescription: {
    fontSize: sizes.fontSize.sm,
    color: colors.text.secondary,
    fontStyle: 'italic',
  },
  content: {
    padding: sizes.spacing.lg,
  },
  qrContainer: {
    alignItems: 'center',
  },
  qrCodeWrapper: {
    padding: sizes.spacing.lg,
    backgroundColor: colors.background.paper,
    borderRadius: sizes.borderRadius.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: sizes.spacing.lg,
  },
  instruction: {
    fontSize: sizes.fontSize.md,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: sizes.spacing.lg,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: sizes.spacing.sm,
    paddingVertical: sizes.spacing.md,
    paddingHorizontal: sizes.spacing.lg,
    borderRadius: sizes.borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primary[600],
  },
  secondaryButtonText: {
    fontSize: sizes.fontSize.md,
    color: colors.primary[600],
    fontWeight: '600',
  },
  linkContainer: {
    gap: sizes.spacing.md,
  },
  linkTitle: {
    fontSize: sizes.fontSize.lg,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: sizes.spacing.sm,
  },
  platformButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: sizes.spacing.lg,
    backgroundColor: colors.background.default,
    borderRadius: sizes.borderRadius.md,
    gap: sizes.spacing.md,
  },
  platformButtonText: {
    fontSize: sizes.fontSize.md,
    color: colors.text.primary,
    fontWeight: '500',
  },
});

export default ShareModal;
