import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useDiagnosticsStore } from '../../stores/diagnosticsStore';

export default function ResultPage() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { personalityResult, loveResult, workResult } = useDiagnosticsStore();

    const lang = i18n.language.startsWith('ja') ? 'ja' : 'en';

    const getLocalizedText = (text: any) => {
        if (!text) return '';
        if (typeof text === 'string') return text;
        return text[lang] || text['en'] || '';
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.header}>{t('result.title')}</Text>

                <View style={styles.resultCard}>
                    <Text style={styles.resultLabel}>{t('result.type.personality')}</Text>
                    {personalityResult ? (
                        <>
                            <Text style={styles.resultValue}>{getLocalizedText(personalityResult.name)}</Text>
                            <Text style={styles.resultAlias}>{getLocalizedText(personalityResult.alias)}</Text>
                            <Text style={styles.resultDesc}>{getLocalizedText(personalityResult.description)}</Text>
                        </>
                    ) : (
                        <Text style={styles.resultValue}>{t('result.untested')}</Text>
                    )}
                </View>

                {loveResult && (
                    <View style={styles.resultCard}>
                        <Text style={styles.resultLabel}>{t('result.type.love')}</Text>
                        {/* loveResult comes as Object or String depending on setup. Assuming Type object now. */}
                        {typeof loveResult === 'object' && loveResult !== null ? (
                            <>
                                <Text style={styles.resultValue}>{getLocalizedText(loveResult.name)}</Text>
                                <Text style={styles.resultAlias}>{getLocalizedText(loveResult.alias)}</Text>
                                <Text style={styles.resultDesc}>{getLocalizedText(loveResult.description)}</Text>
                            </>
                        ) : (
                            <Text style={styles.resultValue}>{String(loveResult)}</Text>
                        )}
                    </View>
                )}

                {workResult && (
                    <View style={styles.resultCard}>
                        <Text style={styles.resultLabel}>{t('result.type.work')}</Text>
                        {typeof workResult === 'object' && workResult !== null ? (
                            <>
                                <Text style={styles.resultValue}>{getLocalizedText(workResult.name)}</Text>
                                <Text style={styles.resultAlias}>{getLocalizedText(workResult.alias)}</Text>
                                <Text style={styles.resultDesc}>{getLocalizedText(workResult.description)}</Text>
                            </>
                        ) : (
                            <Text style={styles.resultValue}>{String(workResult)}</Text>
                        )}
                    </View>
                )}

                <Text style={styles.note}>
                    {t('result.note')}
                </Text>

                <View style={styles.footer}>
                    <Button
                        title={t('result.talkToAi')}
                        onPress={() => router.replace('/main/chat')}
                    />
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
    },
    content: {
        padding: Layout.spacing.l,
        paddingTop: 60,
    },
    header: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 24,
        color: Colors.light.text,
        marginBottom: Layout.spacing.xl,
        textAlign: 'center',
    },
    resultCard: {
        backgroundColor: Colors.light.surface,
        padding: Layout.spacing.m,
        borderRadius: Layout.radius.m,
        marginBottom: Layout.spacing.m,
        borderLeftWidth: 4,
        borderLeftColor: Colors.light.primary,
    },
    resultLabel: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 14,
        color: Colors.light.muted,
        marginBottom: 4,
    },
    resultValue: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 18,
        color: Colors.light.text,
    },
    note: {
        textAlign: 'center',
        color: Colors.light.muted,
        marginVertical: Layout.spacing.xl,
        lineHeight: 20,
    },
    footer: {
        marginTop: Layout.spacing.m,
        marginBottom: 50,
    },
    resultAlias: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 16,
        color: Colors.light.primary,
        marginBottom: 4,
        marginTop: 4,
    },
    resultDesc: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 14,
        color: Colors.light.text,
        lineHeight: 20,
    },
});
