import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';
import { useDiagnosticsStore } from '../../stores/diagnosticsStore';

export default function SettingsPage() {
    const { logout } = useAuthStore();
    const { seedQuestions } = useDiagnosticsStore();
    const router = useRouter();
    const { t } = useTranslation();

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{t('account.settings.title')}</Text>

            <View style={styles.section}>
                <View style={styles.row}>
                    <Text style={styles.label}>{t('account.settings.notifications')}</Text>
                    <Switch value={true} trackColor={{ true: Colors.light.primary }} />
                </View>
                <View style={styles.divider} />
                <View style={styles.row}>
                    <Text style={styles.label}>{t('account.settings.darkMode')}</Text>
                    <Switch value={false} trackColor={{ true: Colors.light.primary }} />
                </View>
            </View>

            <Button
                title={t('quiz.seed.title') + " (Update Data)"}
                variant="secondary"
                onPress={async () => {
                    await seedQuestions('personality');
                    await seedQuestions('love');
                    await seedQuestions('work');
                    Alert.alert(t('quiz.seed.title'), t('quiz.seed.message'));
                }}
                style={{ marginTop: 24 }}
            />

            <Button title={t('drawer.logout')} variant="outline" onPress={() => {
                logout();
                router.replace('/');
            }} style={{ marginTop: 40, borderColor: Colors.light.error }} />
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
    section: {
        backgroundColor: Colors.light.surface,
        borderRadius: Layout.radius.m,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: Layout.spacing.m,
    },
    label: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 16,
        color: Colors.light.text,
    },
    divider: {
        height: 1,
        backgroundColor: '#f0f0f0',
        marginLeft: Layout.spacing.m,
    },
});
