import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors, Layout } from '../../constants/Colors';

type ChatCategory = 'talk' | 'love' | 'work';

export default function ChatPage() {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const [category, setCategory] = useState<ChatCategory>('talk');
    const [inputText, setInputText] = useState('');
    const [messages, setMessages] = useState<{ id: string; text: string; sender: 'user' | 'ai' }[]>([
        { id: '1', text: t('chat.initialMessage'), sender: 'ai' },
    ]);

    const toggleDrawer = () => {
        navigation.dispatch(DrawerActions.toggleDrawer());
    };

    const sendMessage = () => {
        if (!inputText.trim()) return;

        const newMsg = { id: Date.now().toString(), text: inputText, sender: 'user' as const };
        setMessages(prev => [...prev, newMsg]);
        setInputText('');

        // Mock AI Reply
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                text: t('chat.mockReply'),
                sender: 'ai'
            }]);
        }, 1000);
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={toggleDrawer}>
                    <Ionicons name="menu" size={28} color={Colors.light.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{t('appName')}</Text>
                <View style={{ width: 28 }} />
            </View>

            {/* Category Tabs */}
            <View style={styles.tabs}>
                {(['talk', 'love', 'work'] as ChatCategory[]).map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        style={[styles.tab, category === cat && styles.activeTab]}
                        onPress={() => setCategory(cat)}
                    >
                        <Text style={[styles.tabText, category === cat && styles.activeTabText]}>
                            {t(`chat.categories.${cat}`)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Chat Area */}
            <ScrollView style={styles.chatContainer} contentContainerStyle={{ padding: Layout.spacing.m }}>
                {messages.map((msg) => (
                    <View key={msg.id} style={[
                        styles.messageBubble,
                        msg.sender === 'user' ? styles.userBubble : styles.aiBubble
                    ]}>
                        <Text style={[
                            styles.messageText,
                            msg.sender === 'user' ? styles.userText : styles.aiText
                        ]}>{msg.text}</Text>
                    </View>
                ))}
            </ScrollView>

            {/* Input Area */}
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={100}>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder={t('chat.inputPlaceholder')}
                        placeholderTextColor={Colors.light.muted}
                    />
                    <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                        <Ionicons name="send" size={20} color="#fff" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
    },
    header: {
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Layout.spacing.m,
        backgroundColor: Colors.light.surface,
        marginTop: 40, // Status bar safe area approx
    },
    headerTitle: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 20,
        color: Colors.light.primary,
    },
    tabs: {
        flexDirection: 'row',
        padding: Layout.spacing.s,
        backgroundColor: Colors.light.surface,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    tab: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: Layout.radius.s,
    },
    activeTab: {
        backgroundColor: Colors.light.primary,
    },
    tabText: {
        fontFamily: 'NotoSansJP_400Regular',
        color: Colors.light.muted,
    },
    activeTabText: {
        color: '#fff',
        fontFamily: 'NotoSansJP_700Bold',
    },
    chatContainer: {
        flex: 1,
    },
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
    },
    aiBubble: {
        alignSelf: 'flex-start',
        backgroundColor: '#fff',
        borderTopLeftRadius: 4,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: Colors.light.secondary, // Warm sand color for user
        borderTopRightRadius: 4,
    },
    messageText: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 16,
        lineHeight: 22,
    },
    aiText: {
        color: Colors.light.text,
    },
    userText: {
        color: Colors.light.text,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: Layout.spacing.m,
        backgroundColor: Colors.light.surface,
        alignItems: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: Colors.light.background,
        height: 44,
        borderRadius: 22,
        paddingHorizontal: 16,
        marginRight: 10,
        fontFamily: 'NotoSansJP_400Regular',
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.light.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
