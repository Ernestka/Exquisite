/**
 * Header.js — Clean minimal header with refined styling
 *
 * Displayed at the top of every inner screen.
 * Features elegant back button, centered title, and optional right action.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';

const Header = ({ title, subtitle, onBack, rightIcon, onRight }) => (
    <View style={styles.container}>
        <View style={styles.row}>
            {onBack ? (
                <TouchableOpacity
                    onPress={onBack}
                    style={styles.backBtn}
                    activeOpacity={0.7}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <LinearGradient
                        colors={[COLORS.bgElevated, COLORS.bgCard]}
                        style={styles.btnGradient}
                    >
                        <Text style={styles.arrow}>←</Text>
                    </LinearGradient>
                </TouchableOpacity>
            ) : (
                <View style={styles.spacer} />
            )}

            <View style={styles.center}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                {subtitle ? (
                    <Text style={styles.sub} numberOfLines={1}>{subtitle}</Text>
                ) : null}
            </View>

            {onRight ? (
                <TouchableOpacity
                    onPress={onRight}
                    style={styles.rightBtn}
                    activeOpacity={0.7}
                >
                    <LinearGradient
                        colors={[COLORS.bgElevated, COLORS.bgCard]}
                        style={styles.btnGradient}
                    >
                        <Text style={styles.rightIcon}>{rightIcon || '⚙️'}</Text>
                    </LinearGradient>
                </TouchableOpacity>
            ) : (
                <View style={styles.spacer} />
            )}
        </View>

        {/* Subtle bottom line */}
        <LinearGradient
            colors={['transparent', COLORS.border, 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bottomLine}
        />
    </View>
);

const styles = StyleSheet.create({
    container: {
        paddingTop: 56,
        paddingBottom: SPACING.lg,
        paddingHorizontal: SPACING.xl,
        backgroundColor: 'transparent',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backBtn: {
        borderRadius: RADIUS.md,
        overflow: 'hidden',
        ...SHADOWS.sm,
    },
    btnGradient: {
        width: 40,
        height: 40,
        borderRadius: RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    arrow: {
        fontSize: 20,
        color: COLORS.textPrimary,
        fontWeight: FONTS.medium,
    },
    spacer: { width: 40 },
    center: {
        flex: 1,
        marginHorizontal: SPACING.lg,
    },
    title: {
        fontSize: FONTS.h3,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        textAlign: 'center',
        letterSpacing: -0.3,
    },
    sub: {
        fontSize: FONTS.small,
        color: COLORS.textSecondary,
        marginTop: 4,
        textAlign: 'center',
    },
    rightBtn: {
        borderRadius: RADIUS.md,
        overflow: 'hidden',
        ...SHADOWS.sm,
    },
    rightIcon: { fontSize: 18 },
    bottomLine: {
        height: 1,
        marginTop: SPACING.lg,
        marginHorizontal: -SPACING.xl,
    },
});

export default Header;
