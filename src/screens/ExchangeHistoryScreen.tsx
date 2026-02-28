import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackScreenProps } from '@/navigation/types';
import { getAllExchanges } from '@/services/exchangeService';
import { ExchangeHistory } from '@/types';
import { colors } from '@/constants';

const ExchangeHistoryScreen: React.FC<RootStackScreenProps<'ExchangeHistory'>> = ({ navigation }) => {
    const [exchanges, setExchanges] = useState<ExchangeHistory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadExchanges();
    }, []);

    const loadExchanges = async () => {
        try {
            setLoading(true);
            const data = await getAllExchanges();
            // Combine with date objects parsing if needed, assumed done in service
            setExchanges(data.sort((a, b) => new Date(b.exchangedAt).getTime() - new Date(a.exchangedAt).getTime()));
        } catch (error) {
            console.error('Failed to load exchanges:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }: { item: ExchangeHistory }) => {
        let methodLabel = '기타';
        let methodIcon = 'swap-horizontal';

        if (item.method === 'qr_scan') {
            methodLabel = 'QR 코드';
            methodIcon = 'qr-code';
        } else if (item.method.includes('link')) {
            methodLabel = '링크 공유';
            methodIcon = 'link';
        } else if (item.method === 'nfc') {
            methodLabel = '마주대기';
            methodIcon = 'phone-portrait';
        }

        return (
            <View style={styles.historyItem}>
                <View style={styles.historyIconContainer}>
                    <Ionicons name={methodIcon as any} size={20} color={colors.text.secondary} />
                </View>
                <View style={styles.historyContent}>
                    <View style={styles.historyTopRow}>
                        <Text style={styles.recipientName}>{item.recipientName || '알 수 없는 상대'}</Text>
                        <Text style={styles.dateText}>{new Date(item.exchangedAt).toLocaleDateString()}</Text>
                    </View>
                    <View style={styles.historyBottomRow}>
                        <Text style={styles.methodText}>{methodLabel}</Text>
                        {item.location?.placeName && (
                            <Text style={styles.locationText}> • {item.location.placeName}</Text>
                        )}
                    </View>
                    {item.tags && item.tags.length > 0 && (
                        <View style={styles.tagsRow}>
                            {item.tags.map((tag, i) => (
                                <View key={i} style={styles.tag}>
                                    <Text style={styles.tagText}>#{tag}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={28} color={colors.text.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>교환 내역</Text>
                <View style={{ width: 40 }} />
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.primary[500]} />
                </View>
            ) : exchanges.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="swap-horizontal" size={80} color={colors.text.disabled} />
                    <Text style={styles.emptyTitle}>교환 내역이 없습니다</Text>
                    <Text style={styles.emptySubtitle}>명함을 교환하고 인연을 기록해보세요</Text>
                </View>
            ) : (
                <FlatList
                    data={exchanges}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f4f6',
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 40,
    },
    historyItem: {
        flexDirection: 'row',
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f4f6',
    },
    historyIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#f2f4f6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    historyContent: {
        flex: 1,
    },
    historyTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    recipientName: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
    },
    dateText: {
        fontSize: 13,
        color: colors.text.disabled,
        fontWeight: '500',
    },
    historyBottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    methodText: {
        fontSize: 14,
        color: colors.text.secondary,
        fontWeight: '500',
    },
    locationText: {
        fontSize: 14,
        color: colors.text.disabled,
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 8,
        gap: 6,
    },
    tag: {
        backgroundColor: colors.primary[100],
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    tagText: {
        fontSize: 12,
        color: colors.primary[600],
        fontWeight: '600',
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
    },
});

export default ExchangeHistoryScreen;
