import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';

export default function AuthPage() {
    const router = useRouter();
    const { login } = useAuthStore();

    const handleLogin = () => {
        login(); // Set isAuthenticated = true
        router.replace('/core/onboarding'); // Go to Onboarding
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>アカウント連携</Text>
            <Text style={styles.description}>
                安心してご利用いただくために、{'\n'}アカウントを作成します。
            </Text>

            <View style={styles.spacer} />

            <Button
                title="Googleで続ける (Mock)"
                variant="outline"
                onPress={handleLogin}
            />
            <Button
                title="Appleで続ける (Mock)"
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
