import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RootStackScreenProps } from '@/navigation/types';
import { getExchangeStats } from '@/services/exchangeService';
import { ExchangeStats } from '@/types';
import { colors } from '@/constants';

const ExchangeStatsScreen: React.FC<RootStackScreenProps<'ExchangeStats'>> = ({ navigation }) => {
    const [stats, setStats] = useState<ExchangeStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            setLoading(true);
            const data = await getExchangeStats();
            setStats(data);
        } catch (error) {
            console.error('Failed to load stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const StatBox = ({ label, value, icon, color }: { label: string; value: string | number; icon: string, color: string }) => (
        <View style={styles.statBox}>
            <View style={[styles.statIconContainer, { backgroundColor: color + '15' }]}>
                <Ionicons name={icon as any} size={20} color={color} />
            </View>
            <Text style={styles.statLabel}>{label}</Text>
            <Text style={[styles.statValue, { color }]}>{value}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={28} color={colors.text.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>교환 통계</Text>
                <View style={{ width: 40 }} />
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.primary[500]} />
                </View>
            ) : stats ? (
                <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

                    <View style={styles.summaryContainer}>
                        <Text style={styles.summaryLabel}>전체 교환 횟수</Text>
                        <Text style={styles.summaryValue}>{stats.totalExchanges}</Text>
                        <View style={styles.trendContainer}>
                            <Ionicons name="trending-up" size={16} color={colors.success.main} />
                            <Text style={styles.trendText}>지난달 대비 12% 증가</Text>
                        </View>
                    </View>

                    <View style={styles.gridContainer}>
                        <StatBox
                            label="이번 달"
                            value={stats.thisMonth}
                            icon="calendar-outline"
                            color={colors.primary[500]}
                        />
                        <StatBox
                            label="이번 주"
                            value={stats.thisWeek}
                            icon="time-outline"
                            color={colors.secondary[500]}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>교환 방식별</Text>
                        <View style={styles.methodList}>
                            <View style={styles.methodItem}>
                                <View style={styles.methodInfo}>
                                    <Ionicons name="qr-code-outline" size={22} color={colors.text.primary} />
                                    <Text style={styles.methodName}>QR 코드 스캔</Text>
                                </View>
                                <Text style={styles.methodCount}>{stats.qrScans}회</Text>
                            </View>
                            <View style={styles.methodItem}>
                                <View style={styles.methodInfo}>
                                    <Ionicons name="share-outline" size={22} color={colors.text.primary} />
                                    <Text style={styles.methodName}>링크 공유</Text>
                                </View>
                                <Text style={styles.methodCount}>{stats.linkShares}회</Text>
                            </View>
                            <View style={[styles.methodItem, { borderBottomWidth: 0 }]}>
                                <View style={styles.methodInfo}>
                                    <Ionicons name="phone-portrait-outline" size={22} color={colors.text.primary} />
                                    <Text style={styles.methodName}>NFC / 마주대기</Text>
                                </View>
                                <Text style={styles.methodCount}>{stats.nfcExchanges}회</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>성장 인사이트</Text>
                        <View style={styles.insightCard}>
                            <View style={styles.insightRow}>
                                <Text style={styles.insightLabel}>일평균 교환</Text>
                                <Text style={styles.insightValue}>{stats.averageExchangesPerDay.toFixed(1)}회</Text>
                            </View>
                            <View style={styles.insightRow}>
                                <Text style={styles.insightLabel}>가장 활발한 날</Text>
                                <Text style={styles.insightValue}>{stats.peakExchangeDay}</Text>
                            </View>
                            {stats.topLocation && (
                                <View style={[styles.insightRow, { borderBottomWidth: 0 }]}>
                                    <Text style={styles.insightLabel}>주요 교환 장소</Text>
                                    <Text style={styles.insightValue}>{stats.topLocation}</Text>
                                </View>
                            )}
                        </View>
                        <TouchableOpacity style={styles.reportButton}>
                            <Text style={styles.reportButtonText}>리포트 공유하기</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ height: 40 }} />
                </ScrollView>
            ) : (
                <View style={styles.center}>
                    <Text style={styles.errorText}>통계를 불러올 수 없습니다</Text>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f4f6', // Toss light gray background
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
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollView: {
        flex: 1,
    },
    summaryContainer: {
        backgroundColor: '#ffffff',
        padding: 24,
        alignItems: 'center',
        marginBottom: 12,
    },
    summaryLabel: {
        fontSize: 15,
        color: colors.text.secondary,
        fontWeight: '600',
        marginBottom: 8,
    },
    summaryValue: {
        fontSize: 48,
        fontWeight: '800',
        color: colors.text.primary,
    },
    trendContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        gap: 4,
        backgroundColor: colors.success.light,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    trendText: {
        fontSize: 13,
        color: colors.success.dark,
        fontWeight: '700',
    },
    gridContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        gap: 12,
        marginBottom: 24,
    },
    statBox: {
        flex: 1,
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    statIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statLabel: {
        fontSize: 14,
        color: colors.text.secondary,
        fontWeight: '600',
        marginBottom: 4,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 16,
    },
    methodList: {
        backgroundColor: '#ffffff',
        borderRadius: 24,
        paddingHorizontal: 20,
        overflow: 'hidden',
    },
    methodItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f4f6',
    },
    methodInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    methodName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    methodCount: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.primary[500],
    },
    insightCard: {
        backgroundColor: '#ffffff',
        borderRadius: 24,
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    insightRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f4f6',
    },
    insightLabel: {
        fontSize: 15,
        color: colors.text.secondary,
        fontWeight: '500',
    },
    insightValue: {
        fontSize: 15,
        color: colors.text.primary,
        fontWeight: '700',
    },
    reportButton: {
        backgroundColor: '#ffffff',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border.main,
    },
    reportButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
    },
    errorText: {
        color: colors.error.main,
        fontSize: 16,
    },
});

export default ExchangeStatsScreen;
