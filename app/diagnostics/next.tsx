import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useDiagnosticsStore } from '../../stores/diagnosticsStore';

export default function NextDiagnosticPage() {
    const router = useRouter();
    const { t } = useTranslation();
    const { loveResult, workResult } = useDiagnosticsStore();

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{t('next.title')}</Text>
            <Text style={styles.description}>
                {t('next.description')}
            </Text>

            <View style={styles.actions}>
                {!loveResult && (
                    <Button
                        title={t('next.diagnoseLove')}
                        variant="secondary"
                        onPress={() => router.push({ pathname: '/diagnostics/quiz', params: { type: 'love' } })}
                        style={{ marginBottom: 16 }}
                    />
                )}

                {!workResult && (
                    <Button
                        title={t('next.diagnoseWork')}
                        variant="secondary"
                        onPress={() => router.push({ pathname: '/diagnostics/quiz', params: { type: 'work' } })}
                        style={{ marginBottom: 16 }}
                    />
                )}

                <Button
                    title={t('next.viewResult')}
                    variant="primary"
                    onPress={() => router.replace('/diagnostics/result')}
                />
            </View>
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
        marginBottom: Layout.spacing.s,
    },
    description: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 16,
        color: Colors.light.muted,
        textAlign: 'center',
        marginBottom: Layout.spacing.xxl,
    },
    actions: {
        width: '100%',
    },
});
