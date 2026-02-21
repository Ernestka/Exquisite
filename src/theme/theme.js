/**
 * theme.js — Exquisite Design System v4
 *
 * Premium theme with sophisticated warm gradients,
 * soft lilac and cream undertones, and elegant depth.
 * Inspired by luxury apps and modern fintech design.
 *
 * Every screen and component imports from here so the whole app
 * stays visually consistent. Change a token here → it updates everywhere.
 */

const COLORS = {
    // ─── backgrounds (layered elevation with warm tones) ─────
    bg: '#F8F6F4',           // warm ivory base
    bgCard: '#FFFFFF',       // card / surface (clean white)
    bgElevated: '#FEFEFE',   // modals, dropdowns
    bgInput: '#F3F1EF',      // text-input fill (warm)
    bgSubtle: '#F5F3F1',     // alternate section bg
    bgGlass: 'rgba(248,246,244,0.96)', // frosted glass effect
    bgWarm: '#FBF7F4',       // warm accent background
    bgSoft: '#F9F7F5',       // soft secondary bg
    bgLilac: '#FAF8FC',      // subtle lilac tint
    bgPeach: '#FDF9F6',      // peachy warm tint

    // ─── brand ────────────────────────────────────────────────
    primary: '#7C3AED',      // main accent (rich violet)
    primaryLight: '#8B5CF6', // hover / highlight
    primaryDark: '#6D28D9',  // pressed / active
    primaryMuted: 'rgba(124,58,237,0.08)', // tinted areas
    primaryGlow: 'rgba(124,58,237,0.12)',  // glow effects
    primaryBg: 'rgba(124,58,237,0.04)',    // very subtle primary bg

    accent: '#059669',       // deep emerald accent
    accentLight: '#10B981',
    accentDim: '#047857',

    // ─── service-specific ─────────────────────────────────────
    taxi: '#D97706',         // warm amber
    taxiLight: '#FEF3C7',
    taxiBg: '#FFFBEB',
    hotel: '#4F46E5',        // indigo
    hotelLight: '#E0E7FF',
    hotelBg: '#EEF2FF',
    house: '#059669',        // emerald
    houseLight: '#D1FAE5',
    houseBg: '#ECFDF5',
    restaurant: '#E11D48',   // rose
    restaurantLight: '#FFE4E6',
    restaurantBg: '#FFF1F2',

    // ─── text ─────────────────────────────────────────────────
    textPrimary: '#1F1F23',  // headings, high-emphasis
    textSecondary: '#52525B',// body, medium-emphasis
    textMuted: '#71717A',    // placeholders, low-emphasis
    textDim: '#A1A1AA',      // very subtle text
    textOnColor: '#FFFFFF',

    // ─── utilities ────────────────────────────────────────────
    border: '#E8E6E3',
    borderLight: '#F2F0ED',
    divider: '#ECEAE7',
    overlay: 'rgba(0,0,0,0.4)',
    white: '#FFFFFF',
    black: '#000000',
    danger: '#DC2626',
    dangerLight: '#FEE2E2',
    dangerBg: '#FEF2F2',
    success: '#059669',
    successLight: '#D1FAE5',
    successBg: '#ECFDF5',
    warning: '#D97706',
    warningLight: '#FEF3C7',
    warningBg: '#FFFBEB',
    info: '#2563EB',
    infoLight: '#DBEAFE',
    infoBg: '#EFF6FF',

    // ─── gradients (array pairs for LinearGradient) ──────────
    gradientPrimary: ['#7C3AED', '#8B5CF6'],
    gradientPrimaryBold: ['#6D28D9', '#7C3AED'],
    gradientAccent: ['#059669', '#10B981'],
    gradientLight: ['#FAF8FC', '#F8F6F4'],    // lilac to ivory
    gradientSurface: ['#FFFFFF', '#F8F6F4'],
    gradientGlass: ['rgba(255,255,255,0.98)', 'rgba(248,246,244,0.96)'],
    gradientWarm: ['#FDF9F6', '#F8F6F4'],     // peach to ivory
    gradientBg: ['#F8F6F4', '#F5F3F1'],       // subtle depth

    // Service gradients
    gradientTaxi: ['#D97706', '#F59E0B'],
    gradientHotel: ['#4F46E5', '#6366F1'],
    gradientHouse: ['#059669', '#10B981'],
    gradientRestaurant: ['#E11D48', '#F43F5E'],

    // Special gradients
    gradientGold: ['#D97706', '#F59E0B'],
    gradientCool: ['#4F46E5', '#7C3AED'],
    gradientSunset: ['#E11D48', '#D97706'],
    gradientNature: ['#059669', '#0891B2'],
    gradientHero: ['#7C3AED', '#4F46E5'],
    gradientSoft: ['#FAF8FC', '#F5F3F1'],     // lilac to warm
    gradientCream: ['#FBF7F4', '#F8F6F4'],    // cream tones

    // ─── chat ─────────────────────────────────────────────────
    chatUser: '#7C3AED',
    chatUserGradient: ['#6D28D9', '#7C3AED'],
    chatAI: '#F5F3F1',
};

const FONTS = {
    // sizes (refined scale)
    hero: 36,
    h1: 30,
    h2: 24,
    h3: 20,
    h4: 17,
    body: 15,
    small: 13,
    caption: 12,
    tiny: 10,

    // weights
    bold: '700',
    semiBold: '600',
    medium: '500',
    regular: '400',
    light: '300',

    // line heights
    lhHero: 44,
    lhH1: 38,
    lhBody: 24,
    lhSmall: 20,

    // letter spacing
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
};

const SPACING = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    huge: 48,
    giant: 64,
    section: 40,  // between major sections
};

const RADIUS = {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    xxl: 32,
    full: 999,
    pill: 999,
};

const SHADOWS = {
    none: {},
    sm: {
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 3,
        elevation: 1,
    },
    md: {
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    lg: {
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 6,
    },
    xl: {
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 24,
        elevation: 10,
    },
    glow: {
        shadowColor: '#7C3AED',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 6,
    },
    glowAccent: {
        shadowColor: '#059669',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 5,
    },
    soft: {
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 6,
        elevation: 2,
    },
    card: {
        shadowColor: '#1A1A1A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
};

export { COLORS, FONTS, SPACING, RADIUS, SHADOWS };
export default { COLORS, FONTS, SPACING, RADIUS, SHADOWS };
