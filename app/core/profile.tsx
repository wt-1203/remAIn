import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';
import { useAuthStore } from '../../stores/authStore';

const GENDERS = ['男性', '女性', 'その他/無回答'];

export default function ProfilePage() {
    const router = useRouter();
    const { completeProfile } = useAuthStore();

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
            router.replace('/diagnostics/quiz');
        } catch (error) {
            console.error(error);
            setIsSubmitting(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>プロフィール設定</Text>
            <Text style={styles.description}>
                よりあなたに寄り添うために、{'\n'}少しだけ教えてください。
            </Text>

            <View style={styles.formGroup}>
                <Text style={styles.label}>ニックネーム</Text>
                <TextInput
                    style={styles.input}
                    placeholder="例: れみ"
                    placeholderTextColor={Colors.light.muted}
                    value={nickname}
                    onChangeText={setNickname}
                />
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>性別</Text>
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
                            ]}>{g}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>生まれ年 (西暦)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="例: 1995"
                    placeholderTextColor={Colors.light.muted}
                    value={birthYear}
                    onChangeText={(text) => setBirthYear(text.replace(/[^0-9]/g, '').slice(0, 4))}
                    keyboardType="number-pad"
                />
            </View>

            <View style={styles.spacer} />

            <Button
                title={isSubmitting ? "保存中..." : "設定を保存して進む"}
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
        marginBottom: Layout.spacing.xl,
        lineHeight: 22,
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
