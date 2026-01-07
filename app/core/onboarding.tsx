import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dimensions, Image, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Colors, Layout } from '../../constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Import onboarding images
const slide1Image = require('../../assets/images/onboarding/slide1.png');
const slide2Image = require('../../assets/images/onboarding/slide2.png');
const slide3Image = require('../../assets/images/onboarding/slide3.png');

export default function OnboardingPage() {
    const router = useRouter();
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);

    const slides = [
        {
            title: t('onboarding.slide1.title'),
            text: t('onboarding.slide1.text'),
            image: slide1Image,
        },
        {
            title: t('onboarding.slide2.title'),
            text: t('onboarding.slide2.text'),
            note: t('onboarding.slide2.note'),
            image: slide2Image,
        },
        {
            title: t('onboarding.slide3.title'),
            text: t('onboarding.slide3.text'),
            image: slide3Image,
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
                        <View style={styles.slideContent}>
                            <Text style={styles.slideTitle}>{slide.title}</Text>
                            <Text style={styles.slideText}>{slide.text}</Text>
                        </View>

                        {/* Mockup Image */}
                        <View style={styles.imageContainer}>
                            <Image
                                source={slide.image}
                                style={styles.mockupImage}
                                resizeMode="contain"
                            />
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
                    title={isLastSlide ? t('onboarding.slide3.start') : t('common.next')}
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
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: Layout.spacing.xl,
        paddingTop: SCREEN_WIDTH * 0.3, // Increased top spacing
    },
    imageContainer: {
        width: SCREEN_WIDTH * 0.8,
        height: SCREEN_WIDTH * 0.8 * 1.2, // Aspect ratio 1:1.2
        marginTop: 'auto', // Push to bottom of available space
        marginBottom: Layout.spacing.xxl, // Add bottom spacing
        borderRadius: Layout.radius.l,
        overflow: 'hidden',
        backgroundColor: Colors.light.surface,
    },
    mockupImage: {
        width: '100%',
        height: '100%',
    },
    slideContent: {
        alignItems: 'center',
        maxWidth: 320,
        zIndex: 1,
        height: 140, // Fixed height to align images across all slides
        justifyContent: 'flex-start',
    },
    slideTitle: {
        fontFamily: 'NotoSansJP_700Bold',
        fontSize: 28, // Slightly larger
        color: Colors.light.primary,
        textAlign: 'center',
        marginBottom: Layout.spacing.m,
        lineHeight: 40,
    },
    slideText: {
        fontFamily: 'NotoSansJP_400Regular',
        fontSize: 16,
        color: Colors.light.text,
        textAlign: 'center',
        lineHeight: 26,
        marginBottom: Layout.spacing.l,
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
