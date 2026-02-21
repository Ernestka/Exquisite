/**
 * LandingScreen.js — Clean minimal landing page
 *
 * Simple elegant welcome with swipe-up to enter the app.
 */

import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    Dimensions,
    Animated,
    PanResponder,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS } from '../theme/theme';

const { width, height } = Dimensions.get('window');

/* ── Background images for slideshow ───────────── */
const BG_IMAGES = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
    'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80',
];

export default function LandingScreen({ navigation }) {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const bgIndex = useRef(new Animated.Value(0)).current;
    const currentBg = useRef(0);

    useEffect(() => {
        // Fade in animation
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }),
        ]).start();

        // Pulse animation for swipe indicator
        const pulse = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 0.5,
                    duration: 1200,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: true,
                }),
            ])
        );
        pulse.start();

        // Background slideshow
        const bgInterval = setInterval(() => {
            currentBg.current = (currentBg.current + 1) % BG_IMAGES.length;
            Animated.timing(bgIndex, {
                toValue: currentBg.current,
                duration: 1000,
                useNativeDriver: false,
            }).start();
        }, 4000);

        return () => {
            pulse.stop();
            clearInterval(bgInterval);
        };
    }, []);

    // Swipe up gesture
    const panResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, gestureState) => {
            return Math.abs(gestureState.dy) > 10;
        },
        onPanResponderRelease: (_, gestureState) => {
            // Swipe up detected
            if (gestureState.dy < -50) {
                navigation.replace('Home');
            }
        },
    });

    return (
        <View style={styles.root} {...panResponder.panHandlers}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Background Image with Slideshow */}
            {BG_IMAGES.map((uri, index) => (
                <Animated.View
                    key={index}
                    style={[
                        styles.bgImageWrap,
                        {
                            opacity: bgIndex.interpolate({
                                inputRange: [index - 1, index, index + 1],
                                outputRange: [0, 1, 0],
                                extrapolate: 'clamp',
                            }),
                        },
                    ]}
                >
                    <Image
                        source={{ uri }}
                        style={styles.bgImage}
                        contentFit="cover"
                    />
                </Animated.View>
            ))}

            {/* Dark overlay for text readability */}
            <LinearGradient
                colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
                style={styles.overlay}
            />

            {/* Content */}
            <View style={styles.content}>
                <Animated.View
                    style={[
                        styles.titleWrap,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateY: slideAnim }],
                        },
                    ]}
                >
                    {/* Logo */}
                    <View style={styles.logoWrap}>
                        <LinearGradient
                            colors={COLORS.gradientPrimary}
                            style={styles.logo}
                        >
                            <Text style={styles.logoEmoji}>✨</Text>
                        </LinearGradient>
                    </View>

                    {/* Welcome Text */}
                    <Text style={styles.welcome}>Welcome to</Text>
                    <Text style={styles.brand}>Exquisite</Text>
                    <Text style={styles.tagline}>Your urban companion in Douala</Text>
                </Animated.View>

                {/* Swipe Up Indicator */}
                <Animated.View
                    style={[
                        styles.swipeIndicator,
                        { opacity: pulseAnim },
                    ]}
                >
                    <View style={styles.swipeArrow}>
                        <Text style={styles.swipeArrowText}>↑</Text>
                    </View>
                    <Text style={styles.swipeText}>Swipe up to explore</Text>
                </Animated.View>

                {/* Dots indicator for background slideshow */}
                <View style={styles.dotsRow}>
                    {BG_IMAGES.map((_, index) => (
                        <Animated.View
                            key={index}
                            style={[
                                styles.dot,
                                {
                                    opacity: bgIndex.interpolate({
                                        inputRange: [index - 0.5, index, index + 0.5],
                                        outputRange: [0.4, 1, 0.4],
                                        extrapolate: 'clamp',
                                    }),
                                    transform: [{
                                        scale: bgIndex.interpolate({
                                            inputRange: [index - 0.5, index, index + 0.5],
                                            outputRange: [1, 1.3, 1],
                                            extrapolate: 'clamp',
                                        }),
                                    }],
                                },
                            ]}
                        />
                    ))}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#000',
    },
    bgImageWrap: {
        ...StyleSheet.absoluteFillObject,
    },
    bgImage: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 100,
        paddingHorizontal: SPACING.xl,
    },
    titleWrap: {
        alignItems: 'center',
        marginTop: height * 0.15,
    },
    logoWrap: {
        marginBottom: SPACING.xxl,
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoEmoji: {
        fontSize: 40,
    },
    welcome: {
        fontSize: FONTS.body,
        color: 'rgba(255,255,255,0.7)',
        fontWeight: FONTS.medium,
        letterSpacing: 2,
        textTransform: 'uppercase',
        marginBottom: SPACING.xs,
    },
    brand: {
        fontSize: 52,
        fontWeight: FONTS.bold,
        color: COLORS.white,
        letterSpacing: -1,
    },
    tagline: {
        fontSize: FONTS.body,
        color: 'rgba(255,255,255,0.6)',
        marginTop: SPACING.md,
    },
    swipeIndicator: {
        alignItems: 'center',
    },
    swipeArrow: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    swipeArrowText: {
        fontSize: 20,
        color: COLORS.white,
    },
    swipeText: {
        fontSize: FONTS.small,
        color: 'rgba(255,255,255,0.5)',
        letterSpacing: 0.5,
    },
    dotsRow: {
        flexDirection: 'row',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.white,
    },
});
