/**
 * ServiceCard.js — Home-screen service tile
 *
 * Elegant card with gradient icon circle, refined typography,
 * and smooth hover-like interaction feedback.
 */

import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';

const ServiceCard = ({ title, subtitle, icon, gradient, onPress }) => (
    <TouchableOpacity style={styles.wrapper} onPress={onPress} activeOpacity={0.75}>
        <View style={styles.card}>
            {/* Gradient icon container */}
            <LinearGradient
                colors={gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.iconCircle}
            >
                <Text style={styles.icon}>{icon}</Text>
            </LinearGradient>

            {/* Content */}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                {subtitle ? (
                    <Text style={styles.sub} numberOfLines={2}>{subtitle}</Text>
                ) : null}
            </View>

            {/* Arrow indicator */}
            <View style={styles.arrowContainer}>
                <LinearGradient
                    colors={['transparent', `${gradient[0]}15`]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.arrowBg}
                >
                    <Text style={[styles.arrowText, { color: gradient[0] }]}>→</Text>
                </LinearGradient>
            </View>

            {/* Subtle corner accent */}
            <View style={[styles.cornerAccent, { backgroundColor: `${gradient[0]}08` }]} />
        </View>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    wrapper: {
        width: '47%',
        marginBottom: SPACING.lg,
    },
    card: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.xl,
        padding: SPACING.lg,
        minHeight: 160,
        justifyContent: 'flex-start',
        borderWidth: 1,
        borderColor: COLORS.border,
        overflow: 'hidden',
        position: 'relative',
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.lg,
        ...SHADOWS.sm,
    },
    icon: { fontSize: 24 },
    content: {
        flex: 1,
    },
    title: {
        fontSize: FONTS.h4,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        marginBottom: SPACING.xs,
        letterSpacing: -0.2,
    },
    sub: {
        fontSize: FONTS.small,
        color: COLORS.textMuted,
        lineHeight: FONTS.lhSmall,
    },
    arrowContainer: {
        position: 'absolute',
        bottom: SPACING.lg,
        right: SPACING.lg,
    },
    arrowBg: {
        width: 32,
        height: 32,
        borderRadius: RADIUS.sm,
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrowText: {
        fontSize: FONTS.h4,
        fontWeight: FONTS.semiBold,
    },
    cornerAccent: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 100,
        height: 100,
        borderRadius: 50,
    },
});

export default ServiceCard;
