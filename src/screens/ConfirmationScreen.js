/**
 * ConfirmationScreen.js — Booking success page
 *
 * Receives booking details via navigation params and shows
 * a celebratory confirmation card with an animated-style
 * checkmark, summary rows, and a "Back to Home" button.
 */

import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';

export default function ConfirmationScreen({ route, navigation }) {
    const { title, details = [], total, emoji = '✅', type } = route.params || {};

    /* pick accent colour per booking type */
    const accent =
        type === 'taxi' ? COLORS.taxi
            : type === 'hotel' ? COLORS.hotel
                : type === 'house' ? COLORS.house
                    : type === 'restaurant' ? COLORS.restaurant
                        : COLORS.primary;

    return (
        <View style={styles.root}>
            <LinearGradient
                colors={['#F8FFF8', '#F5FCF8', '#F8F6F4']}
                style={StyleSheet.absoluteFillObject}
            />
            <ScrollView contentContainerStyle={styles.scroll}>
                {/* Celebratory header circle */}
                <View style={styles.circleWrap}>
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        style={styles.circle}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Text style={styles.circleEmoji}>{emoji}</Text>
                    </LinearGradient>
                </View>

                <Text style={styles.heading}>Booking Confirmed!</Text>
                <Text style={styles.subheading}>{title}</Text>

                {/* Details card */}
                <View style={styles.card}>
                    {details.map((d, i) => (
                        <View key={i} style={[styles.row, i < details.length - 1 && styles.rowBorder]}>
                            <Text style={styles.rowLabel}>{d.label}</Text>
                            <Text style={styles.rowValue}>{d.value}</Text>
                        </View>
                    ))}

                    {/* Total */}
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={[styles.totalValue, { color: accent }]}>{total}</Text>
                    </View>
                </View>

                {/* Confirmation ID */}
                <View style={styles.idChip}>
                    <Text style={styles.idLabel}>Confirmation #</Text>
                    <Text style={styles.idValue}>EXQ-{Math.random().toString(36).substring(2, 8).toUpperCase()}</Text>
                </View>

                {/* Back to Home */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.popToTop()}
                >
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        style={styles.homeBtn}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Text style={styles.homeBtnText}>🏠  Back to Home</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Secondary action */}
                <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.goBack()}>
                    <Text style={styles.secondaryText}>Make Another Booking</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

/* ─── Styles ──────────────────────────────────────────── */
const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: COLORS.bg },
    scroll: { alignItems: 'center', padding: SPACING.xl, paddingTop: 60, paddingBottom: 60 },

    /* circle */
    circleWrap: { marginBottom: SPACING.xl },
    circle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleEmoji: { fontSize: 40 },

    heading: {
        fontSize: FONTS.h1,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    subheading: {
        fontSize: FONTS.body,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xl,
        textAlign: 'center',
    },

    /* details card */
    card: {
        width: '100%',
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.lg,
        padding: SPACING.xl,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: SPACING.sm,
    },
    rowBorder: { borderBottomWidth: 1, borderColor: COLORS.border },
    rowLabel: { fontSize: FONTS.body, color: COLORS.textMuted },
    rowValue: { fontSize: FONTS.body, color: COLORS.textPrimary, fontWeight: FONTS.semiBold },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: SPACING.md,
        marginTop: SPACING.sm,
        borderTopWidth: 1,
        borderColor: COLORS.border,
    },
    totalLabel: { fontSize: FONTS.h3, fontWeight: FONTS.bold, color: COLORS.textPrimary },
    totalValue: { fontSize: FONTS.h3, fontWeight: FONTS.bold },

    /* id chip */
    idChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.bgElevated,
        borderRadius: RADIUS.pill,
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.md,
        marginBottom: SPACING.xl,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    idLabel: { fontSize: FONTS.caption, color: COLORS.textMuted, marginRight: 6 },
    idValue: { fontSize: FONTS.caption, color: COLORS.primary, fontWeight: FONTS.bold },

    /* buttons */
    homeBtn: {
        width: 260,
        paddingVertical: 16,
        borderRadius: RADIUS.lg,
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    homeBtnText: { fontSize: FONTS.body, fontWeight: FONTS.bold, color: COLORS.white },
    secondaryBtn: { padding: SPACING.sm },
    secondaryText: { fontSize: FONTS.body, color: COLORS.textSecondary },
});
