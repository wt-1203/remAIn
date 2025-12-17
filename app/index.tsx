import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { useAuthStore } from '../stores/authStore';

export default function SplashPage() {
    const router = useRouter();
    const { t } = useTranslation();
    const { isAuthenticated, hasProfile } = useAuthStore();

    useEffect(() => {
        // Mock initializing delay
        const timer = setTimeout(() => {
            if (!isAuthenticated) {
                // Not logged in -> Go to Welcome
                router.replace('/core/welcome');
            } else if (!hasProfile) {
                // Logged in but no profile -> Go to Profile
                router.replace('/core/profile');
            } else {
                // All good -> Go to Chat
                router.replace('/main/chat');
            }
        }, 1500);

        return () => clearTimeout(timer);
    }, [isAuthenticated, hasProfile]);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.light.background, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color={Colors.light.primary} />
            <Text style={{ marginTop: 20, color: Colors.light.text, fontSize: 24, fontFamily: 'NotoSansJP_700Bold' }}>{t('appName')}</Text>
            <Text style={{ marginTop: 10, color: Colors.light.muted, fontSize: 14, fontFamily: 'NotoSansJP_400Regular' }}>{t('tagline')}</Text>
        </View>
    );
}
