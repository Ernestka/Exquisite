/**
 * FakeMapPreview.js — Simulated map widget
 *
 * Elegant dark-themed map preview with animated elements,
 * glowing pins, and smooth visual styling.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';

const FakeMapPreview = ({ from, to, distance }) => (
    <View style={styles.container}>
        <LinearGradient
            colors={[COLORS.bgSubtle, COLORS.bgCard]}
            style={styles.mapBg}
        >
            {/* Grid pattern */}
            <View style={styles.gridPattern}>
                {[...Array(6)].map((_, i) => (
                    <View key={`h${i}`} style={[styles.gridLine, styles.gridH, { top: `${(i + 1) * 15}%` }]} />
                ))}
                {[...Array(8)].map((_, i) => (
                    <View key={`v${i}`} style={[styles.gridLine, styles.gridV, { left: `${(i + 1) * 11}%` }]} />
                ))}
            </View>

            {/* Animated route path */}
            <View style={styles.routeContainer}>
                <LinearGradient
                    colors={[COLORS.primary, COLORS.primaryLight]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.route}
                />
                {/* Route dots */}
                {[...Array(5)].map((_, i) => (
                    <View
                        key={i}
                        style={[
                            styles.routeDot,
                            { left: `${20 + i * 15}%`, top: `${30 + (i % 2) * 15}%` }
                        ]}
                    />
                ))}
            </View>

            {/* Pickup pin with glow */}
            <View style={[styles.pinContainer, styles.pinFrom]}>
                <View style={[styles.pinGlow, { backgroundColor: COLORS.successLight }]} />
                <LinearGradient
                    colors={[COLORS.success, COLORS.accentDim]}
                    style={styles.pin}
                >
                    <View style={styles.pinInner} />
                </LinearGradient>
            </View>

            {/* Drop-off pin with glow */}
            <View style={[styles.pinContainer, styles.pinTo]}>
                <View style={[styles.pinGlow, { backgroundColor: COLORS.dangerLight }]} />
                <LinearGradient
                    colors={[COLORS.danger, '#DC2626']}
                    style={styles.pin}
                >
                    <View style={styles.pinInner} />
                </LinearGradient>
            </View>

            {/* Distance badge */}
            {distance ? (
                <View style={styles.badgeContainer}>
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.badge}
                    >
                        <Text style={styles.badgeText}>{distance} km</Text>
                    </LinearGradient>
                </View>
            ) : null}

            {/* Decorative elements */}
            <View style={styles.decor1} />
            <View style={styles.decor2} />
        </LinearGradient>

        {/* Location labels */}
        <View style={styles.labels}>
            <View style={styles.labelRow}>
                <View style={styles.labelIconWrap}>
                    <LinearGradient
                        colors={[COLORS.success, COLORS.accentDim]}
                        style={styles.labelIcon}
                    >
                        <View style={styles.labelDotInner} />
                    </LinearGradient>
                </View>
                <View style={styles.labelTextWrap}>
                    <Text style={styles.labelTitle}>Pickup</Text>
                    <Text style={styles.labelText} numberOfLines={1}>
                        {from || 'Select location'}
                    </Text>
                </View>
            </View>

            <View style={styles.labelDivider} />

            <View style={styles.labelRow}>
                <View style={styles.labelIconWrap}>
                    <LinearGradient
                        colors={[COLORS.danger, '#DC2626']}
                        style={styles.labelIcon}
                    >
                        <View style={styles.labelDotInner} />
                    </LinearGradient>
                </View>
                <View style={styles.labelTextWrap}>
                    <Text style={styles.labelTitle}>Destination</Text>
                    <Text style={styles.labelText} numberOfLines={1}>
                        {to || 'Select location'}
                    </Text>
                </View>
            </View>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.md,
    },
    mapBg: {
        height: 180,
        position: 'relative',
        overflow: 'hidden',
    },

    /* Grid pattern */
    gridPattern: {
        ...StyleSheet.absoluteFillObject,
    },
    gridLine: {
        position: 'absolute',
        backgroundColor: COLORS.border,
        opacity: 0.4,
    },
    gridH: { height: 1, left: 0, right: 0 },
    gridV: { width: 1, top: 0, bottom: 0 },

    /* Route */
    routeContainer: {
        position: 'absolute',
        top: '25%',
        left: '15%',
        width: '70%',
        height: '50%',
    },
    route: {
        position: 'absolute',
        top: '20%',
        left: '5%',
        width: '90%',
        height: 3,
        borderRadius: 2,
        opacity: 0.6,
        transform: [{ rotate: '15deg' }],
    },
    routeDot: {
        position: 'absolute',
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
        opacity: 0.5,
    },

    /* Pins */
    pinContainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pinFrom: { top: '18%', left: '18%' },
    pinTo: { bottom: '18%', right: '15%' },
    pinGlow: {
        position: 'absolute',
        width: 44,
        height: 44,
        borderRadius: 22,
        opacity: 0.25,
    },
    pin: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.md,
    },
    pinInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: COLORS.white,
    },

    /* Badge */
    badgeContainer: {
        position: 'absolute',
        alignSelf: 'center',
        top: '42%',
        ...SHADOWS.glow,
    },
    badge: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.pill,
    },
    badgeText: {
        fontSize: FONTS.small,
        fontWeight: FONTS.bold,
        color: COLORS.white,
    },

    /* Decorative elements */
    decor1: {
        position: 'absolute',
        top: '60%',
        left: '40%',
        width: 60,
        height: 60,
        borderRadius: 8,
        backgroundColor: COLORS.border,
        opacity: 0.15,
        transform: [{ rotate: '45deg' }],
    },
    decor2: {
        position: 'absolute',
        top: '10%',
        right: '30%',
        width: 40,
        height: 40,
        borderRadius: 6,
        backgroundColor: COLORS.border,
        opacity: 0.1,
        transform: [{ rotate: '30deg' }],
    },

    /* Labels */
    labels: {
        padding: SPACING.lg,
        backgroundColor: COLORS.bgCard,
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    labelIconWrap: {
        marginRight: SPACING.md,
    },
    labelIcon: {
        width: 28,
        height: 28,
        borderRadius: RADIUS.sm,
        justifyContent: 'center',
        alignItems: 'center',
    },
    labelDotInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.white,
    },
    labelTextWrap: {
        flex: 1,
    },
    labelTitle: {
        fontSize: FONTS.tiny,
        color: COLORS.textMuted,
        fontWeight: FONTS.medium,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    labelText: {
        fontSize: FONTS.body,
        color: COLORS.textPrimary,
        fontWeight: FONTS.medium,
    },
    labelDivider: {
        height: 1,
        backgroundColor: COLORS.divider,
        marginVertical: SPACING.md,
        marginLeft: 44,
    },
});

export default FakeMapPreview;
