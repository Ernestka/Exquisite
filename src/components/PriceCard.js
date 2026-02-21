/**
 * PriceCard.js — Premium price / summary card
 *
 * Used across Taxi, Hotel, House, and Restaurant screens to
 * display the final price breakdown before the user confirms.
 * Features elegant styling with gradient accents.
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';

/* ── Detail row (label + value) ─────────────────────────── */
const Row = ({ label, value, bold, highlight }) => (
    <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[
            styles.value,
            bold && styles.valueBold,
            highlight && styles.valueHighlight
        ]}>
            {value}
        </Text>
    </View>
);

/* ── Main PriceCard ─────────────────────────────────────── */
const PriceCard = ({
    rows = [],          // [{ label, value, bold, highlight }]
    total,              // string  e.g. "85 000 XAF"
    buttonLabel = 'Confirm Booking',
    buttonIcon,
    gradient = COLORS.gradientPrimary,
    onConfirm,
    loading = false,
}) => (
    <View style={styles.card}>
        {/* Decorative top line */}
        <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.topAccent}
        />

        {/* Content */}
        <View style={styles.content}>
            {rows.map((r, i) => (
                <Row
                    key={i}
                    label={r.label}
                    value={r.value}
                    bold={r.bold}
                    highlight={r.highlight}
                />
            ))}

            {total ? (
                <View style={styles.totalSection}>
                    <View style={styles.totalDivider} />
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <LinearGradient
                            colors={gradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.totalBadge}
                        >
                            <Text style={styles.totalValue}>{total}</Text>
                        </LinearGradient>
                    </View>
                </View>
            ) : null}

            {onConfirm && (
                <TouchableOpacity
                    activeOpacity={0.85}
                    disabled={loading}
                    onPress={onConfirm}
                    style={styles.btnWrap}
                >
                    <LinearGradient
                        colors={gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.btn}
                    >
                        {loading ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <>
                                {buttonIcon ? (
                                    <Text style={styles.btnIcon}>{buttonIcon}</Text>
                                ) : null}
                                <Text style={styles.btnText}>{buttonLabel}</Text>
                                <Text style={styles.btnArrow}>→</Text>
                            </>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
            )}
        </View>
    </View>
);

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.lg,
    },
    topAccent: {
        height: 3,
    },
    content: {
        padding: SPACING.xl,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.md,
    },
    label: {
        fontSize: FONTS.body,
        color: COLORS.textSecondary,
        flex: 1,
    },
    value: {
        fontSize: FONTS.body,
        color: COLORS.textPrimary,
        fontWeight: FONTS.medium,
        textAlign: 'right',
    },
    valueBold: {
        fontWeight: FONTS.bold,
    },
    valueHighlight: {
        color: COLORS.primary,
    },
    totalSection: {
        marginTop: SPACING.sm,
    },
    totalDivider: {
        height: 1,
        backgroundColor: COLORS.divider,
        marginBottom: SPACING.lg,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        fontSize: FONTS.h3,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
    },
    totalBadge: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.md,
    },
    totalValue: {
        fontSize: FONTS.h4,
        fontWeight: FONTS.bold,
        color: COLORS.white,
    },
    btnWrap: {
        marginTop: SPACING.xl,
        borderRadius: RADIUS.lg,
        overflow: 'hidden',
        ...SHADOWS.glow,
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: RADIUS.lg,
        paddingVertical: SPACING.lg + 2,
    },
    btnIcon: {
        fontSize: 20,
        marginRight: SPACING.sm,
    },
    btnText: {
        fontSize: FONTS.h4,
        fontWeight: FONTS.bold,
        color: COLORS.textOnColor,
    },
    btnArrow: {
        fontSize: FONTS.h4,
        fontWeight: FONTS.bold,
        color: COLORS.textOnColor,
        marginLeft: SPACING.sm,
        opacity: 0.8,
    },
});

export default PriceCard;
