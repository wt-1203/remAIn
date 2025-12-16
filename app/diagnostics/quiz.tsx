import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { DiagnosticType, useDiagnosticsStore } from '../../stores/diagnosticsStore';

export default function QuizPage() {
    const router = useRouter();
    const { type } = useLocalSearchParams<{ type: DiagnosticType }>();
    const currentType = type || 'personality';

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
        Alert.alert('完了', 'データ投入が完了しました！');
    };

    const isLoadableType = ['personality', 'love', 'work'].includes(currentType);

    if (isLoadableType && questions.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>質問データを読み込み中...</Text>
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

    const currentQuestion = questions[currentIndex] || { text: '質問が見つかりません', id: '0' };
    const progress = `${currentIndex + 1} / ${questions.length}`;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>性格診断 ({progress})</Text>

            <View style={styles.card}>
                <Text style={styles.question}>
                    Q{currentIndex + 1}. {currentQuestion.text}
                </Text>
            </View>

            <View style={styles.options}>
                <Button title="とても当てはまる" onPress={() => handleAnswer(5)} variant="outline" style={styles.optionButton} />
                <Button title="やや当てはまる" onPress={() => handleAnswer(4)} variant="outline" style={styles.optionButton} />
                <Button title="どちらともいえない" onPress={() => handleAnswer(3)} variant="outline" style={styles.optionButton} />
                <Button title="あまり当てはまらない" onPress={() => handleAnswer(2)} variant="outline" style={styles.optionButton} />
                <Button title="全く当てはまらない" onPress={() => handleAnswer(1)} variant="outline" style={styles.optionButton} />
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
