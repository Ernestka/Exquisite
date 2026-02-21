/**
 * ChatBubble.js — Single message in Agent Mode chat
 *
 * Elegant, spacious chat bubbles with premium styling.
 * User → right, gradient bg. AI → left, elevated surface + avatar.
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';

const TypingDots = () => {
    const dot1 = useRef(new Animated.Value(0.3)).current;
    const dot2 = useRef(new Animated.Value(0.3)).current;
    const dot3 = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        const animate = (dot, delay) =>
            Animated.loop(
                Animated.sequence([
                    Animated.delay(delay),
                    Animated.timing(dot, { toValue: 1, duration: 350, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                    Animated.timing(dot, { toValue: 0.3, duration: 350, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                ])
            );
        animate(dot1, 0).start();
        animate(dot2, 120).start();
        animate(dot3, 240).start();
    }, []);

    return (
        <View style={styles.dotsRow}>
            {[dot1, dot2, dot3].map((d, i) => (
                <Animated.View key={i} style={[styles.dot, { opacity: d }]} />
            ))}
        </View>
    );
};

const ChatBubble = ({ message, text, isUser, role, timestamp, typing }) => {
    const isRight = isUser ?? (role === 'user');
    const content = message ?? text ?? '';

    return (
        <Animated.View style={[styles.row, isRight ? styles.rowUser : styles.rowAI]}>
            {/* AI Avatar */}
            {!isRight && (
                <View style={styles.avatarContainer}>
                    <LinearGradient
                        colors={COLORS.gradientCool}
                        style={styles.avatar}
                    >
                        <Text style={styles.avatarEmoji}>🤖</Text>
                    </LinearGradient>
                </View>
            )}

            {/* Message Bubble */}
            {isRight ? (
                <LinearGradient
                    colors={COLORS.chatUserGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.bubble, styles.bubbleUser]}
                >
                    {typing ? (
                        <TypingDots />
                    ) : (
                        <Text style={[styles.text, styles.textUser]}>
                            {content}
                        </Text>
                    )}
                    {timestamp ? (
                        <Text style={[styles.time, styles.timeUser]}>{timestamp}</Text>
                    ) : null}
                </LinearGradient>
            ) : (
                <View style={[styles.bubble, styles.bubbleAI]}>
                    {typing ? (
                        <TypingDots />
                    ) : (
                        <Text style={[styles.text, styles.textAI]}>
                            {content}
                        </Text>
                    )}
                    {timestamp ? (
                        <Text style={styles.time}>{timestamp}</Text>
                    ) : null}
                </View>
            )}

            {/* User Avatar */}
            {isRight && (
                <View style={styles.avatarContainer}>
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        style={[styles.avatar, styles.avatarUser]}
                    >
                        <Text style={styles.avatarEmoji}>👤</Text>
                    </LinearGradient>
                </View>
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        marginBottom: SPACING.lg,
        paddingHorizontal: SPACING.md,
        alignItems: 'flex-end',
    },
    rowUser: { justifyContent: 'flex-end' },
    rowAI: { justifyContent: 'flex-start' },

    avatarContainer: {
        marginBottom: 2,
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.sm,
        ...SHADOWS.sm,
    },
    avatarUser: {
        marginRight: 0,
        marginLeft: SPACING.sm,
    },
    avatarEmoji: { fontSize: 16 },

    bubble: {
        maxWidth: '72%',
        paddingVertical: SPACING.md + 2,
        paddingHorizontal: SPACING.lg,
        borderRadius: RADIUS.xl,
    },
    bubbleUser: {
        borderBottomRightRadius: RADIUS.xs,
        ...SHADOWS.md,
    },
    bubbleAI: {
        backgroundColor: COLORS.chatAI,
        borderBottomLeftRadius: RADIUS.xs,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    text: {
        fontSize: FONTS.body,
        lineHeight: FONTS.lhBody,
    },
    textUser: {
        color: COLORS.textOnColor,
        fontWeight: FONTS.medium,
    },
    textAI: {
        color: COLORS.textPrimary,
    },

    time: {
        fontSize: FONTS.tiny,
        color: COLORS.textMuted,
        marginTop: SPACING.sm,
    },
    timeUser: {
        textAlign: 'right',
        color: 'rgba(255,255,255,0.6)',
    },

    dotsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 24,
        paddingHorizontal: 4,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
        marginHorizontal: 3,
    },
});

export default ChatBubble;
