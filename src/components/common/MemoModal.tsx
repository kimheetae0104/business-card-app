import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants';

interface MemoModalProps {
    visible: boolean;
    initialValue: string;
    title?: string;
    onClose: () => void;
    onSave: (value: string) => void;
}

const MemoModal: React.FC<MemoModalProps> = ({
    visible,
    initialValue,
    title = '메모 수정',
    onClose,
    onSave,
}) => {
    const [text, setText] = useState(initialValue);

    useEffect(() => {
        if (visible) {
            setText(initialValue);
        }
    }, [visible, initialValue]);

    return (
        <Modal
            visible={visible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.modalOverlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ width: '100%', alignItems: 'center' }}
                >
                    <TouchableOpacity activeOpacity={1} style={styles.modalContent}>
                        <View style={styles.header}>
                            <Text style={styles.title}>{title}</Text>
                            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                <Ionicons name="close" size={24} color={colors.text.primary} />
                            </TouchableOpacity>
                        </View>

                        <TextInput
                            style={styles.input}
                            placeholder="간단한 메모를 입력하세요..."
                            multiline
                            value={text}
                            onChangeText={setText}
                            placeholderTextColor={colors.text.disabled}
                            autoFocus
                        />

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={() => onSave(text)}
                        >
                            <Text style={styles.saveButtonText}>저장하기</Text>
                        </TouchableOpacity>
                    </TouchableOpacity>
                </KeyboardAvoidingView>
            </TouchableOpacity>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContent: {
        width: '100%',
        backgroundColor: colors.background.paper,
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    closeButton: {
        padding: 4,
    },
    input: {
        backgroundColor: colors.background.default,
        borderRadius: 16,
        padding: 16,
        fontSize: 15,
        color: colors.text.primary,
        minHeight: 120,
        textAlignVertical: 'top',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.border.main,
    },
    saveButton: {
        backgroundColor: colors.primary[500],
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default MemoModal;
