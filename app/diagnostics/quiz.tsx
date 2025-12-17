import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { DiagnosticType, useDiagnosticsStore } from '../../stores/diagnosticsStore';

export default function QuizPage() {
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const { type } = useLocalSearchParams<{ type: DiagnosticType }>();
    const currentType = type || 'personality';
    const lang = i18n.language.startsWith('ja') ? 'ja' : 'en';

    // Helper to handle both old string data and new LocalizedText
    const getLocalizedText = (text: any) => {
        if (!text) return '';
        if (typeof text === 'string') return text;
        return text[lang] || text['en'] || '';
    };

    const { questions, fetchQuestions, seedQuestions, saveResults } = useDiagnosticsStore();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [answers, setAnswers] = useState<{ [key: string]: number }>({});

    useEffect(() => {
        if (['personality', 'love', 'work'].includes(currentType)) {
            fetchQuestions(currentType);
        }
    }, [currentType]);

    const handleAnswer = async (value: number) => {
        // Safe check for index
        if (!questions[currentIndex]) return;

        const currentQ = questions[currentIndex];
        const newAnswers = { ...answers, [currentQ.id]: value };
        setAnswers(newAnswers);

        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            // Finish
            setIsLoading(true);
            await saveResults(currentType, newAnswers);
            setIsLoading(false);

            if (currentType === 'personality' || currentType === 'love') {
                router.replace('/diagnostics/next');
            } else {
                router.replace('/diagnostics/result');
            }
        }
    };

    const handleSeed = async () => {
        setIsLoading(true);
        await seedQuestions(currentType);
        await fetchQuestions(currentType);
        setIsLoading(false);
        Alert.alert(t('quiz.seed.title'), t('quiz.seed.message'));
    };

    const isLoadableType = ['personality', 'love', 'work'].includes(currentType);

    if (isLoadableType && questions.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>{t('quiz.loading')}</Text>
                {/* Dev Only: Seed Button */}
                <Button
                    title={`データ投入 (${currentType})`}
                    onPress={handleSeed}
                    variant="outline"
                    disabled={isLoading}
                    style={{ marginTop: 20 }}
                />
            </View>
        );
    }

    const currentQuestion = questions[currentIndex] || { text: t('quiz.notFound'), id: '0' };
    const progress = `${currentIndex + 1} / ${questions.length}`;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>{t('quiz.title')} ({progress})</Text>

            <View style={styles.card}>
                <Text style={styles.question}>
                    Q{currentIndex + 1}. {getLocalizedText(currentQuestion.text)}
                </Text>
            </View>

            <View style={styles.options}>
                <Button title={t('quiz.options.5')} onPress={() => handleAnswer(5)} variant="outline" style={styles.optionButton} />
                <Button title={t('quiz.options.4')} onPress={() => handleAnswer(4)} variant="outline" style={styles.optionButton} />
                <Button title={t('quiz.options.3')} onPress={() => handleAnswer(3)} variant="outline" style={styles.optionButton} />
                <Button title={t('quiz.options.2')} onPress={() => handleAnswer(2)} variant="outline" style={styles.optionButton} />
                <Button title={t('quiz.options.1')} onPress={() => handleAnswer(1)} variant="outline" style={styles.optionButton} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: Colors.light.background,
        padding: Layout.spacing.l,
        justifyContent: 'center',
    },
    header: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 20,
        color: Colors.light.text,
        textAlign: 'center',
        marginBottom: Layout.spacing.xl,
        marginTop: Layout.spacing.xl,
    },
    card: {
        backgroundColor: Colors.light.surface,
        padding: Layout.spacing.xl,
        borderRadius: Layout.radius.l,
        marginBottom: Layout.spacing.xl,
        minHeight: 160,
        justifyContent: 'center',
        alignItems: 'center',
    },
    question: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 18,
        color: Colors.light.text,
        textAlign: 'center',
        lineHeight: 28,
    },
    options: {
        gap: 12,
        paddingBottom: Layout.spacing.xl,
    },
    optionButton: {
        marginBottom: 0,
    },
    text: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 16,
        color: Colors.light.text,
        textAlign: 'center',
    }
});
