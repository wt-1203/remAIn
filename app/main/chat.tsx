import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Easing, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors, Layout } from '../../constants/Colors';
import { useAIChat } from '../../hooks/useAIChat';
import { DisplayMessage } from '../../services/openaiService';
import { useAuthStore } from '../../stores/authStore';
import { useChatStore } from '../../stores/chatStore';

type ChatCategory = 'talk' | 'love' | 'work';

// Typing indicator component
function TypingIndicator() {
    const [dot1] = useState(new Animated.Value(0));
    const [dot2] = useState(new Animated.Value(0));
    const [dot3] = useState(new Animated.Value(0));

    useEffect(() => {
        const animateDot = (dot: Animated.Value, delay: number) => {
            return Animated.loop(
                Animated.sequence([
                    Animated.delay(delay),
                    Animated.timing(dot, {
                        toValue: 1,
                        duration: 300,
                        easing: Easing.ease,
                        useNativeDriver: true,
                    }),
                    Animated.timing(dot, {
                        toValue: 0,
                        duration: 300,
                        easing: Easing.ease,
                        useNativeDriver: true,
                    }),
                ])
            );
        };

        const anim1 = animateDot(dot1, 0);
        const anim2 = animateDot(dot2, 150);
        const anim3 = animateDot(dot3, 300);

        anim1.start();
        anim2.start();
        anim3.start();

        return () => {
            anim1.stop();
            anim2.stop();
            anim3.stop();
        };
    }, [dot1, dot2, dot3]);

    const dotStyle = (anim: Animated.Value) => ({
        opacity: anim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.3, 1],
        }),
        transform: [
            {
                translateY: anim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -4],
                }),
            },
        ],
    });
    const { t } = useTranslation();

    return (
        <View style={styles.typingContainer}>
            <Animated.View style={[styles.typingDot, dotStyle(dot1)]} />
            <Animated.View style={[styles.typingDot, dotStyle(dot2)]} />
            <Animated.View style={[styles.typingDot, dotStyle(dot3)]} />
            <Text style={styles.typingText}>{t('chat.typingIndicator')}</Text>
        </View>
    );
}

export default function ChatPage() {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const [category, setCategory] = useState<ChatCategory>('talk');
    const [inputText, setInputText] = useState('');
    const { loadSession } = useChatStore();
    const { nickname } = useAuthStore();
    const scrollViewRef = useRef<ScrollView>(null);

    const { messages, isLoading, sendMessage, addInitialMessage, clearMessages } = useAIChat({
        category,
        nickname: nickname || undefined,
    });

    // Load session when category changes
    useEffect(() => {
        const init = async () => {
            await loadSession(category);
        };
        init();
    }, [category, loadSession]);

    // Add initial message if still empty after loading
    useEffect(() => {
        if (!isLoading && messages.length === 0) {
            addInitialMessage(t('chat.initialMessage'));
        }
    }, [category, isLoading, messages.length, addInitialMessage, t]);

    const toggleDrawer = () => {
        navigation.dispatch(DrawerActions.toggleDrawer());
    };

    const handleSend = () => {
        if (!inputText.trim() || isLoading) return;
        sendMessage(inputText);
        setInputText('');
    };

    const renderMessage = (msg: DisplayMessage) => {
        if (msg.isTyping) {
            return (
                <View key={msg.id} style={[styles.messageBubble, styles.aiBubble]}>
                    <TypingIndicator />
                </View>
            );
        }

        return (
            <View key={msg.id} style={[
                styles.messageBubble,
                msg.sender === 'user' ? styles.userBubble : styles.aiBubble
            ]}>
                <Text style={[
                    styles.messageText,
                    msg.sender === 'user' ? styles.userText : styles.aiText
                ]}>{msg.text}</Text>
            </View>
        );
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
            <ScrollView
                ref={scrollViewRef}
                style={styles.chatContainer}
                contentContainerStyle={{ padding: Layout.spacing.m }}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            >
                {messages.map(renderMessage)}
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
                        editable={!isLoading}
                    />
                    <TouchableOpacity
                        onPress={handleSend}
                        style={[styles.sendButton, isLoading && styles.sendButtonDisabled]}
                        disabled={isLoading}
                    >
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
    sendButtonDisabled: {
        backgroundColor: Colors.light.muted,
        opacity: 0.5,
    },
    typingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    typingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.light.primary,
        marginRight: 4,
    },
    typingText: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 12,
        color: Colors.light.muted,
        marginLeft: 4,
    },
});
