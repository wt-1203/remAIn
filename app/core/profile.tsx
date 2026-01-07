import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';
import { useDiagnosticsStore } from '../../stores/diagnosticsStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const GENDERS = ['male', 'female', 'other'];

export default function ProfilePage() {
    const router = useRouter();
    const { t } = useTranslation();
    const { completeProfile } = useAuthStore();
    const { seedQuestions, fetchQuestions } = useDiagnosticsStore();

    const [nickname, setNickname] = useState('');
    const [gender, setGender] = useState('');
    const [birthYear, setBirthYear] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isValid = nickname.trim().length > 0 && gender.length > 0 && birthYear.length === 4;

    const handleComplete = async () => {
        if (!isValid || isSubmitting) return;

        setIsSubmitting(true);
        try {
            await completeProfile(nickname, gender, birthYear);

            // Seed diagnostic questions in the background
            await Promise.all([
                seedQuestions('personality'),
                seedQuestions('love'),
                seedQuestions('work')
            ]);

            // Prime the cache for the quiz so it shows immediately
            await fetchQuestions('personality');

            router.replace('/diagnostics/quiz');
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>{t('profile.title')}</Text>
            <Text style={styles.description}>
                {t('profile.description')}
            </Text>

            <View style={styles.formGroup}>
                <Text style={styles.label}>{t('profile.nickname')}</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('profile.nicknamePlaceholder')}
                    placeholderTextColor={Colors.light.muted}
                    value={nickname}
                    onChangeText={setNickname}
                />
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>{t('profile.gender')}</Text>
                <View style={styles.genderContainer}>
                    {GENDERS.map((g) => (
                        <TouchableOpacity
                            key={g}
                            style={[
                                styles.genderButton,
                                gender === g && styles.genderButtonActive
                            ]}
                            onPress={() => setGender(g)}
                        >
                            <Text style={[
                                styles.genderText,
                                gender === g && styles.genderTextActive
                            ]}>{t(`profile.genders.${g}`)}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>{t('profile.birthYear')}</Text>
                <TextInput
                    style={styles.input}
                    placeholder={t('profile.birthYearPlaceholder')}
                    placeholderTextColor={Colors.light.muted}
                    value={birthYear}
                    onChangeText={(text) => setBirthYear(text.replace(/[^0-9]/g, '').slice(0, 4))}
                    keyboardType="number-pad"
                />
            </View>

            <View style={styles.spacer} />

            <Button
                title={isSubmitting ? t('profile.saving') : t('profile.saveAndContinue')}
                onPress={handleComplete}
                variant={isValid ? 'primary' : 'outline'}
                style={{ opacity: isValid ? 1 : 0.5 }}
                disabled={!isValid || isSubmitting}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: Colors.light.background,
        padding: Layout.spacing.l,
        paddingTop: SCREEN_WIDTH * 0.3, // Match Onboarding spacing
    },
    header: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 28, // Matches Onboarding slideTitle
        color: Colors.light.primary,
        textAlign: 'center',
        marginBottom: Layout.spacing.m,
        lineHeight: 40,
    },
    description: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 16, // Matches Onboarding slideText
        color: Colors.light.text, // Changed from muted to text for better readability
        textAlign: 'center',
        marginBottom: Layout.spacing.xxl,
        lineHeight: 24,
    },
    formGroup: {
        marginBottom: Layout.spacing.l,
    },
    label: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 14,
        color: Colors.light.text,
        marginBottom: Layout.spacing.s,
    },
    input: {
        backgroundColor: Colors.light.surface,
        height: 56,
        borderRadius: Layout.radius.m,
        paddingHorizontal: Layout.spacing.m,
        fontSize: 16,
        fontFamily: 'NotoSansJP_400Regular',
        color: Colors.light.text,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    genderContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    genderButton: {
        flex: 1,
        height: 48,
        borderRadius: Layout.radius.m,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.light.surface,
    },
    genderButtonActive: {
        borderColor: Colors.light.primary,
        backgroundColor: Colors.light.primary + '10', // 10% opacity
    },
    genderText: {
        fontSize: 14,
        fontFamily: 'NotoSansJP_400Regular',
        color: Colors.light.text,
    },
    genderTextActive: {
        color: Colors.light.primary,
        fontFamily: 'NotoSansJP_700Bold',
    },
    spacer: {
        height: 24,
    },
});
