import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function OnboardingPage() {
    const router = useRouter();
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);

    const slides = [
        {
            title: t('onboarding.slide1.title'),
            text: t('onboarding.slide1.text'),
        },
        {
            title: t('onboarding.slide2.title'),
            text: t('onboarding.slide2.text'),
            note: t('onboarding.slide2.note'),
        },
        {
            title: t('onboarding.slide3.title'),
            text: t('onboarding.slide3.text'),
        },
    ];

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const offsetX = event.nativeEvent.contentOffset.x;
        const index = Math.round(offsetX / SCREEN_WIDTH);
        setCurrentIndex(index);
    };

    const isLastSlide = currentIndex === slides.length - 1;

    const handleNext = () => {
        if (isLastSlide) {
            router.push('/core/profile');
        } else {
            scrollViewRef.current?.scrollTo({
                x: (currentIndex + 1) * SCREEN_WIDTH,
                animated: true,
            });
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollViewRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                style={styles.scrollView}
            >
                {slides.map((slide, index) => (
                    <View key={index} style={styles.slide}>
                        {/* Abstract Background Shapes */}
                        <View style={styles.artContainer}>
                            <View style={[styles.shape, (styles as any)[`shape${index}A`]]} />
                            <View style={[styles.shape, (styles as any)[`shape${index}B`]]} />
                        </View>

                        <View style={styles.slideContent}>
                            <Text style={styles.slideTitle}>{slide.title}</Text>
                            <Text style={styles.slideText}>{slide.text}</Text>
                            {slide.note && (
                                <View style={styles.noteContainer}>
                                    <View style={styles.noteLine} />
                                    <Text style={styles.noteText}>{slide.note}</Text>
                                </View>
                            )}
                        </View>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <View style={styles.pagination}>
                    {slides.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                index === currentIndex && styles.dotActive,
                            ]}
                        />
                    ))}
                </View>
                <Button
                    title={isLastSlide ? t('common.start') : t('common.next')}
                    onPress={handleNext}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
    },
    scrollView: {
        flex: 1,
    },
    slide: {
        width: SCREEN_WIDTH,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Layout.spacing.xl,
    },
    artContainer: {
        width: 280,
        height: 280,
        position: 'absolute',
        top: '15%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    shape: {
        position: 'absolute',
        borderRadius: Layout.radius.xl,
    },
    // Slide 1 Shapes
    shape0A: {
        width: 140,
        height: 140,
        backgroundColor: Colors.light.primary,
        opacity: 0.15,
        top: 20,
        left: 40,
        borderRadius: 70,
    },
    shape0B: {
        width: 180,
        height: 180,
        backgroundColor: Colors.light.secondary,
        opacity: 0.2,
        bottom: 0,
        right: 20,
        borderRadius: 90,
    },
    // Slide 2 Shapes
    shape1A: {
        width: 160,
        height: 160,
        backgroundColor: Colors.light.accent,
        opacity: 0.15,
        top: 0,
        right: 40,
        borderRadius: 80,
    },
    shape1B: {
        width: 140,
        height: 140,
        backgroundColor: Colors.light.primary,
        opacity: 0.1,
        bottom: 40,
        left: 20,
        borderRadius: 70,
    },
    // Slide 3 Shapes
    shape2A: {
        width: 200,
        height: 200,
        backgroundColor: Colors.light.secondary,
        opacity: 0.15,
        top: 40,
        left: -10,
        borderRadius: 100,
    },
    shape2B: {
        width: 120,
        height: 120,
        backgroundColor: Colors.light.accent,
        opacity: 0.2,
        bottom: 20,
        right: 40,
        borderRadius: 60,
    },
    slideContent: {
        alignItems: 'center',
        maxWidth: 320,
        zIndex: 1,
    },
    slideTitle: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 26,
        color: Colors.light.primary,
        textAlign: 'center',
        marginBottom: Layout.spacing.l,
        lineHeight: 38,
    },
    slideText: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 17,
        color: Colors.light.text,
        textAlign: 'center',
        lineHeight: 28,
    },
    noteContainer: {
        marginTop: Layout.spacing.xl,
        backgroundColor: Colors.light.surface,
        borderRadius: Layout.radius.m,
        padding: Layout.spacing.l,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        // Subtle Shadow
        shadowColor: Colors.light.muted,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    noteLine: {
        width: 4,
        height: '100%',
        backgroundColor: Colors.light.secondary,
        marginRight: Layout.spacing.m,
        borderRadius: 2,
    },
    noteText: {
        flex: 1,
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 14,
        color: Colors.light.muted,
        textAlign: 'left',
        lineHeight: 22,
    },
    footer: {
        paddingHorizontal: Layout.spacing.l,
        paddingBottom: Layout.spacing.xxl,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Layout.spacing.xl,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.light.muted,
        marginHorizontal: 4,
        opacity: 0.2,
    },
    dotActive: {
        opacity: 1,
        backgroundColor: Colors.light.primary,
        width: 28,
        borderRadius: 4,
    },
});
