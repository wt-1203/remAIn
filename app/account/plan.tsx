import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';

export default function PlanPage() {
    return (
        <View style={styles.container}>
            <Text style={styles.header}>プラン設定</Text>

            <View style={[styles.card, styles.activeCard]}>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>利用中</Text>
                </View>
                <Text style={styles.planName}>フリープラン</Text>
                <Text style={styles.price}>¥0 / 月</Text>
                <Text style={styles.desc}>基本的な会話機能が利用できます。</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.planName}>プレミアムプラン</Text>
                <Text style={styles.price}>¥980 / 月</Text>
                <Text style={styles.desc}>無制限の会話と、より深い分析レポート。</Text>
                <Button title="アップグレードする" onPress={() => { }} style={{ marginTop: 16 }} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
        padding: Layout.spacing.l,
    },
    header: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 24,
        color: Colors.light.text,
        marginBottom: Layout.spacing.xl,
    },
    card: {
        backgroundColor: Colors.light.surface,
        padding: Layout.spacing.l,
        borderRadius: Layout.radius.m,
        marginBottom: Layout.spacing.l,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    activeCard: {
        borderColor: Colors.light.primary,
        backgroundColor: '#F0F9F8',
    },
    planName: {
        fontFamily: 'NotoSansJP_700Bold',
        color: Colors.light.text,
        fontSize: 20,
        marginBottom: 8,
    },
    price: {
        fontFamily: 'NotoSansJP_700Bold',
        color: Colors.light.primary,
        fontSize: 24,
        marginBottom: 8,
    },
    desc: {
        fontFamily: 'NotoSansJP_400Regular',
        color: Colors.light.muted,
        fontSize: 14,
        lineHeight: 20,
    },
    badge: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: Colors.light.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontFamily: 'NotoSansJP_700Bold',
    },
});
