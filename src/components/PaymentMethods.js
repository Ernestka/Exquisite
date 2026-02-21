/**
 * PaymentMethods.js — Payment method selector
 *
 * Beautiful payment options including:
 *   - Card payments: Visa, Mastercard
 *   - Mobile Money: Orange Money, MTN MoMo
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';

const PAYMENT_OPTIONS = [
    {
        id: 'visa',
        name: 'Visa',
        type: 'card',
        icon: '💳',
        colors: ['#1A1F71', '#2E3192'],
        description: 'Credit/Debit Card',
    },
    {
        id: 'mastercard',
        name: 'Mastercard',
        type: 'card',
        icon: '💳',
        colors: ['#EB001B', '#F79E1B'],
        description: 'Credit/Debit Card',
    },
    {
        id: 'orange',
        name: 'Orange Money',
        type: 'mobile',
        icon: '📱',
        colors: ['#FF6600', '#FF9933'],
        description: 'Mobile Money',
    },
    {
        id: 'mtn',
        name: 'MTN MoMo',
        type: 'mobile',
        icon: '📱',
        colors: ['#FFCC00', '#FFC000'],
        description: 'Mobile Money',
    },
];

const PaymentMethods = ({ selected, onSelect, style }) => {
    return (
        <View style={[styles.container, style]}>
            <Text style={styles.title}>Payment Method</Text>
            <Text style={styles.subtitle}>Choose how you want to pay</Text>

            {/* Card Payments */}
            <Text style={styles.sectionLabel}>💳 Card Payment</Text>
            <View style={styles.optionsRow}>
                {PAYMENT_OPTIONS.filter(p => p.type === 'card').map((option) => (
                    <TouchableOpacity
                        key={option.id}
                        style={[
                            styles.optionCard,
                            selected === option.id && styles.optionCardSelected,
                        ]}
                        activeOpacity={0.8}
                        onPress={() => onSelect(option.id)}
                    >
                        <LinearGradient
                            colors={option.colors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.optionIconWrap}
                        >
                            {option.id === 'visa' ? (
                                <Text style={styles.brandText}>VISA</Text>
                            ) : (
                                <View style={styles.mastercardLogo}>
                                    <View style={[styles.mcCircle, styles.mcRed]} />
                                    <View style={[styles.mcCircle, styles.mcYellow]} />
                                </View>
                            )}
                        </LinearGradient>
                        <Text style={styles.optionName}>{option.name}</Text>
                        {selected === option.id && (
                            <View style={styles.checkBadge}>
                                <Text style={styles.checkIcon}>✓</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                ))}
            </View>

            {/* Mobile Money */}
            <Text style={styles.sectionLabel}>📱 Mobile Money</Text>
            <View style={styles.optionsRow}>
                {PAYMENT_OPTIONS.filter(p => p.type === 'mobile').map((option) => (
                    <TouchableOpacity
                        key={option.id}
                        style={[
                            styles.optionCard,
                            selected === option.id && styles.optionCardSelected,
                        ]}
                        activeOpacity={0.8}
                        onPress={() => onSelect(option.id)}
                    >
                        <LinearGradient
                            colors={option.colors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.optionIconWrap}
                        >
                            {option.id === 'orange' ? (
                                <Text style={styles.brandTextOrange}>OM</Text>
                            ) : (
                                <Text style={styles.brandTextMTN}>MTN</Text>
                            )}
                        </LinearGradient>
                        <Text style={styles.optionName}>{option.name}</Text>
                        {selected === option.id && (
                            <View style={styles.checkBadge}>
                                <Text style={styles.checkIcon}>✓</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                ))}
            </View>

            {/* Selected payment info */}
            {selected && (
                <View style={styles.selectedInfo}>
                    <LinearGradient
                        colors={PAYMENT_OPTIONS.find(p => p.id === selected)?.colors || [COLORS.primary, COLORS.primaryLight]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.selectedBadge}
                    >
                        <Text style={styles.selectedBadgeText}>
                            {PAYMENT_OPTIONS.find(p => p.id === selected)?.name} Selected
                        </Text>
                    </LinearGradient>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.xl,
        padding: SPACING.xl,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.md,
    },
    title: {
        fontSize: FONTS.h3,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: FONTS.small,
        color: COLORS.textMuted,
        marginBottom: SPACING.lg,
    },
    sectionLabel: {
        fontSize: FONTS.caption,
        fontWeight: FONTS.semiBold,
        color: COLORS.textSecondary,
        marginBottom: SPACING.sm,
        marginTop: SPACING.sm,
    },
    optionsRow: {
        flexDirection: 'row',
        gap: SPACING.md,
        marginBottom: SPACING.md,
    },
    optionCard: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: COLORS.bgSubtle,
        borderRadius: RADIUS.lg,
        padding: SPACING.md,
        borderWidth: 2,
        borderColor: 'transparent',
        position: 'relative',
    },
    optionCardSelected: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primaryBg,
    },
    optionIconWrap: {
        width: 56,
        height: 36,
        borderRadius: RADIUS.sm,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.sm,
        ...SHADOWS.sm,
    },
    brandText: {
        fontSize: 14,
        fontWeight: FONTS.bold,
        color: COLORS.white,
        fontStyle: 'italic',
        letterSpacing: 1,
    },
    brandTextOrange: {
        fontSize: 14,
        fontWeight: FONTS.bold,
        color: COLORS.white,
        letterSpacing: 0.5,
    },
    brandTextMTN: {
        fontSize: 12,
        fontWeight: FONTS.bold,
        color: '#000',
        letterSpacing: 0.5,
    },
    mastercardLogo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    mcCircle: {
        width: 16,
        height: 16,
        borderRadius: 8,
    },
    mcRed: {
        backgroundColor: '#EB001B',
        marginRight: -6,
        zIndex: 1,
    },
    mcYellow: {
        backgroundColor: '#F79E1B',
    },
    optionName: {
        fontSize: FONTS.small,
        fontWeight: FONTS.medium,
        color: COLORS.textPrimary,
        textAlign: 'center',
    },
    checkBadge: {
        position: 'absolute',
        top: -6,
        right: -6,
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.sm,
    },
    checkIcon: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: FONTS.bold,
    },
    selectedInfo: {
        marginTop: SPACING.md,
        alignItems: 'center',
    },
    selectedBadge: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.pill,
    },
    selectedBadgeText: {
        fontSize: FONTS.small,
        fontWeight: FONTS.semiBold,
        color: COLORS.white,
    },
});

export { PAYMENT_OPTIONS };
export default PaymentMethods;
