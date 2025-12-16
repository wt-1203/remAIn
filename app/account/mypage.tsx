import { StyleSheet, Text, View } from 'react-native';
import { Colors, Layout } from '../../constants/Colors';

export default function MyPage() {
    return (
        <View style={styles.container}>
            <Text style={styles.header}>マイページ</Text>
            <View style={styles.card}>
                <Text style={styles.label}>ニックネーム</Text>
                <Text style={styles.value}>ゲスト</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>利用開始日</Text>
                <Text style={styles.value}>2025/12/17</Text>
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
        padding: Layout.spacing.m,
        borderRadius: Layout.radius.m,
        marginBottom: Layout.spacing.m,
    },
    label: {
        fontFamily: 'NotoSansJP_400Regular',
        color: Colors.light.muted,
        fontSize: 12,
    },
    value: {
        fontFamily: 'NotoSansJP_700Bold',
        color: Colors.light.text,
        fontSize: 16,
        marginTop: 4,
    },
});
