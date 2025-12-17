import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';

export default function OnboardingPage() {
    const router = useRouter();
    const { t } = useTranslation();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>{t('onboarding.title')}</Text>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>{t('onboarding.promise1.title')}</Text>
                    <Text style={styles.cardText}>{t('onboarding.promise1.text')}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>{t('onboarding.promise2.title')}</Text>
                    <Text style={styles.cardText}>{t('onboarding.promise2.text')}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>{t('onboarding.promise3.title')}</Text>
                    <Text style={styles.cardText}>{t('onboarding.promise3.text')}</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <Button title={t('common.next')} onPress={() => router.push('/core/profile')} />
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
