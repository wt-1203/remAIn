import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';

export default function WelcomePage() {
    const router = useRouter();
    const { t } = useTranslation();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>{t('appName')}</Text>
                <Text style={styles.headline}>{t('welcome.title')}</Text>
                <Text style={styles.subtitle}>{t('welcome.subtitle')}</Text>

                {/* Abstract Art Placeholder */}
                <View style={styles.artPlaceholder}>
                    <View style={styles.circle1} />
                    <View style={styles.circle2} />
                </View>
            </View>

            <View style={styles.footer}>
                <Button title={t('welcome.start')} onPress={() => router.push('/core/auth')} />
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
        alignItems: 'center',
    },
    title: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 40,
        color: Colors.light.primary,
        marginBottom: Layout.spacing.m,
    },
    headline: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 24,
        color: Colors.light.text,
        textAlign: 'center',
        marginBottom: Layout.spacing.s,
    },
    subtitle: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 16,
        color: Colors.light.muted,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: Layout.spacing.xxl,
    },
    artPlaceholder: {
        width: 200,
        height: 200,
        position: 'relative',
        marginTop: Layout.spacing.xl,
    },
    circle1: {
        position: 'absolute',
        top: 0,
        left: 20,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.light.secondary,
        opacity: 0.6,
    },
    circle2: {
        position: 'absolute',
        bottom: 0,
        right: 20,
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: Colors.light.primary,
        opacity: 0.4,
    },
    footer: {
        paddingBottom: Layout.spacing.xl,
    },
});
