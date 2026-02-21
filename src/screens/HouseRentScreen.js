/**
 * HouseRentScreen.js — Discover rental homes in Douala
 *
 * Beautiful modern UI with real property images,
 * clean card layouts, elegant stats, and smooth animations.
 * Production-ready design for investor demos.
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';
import Header from '../components/Header';
import PaymentMethods, { PAYMENT_OPTIONS } from '../components/PaymentMethods';
import { HOUSES } from '../data/mockData';

const { width } = Dimensions.get('window');

/* ── palette ─────────────────────────────────────────── */
const ACCENT = COLORS.house;
const GRAD = COLORS.gradientHouse;

/* ── Real property images from Unsplash ───────────────── */
const HOUSE_IMAGES = [
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
];

const TYPES = ['All', 'Apartment', 'Studio', 'Villa', 'House'];

/* ── property type icons ──────────────────────────────── */
const TYPE_ICON = {
    Apartment: '🏢',
    Studio: '🛋️',
    Villa: '🏡',
    House: '🏠',
};

export default function HouseRentScreen({ navigation }) {
    const [typeFilter, setTypeFilter] = useState('All');
    const [selectedId, setSelectedId] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(null);

    /* ── filtering ──────────────────────────────────────── */
    const filtered = useMemo(() => {
        return HOUSES.filter(
            (h) => typeFilter === 'All' || h.type === typeFilter,
        );
    }, [typeFilter]);

    const selected = useMemo(
        () => HOUSES.find((h) => h.id === selectedId) || null,
        [selectedId],
    );

    /* ── confirm handler ────────────────────────────────── */
    const handleConfirm = useCallback(() => {
        if (!selected) return;
        const deposit = selected.monthlyRent;
        const total = selected.monthlyRent + deposit;
        navigation.navigate('Confirmation', {
            type: 'house',
            title: `Rental — ${selected.title}`,
            details: [
                { label: 'Property', value: selected.title },
                { label: 'Neighbourhood', value: `${selected.neighbourhood}, Douala` },
                { label: 'Type', value: selected.type },
                { label: 'Bedrooms', value: `${selected.bedrooms}` },
                { label: 'Bathrooms', value: `${selected.bathrooms}` },
                { label: 'Area', value: `${selected.area} m²` },
                { label: 'Monthly rent', value: `${selected.monthlyRent.toLocaleString()} XAF` },
                { label: 'Security deposit', value: `${deposit.toLocaleString()} XAF` },
                { label: 'Payment', value: PAYMENT_OPTIONS.find(p => p.id === paymentMethod)?.name || 'Not selected' },
            ],
            total: `${total.toLocaleString()} XAF`,
            emoji: '🏠',
            paymentMethod,
        });
    }, [selected, navigation, paymentMethod]);

    return (
        <View style={s.root}>
            <LinearGradient
                colors={['#F5FFF8', '#F8FCF6', '#F8F6F4']}
                style={StyleSheet.absoluteFillObject}
            />
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
            <Header
                title="Find Your Home"
                subtitle="Premium rentals in Douala"
                onBack={() => navigation.goBack()}
            />

            <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                {/* ── Hero section ─────────────────────────────── */}
                <View style={s.heroSection}>
                    <Text style={s.heroTitle}>{filtered.length} Properties</Text>
                    <Text style={s.heroSubtitle}>Available for rent</Text>
                </View>

                {/* ── Type filter chips ───────────────────────── */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={s.chipRow}
                >
                    {TYPES.map((t) => {
                        const active = t === typeFilter;
                        const icon = TYPE_ICON[t];
                        return (
                            <TouchableOpacity
                                key={t}
                                style={[s.chip, active && s.chipActive]}
                                onPress={() => setTypeFilter(t)}
                                activeOpacity={0.7}
                            >
                                {icon && <Text style={s.chipIcon}>{icon}</Text>}
                                <Text style={[s.chipText, active && s.chipTextActive]}>
                                    {t}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* ── House cards ─────────────────────────────── */}
                {filtered.map((h, idx) => {
                    const isSel = h.id === selectedId;
                    const imageUrl = HOUSE_IMAGES[idx % HOUSE_IMAGES.length];
                    const isUnavailable = h.available === false;
                    const typeIcon = TYPE_ICON[h.type] || '🏠';

                    return (
                        <TouchableOpacity
                            key={h.id}
                            style={[s.card, isSel && s.cardSelected]}
                            activeOpacity={isUnavailable ? 1 : 0.9}
                            onPress={() => !isUnavailable && setSelectedId(isSel ? null : h.id)}
                        >
                            {/* ── Image with overlays ── */}
                            <View style={s.imgContainer}>
                                <Image
                                    source={{ uri: imageUrl }}
                                    style={s.cardImage}
                                    contentFit="cover"
                                    transition={300}
                                />

                                {/* Gradient overlay for text readability */}
                                <LinearGradient
                                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                                    style={s.imageOverlay}
                                />

                                {/* Property type badge */}
                                <View style={s.typeBadge}>
                                    <Text style={s.typeBadgeIcon}>{typeIcon}</Text>
                                    <Text style={s.typeBadgeText}>{h.type}</Text>
                                </View>

                                {/* Price overlay on image */}
                                <View style={s.priceOverlay}>
                                    <Text style={s.priceAmount}>
                                        {h.monthlyRent.toLocaleString()}
                                    </Text>
                                    <Text style={s.priceCurrency}>XAF/mo</Text>
                                </View>

                                {/* Availability indicator */}
                                {h.available && (
                                    <View style={s.availableBadge}>
                                        <View style={s.availableDot} />
                                        <Text style={s.availableText}>Available</Text>
                                    </View>
                                )}

                                {/* Unavailable overlay */}
                                {isUnavailable && (
                                    <View style={s.unavailableOverlay}>
                                        <View style={s.unavailableBadge}>
                                            <Text style={s.unavailableText}>Already Rented</Text>
                                        </View>
                                    </View>
                                )}

                                {/* Selection indicator */}
                                {isSel && (
                                    <View style={s.selectedBadge}>
                                        <Text style={s.selectedIcon}>✓</Text>
                                    </View>
                                )}
                            </View>

                            {/* ── Card content ── */}
                            <View style={s.cardContent}>
                                {/* Title & Location */}
                                <Text style={s.cardTitle} numberOfLines={1}>{h.title}</Text>
                                <View style={s.locationRow}>
                                    <Text style={s.locationIcon}>📍</Text>
                                    <Text style={s.locationText}>{h.neighbourhood}, Douala</Text>
                                </View>

                                {/* Stats grid */}
                                <View style={s.statsGrid}>
                                    <View style={s.statItem}>
                                        <View style={s.statIconWrap}>
                                            <Text style={s.statIcon}>🛏️</Text>
                                        </View>
                                        <Text style={s.statValue}>{h.bedrooms}</Text>
                                        <Text style={s.statLabel}>Beds</Text>
                                    </View>
                                    <View style={s.statItem}>
                                        <View style={s.statIconWrap}>
                                            <Text style={s.statIcon}>🚿</Text>
                                        </View>
                                        <Text style={s.statValue}>{h.bathrooms}</Text>
                                        <Text style={s.statLabel}>Baths</Text>
                                    </View>
                                    <View style={s.statItem}>
                                        <View style={s.statIconWrap}>
                                            <Text style={s.statIcon}>📐</Text>
                                        </View>
                                        <Text style={s.statValue}>{h.area}</Text>
                                        <Text style={s.statLabel}>m²</Text>
                                    </View>
                                </View>

                                {/* Features */}
                                <View style={s.featuresRow}>
                                    {(h.features || []).slice(0, 3).map((f, i) => (
                                        <View key={i} style={s.featurePill}>
                                            <Text style={s.featureText}>{f}</Text>
                                        </View>
                                    ))}
                                </View>

                                {/* Landlord & Action */}
                                <View style={s.cardFooter}>
                                    {h.landlord && (
                                        <View style={s.landlordRow}>
                                            <View style={s.landlordAvatar}>
                                                <Text style={s.landlordIcon}>👤</Text>
                                            </View>
                                            <Text style={s.landlordName}>{h.landlord}</Text>
                                        </View>
                                    )}

                                    {!isUnavailable && (
                                        <TouchableOpacity
                                            style={[s.selectBtn, isSel && s.selectBtnActive]}
                                            onPress={() => setSelectedId(h.id)}
                                            activeOpacity={0.8}
                                        >
                                            <Text style={[s.selectBtnText, isSel && s.selectBtnTextActive]}>
                                                {isSel ? 'Selected' : 'Select'}
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                })}

                {/* ── No results ──────────────────────────────── */}
                {filtered.length === 0 && (
                    <View style={s.emptyState}>
                        <View style={s.emptyIconWrap}>
                            <Text style={s.emptyIcon}>🏠</Text>
                        </View>
                        <Text style={s.emptyTitle}>No properties found</Text>
                        <Text style={s.emptyDesc}>Try selecting a different property type</Text>
                    </View>
                )}

                {/* ── Booking summary ─────────────────────────── */}
                {selected && (
                    <View style={s.summaryCard}>
                        <View style={s.summaryHeader}>
                            <Text style={s.summaryTitle}>Rental Summary</Text>
                            <View style={s.summaryBadge}>
                                <Text style={s.summaryBadgeText}>Ready to move in</Text>
                            </View>
                        </View>

                        {/* Property recap with image */}
                        <View style={s.recapCard}>
                            <Image
                                source={{ uri: HOUSE_IMAGES[HOUSES.indexOf(selected) % HOUSE_IMAGES.length] }}
                                style={s.recapImage}
                                contentFit="cover"
                            />
                            <View style={s.recapInfo}>
                                <Text style={s.recapName} numberOfLines={1}>{selected.title}</Text>
                                <Text style={s.recapLocation}>
                                    📍 {selected.neighbourhood}
                                </Text>
                                <View style={s.recapStats}>
                                    <Text style={s.recapStat}>🛏️ {selected.bedrooms}</Text>
                                    <Text style={s.recapStat}>🚿 {selected.bathrooms}</Text>
                                    <Text style={s.recapStat}>📐 {selected.area}m²</Text>
                                </View>
                            </View>
                        </View>

                        <View style={s.divider} />

                        {/* Price breakdown */}
                        <View style={s.priceSection}>
                            <Text style={s.priceSectionTitle}>Payment Details</Text>

                            <View style={s.priceRow}>
                                <Text style={s.priceLabel}>Monthly Rent</Text>
                                <Text style={s.priceValue}>{selected.monthlyRent.toLocaleString()} XAF</Text>
                            </View>
                            <View style={s.priceRow}>
                                <Text style={s.priceLabel}>Security Deposit</Text>
                                <Text style={s.priceValue}>{selected.monthlyRent.toLocaleString()} XAF</Text>
                            </View>
                            <View style={s.priceRow}>
                                <Text style={s.priceLabel}>Agency Fee</Text>
                                <Text style={[s.priceValue, s.freeText]}>FREE</Text>
                            </View>

                            <View style={s.totalRow}>
                                <View>
                                    <Text style={s.totalLabel}>Move-in Total</Text>
                                    <Text style={s.totalNote}>First month + deposit</Text>
                                </View>
                                <Text style={s.totalValue}>
                                    {(selected.monthlyRent * 2).toLocaleString()} XAF
                                </Text>
                            </View>
                        </View>

                        {/* Payment Methods */}
                        <PaymentMethods
                            selected={paymentMethod}
                            onSelect={setPaymentMethod}
                            style={{ marginTop: SPACING.lg }}
                        />

                        {/* Confirm CTA */}
                        {paymentMethod && (
                            <TouchableOpacity activeOpacity={0.9} onPress={handleConfirm}>
                                <LinearGradient
                                    colors={GRAD}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={s.confirmBtn}
                                >
                                    <View style={s.confirmContent}>
                                        <Text style={s.confirmLabel}>Confirm Rental</Text>
                                        <Text style={s.confirmSub}>
                                            {selected.monthlyRent.toLocaleString()} XAF/month
                                        </Text>
                                    </View>
                                    <View style={s.confirmArrow}>
                                        <Text style={s.confirmArrowText}>→</Text>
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
   STYLES — Clean, Beautiful, Modern Design
   ═══════════════════════════════════════════════════════════════ */
const s = StyleSheet.create({
    root: { flex: 1, backgroundColor: COLORS.bg },
    scroll: { paddingBottom: 100 },

    /* ── Hero Section ──────────────────────────────────────── */
    heroSection: {
        paddingHorizontal: SPACING.xl,
        paddingTop: SPACING.lg,
        paddingBottom: SPACING.md,
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.textPrimary,
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: FONTS.body,
        color: COLORS.textMuted,
        marginTop: 4,
    },

    /* ── Filter Chips ──────────────────────────────────────── */
    chipRow: {
        paddingHorizontal: SPACING.xl,
        paddingBottom: SPACING.lg,
        gap: 10,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 50,
        backgroundColor: COLORS.bgCard,
        borderWidth: 1.5,
        borderColor: COLORS.border,
    },
    chipActive: {
        backgroundColor: ACCENT,
        borderColor: ACCENT,
    },
    chipIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    chipText: {
        fontSize: FONTS.small,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    chipTextActive: {
        color: '#0D0D0D',
        fontWeight: '700',
    },

    /* ── Property Card ─────────────────────────────────────── */
    card: {
        marginHorizontal: SPACING.xl,
        marginBottom: SPACING.xl,
        borderRadius: 20,
        backgroundColor: COLORS.bgCard,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.md,
    },
    cardSelected: {
        borderColor: ACCENT,
        borderWidth: 2,
    },

    /* Image container */
    imgContainer: {
        height: 200,
        position: 'relative',
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    imageOverlay: {
        ...StyleSheet.absoluteFillObject,
    },

    /* Badges on image */
    typeBadge: {
        position: 'absolute',
        top: 14,
        left: 14,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.95)',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    typeBadgeIcon: {
        fontSize: 12,
        marginRight: 5,
    },
    typeBadgeText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#1a1a1a',
    },

    priceOverlay: {
        position: 'absolute',
        bottom: 14,
        left: 14,
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    priceAmount: {
        fontSize: 24,
        fontWeight: '800',
        color: '#fff',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    priceCurrency: {
        fontSize: 13,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.85)',
        marginLeft: 4,
    },

    availableBadge: {
        position: 'absolute',
        top: 14,
        right: 14,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(34,197,94,0.9)',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 20,
    },
    availableDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#fff',
        marginRight: 6,
    },
    availableText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#fff',
    },

    selectedBadge: {
        position: 'absolute',
        bottom: 14,
        right: 14,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: ACCENT,
        justifyContent: 'center',
        alignItems: 'center',
    },
    selectedIcon: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0D0D0D',
    },

    unavailableOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.65)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    unavailableBadge: {
        backgroundColor: COLORS.danger,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
    },
    unavailableText: {
        fontSize: FONTS.small,
        fontWeight: '700',
        color: '#fff',
    },

    /* Card content */
    cardContent: {
        padding: SPACING.lg,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    locationIcon: {
        fontSize: 13,
        marginRight: 4,
    },
    locationText: {
        fontSize: FONTS.small,
        color: COLORS.textMuted,
    },

    /* Stats grid */
    statsGrid: {
        flexDirection: 'row',
        backgroundColor: COLORS.bgElevated,
        borderRadius: 14,
        padding: 14,
        marginBottom: SPACING.md,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statIconWrap: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: 'rgba(52,211,153,0.12)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 6,
    },
    statIcon: {
        fontSize: 14,
    },
    statValue: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    statLabel: {
        fontSize: 11,
        color: COLORS.textMuted,
        marginTop: 2,
    },

    /* Features */
    featuresRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: SPACING.md,
    },
    featurePill: {
        backgroundColor: 'rgba(52,211,153,0.1)',
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginRight: 8,
        marginBottom: 8,
    },
    featureText: {
        fontSize: 12,
        fontWeight: '600',
        color: ACCENT,
    },

    /* Footer */
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    landlordRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    landlordAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: COLORS.bgElevated,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    landlordIcon: {
        fontSize: 12,
    },
    landlordName: {
        fontSize: FONTS.small,
        color: COLORS.textSecondary,
    },
    selectBtn: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 10,
        backgroundColor: COLORS.bgElevated,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    selectBtnActive: {
        backgroundColor: ACCENT,
        borderColor: ACCENT,
    },
    selectBtnText: {
        fontSize: FONTS.small,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    selectBtnTextActive: {
        color: '#0D0D0D',
        fontWeight: '700',
    },

    /* ── Empty State ───────────────────────────────────────── */
    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
        paddingHorizontal: SPACING.xl,
    },
    emptyIconWrap: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.bgCard,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    emptyIcon: {
        fontSize: 36,
    },
    emptyTitle: {
        fontSize: FONTS.h3,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    emptyDesc: {
        fontSize: FONTS.body,
        color: COLORS.textMuted,
        textAlign: 'center',
    },

    /* ── Summary Card ──────────────────────────────────────── */
    summaryCard: {
        marginHorizontal: SPACING.xl,
        marginTop: SPACING.md,
        backgroundColor: COLORS.bgCard,
        borderRadius: 20,
        padding: SPACING.xl,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.lg,
    },
    summaryHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    summaryTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    summaryBadge: {
        backgroundColor: 'rgba(52,211,153,0.12)',
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    summaryBadgeText: {
        fontSize: 11,
        fontWeight: '600',
        color: ACCENT,
    },

    /* Property recap */
    recapCard: {
        flexDirection: 'row',
        backgroundColor: COLORS.bgElevated,
        borderRadius: 14,
        overflow: 'hidden',
    },
    recapImage: {
        width: 90,
        height: 90,
    },
    recapInfo: {
        flex: 1,
        padding: 12,
        justifyContent: 'center',
    },
    recapName: {
        fontSize: FONTS.body,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    recapLocation: {
        fontSize: 12,
        color: COLORS.textMuted,
        marginBottom: 6,
    },
    recapStats: {
        flexDirection: 'row',
        gap: 12,
    },
    recapStat: {
        fontSize: 11,
        color: COLORS.textSecondary,
    },

    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SPACING.lg,
    },

    /* Price section */
    priceSection: {
        marginBottom: SPACING.md,
    },
    priceSectionTitle: {
        fontSize: FONTS.small,
        fontWeight: '600',
        color: COLORS.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: SPACING.md,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
    },
    priceLabel: {
        fontSize: FONTS.body,
        color: COLORS.textSecondary,
    },
    priceValue: {
        fontSize: FONTS.body,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    freeText: {
        color: COLORS.success,
        fontWeight: '700',
    },

    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(52,211,153,0.08)',
        marginHorizontal: -SPACING.xl,
        marginTop: SPACING.md,
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.lg,
        borderRadius: 14,
    },
    totalLabel: {
        fontSize: FONTS.body,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    totalNote: {
        fontSize: 11,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    totalValue: {
        fontSize: 22,
        fontWeight: '800',
        color: ACCENT,
    },

    /* Confirm CTA */
    confirmBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderRadius: 16,
        marginTop: SPACING.lg,
    },
    confirmContent: {
        flex: 1,
    },
    confirmLabel: {
        fontSize: 17,
        fontWeight: '700',
        color: '#0D0D0D',
    },
    confirmSub: {
        fontSize: 13,
        color: 'rgba(13,13,13,0.6)',
        marginTop: 2,
    },
    confirmArrow: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmArrowText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0D0D0D',
    },
});
