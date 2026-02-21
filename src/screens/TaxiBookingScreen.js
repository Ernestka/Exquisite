/**
 * TaxiBookingScreen.js — Book a ride in Douala
 *
 * Modern taxi booking UI with:
 *   - Pickup & destination text inputs with dropdown location pickers
 *   - Fake distance calculation from the Douala distance matrix
 *   - Price = 500 XAF base + 300 XAF × distance (km)
 *   - Assigned driver card
 *   - Animated route map preview
 *   - Confirm button → navigates to ConfirmationScreen
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';
import Header from '../components/Header';
import FakeMapPreview from '../components/FakeMapPreview';
import PaymentMethods, { PAYMENT_OPTIONS } from '../components/PaymentMethods';
import { TAXIS, LOCATIONS, getDistance } from '../data/mockData';

/* ── helpers ────────────────────────────────────────────── */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default function TaxiBookingScreen({ navigation }) {
    const [pickupIdx, setPickupIdx] = useState(null);
    const [destIdx, setDestIdx] = useState(null);
    const [showPickupList, setShowPickupList] = useState(false);
    const [showDestList, setShowDestList] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState(null);

    const pickup = pickupIdx !== null ? LOCATIONS[pickupIdx] : null;
    const destination = destIdx !== null ? LOCATIONS[destIdx] : null;

    /* ── distance & price ─────────────────────────────────── */
    const distance = useMemo(() => {
        if (!pickup || !destination) return 0;
        return getDistance(pickup.id, destination.id);
    }, [pickup, destination]);

    // Price = 500 XAF base + 300 XAF per km
    const price = useMemo(() => {
        if (!distance) return 0;
        return 500 + 300 * distance;
    }, [distance]);

    /* ── assigned driver (random from available) ──────────── */
    const driver = useMemo(() => {
        if (!pickup || !destination) return null;
        const available = TAXIS.filter((t) => t.available);
        return pick(available);
    }, [pickup, destination]);

    const routeReady = pickup && destination && pickup.id !== destination.id;

    /* ── confirm handler ──────────────────────────────────── */
    const handleConfirm = useCallback(() => {
        if (!routeReady || !driver) return;
        navigation.navigate('Confirmation', {
            type: 'taxi',
            title: `Taxi — ${driver.driverName}`,
            details: [
                { label: 'Pickup', value: pickup.name },
                { label: 'Destination', value: destination.name },
                { label: 'Distance', value: `${distance} km` },
                { label: 'Driver', value: `${driver.driverName} (⭐ ${driver.rating})` },
                { label: 'Vehicle', value: `${driver.carModel} · ${driver.plate}` },
                { label: 'Base fare', value: '500 XAF' },
                { label: 'Distance fare', value: `${distance} km × 300 = ${(distance * 300).toLocaleString()} XAF` },
                { label: 'Payment', value: PAYMENT_OPTIONS.find(p => p.id === paymentMethod)?.name || 'Not selected' },
            ],
            total: `${price.toLocaleString()} XAF`,
            emoji: '🚖',
            paymentMethod,
        });
    }, [routeReady, driver, pickup, destination, distance, price, navigation]);

    /* ── dropdown location selector ───────────────────────── */
    const LocationInput = ({ label, emoji, selected, onSelect, expanded, onToggle, excludeId }) => (
        <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>{label}</Text>
            <TouchableOpacity
                style={[styles.inputBox, expanded && styles.inputBoxActive]}
                activeOpacity={0.8}
                onPress={onToggle}
            >
                <Text style={styles.inputEmoji}>{emoji}</Text>
                <Text style={[styles.inputValue, !selected && styles.inputPlaceholder]} numberOfLines={1}>
                    {selected ? `${selected.name} — ${selected.area}` : `Select ${label.toLowerCase()}…`}
                </Text>
                <Text style={styles.inputChevron}>{expanded ? '▲' : '▼'}</Text>
            </TouchableOpacity>

            {expanded && (
                <View style={styles.dropdown}>
                    {LOCATIONS.filter((l) => l.id !== excludeId).map((loc, i) => {
                        const isActive = selected?.id === loc.id;
                        return (
                            <TouchableOpacity
                                key={loc.id}
                                style={[styles.dropItem, isActive && styles.dropItemActive]}
                                onPress={() => onSelect(LOCATIONS.indexOf(loc))}
                            >
                                <View style={[styles.dropDot, isActive && styles.dropDotActive]} />
                                <View style={styles.dropTextWrap}>
                                    <Text style={[styles.dropName, isActive && styles.dropNameActive]}>
                                        {loc.name}
                                    </Text>
                                    <Text style={styles.dropArea}>{loc.area}</Text>
                                </View>
                                {isActive && <Text style={styles.dropCheck}>✓</Text>}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            )}
        </View>
    );

    return (
        <View style={styles.root}>
            <LinearGradient
                colors={['#FFFBF5', '#FFF8F0', '#F8F6F4']}
                style={StyleSheet.absoluteFillObject}
            />
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
            <Header title="Taxi Booking" subtitle="Book a ride in Douala" onBack={() => navigation.goBack()} />

            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
                {/* ── Map Preview ──────────────────────────────── */}
                <View style={styles.mapWrap}>
                    <FakeMapPreview
                        from={pickup?.name || 'Pickup'}
                        to={destination?.name || 'Destination'}
                        distance={distance || null}
                    />
                </View>

                {/* ── Location Inputs ──────────────────────────── */}
                <View style={styles.inputsCard}>
                    {/* Decorative route line */}
                    <View style={styles.routeLine}>
                        <View style={[styles.routeDot, { backgroundColor: COLORS.success }]} />
                        <View style={styles.routeDash} />
                        <View style={[styles.routeDot, { backgroundColor: COLORS.danger }]} />
                    </View>

                    <View style={styles.inputsBody}>
                        <LocationInput
                            label="Pickup Location"
                            emoji="🟢"
                            selected={pickup}
                            onSelect={(i) => { setPickupIdx(i); setShowPickupList(false); }}
                            expanded={showPickupList}
                            onToggle={() => { setShowPickupList(!showPickupList); setShowDestList(false); }}
                            excludeId={destination?.id}
                        />

                        <LocationInput
                            label="Destination"
                            emoji="🔴"
                            selected={destination}
                            onSelect={(i) => { setDestIdx(i); setShowDestList(false); }}
                            expanded={showDestList}
                            onToggle={() => { setShowDestList(!showDestList); setShowPickupList(false); }}
                            excludeId={pickup?.id}
                        />
                    </View>
                </View>

                {/* ── Same-location warning ────────────────────── */}
                {pickup && destination && pickup.id === destination.id && (
                    <View style={styles.warningBanner}>
                        <Text style={styles.warningText}>⚠️  Pickup and destination are the same</Text>
                    </View>
                )}

                {/* ── Route Summary ────────────────────────────── */}
                {routeReady && (
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>Trip Estimate</Text>

                        {/* Distance */}
                        <View style={styles.summaryRow}>
                            <View style={styles.summaryIcon}>
                                <Text style={styles.summaryEmoji}>📏</Text>
                            </View>
                            <View style={styles.summaryInfo}>
                                <Text style={styles.summaryLabel}>Estimated Distance</Text>
                                <Text style={styles.summaryValue}>{distance} km</Text>
                            </View>
                        </View>

                        <View style={styles.summaryDivider} />

                        {/* Price breakdown */}
                        <View style={styles.summaryRow}>
                            <View style={styles.summaryIcon}>
                                <Text style={styles.summaryEmoji}>💰</Text>
                            </View>
                            <View style={styles.summaryInfo}>
                                <Text style={styles.summaryLabel}>Price Breakdown</Text>
                                <View style={styles.breakdownWrap}>
                                    <View style={styles.breakdownRow}>
                                        <Text style={styles.breakdownKey}>Base fare</Text>
                                        <Text style={styles.breakdownVal}>500 XAF</Text>
                                    </View>
                                    <View style={styles.breakdownRow}>
                                        <Text style={styles.breakdownKey}>{distance} km × 300 XAF</Text>
                                        <Text style={styles.breakdownVal}>{(distance * 300).toLocaleString()} XAF</Text>
                                    </View>
                                    <View style={[styles.breakdownRow, styles.breakdownTotal]}>
                                        <Text style={styles.totalKey}>Total</Text>
                                        <Text style={styles.totalVal}>{price.toLocaleString()} XAF</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={styles.summaryDivider} />

                        {/* Driver */}
                        {driver && (
                            <View style={styles.summaryRow}>
                                <View style={[styles.summaryIcon, styles.driverIcon]}>
                                    <Text style={styles.summaryEmoji}>{driver.avatar}</Text>
                                </View>
                                <View style={styles.summaryInfo}>
                                    <Text style={styles.summaryLabel}>Assigned Driver</Text>
                                    <Text style={styles.driverName}>{driver.driverName}</Text>
                                    <Text style={styles.driverMeta}>
                                        {driver.carModel}  ·  {driver.plate}  ·  ⭐ {driver.rating}
                                    </Text>
                                    <View style={styles.etaBadge}>
                                        <Text style={styles.etaText}>🕐  Arrives in {driver.eta}</Text>
                                    </View>
                                </View>
                            </View>
                        )}
                    </View>
                )}

                {/* ── Payment Methods ──────────────────────────── */}
                {routeReady && (
                    <PaymentMethods
                        selected={paymentMethod}
                        onSelect={setPaymentMethod}
                        style={{ marginBottom: SPACING.lg }}
                    />
                )}

                {/* ── Confirm Button ───────────────────────────── */}
                {routeReady && paymentMethod && (
                    <TouchableOpacity activeOpacity={0.85} onPress={handleConfirm}>
                        <LinearGradient
                            colors={COLORS.gradientTaxi}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.confirmBtn}
                        >
                            <Text style={styles.confirmIcon}>🚖</Text>
                            <View>
                                <Text style={styles.confirmLabel}>Confirm Booking</Text>
                                <Text style={styles.confirmPrice}>{price.toLocaleString()} XAF</Text>
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>
                )}

                {/* ── Empty state ──────────────────────────────── */}
                {!routeReady && (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyEmoji}>🗺️</Text>
                        <Text style={styles.emptyTitle}>Select your route</Text>
                        <Text style={styles.emptyDesc}>
                            Choose a pickup location and destination to see the estimated fare
                        </Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

/* ─── Styles ──────────────────────────────────────────── */
const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: COLORS.bg },
    scroll: { padding: SPACING.xl, paddingBottom: 80 },

    /* map */
    mapWrap: { marginBottom: SPACING.lg },

    /* ── inputs card ─────────────────────────────────────── */
    inputsCard: {
        flexDirection: 'row',
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    routeLine: {
        alignItems: 'center',
        width: 20,
        paddingTop: 28,
        marginRight: SPACING.md,
    },
    routeDot: { width: 10, height: 10, borderRadius: 5 },
    routeDash: {
        width: 2,
        flex: 1,
        backgroundColor: COLORS.border,
        marginVertical: 4,
    },
    inputsBody: { flex: 1 },

    /* ── location input ──────────────────────────────────── */
    inputGroup: { marginBottom: SPACING.md },
    inputLabel: { fontSize: FONTS.caption, color: COLORS.textMuted, marginBottom: 6, fontWeight: FONTS.medium, textTransform: 'uppercase', letterSpacing: 0.5 },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.bgInput,
        borderRadius: RADIUS.md,
        paddingVertical: 12,
        paddingHorizontal: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    inputBoxActive: { borderColor: COLORS.taxi },
    inputEmoji: { fontSize: 14, marginRight: 10 },
    inputValue: { flex: 1, fontSize: FONTS.body, color: COLORS.textPrimary },
    inputPlaceholder: { color: COLORS.textMuted },
    inputChevron: { fontSize: 10, color: COLORS.textMuted, marginLeft: 8 },

    /* ── dropdown ────────────────────────────────────────── */
    dropdown: {
        marginTop: 6,
        backgroundColor: COLORS.bgElevated,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        overflow: 'hidden',
    },
    dropItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 11,
        paddingHorizontal: SPACING.md,
        borderBottomWidth: 1,
        borderColor: COLORS.divider,
    },
    dropItemActive: { backgroundColor: 'rgba(251,191,36,0.08)' },
    dropDot: {
        width: 8, height: 8, borderRadius: 4,
        backgroundColor: COLORS.border, marginRight: SPACING.sm,
    },
    dropDotActive: { backgroundColor: COLORS.taxi },
    dropTextWrap: { flex: 1 },
    dropName: { fontSize: FONTS.body, color: COLORS.textPrimary },
    dropNameActive: { fontWeight: FONTS.semiBold, color: COLORS.taxi },
    dropArea: { fontSize: FONTS.caption, color: COLORS.textMuted, marginTop: 1 },
    dropCheck: { fontSize: 14, color: COLORS.taxi, fontWeight: FONTS.bold },

    /* ── warning ─────────────────────────────────────────── */
    warningBanner: {
        backgroundColor: 'rgba(239,68,68,0.08)',
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: 'rgba(239,68,68,0.2)',
    },
    warningText: { fontSize: FONTS.small, color: COLORS.danger, textAlign: 'center' },

    /* ── summary card ────────────────────────────────────── */
    summaryCard: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.lg,
        padding: SPACING.xl,
        marginBottom: SPACING.xl,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    summaryTitle: {
        fontSize: FONTS.h3,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        marginBottom: SPACING.xl,
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    summaryIcon: {
        width: 40, height: 40, borderRadius: RADIUS.md,
        backgroundColor: COLORS.bgElevated,
        justifyContent: 'center', alignItems: 'center',
        marginRight: SPACING.md,
    },
    driverIcon: { width: 44, height: 44, borderRadius: 22 },
    summaryEmoji: { fontSize: 18 },
    summaryInfo: { flex: 1 },
    summaryLabel: { fontSize: FONTS.caption, color: COLORS.textMuted, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.3 },
    summaryValue: { fontSize: FONTS.h2, fontWeight: FONTS.bold, color: COLORS.textPrimary },
    summaryDivider: {
        height: 1,
        backgroundColor: COLORS.divider,
        marginVertical: SPACING.lg,
    },

    /* ── price breakdown ─────────────────────────────────── */
    breakdownWrap: { marginTop: 4 },
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 5,
    },
    breakdownKey: { fontSize: FONTS.small, color: COLORS.textSecondary },
    breakdownVal: { fontSize: FONTS.small, color: COLORS.textSecondary },
    breakdownTotal: {
        marginTop: 6,
        paddingTop: 8,
        borderTopWidth: 1,
        borderColor: COLORS.border,
    },
    totalKey: { fontSize: FONTS.body, fontWeight: FONTS.bold, color: COLORS.textPrimary },
    totalVal: { fontSize: FONTS.h3, fontWeight: FONTS.bold, color: COLORS.taxi },

    /* ── driver ──────────────────────────────────────────── */
    driverName: { fontSize: FONTS.body, fontWeight: FONTS.semiBold, color: COLORS.textPrimary },
    driverMeta: { fontSize: FONTS.caption, color: COLORS.textSecondary, marginTop: 3 },
    etaBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(34,197,94,0.1)',
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: RADIUS.pill,
        marginTop: 8,
    },
    etaText: { fontSize: FONTS.caption, color: COLORS.success, fontWeight: FONTS.semiBold },

    /* ── confirm button ──────────────────────────────────── */
    confirmBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: RADIUS.lg,
        marginBottom: SPACING.lg,
    },
    confirmIcon: { fontSize: 22, marginRight: SPACING.md },
    confirmLabel: { fontSize: FONTS.body, fontWeight: FONTS.bold, color: COLORS.bg },
    confirmPrice: { fontSize: FONTS.caption, color: COLORS.bg, opacity: 0.7, marginTop: 1 },

    /* ── empty state ─────────────────────────────────────── */
    emptyState: {
        alignItems: 'center',
        paddingVertical: SPACING.huge,
        paddingHorizontal: SPACING.xxl,
    },
    emptyEmoji: { fontSize: 44, marginBottom: SPACING.md },
    emptyTitle: { fontSize: FONTS.h3, fontWeight: FONTS.bold, color: COLORS.textPrimary, marginBottom: 8 },
    emptyDesc: { fontSize: FONTS.body, color: COLORS.textMuted, textAlign: 'center', lineHeight: FONTS.lhBody },
});
