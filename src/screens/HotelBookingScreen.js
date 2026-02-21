/**
 * HotelBookingScreen.js — Browse & book hotels in Douala
 *
 * Pitch-ready dark UI with large image placeholders,
 * floating star & price badges, amenity pills, nights stepper,
 * and a gradient "Book Now" CTA → ConfirmationScreen.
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
import { HOTELS } from '../data/mockData';

/* ── palette shortcuts ────────────────────────────────── */
const ACCENT = COLORS.hotel;          // #818CF8
const GRAD = COLORS.gradientHotel;  // ['#818CF8','#6366F1']

/* ── Real hotel images from Unsplash ────────────── */
const HOTEL_IMAGES = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80',
];

const FILTERS = ['All', '5★ Luxe', '4★+', 'Pool', 'Wi-Fi', 'Budget'];

/* ── star rendering ───────────────────────────────────── */
const renderStars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

export default function HotelBookingScreen({ navigation }) {
    const [filter, setFilter] = useState('All');
    const [selectedId, setSelectedId] = useState(null);
    const [nights, setNights] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState(null);

    /* ── filtering ──────────────────────────────────────── */
    const filtered = useMemo(() => {
        return HOTELS.filter((h) => {
            if (filter === 'All') return true;
            if (filter === '5★ Luxe') return h.stars === 5;
            if (filter === '4★+') return h.rating >= 4;
            if (filter === 'Pool') return h.amenities?.some(a => /pisci|pool/i.test(a));
            if (filter === 'Wi-Fi') return h.amenities?.some(a => /wi-?fi/i.test(a));
            if (filter === 'Budget') return h.pricePerNight <= 50000;
            return true;
        });
    }, [filter]);

    const selected = useMemo(
        () => HOTELS.find((h) => h.id === selectedId) || null,
        [selectedId],
    );

    const total = selected ? selected.pricePerNight * nights : 0;

    /* ── confirm handler ────────────────────────────────── */
    const handleConfirm = useCallback(() => {
        if (!selected) return;
        navigation.navigate('Confirmation', {
            type: 'hotel',
            title: `Hotel — ${selected.name}`,
            details: [
                { label: 'Hotel', value: selected.name },
                { label: 'Location', value: `${selected.location}, Douala` },
                { label: 'Stars', value: renderStars(selected.stars) },
                { label: 'Rating', value: `⭐ ${selected.rating}` },
                { label: 'Nights', value: `${nights}` },
                { label: 'Price / night', value: `${selected.pricePerNight.toLocaleString()} XAF` },
                { label: 'Payment', value: PAYMENT_OPTIONS.find(p => p.id === paymentMethod)?.name || 'Not selected' },
            ],
            total: `${total.toLocaleString()} XAF`,
            emoji: '🏨',
            paymentMethod,
        });
    }, [selected, nights, total, navigation]);

    return (
        <View style={s.root}>
            <LinearGradient
                colors={['#F8F5FF', '#FAF8FC', '#F8F6F4']}
                style={StyleSheet.absoluteFillObject}
            />
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
            <Header
                title="Hotels"
                subtitle="Find your perfect stay in Douala"
                onBack={() => navigation.goBack()}
            />

            <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                {/* ── Filter chips ────────────────────────────── */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={s.chipRow}
                >
                    {FILTERS.map((f) => {
                        const active = f === filter;
                        return (
                            <TouchableOpacity
                                key={f}
                                style={[s.chip, active && s.chipActive]}
                                onPress={() => setFilter(f)}
                                activeOpacity={0.8}
                            >
                                <Text style={[s.chipText, active && s.chipTextActive]}>{f}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* ── Hotel cards ─────────────────────────────── */}
                {filtered.map((h, idx) => {
                    const isSel = h.id === selectedId;
                    const imageUrl = HOTEL_IMAGES[idx % HOTEL_IMAGES.length];

                    return (
                        <TouchableOpacity
                            key={h.id}
                            style={[s.card, isSel && s.cardSelected]}
                            activeOpacity={0.88}
                            onPress={() => setSelectedId(isSel ? null : h.id)}
                        >
                            {/* ── Hotel Image ── */}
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

                                {/* Star badge */}
                                <View style={s.starBadge}>
                                    <Text style={s.starBadgeText}>{renderStars(h.stars)}</Text>
                                </View>

                                {/* Price badge */}
                                <LinearGradient
                                    colors={GRAD}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={s.priceBadge}
                                >
                                    <Text style={s.priceBadgeText}>
                                        {h.pricePerNight.toLocaleString()} XAF
                                    </Text>
                                    <Text style={s.priceBadgeSub}>/night</Text>
                                </LinearGradient>
                            </View>

                            {/* ── Card body ── */}
                            <View style={s.cardBody}>
                                <View style={s.cardHeader}>
                                    <View style={s.cardTitleWrap}>
                                        <Text style={s.cardTitle} numberOfLines={1}>{h.name}</Text>
                                        <Text style={s.cardLocation}>📍 {h.location}, Douala</Text>
                                    </View>
                                    <View style={s.ratingPill}>
                                        <Text style={s.ratingText}>⭐ {h.rating}</Text>
                                    </View>
                                </View>

                                {/* Amenity tags */}
                                <View style={s.amenRow}>
                                    {(h.amenities || []).slice(0, 4).map((a, i) => (
                                        <View key={i} style={s.amenPill}>
                                            <Text style={s.amenText}>{a}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* Category + rooms */}
                                <View style={s.metaRow}>
                                    {h.category && (
                                        <View style={[s.catPill, isSel && s.catPillActive]}>
                                            <Text style={[s.catText, isSel && s.catTextActive]}>{h.category}</Text>
                                        </View>
                                    )}
                                    <Text style={s.roomsMeta}>{h.rooms} rooms available</Text>
                                </View>

                                {/* ── Book button ── */}
                                <TouchableOpacity
                                    activeOpacity={0.85}
                                    onPress={() => setSelectedId(h.id)}
                                    style={s.bookBtnWrap}
                                >
                                    <LinearGradient
                                        colors={isSel ? GRAD : [COLORS.bgElevated, COLORS.bgElevated]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={s.bookBtn}
                                    >
                                        <Text style={[s.bookBtnText, isSel && s.bookBtnTextActive]}>
                                            {isSel ? '✓  Selected' : 'Book This Hotel'}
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
                        <Text style={s.emptyTitle}>No hotels match this filter</Text>
                        <Text style={s.emptyDesc}>Try another category</Text>
                    </View>
                )}

                {/* ── Booking summary ─────────────────────────── */}
                {selected && (
                    <View style={s.summaryCard}>
                        <Text style={s.summaryTitle}>Your Stay</Text>

                        {/* Selected hotel recap */}
                        <View style={s.recapRow}>
                            <View style={s.recapDot} />
                            <View style={s.recapInfo}>
                                <Text style={s.recapName}>{selected.name}</Text>
                                <Text style={s.recapSub}>{selected.location}, Douala · {renderStars(selected.stars)}</Text>
                            </View>
                        </View>

                        <View style={s.divider} />

                        {/* Nights stepper */}
                        <View style={s.nightRow}>
                            <View>
                                <Text style={s.nightLabel}>Number of Nights</Text>
                                <Text style={s.nightSub}>
                                    {selected.pricePerNight.toLocaleString()} XAF × {nights} night{nights > 1 ? 's' : ''}
                                </Text>
                            </View>
                            <View style={s.stepper}>
                                <TouchableOpacity
                                    style={s.stepBtn}
                                    onPress={() => setNights(Math.max(1, nights - 1))}
                                >
                                    <Text style={s.stepBtnText}>−</Text>
                                </TouchableOpacity>
                                <Text style={s.nightCount}>{nights}</Text>
                                <TouchableOpacity
                                    style={s.stepBtn}
                                    onPress={() => setNights(nights + 1)}
                                >
                                    <Text style={s.stepBtnText}>+</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={s.divider} />

                        {/* Price breakdown */}
                        <View style={s.breakdownRow}>
                            <Text style={s.breakdownKey}>Room ({nights} night{nights > 1 ? 's' : ''})</Text>
                            <Text style={s.breakdownVal}>{total.toLocaleString()} XAF</Text>
                        </View>
                        <View style={s.breakdownRow}>
                            <Text style={s.breakdownKey}>Service fee</Text>
                            <Text style={[s.breakdownVal, { color: COLORS.success }]}>Free</Text>
                        </View>
                        <View style={[s.breakdownRow, s.totalRow]}>
                            <Text style={s.totalKey}>Total</Text>
                            <Text style={s.totalVal}>{total.toLocaleString()} XAF</Text>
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
                                    <Text style={s.confirmIcon}>🏨</Text>
                                    <View>
                                        <Text style={s.confirmLabel}>Confirm Booking</Text>
                                        <Text style={s.confirmPrice}>{total.toLocaleString()} XAF · {nights} night{nights > 1 ? 's' : ''}</Text>
                                    </View>
                                </LinearGradient>
                            </TouchableOpacity>
                        )}
                    </View>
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
    cardSelected: {
        borderColor: ACCENT,
    },

    /* image area */
    imgWrap: { position: 'relative', height: 180 },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    imgOverlay: {
        ...StyleSheet.absoluteFillObject,
    },

    /* floating badges */
    starBadge: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderRadius: RADIUS.pill,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    starBadgeText: { fontSize: 11, color: '#FBBF24', letterSpacing: 1 },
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

    /* amenities */
    amenRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: SPACING.md },
    amenPill: {
        backgroundColor: COLORS.bgElevated,
        borderRadius: RADIUS.pill,
        paddingVertical: 4,
        paddingHorizontal: 10,
        marginRight: 6,
        marginBottom: 6,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    amenText: { fontSize: FONTS.caption, color: COLORS.textSecondary },

    /* meta row */
    metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
    catPill: {
        backgroundColor: 'rgba(129,140,248,0.1)',
        borderRadius: RADIUS.xs,
        paddingVertical: 3,
        paddingHorizontal: 8,
        marginRight: 10,
    },
    catPillActive: { backgroundColor: 'rgba(129,140,248,0.2)' },
    catText: { fontSize: FONTS.caption, color: ACCENT },
    catTextActive: { fontWeight: FONTS.bold },
    roomsMeta: { fontSize: FONTS.caption, color: COLORS.textMuted },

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

    /* nights */
    nightRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    nightLabel: { fontSize: FONTS.body, fontWeight: FONTS.semiBold, color: COLORS.textPrimary },
    nightSub: { fontSize: FONTS.caption, color: COLORS.textMuted, marginTop: 3 },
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
    nightCount: {
        fontSize: FONTS.h2,
        fontWeight: FONTS.bold,
        color: ACCENT,
        marginHorizontal: SPACING.xl,
    },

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
