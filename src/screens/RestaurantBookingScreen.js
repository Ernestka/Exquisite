/**
 * RestaurantBookingScreen.js — Reserve a table in Douala
 *
 * Pitch-ready dark UI with large image placeholders, speciality
 * tags, cuisine badges, guest stepper, time-slot picker, and a
 * gradient "Reserve" CTA → ConfirmationScreen.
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
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';
import Header from '../components/Header';
import PaymentMethods, { PAYMENT_OPTIONS } from '../components/PaymentMethods';
import { RESTAURANTS, TIME_SLOTS } from '../data/mockData';

/* ── palette shortcuts ────────────────────────────────── */
const ACCENT = COLORS.restaurant;          // #FB7185
const GRAD = COLORS.gradientRestaurant;  // ['#FB7185','#F43F5E']

/* ── Real restaurant images from Unsplash ───────── */
const RESTAURANT_IMAGES = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80',
];

const CUISINE_FILTERS = ['All', 'African', 'French', 'Italian', 'Seafood'];

/* ── cuisine emojis ───────────────────────────────────── */
const CUISINE_EMOJI = {
    African: '🍲',
    French: '🥐',
    Italian: '🍝',
    Seafood: '🦐',
};

export default function RestaurantBookingScreen({ navigation }) {
    const [cuisineFilter, setCuisineFilter] = useState('All');
    const [selectedId, setSelectedId] = useState(null);
    const [guests, setGuests] = useState(2);
    const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[3]); // default 19:00
    const [paymentMethod, setPaymentMethod] = useState(null);

    /* ── filtering ──────────────────────────────────────── */
    const filtered = useMemo(() => {
        return RESTAURANTS.filter(
            (r) => cuisineFilter === 'All' || r.cuisine === cuisineFilter,
        );
    }, [cuisineFilter]);

    const selected = useMemo(
        () => RESTAURANTS.find((r) => r.id === selectedId) || null,
        [selectedId],
    );

    const estimatedTotal = selected ? selected.avgPrice * guests : 0;

    /* ── confirm handler ────────────────────────────────── */
    const handleConfirm = useCallback(() => {
        if (!selected) return;
        navigation.navigate('Confirmation', {
            type: 'restaurant',
            title: `Reservation — ${selected.name}`,
            details: [
                { label: 'Restaurant', value: selected.name },
                { label: 'Location', value: `${selected.location}, Douala` },
                { label: 'Cuisine', value: selected.cuisine },
                { label: 'Guests', value: `${guests}` },
                { label: 'Time', value: timeSlot },
                { label: 'Avg. price / person', value: `${selected.avgPrice.toLocaleString()} XAF` },
                { label: 'Payment', value: PAYMENT_OPTIONS.find(p => p.id === paymentMethod)?.name || 'Not selected' },
            ],
            total: `${estimatedTotal.toLocaleString()} XAF (est.)`,
            emoji: '🍽️',
            paymentMethod,
        });
    }, [selected, guests, timeSlot, estimatedTotal, navigation, paymentMethod]);

    return (
        <View style={s.root}>
            <LinearGradient
                colors={['#FFF9F5', '#FDF8F4', '#F8F6F4']}
                style={StyleSheet.absoluteFillObject}
            />
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
            <Header
                title="Restaurants"
                subtitle="Reserve a table in Douala"
                onBack={() => navigation.goBack()}
            />

            <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                {/* ── Cuisine filter chips ────────────────────── */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={s.chipRow}
                >
                    {CUISINE_FILTERS.map((c) => {
                        const active = c === cuisineFilter;
                        const emoji = CUISINE_EMOJI[c] || '🍴';
                        return (
                            <TouchableOpacity
                                key={c}
                                style={[s.chip, active && s.chipActive]}
                                onPress={() => setCuisineFilter(c)}
                                activeOpacity={0.8}
                            >
                                <Text style={[s.chipText, active && s.chipTextActive]}>
                                    {c === 'All' ? c : `${emoji}  ${c}`}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* ── Restaurant cards ─────────────────────────── */}
                {filtered.map((r, idx) => {
                    const isSel = r.id === selectedId;
                    const imageUrl = RESTAURANT_IMAGES[idx % RESTAURANT_IMAGES.length];

                    return (
                        <TouchableOpacity
                            key={r.id}
                            style={[s.card, isSel && s.cardSelected]}
                            activeOpacity={0.88}
                            onPress={() => setSelectedId(isSel ? null : r.id)}
                        >
                            {/* ── Restaurant Image ── */}
                            <View style={s.imgWrap}>
                                <Image
                                    source={{ uri: imageUrl }}
                                    style={s.cardImage}
                                    contentFit="cover"
                                    transition={300}
                                />
                                {/* Gradient overlay for text readability */}
                                <LinearGradient
                                    colors={['transparent', 'rgba(0,0,0,0.6)']}
                                    style={s.imgOverlay}
                                />

                                {/* Cuisine badge */}
                                <View style={s.cuisineBadge}>
                                    <Text style={s.cuisineBadgeEmoji}>{CUISINE_EMOJI[r.cuisine] || '🍴'}</Text>
                                    <Text style={s.cuisineBadgeText}>{r.cuisine}</Text>
                                </View>

                                {/* Price range badge */}
                                <View style={s.priceRangeBadge}>
                                    <Text style={s.priceRangeText}>{r.priceRange}</Text>
                                </View>

                                {/* Avg price badge */}
                                <LinearGradient
                                    colors={GRAD}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={s.priceBadge}
                                >
                                    <Text style={s.priceBadgeText}>
                                        ~{r.avgPrice.toLocaleString()} XAF
                                    </Text>
                                    <Text style={s.priceBadgeSub}>/person</Text>
                                </LinearGradient>
                            </View>

                            {/* ── Card body ── */}
                            <View style={s.cardBody}>
                                <View style={s.cardHeader}>
                                    <View style={s.cardTitleWrap}>
                                        <Text style={s.cardTitle} numberOfLines={1}>{r.name}</Text>
                                        <Text style={s.cardLocation}>📍 {r.location}, Douala</Text>
                                    </View>
                                    <View style={s.ratingPill}>
                                        <Text style={s.ratingText}>⭐ {r.rating}</Text>
                                    </View>
                                </View>

                                {/* Hours */}
                                <Text style={s.hours}>🕐 {r.hours}</Text>

                                {/* Specialties tags */}
                                <View style={s.tagRow}>
                                    {(r.specialties || []).slice(0, 3).map((spec, i) => (
                                        <View key={i} style={s.tagPill}>
                                            <Text style={s.tagText}>{spec}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* Tables & capacity */}
                                <View style={s.metaRow}>
                                    <View style={s.metaItem}>
                                        <Text style={s.metaIcon}>🪑</Text>
                                        <Text style={s.metaVal}>{r.tables} tables</Text>
                                    </View>
                                    <View style={s.metaItem}>
                                        <Text style={s.metaIcon}>👥</Text>
                                        <Text style={s.metaVal}>Max {r.maxGuests}/table</Text>
                                    </View>
                                </View>

                                {/* Book button */}
                                <TouchableOpacity
                                    activeOpacity={0.85}
                                    onPress={() => setSelectedId(r.id)}
                                    style={s.bookBtnWrap}
                                >
                                    <LinearGradient
                                        colors={isSel ? GRAD : [COLORS.bgElevated, COLORS.bgElevated]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={s.bookBtn}
                                    >
                                        <Text style={[s.bookBtnText, isSel && s.bookBtnTextActive]}>
                                            {isSel ? '✓  Selected' : 'Reserve a Table'}
                                        </Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    );
                })}

                {/* ── No results ──────────────────────────────── */}
                {filtered.length === 0 && (
                    <View style={s.emptyState}>
                        <Text style={s.emptyEmoji}>🔍</Text>
                        <Text style={s.emptyTitle}>No restaurants match</Text>
                        <Text style={s.emptyDesc}>Try another cuisine filter</Text>
                    </View>
                )}

                {/* ── Booking summary ─────────────────────────── */}
                {selected && (
                    <View style={s.summaryCard}>
                        <Text style={s.summaryTitle}>Your Reservation</Text>

                        {/* Restaurant recap */}
                        <View style={s.recapRow}>
                            <View style={s.recapDot} />
                            <View style={s.recapInfo}>
                                <Text style={s.recapName}>{selected.name}</Text>
                                <Text style={s.recapSub}>
                                    {selected.location} · {selected.cuisine} · ⭐ {selected.rating}
                                </Text>
                            </View>
                        </View>

                        <View style={s.divider} />

                        {/* Guest stepper */}
                        <View style={s.optionRow}>
                            <View>
                                <Text style={s.optionLabel}>Number of Guests</Text>
                                <Text style={s.optionSub}>Max {selected.maxGuests} per table</Text>
                            </View>
                            <View style={s.stepper}>
                                <TouchableOpacity
                                    style={s.stepBtn}
                                    onPress={() => setGuests(Math.max(1, guests - 1))}
                                >
                                    <Text style={s.stepBtnText}>−</Text>
                                </TouchableOpacity>
                                <Text style={s.guestCount}>{guests}</Text>
                                <TouchableOpacity
                                    style={s.stepBtn}
                                    onPress={() => setGuests(Math.min(selected.maxGuests, guests + 1))}
                                >
                                    <Text style={s.stepBtnText}>+</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={s.divider} />

                        {/* Time-slot picker */}
                        <Text style={s.sectionLabel}>Pick a Time</Text>
                        <View style={s.timeGrid}>
                            {TIME_SLOTS.map((t) => {
                                const active = t === timeSlot;
                                return (
                                    <TouchableOpacity
                                        key={t}
                                        style={[s.timeChip, active && s.timeChipActive]}
                                        onPress={() => setTimeSlot(t)}
                                        activeOpacity={0.8}
                                    >
                                        <Text style={[s.timeText, active && s.timeTextActive]}>{t}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        <View style={s.divider} />

                        {/* Price breakdown */}
                        <View style={s.breakdownRow}>
                            <Text style={s.breakdownKey}>
                                {guests} guest{guests > 1 ? 's' : ''} × {selected.avgPrice.toLocaleString()} XAF
                            </Text>
                            <Text style={s.breakdownVal}>{estimatedTotal.toLocaleString()} XAF</Text>
                        </View>
                        <View style={s.breakdownRow}>
                            <Text style={s.breakdownKey}>Reservation fee</Text>
                            <Text style={[s.breakdownVal, { color: COLORS.success }]}>Free</Text>
                        </View>
                        <View style={[s.breakdownRow, s.totalRow]}>
                            <Text style={s.totalKey}>Estimated Total</Text>
                            <Text style={s.totalVal}>{estimatedTotal.toLocaleString()} XAF</Text>
                        </View>

                        {/* Payment Methods */}
                        <PaymentMethods
                            selected={paymentMethod}
                            onSelect={setPaymentMethod}
                            style={{ marginTop: SPACING.lg }}
                        />

                        {/* Confirm CTA */}
                        {paymentMethod && (
                            <TouchableOpacity activeOpacity={0.85} onPress={handleConfirm}>
                                <LinearGradient
                                    colors={GRAD}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={s.confirmBtn}
                                >
                                    <Text style={s.confirmIcon}>🍽️</Text>
                                    <View>
                                        <Text style={s.confirmLabel}>Confirm Reservation</Text>
                                        <Text style={s.confirmPrice}>
                                            {guests} guest{guests > 1 ? 's' : ''} · {timeSlot}
                                        </Text>
                                    </View>
                                </LinearGradient>
                            </TouchableOpacity>)}                    </View>
                )}
            </ScrollView>
        </View>
    );
}

/* ═══════════════════════════════════════════════════════════════
   STYLES
   ═══════════════════════════════════════════════════════════════ */
const s = StyleSheet.create({
    root: { flex: 1, backgroundColor: COLORS.bg },
    scroll: { padding: SPACING.xl, paddingBottom: 80 },

    /* ── chips ─────────────────────────────────────────────── */
    chipRow: { marginBottom: SPACING.lg, paddingRight: SPACING.lg },
    chip: {
        paddingVertical: 8,
        paddingHorizontal: SPACING.lg,
        borderRadius: RADIUS.pill,
        backgroundColor: COLORS.bgCard,
        marginRight: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    chipActive: { backgroundColor: ACCENT, borderColor: ACCENT },
    chipText: { fontSize: FONTS.small, color: COLORS.textSecondary },
    chipTextActive: { color: COLORS.white, fontWeight: FONTS.bold },

    /* ── card ───────────────────────────────────────────────── */
    card: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.lg,
        overflow: 'hidden',
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    cardSelected: { borderColor: ACCENT },

    /* image area */
    imgWrap: { position: 'relative', height: 160 },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    imgOverlay: {
        ...StyleSheet.absoluteFillObject,
    },

    /* floating badges */
    cuisineBadge: {
        position: 'absolute',
        top: 12,
        left: 12,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderRadius: RADIUS.pill,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    cuisineBadgeEmoji: { fontSize: 12, marginRight: 5 },
    cuisineBadgeText: { fontSize: FONTS.caption, color: COLORS.white, fontWeight: FONTS.semiBold },
    priceRangeBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: RADIUS.pill,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    priceRangeText: { fontSize: 11 },
    priceBadge: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        flexDirection: 'row',
        alignItems: 'baseline',
        borderRadius: RADIUS.sm,
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    priceBadgeText: { fontSize: FONTS.body, fontWeight: FONTS.bold, color: COLORS.white },
    priceBadgeSub: { fontSize: FONTS.caption, color: 'rgba(255,255,255,0.65)', marginLeft: 3 },

    /* card body */
    cardBody: { padding: SPACING.lg },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    cardTitleWrap: { flex: 1, marginRight: SPACING.sm },
    cardTitle: { fontSize: FONTS.h4, fontWeight: FONTS.bold, color: COLORS.textPrimary },
    cardLocation: { fontSize: FONTS.small, color: COLORS.textMuted, marginTop: 3 },
    ratingPill: {
        backgroundColor: COLORS.bgElevated,
        borderRadius: RADIUS.pill,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    ratingText: { fontSize: FONTS.small, color: COLORS.textPrimary, fontWeight: FONTS.semiBold },

    /* hours */
    hours: { fontSize: FONTS.caption, color: COLORS.textSecondary, marginTop: 8 },

    /* specialty tags */
    tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
    tagPill: {
        backgroundColor: 'rgba(251,113,133,0.08)',
        borderRadius: RADIUS.pill,
        paddingVertical: 4,
        paddingHorizontal: 10,
        marginRight: 6,
        marginBottom: 6,
        borderWidth: 1,
        borderColor: 'rgba(251,113,133,0.15)',
    },
    tagText: { fontSize: FONTS.caption, color: ACCENT },

    /* meta row */
    metaRow: { flexDirection: 'row', marginTop: 10, gap: 16 },
    metaItem: { flexDirection: 'row', alignItems: 'center' },
    metaIcon: { fontSize: 13, marginRight: 5 },
    metaVal: { fontSize: FONTS.caption, color: COLORS.textMuted },

    /* book button */
    bookBtnWrap: { marginTop: SPACING.lg },
    bookBtn: {
        paddingVertical: 12,
        borderRadius: RADIUS.md,
        alignItems: 'center',
    },
    bookBtnText: { fontSize: FONTS.body, fontWeight: FONTS.medium, color: COLORS.textSecondary },
    bookBtnTextActive: { color: COLORS.white, fontWeight: FONTS.bold },

    /* ── empty state ───────────────────────────────────────── */
    emptyState: { alignItems: 'center', paddingVertical: SPACING.huge },
    emptyEmoji: { fontSize: 44, marginBottom: SPACING.md },
    emptyTitle: { fontSize: FONTS.h3, fontWeight: FONTS.bold, color: COLORS.textPrimary, marginBottom: 6 },
    emptyDesc: { fontSize: FONTS.body, color: COLORS.textMuted },

    /* ── summary card ──────────────────────────────────────── */
    summaryCard: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.lg,
        padding: SPACING.xl,
        marginTop: SPACING.sm,
        marginBottom: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    summaryTitle: {
        fontSize: FONTS.h3,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        marginBottom: SPACING.xl,
    },
    recapRow: { flexDirection: 'row', alignItems: 'center' },
    recapDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: ACCENT,
        marginRight: SPACING.md,
    },
    recapInfo: { flex: 1 },
    recapName: { fontSize: FONTS.body, fontWeight: FONTS.semiBold, color: COLORS.textPrimary },
    recapSub: { fontSize: FONTS.caption, color: COLORS.textMuted, marginTop: 2 },

    divider: { height: 1, backgroundColor: COLORS.divider, marginVertical: SPACING.lg },

    /* guest stepper */
    optionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    optionLabel: { fontSize: FONTS.body, fontWeight: FONTS.semiBold, color: COLORS.textPrimary },
    optionSub: { fontSize: FONTS.caption, color: COLORS.textMuted, marginTop: 3 },
    stepper: { flexDirection: 'row', alignItems: 'center' },
    stepBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: COLORS.bgElevated,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    stepBtnText: { fontSize: 20, color: COLORS.textPrimary, fontWeight: FONTS.bold },
    guestCount: {
        fontSize: FONTS.h2,
        fontWeight: FONTS.bold,
        color: ACCENT,
        marginHorizontal: SPACING.xl,
    },

    /* time slots */
    sectionLabel: {
        fontSize: FONTS.body,
        fontWeight: FONTS.semiBold,
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
    },
    timeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    timeChip: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: RADIUS.pill,
        backgroundColor: COLORS.bgElevated,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    timeChipActive: { backgroundColor: ACCENT, borderColor: ACCENT },
    timeText: { fontSize: FONTS.small, color: COLORS.textSecondary },
    timeTextActive: { color: COLORS.white, fontWeight: FONTS.bold },

    /* price breakdown */
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 5,
    },
    breakdownKey: { fontSize: FONTS.small, color: COLORS.textSecondary },
    breakdownVal: { fontSize: FONTS.small, color: COLORS.textSecondary },
    totalRow: {
        marginTop: 8,
        paddingTop: 10,
        borderTopWidth: 1,
        borderColor: COLORS.border,
    },
    totalKey: { fontSize: FONTS.body, fontWeight: FONTS.bold, color: COLORS.textPrimary },
    totalVal: { fontSize: FONTS.h3, fontWeight: FONTS.bold, color: ACCENT },

    /* confirm CTA */
    confirmBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: RADIUS.lg,
        marginTop: SPACING.lg,
    },
    confirmIcon: { fontSize: 22, marginRight: SPACING.md },
    confirmLabel: { fontSize: FONTS.body, fontWeight: FONTS.bold, color: COLORS.white },
    confirmPrice: { fontSize: FONTS.caption, color: 'rgba(255,255,255,0.65)', marginTop: 1 },
});
