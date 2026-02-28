/**
 * Create My Card Screen
 * Beautiful form with live card preview for creating digital business cards
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants';
import { BadgeType, CardTemplate, MyCard } from '@/types';
import { createMyCard } from '@/services/myCardService';
import BusinessCard from '@/components/cards/BusinessCard';

interface CreateMyCardScreenProps {
  navigation: any;
  route?: {
    params?: {
      scannedData?: {
        name?: string;
        company?: string;
        position?: string;
        phone?: string;
        email?: string;
        address?: string;
        website?: string;
      };
    };
  };
}

interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  required?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'url';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  multiline?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  required,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  multiline = false,
}) => (
  <View style={styles.inputWrapper}>
    <View style={styles.inputLabelRow}>
      <Ionicons name={icon} size={18} color={colors.primary[600]} />
      <Text style={styles.inputLabel}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
    </View>
    <TextInput
      style={[styles.input, multiline && styles.inputMultiline]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="#9CA3AF"
      keyboardType={keyboardType}
      autoCapitalize={autoCapitalize}
      multiline={multiline}
    />
  </View>
);

const BADGE_OPTIONS: { type: BadgeType; color: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { type: 'Work', color: '#3B82F6', icon: 'briefcase' },
  { type: 'Side Project', color: '#8B5CF6', icon: 'rocket' },
  { type: 'Personal', color: '#10B981', icon: 'person' },
];

const TEMPLATE_OPTIONS: { type: CardTemplate; name: string; colors: string[] }[] = [
  { type: 'minimalist', name: 'Minimalist', colors: ['#FFFFFF', '#F8FAFC'] },
  { type: 'professional', name: 'Professional', colors: ['#1A1A2E', '#16213E'] },
  { type: 'creative', name: 'Creative', colors: ['#667EEA', '#764BA2'] },
];

const CreateMyCardScreen: React.FC<CreateMyCardScreenProps> = ({
  navigation,
  route,
}) => {
  const scannedData = route?.params?.scannedData;
  const scrollViewRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Form state
  const [name, setName] = useState(scannedData?.name || '');
  const [company, setCompany] = useState(scannedData?.company || '');
  const [position, setPosition] = useState(scannedData?.position || '');
  const [phone, setPhone] = useState(scannedData?.phone || '');
  const [email, setEmail] = useState(scannedData?.email || '');
  const [website, setWebsite] = useState(scannedData?.website || '');
  const [linkedIn, setLinkedIn] = useState('');
  const [address, setAddress] = useState(scannedData?.address || '');
  const [bio, setBio] = useState('');

  const [selectedBadge, setSelectedBadge] = useState<BadgeType>('Work');
  const [selectedTemplate, setSelectedTemplate] = useState<CardTemplate>('professional');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Animate on mount
  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  // Create preview card object
  const previewCard: MyCard = {
    id: 'preview',
    userId: 'preview',
    isDefault: true,
    name: name || 'Your Name',
    company: company || 'Company',
    position: position || 'Position',
    phone: phone || undefined,
    email: email || undefined,
    website: website || undefined,
    linkedIn: linkedIn || undefined,
    address: address || undefined,
    bio: bio || undefined,
    badge: selectedBadge,
    template: selectedTemplate,
    timesShared: 0,
    qrScans: 0,
    linkShares: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Required', 'Please enter your name');
      return;
    }
    if (!company.trim()) {
      Alert.alert('Required', 'Please enter your company');
      return;
    }
    if (!email && !phone && !website && !linkedIn) {
      Alert.alert('Contact Required', 'Please add at least one contact method');
      return;
    }

    setIsSubmitting(true);

    try {
      await createMyCard({
        userId: 'user-1',
        isDefault: true,
        name: name.trim(),
        company: company.trim(),
        position: position.trim(),
        phone: phone.trim() || undefined,
        email: email.trim() || undefined,
        website: website.trim() || undefined,
        linkedIn: linkedIn.trim() || undefined,
        address: address.trim() || undefined,
        bio: bio.trim() || undefined,
        badge: selectedBadge,
        template: selectedTemplate,
      });

      Alert.alert(
        'Card Created!',
        'Your digital business card is ready to share.',
        [{ text: 'Done', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create card. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const goToNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Create Your Card</Text>
          <Text style={styles.headerSubtitle}>Step {currentStep} of 3</Text>
        </View>
        <View style={styles.stepIndicator}>
          {[1, 2, 3].map((step) => (
            <View
              key={step}
              style={[
                styles.stepDot,
                step === currentStep && styles.stepDotActive,
                step < currentStep && styles.stepDotCompleted,
              ]}
            />
          ))}
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Live Preview Card */}
            <View style={styles.previewSection}>
              <Text style={styles.previewLabel}>Live Preview</Text>
              <BusinessCard card={previewCard} size="medium" />
            </View>

            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <View style={styles.formSection}>
                <Text style={styles.sectionTitle}>Basic Information</Text>
                <Text style={styles.sectionSubtitle}>
                  Let's start with your basic details
                </Text>

                <InputField
                  label="Full Name"
                  value={name}
                  onChangeText={setName}
                  placeholder="John Doe"
                  icon="person-outline"
                  required
                  autoCapitalize="words"
                />

                <InputField
                  label="Company"
                  value={company}
                  onChangeText={setCompany}
                  placeholder="Acme Inc."
                  icon="business-outline"
                  required
                  autoCapitalize="words"
                />

                <InputField
                  label="Position"
                  value={position}
                  onChangeText={setPosition}
                  placeholder="Product Manager"
                  icon="briefcase-outline"
                  autoCapitalize="words"
                />
              </View>
            )}

            {/* Step 2: Contact Info */}
            {currentStep === 2 && (
              <View style={styles.formSection}>
                <Text style={styles.sectionTitle}>Contact Details</Text>
                <Text style={styles.sectionSubtitle}>
                  How can people reach you?
                </Text>

                <InputField
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="john@acme.com"
                  icon="mail-outline"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <InputField
                  label="Phone"
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="+1 (555) 123-4567"
                  icon="call-outline"
                  keyboardType="phone-pad"
                />

                <InputField
                  label="Website"
                  value={website}
                  onChangeText={setWebsite}
                  placeholder="https://acme.com"
                  icon="globe-outline"
                  keyboardType="url"
                  autoCapitalize="none"
                />

                <InputField
                  label="LinkedIn"
                  value={linkedIn}
                  onChangeText={setLinkedIn}
                  placeholder="linkedin.com/in/johndoe"
                  icon="logo-linkedin"
                  keyboardType="url"
                  autoCapitalize="none"
                />

                <InputField
                  label="Address"
                  value={address}
                  onChangeText={setAddress}
                  placeholder="San Francisco, CA"
                  icon="location-outline"
                  multiline
                />
              </View>
            )}

            {/* Step 3: Customize */}
            {currentStep === 3 && (
              <View style={styles.formSection}>
                <Text style={styles.sectionTitle}>Customize Your Card</Text>
                <Text style={styles.sectionSubtitle}>
                  Make it uniquely yours
                </Text>

                {/* Badge Selection */}
                <View style={styles.optionSection}>
                  <Text style={styles.optionLabel}>Card Type</Text>
                  <View style={styles.badgeOptions}>
                    {BADGE_OPTIONS.map((badge) => (
                      <TouchableOpacity
                        key={badge.type}
                        style={[
                          styles.badgeOption,
                          selectedBadge === badge.type && {
                            backgroundColor: badge.color + '20',
                            borderColor: badge.color,
                          },
                        ]}
                        onPress={() => setSelectedBadge(badge.type)}
                      >
                        <Ionicons
                          name={badge.icon}
                          size={20}
                          color={selectedBadge === badge.type ? badge.color : '#9CA3AF'}
                        />
                        <Text
                          style={[
                            styles.badgeOptionText,
                            selectedBadge === badge.type && { color: badge.color },
                          ]}
                        >
                          {badge.type}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Template Selection */}
                <View style={styles.optionSection}>
                  <Text style={styles.optionLabel}>Card Design</Text>
                  <View style={styles.templateOptions}>
                    {TEMPLATE_OPTIONS.map((template) => (
                      <TouchableOpacity
                        key={template.type}
                        style={[
                          styles.templateOption,
                          selectedTemplate === template.type && styles.templateOptionSelected,
                        ]}
                        onPress={() => setSelectedTemplate(template.type)}
                      >
                        <LinearGradient
                          colors={template.colors}
                          style={styles.templatePreview}
                        >
                          {selectedTemplate === template.type && (
                            <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                          )}
                        </LinearGradient>
                        <Text style={styles.templateName}>{template.name}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Bio */}
                <View style={styles.optionSection}>
                  <Text style={styles.optionLabel}>Bio (Optional)</Text>
                  <TextInput
                    style={styles.bioInput}
                    value={bio}
                    onChangeText={setBio}
                    placeholder="A brief description about yourself..."
                    placeholderTextColor="#9CA3AF"
                    multiline
                    maxLength={150}
                  />
                  <Text style={styles.charCount}>{bio.length}/150</Text>
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          {currentStep > 1 && (
            <TouchableOpacity
              style={styles.prevButton}
              onPress={goToPrevStep}
            >
              <Ionicons name="arrow-back" size={20} color={colors.primary[600]} />
              <Text style={styles.prevButtonText}>Back</Text>
            </TouchableOpacity>
          )}

          {currentStep < 3 ? (
            <TouchableOpacity
              style={[styles.nextButton, currentStep === 1 && styles.nextButtonFull]}
              onPress={goToNextStep}
            >
              <Text style={styles.nextButtonText}>Continue</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.createButton, isSubmitting && styles.createButtonDisabled]}
              onPress={handleSave}
              disabled={isSubmitting}
            >
              <LinearGradient
                colors={['#667EEA', '#764BA2']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.createButtonGradient}
              >
                <Ionicons name="sparkles" size={20} color="#FFFFFF" />
                <Text style={styles.createButtonText}>
                  {isSubmitting ? 'Creating...' : 'Create Card'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 16,
    padding: 8,
    zIndex: 10,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    gap: 8,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  stepDotActive: {
    width: 24,
    backgroundColor: '#FFFFFF',
  },
  stepDotCompleted: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  previewSection: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  previewLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
  },
  formSection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  inputWrapper: {
    marginBottom: 20,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  required: {
    color: '#EF4444',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1F2937',
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  optionSection: {
    marginBottom: 28,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  badgeOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  badgeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  badgeOptionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  templateOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  templateOption: {
    flex: 1,
    alignItems: 'center',
  },
  templateOptionSelected: {
    transform: [{ scale: 1.02 }],
  },
  templatePreview: {
    width: '100%',
    height: 70,
    borderRadius: 12,
    marginBottom: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  templateName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  bioInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1F2937',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'right',
    marginTop: 8,
  },
  bottomNav: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 34,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 12,
  },
  prevButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary[600],
    gap: 8,
  },
  prevButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary[600],
  },
  nextButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: colors.primary[600],
    gap: 8,
  },
  nextButtonFull: {
    flex: 1,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  createButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  createButtonDisabled: {
    opacity: 0.6,
  },
  createButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default CreateMyCardScreen;
