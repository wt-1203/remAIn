import { useRouter } from 'expo-router';
import { StyleSheet, Switch, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';

export default function SettingsPage() {
    const { logout } = useAuthStore();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.header}>設定</Text>

            <View style={styles.section}>
                <View style={styles.row}>
                    <Text style={styles.label}>プッシュ通知</Text>
                    <Switch value={true} trackColor={{ true: Colors.light.primary }} />
                </View>
                <View style={styles.divider} />
                <View style={styles.row}>
                    <Text style={styles.label}>ダークモード</Text>
                    <Switch value={false} trackColor={{ true: Colors.light.primary }} />
                </View>
            </View>

            <Button title="ログアウト" variant="outline" onPress={() => {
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
