import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';

export default function AuthPage() {
    const router = useRouter();
    const { t } = useTranslation();
    const { login } = useAuthStore();

    const handleLogin = () => {
        login(); // Set isAuthenticated = true
        router.replace('/core/onboarding'); // Go to Onboarding
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{t('auth.title')}</Text>
            <Text style={styles.description}>
                {t('auth.description')}
            </Text>

            <View style={styles.spacer} />

            <Button
                title={t('auth.google')}
                variant="outline"
                onPress={handleLogin}
            />
            <Button
                title={t('auth.apple')}
                variant="outline"
                onPress={handleLogin}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
        padding: Layout.spacing.l,
        justifyContent: 'center',
    },
    header: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 24,
        color: Colors.light.text,
        textAlign: 'center',
        marginBottom: Layout.spacing.m,
    },
    description: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 14,
        color: Colors.light.muted,
        textAlign: 'center',
        lineHeight: 22,
    },
    spacer: {
        height: 48,
    },
});
