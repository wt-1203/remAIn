import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';

export default function OnboardingPage() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>remAInの3つの約束</Text>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>1. 否定しません</Text>
                    <Text style={styles.cardText}>あなたの感情や考えを、{'\n'}そのまま受け止めます。</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>2. 評価しません</Text>
                    <Text style={styles.cardText}>良い・悪いの判断をせず、{'\n'}ただ横にいます。</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>3. 説教しません</Text>
                    <Text style={styles.cardText}>アドバイスよりも、{'\n'}共感を大切にします。</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <Button title="次へ" onPress={() => router.push('/core/profile')} />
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
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 24,
        color: Colors.light.primary,
        marginBottom: Layout.spacing.xl,
        textAlign: 'center',
    },
    card: {
        backgroundColor: Colors.light.surface,
        borderRadius: Layout.radius.m,
        padding: Layout.spacing.m,
        marginBottom: Layout.spacing.m,
        // Shadow
        shadowColor: Colors.light.muted,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    cardTitle: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 18,
        color: Colors.light.text,
        marginBottom: Layout.spacing.s,
    },
    cardText: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 14,
        color: Colors.light.muted,
        lineHeight: 20,
    },
    footer: {
        paddingBottom: Layout.spacing.xl,
    },
});
