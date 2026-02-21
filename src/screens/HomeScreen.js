/**
 * HomeScreen.js — Main landing page
 *
 * Premium home with elegant greeting header, Agent/Manual mode cards,
 * a clean services grid, and a popular-in-Douala quick row.
 * Uses theme tokens exclusively — no hardcoded colors.
 */

import React from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    StatusBar,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';
import ServiceCard from '../components/ServiceCard';

const { width } = Dimensions.get('window');

const SERVICES = [
    { key: 'Taxi', icon: '🚖', title: 'Taxi', subtitle: 'Book a ride instantly', gradient: COLORS.gradientTaxi, screen: 'TaxiBooking' },
    { key: 'Hotel', icon: '🏨', title: 'Hotels', subtitle: 'Find your perfect stay', gradient: COLORS.gradientHotel, screen: 'HotelBooking' },
    { key: 'House', icon: '🏠', title: 'Houses', subtitle: 'Discover dream homes', gradient: COLORS.gradientHouse, screen: 'HouseRent' },
    { key: 'Restaurant', icon: '🍽️', title: 'Dining', subtitle: 'Reserve a table', gradient: COLORS.gradientRestaurant, screen: 'RestaurantBooking' },
];

const POPULAR = [
    {
        label: 'Akwa Palace',
        emoji: '🏨',
        color: COLORS.hotel,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80',
    },
    {
        label: 'Bonamoussadi',
        emoji: '🏠',
        color: COLORS.house,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80',
    },
    {
        label: 'La Falaise',
        emoji: '🍽️',
        color: COLORS.restaurant,
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
    },
    {
        label: 'Bonapriso',
        emoji: '🚖',
        color: COLORS.taxi,
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80',
    },
];

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

            {/* Full gradient background */}
            <LinearGradient
                colors={['#FAF8FC', '#F8F6F4', '#F5F3F1']}
                style={StyleSheet.absoluteFillObject}
            />

            {/* Decorative gradient orbs */}
            <View style={styles.orbContainer}>
                <LinearGradient
                    colors={['rgba(124,58,237,0.08)', 'rgba(124,58,237,0.02)', 'transparent']}
                    style={styles.orbPurple}
                />
                <LinearGradient
                    colors={['rgba(217,119,6,0.06)', 'rgba(217,119,6,0.02)', 'transparent']}
                    style={styles.orbGreen}
                />
                <LinearGradient
                    colors={['rgba(79,70,229,0.04)', 'transparent']}
                    style={styles.orbBlue}
                />
            </View>

            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
                {/* ── Greeting header ────────────────────────── */}
                <View style={styles.header}>
                    <View style={styles.headerTop}>
                        <View style={styles.headerLeft}>
                            <Text style={styles.greeting}>Welcome to</Text>
                            <View style={styles.brandRow}>
                                <Text style={styles.brand}>Exquisite</Text>
                                <View style={styles.brandDot} />
                            </View>
                        </View>
                        <TouchableOpacity style={styles.headerBadge} activeOpacity={0.7}>
                            <LinearGradient
                                colors={COLORS.gradientPrimary}
                                style={styles.badgeGradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Text style={styles.headerBadgeText}>📍 Douala</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.tagline}>
                        Your AI-powered urban companion for everything in Douala
                    </Text>
                </View>

                {/* ── Mode cards ──────────────────────────────── */}
                <View style={styles.modeRow}>
                    <TouchableOpacity
                        style={styles.modeCard}
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('AgentMode')}
                    >
                        <LinearGradient
                            colors={COLORS.gradientPrimaryBold}
                            style={styles.modeGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <View style={styles.modeIconWrap}>
                                <Text style={styles.modeEmoji}>🤖</Text>
                            </View>
                            <View style={styles.modeContent}>
                                <Text style={styles.modeLabelWhite}>Agent Mode</Text>
                                <Text style={styles.modeDescWhite}>Let AI plan everything for you</Text>
                            </View>
                            <View style={styles.modeArrow}>
                                <Text style={styles.modeArrowText}>→</Text>
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.modeCardManual} activeOpacity={0.85}>
                        <View style={styles.modeIconWrap}>
                            <Text style={styles.modeEmoji}>🔍</Text>
                        </View>
                        <View style={styles.modeContent}>
                            <Text style={styles.modeLabel}>Manual</Text>
                            <Text style={styles.modeDesc}>Browse and book yourself</Text>
                        </View>
                        <View style={styles.modeArrowDark}>
                            <Text style={styles.modeArrowTextDark}>→</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* ── Services ────────────────────────────────── */}
                <View style={styles.sectionHeader}>
                    <View style={styles.sectionLeft}>
                        <Text style={styles.sectionTitle}>Services</Text>
                        <Text style={styles.sectionSubtitle}>What would you like to do?</Text>
                    </View>
                    <View style={styles.sectionCount}>
                        <Text style={styles.sectionCountText}>{SERVICES.length}</Text>
                    </View>
                </View>
                <View style={styles.grid}>
                    {SERVICES.map((s) => (
                        <ServiceCard
                            key={s.key}
                            icon={s.icon}
                            title={s.title}
                            subtitle={s.subtitle}
                            gradient={s.gradient}
                            onPress={() => navigation.navigate(s.screen)}
                        />
                    ))}
                </View>

                {/* ── Popular in Douala ───────────────────────── */}
                <View style={styles.popularHeader}>
                    <Text style={styles.sectionTitle}>Popular in Douala</Text>
                    <Text style={styles.sectionSubtitle}>Trending spots right now</Text>
                </View>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.popularRow}
                >
                    {POPULAR.map((p, i) => (
                        <TouchableOpacity key={i} style={styles.popularCard} activeOpacity={0.85}>
                            <Image
                                source={{ uri: p.image }}
                                style={styles.popularImage}
                                contentFit="cover"
                                transition={300}
                            />
                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.7)']}
                                style={styles.popularOverlay}
                            >
                                <View style={[styles.popularIconBg, { backgroundColor: `${p.color}40` }]}>
                                    <Text style={styles.popularEmoji}>{p.emoji}</Text>
                                </View>
                                <Text style={styles.popularLabel}>{p.label}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Bottom spacing */}
                <View style={styles.bottomSpace} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    scroll: { paddingBottom: 20 },

    /* decorative orbs */
    orbContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 400,
        overflow: 'hidden',
    },
    orbPurple: {
        position: 'absolute',
        top: -100,
        right: -80,
        width: 300,
        height: 300,
        borderRadius: 150,
    },
    orbGreen: {
        position: 'absolute',
        top: 200,
        left: -100,
        width: 250,
        height: 250,
        borderRadius: 125,
    },
    orbBlue: {
        position: 'absolute',
        bottom: 100,
        right: -50,
        width: 200,
        height: 200,
        borderRadius: 100,
    },

    /* header */
    header: {
        paddingTop: 68,
        paddingBottom: SPACING.xxl,
        paddingHorizontal: SPACING.xl,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    headerLeft: {},
    greeting: {
        fontSize: FONTS.small,
        color: COLORS.textMuted,
        fontWeight: FONTS.medium,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    brand: {
        fontSize: FONTS.hero,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        letterSpacing: -0.5,
    },
    brandDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
        marginLeft: SPACING.sm,
        marginTop: 4,
    },
    headerBadge: {
        borderRadius: RADIUS.pill,
        overflow: 'hidden',
        marginTop: 8,
    },
    badgeGradient: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderRadius: RADIUS.pill,
    },
    headerBadgeText: {
        fontSize: FONTS.small,
        color: COLORS.textOnColor,
        fontWeight: FONTS.semiBold,
    },
    tagline: {
        fontSize: FONTS.body,
        color: COLORS.textSecondary,
        marginTop: SPACING.lg,
        lineHeight: FONTS.lhBody,
        maxWidth: '85%',
    },

    /* mode cards */
    modeRow: {
        paddingHorizontal: SPACING.xl,
        gap: SPACING.md,
        marginBottom: SPACING.xxxl,
    },
    modeCard: {
        borderRadius: RADIUS.xl,
        overflow: 'hidden',
        marginBottom: SPACING.md,
        ...SHADOWS.lg,
    },
    modeGradient: {
        padding: SPACING.xl,
        borderRadius: RADIUS.xl,
        minHeight: 100,
        flexDirection: 'row',
        alignItems: 'center',
    },
    modeIconWrap: {
        width: 52,
        height: 52,
        borderRadius: RADIUS.md,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.lg,
    },
    modeContent: {
        flex: 1,
    },
    modeArrow: {
        width: 36,
        height: 36,
        borderRadius: RADIUS.sm,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modeArrowText: {
        fontSize: 18,
        color: COLORS.white,
        fontWeight: FONTS.bold,
    },
    modeArrowDark: {
        width: 36,
        height: 36,
        borderRadius: RADIUS.sm,
        backgroundColor: COLORS.bgElevated,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modeArrowTextDark: {
        fontSize: 18,
        color: COLORS.textMuted,
    },
    modeCardManual: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.xl,
        padding: SPACING.xl,
        minHeight: 100,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    modeEmoji: { fontSize: 26 },
    modeLabelWhite: {
        fontSize: FONTS.h4,
        fontWeight: FONTS.bold,
        color: COLORS.white,
        marginBottom: 2,
    },
    modeDescWhite: {
        fontSize: FONTS.small,
        color: 'rgba(255,255,255,0.75)',
    },
    modeLabel: {
        fontSize: FONTS.h4,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    modeDesc: {
        fontSize: FONTS.small,
        color: COLORS.textMuted,
    },

    /* sections */
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingHorizontal: SPACING.xl,
        marginBottom: SPACING.lg,
    },
    sectionLeft: {},
    sectionTitle: {
        fontSize: FONTS.h3,
        fontWeight: FONTS.bold,
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    sectionSubtitle: {
        fontSize: FONTS.small,
        color: COLORS.textMuted,
    },
    sectionCount: {
        width: 28,
        height: 28,
        borderRadius: RADIUS.sm,
        backgroundColor: COLORS.primaryMuted,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sectionCountText: {
        fontSize: FONTS.small,
        color: COLORS.primary,
        fontWeight: FONTS.bold,
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.xl,
    },

    /* popular row */
    popularHeader: {
        paddingHorizontal: SPACING.xl,
        marginTop: SPACING.xxl,
        marginBottom: SPACING.lg,
    },
    popularRow: {
        paddingHorizontal: SPACING.xl,
        paddingBottom: SPACING.sm,
        gap: SPACING.md,
    },
    popularCard: {
        width: 140,
        height: 180,
        borderRadius: RADIUS.xl,
        overflow: 'hidden',
        marginRight: SPACING.md,
        ...SHADOWS.md,
    },
    popularImage: {
        width: '100%',
        height: '100%',
    },
    popularOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        padding: SPACING.md,
    },
    popularIconBg: {
        width: 32,
        height: 32,
        borderRadius: RADIUS.sm,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.xs,
    },
    popularEmoji: { fontSize: 16 },
    popularLabel: {
        fontSize: FONTS.body,
        color: COLORS.white,
        fontWeight: FONTS.bold,
    },

    bottomSpace: {
        height: SPACING.xxl,
    },
});
