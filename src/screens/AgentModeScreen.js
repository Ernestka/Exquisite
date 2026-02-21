/**
 * AgentModeScreen.js — ChatGPT-style AI assistant
 *
 * Full conversational state machine with flows for:
 *   🚖 Taxi  — pickup → destination → price calc → confirm
 *   🏨 Hotel — suggests top picks → confirm
 *   🏠 House — suggests listings → confirm
 *   🍽️ Restaurant — suggests spots → confirm
 *
 * Price formula: 500 XAF base + 300 XAF per km
 * All data is simulated, no API calls.
 */

import React, { useState, useRef, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../theme/theme';
import Header from '../components/Header';
import ChatBubble from '../components/ChatBubble';
import { TAXIS, HOTELS, HOUSES, RESTAURANTS, LOCATIONS, getDistance } from '../data/mockData';

/* ───── helpers ──────────────────────────────────────── */
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Fuzzy-match a user string to a LOCATIONS entry */
const matchLocation = (input) => {
    const lower = input.toLowerCase().trim();
    // exact match on name
    let loc = LOCATIONS.find(l => l.name.toLowerCase() === lower);
    if (loc) return loc;
    // area match
    loc = LOCATIONS.find(l => l.area.toLowerCase() === lower);
    if (loc) return loc;
    // partial
    loc = LOCATIONS.find(l => l.name.toLowerCase().includes(lower) || l.area.toLowerCase().includes(lower));
    if (loc) return loc;
    // keyword in name
    loc = LOCATIONS.find(l => lower.includes(l.area.toLowerCase()) || lower.includes(l.name.toLowerCase().split(' ')[0]));
    return loc || null;
};

/** Simulated distance when no matrix entry exists */
const simDistance = () => Math.floor(Math.random() * 15) + 3; // 3-17 km

/* ───── conversation flow states ─────────────────────── */
const FLOW = {
    IDLE: 'IDLE',
    // taxi steps
    TAXI_ASK_PICKUP: 'TAXI_ASK_PICKUP',
    TAXI_ASK_DEST: 'TAXI_ASK_DEST',
    TAXI_CONFIRM: 'TAXI_CONFIRM',
    // hotel
    HOTEL_SUGGEST: 'HOTEL_SUGGEST',
    HOTEL_CONFIRM: 'HOTEL_CONFIRM',
    // house
    HOUSE_SUGGEST: 'HOUSE_SUGGEST',
    HOUSE_CONFIRM: 'HOUSE_CONFIRM',
    // restaurant
    RESTO_SUGGEST: 'RESTO_SUGGEST',
    RESTO_CONFIRM: 'RESTO_CONFIRM',
};

/* ───── intent detection ─────────────────────────────── */
const INTENT_KEYWORDS = {
    taxi: ['taxi', 'cab', 'ride', 'voiture', 'transport', 'chauffeur', 'course', 'trajet', 'drive'],
    hotel: ['hotel', 'hôtel', 'stay', 'room', 'hébergement', 'chambre', 'dormir', 'nuit', 'sleep'],
    house: ['house', 'maison', 'appartement', 'apartment', 'louer', 'rent', 'logement', 'studio', 'villa'],
    restaurant: ['restaurant', 'food', 'eat', 'manger', 'dîner', 'dinner', 'lunch', 'déjeuner', 'table', 'repas', 'book a table'],
    greeting: ['bonjour', 'salut', 'hello', 'hi', 'hey', 'bonsoir', 'coucou', 'good morning'],
    confirm: ['yes', 'oui', 'ok', 'sure', 'confirm', 'confirmer', 'réserver', 'parfait', 'go', 'book', 'proceed', "d'accord"],
    cancel: ['no', 'non', 'cancel', 'annuler', 'stop', 'nevermind', 'back'],
};

const detectIntent = (msg) => {
    const lower = msg.toLowerCase();
    for (const [intent, kws] of Object.entries(INTENT_KEYWORDS)) {
        if (kws.some(k => lower.includes(k))) return intent;
    }
    return 'unknown';
};

/* ───── location list for chips ──────────────────────── */
const LOCATION_CHIPS = LOCATIONS.slice(0, 6).map(l => l.area);

/* ═══════════════════════════════════════════════════════ */
/*                  COMPONENT                              */
/* ═══════════════════════════════════════════════════════ */

export default function AgentModeScreen({ navigation }) {
    const [messages, setMessages] = useState([
        {
            id: uid(),
            isUser: false,
            message: "Hey there! 👋 I'm your Exquisite AI assistant.\n\nI can help you with:\n🚖  Book a taxi\n🏨  Find a hotel\n🏠  Rent a house\n🍽️  Reserve a restaurant\n\nWhat would you like to do?",
            timestamp: now(),
        },
    ]);
    const [input, setInput] = useState('');
    const [flow, setFlow] = useState(FLOW.IDLE);
    const [taxiCtx, setTaxiCtx] = useState({ pickup: null, dest: null, distance: 0, price: 0, driver: null });
    const [typing, setTyping] = useState(false);
    const listRef = useRef(null);

    /* ── add messages with typing delay ───────────────── */
    const addUserMsg = useCallback((text) => {
        const msg = { id: uid(), isUser: true, message: text, timestamp: now() };
        setMessages(prev => [...prev, msg]);
        return msg;
    }, []);

    const addAIMsg = useCallback((text, delay = 800) => {
        return new Promise(resolve => {
            // show typing indicator
            setTyping(true);
            setTimeout(() => {
                setTyping(false);
                const msg = { id: uid(), isUser: false, message: text, timestamp: now() };
                setMessages(prev => [...prev, msg]);
                setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
                resolve(msg);
            }, delay);
        });
    }, []);

    /* ── main send handler (state machine) ────────────── */
    const handleSend = useCallback(async (rawText) => {
        const text = (rawText || '').trim();
        if (!text) return;
        setInput('');
        addUserMsg(text);

        const intent = detectIntent(text);

        switch (flow) {
            /* ─────────── IDLE ─────────── */
            case FLOW.IDLE: {
                if (intent === 'taxi') {
                    setFlow(FLOW.TAXI_ASK_PICKUP);
                    await addAIMsg(
                        "🚖 Great! Let's book a taxi.\n\nWhere should we pick you up?\n\nYou can type a location or tap one below."
                    );
                } else if (intent === 'hotel') {
                    setFlow(FLOW.HOTEL_SUGGEST);
                    const h = pick(HOTELS);
                    await addAIMsg(
                        `🏨 Looking for a hotel in Douala? Here's a top pick:\n\n` +
                        `📍 ${h.name}\n` +
                        `⭐ ${h.rating} · ${h.stars}★ · ${h.location}\n` +
                        `💰 ${h.pricePerNight.toLocaleString()} XAF / night\n` +
                        `✨ ${(h.amenities || []).slice(0, 3).join(', ')}\n\n` +
                        `Would you like to book this one? (yes/no)`
                    );
                } else if (intent === 'house') {
                    setFlow(FLOW.HOUSE_SUGGEST);
                    const h = pick(HOUSES.filter(x => x.available));
                    await addAIMsg(
                        `🏠 Found a great rental for you:\n\n` +
                        `📍 ${h.title}\n` +
                        `📌 ${h.neighbourhood} · ${h.bedrooms} bed${h.bedrooms > 1 ? 's' : ''}\n` +
                        `💰 ${h.monthlyRent.toLocaleString()} XAF / month\n` +
                        `✨ ${(h.features || []).slice(0, 3).join(', ')}\n\n` +
                        `Interested? Say yes to schedule a visit!`
                    );
                } else if (intent === 'restaurant') {
                    setFlow(FLOW.RESTO_SUGGEST);
                    const r = pick(RESTAURANTS);
                    await addAIMsg(
                        `🍽️ How about this restaurant?\n\n` +
                        `📍 ${r.name} — ${r.cuisine}\n` +
                        `⭐ ${r.rating} · ${r.location}\n` +
                        `💰 ~${r.avgPrice.toLocaleString()} XAF / person\n` +
                        `🕐 ${r.hours}\n` +
                        `🔥 Speciality: ${r.speciality || r.specialties?.[0] || 'Chef\'s choice'}\n\n` +
                        `Want me to reserve a table? (yes/no)`
                    );
                } else if (intent === 'greeting') {
                    await addAIMsg(
                        pick([
                            "Hello! 😊 How can I help you today in Douala?",
                            "Hey! 👋 Ready to explore Douala? Pick a service!",
                            "Bonjour! 🌍 Taxi, hotel, house, or restaurant?",
                        ])
                    );
                } else {
                    await addAIMsg(
                        "🤔 I didn't quite catch that. Try saying:\n\n" +
                        "• \"Book a taxi\"\n• \"Find a hotel\"\n• \"Rent a house\"\n• \"Reserve a restaurant\"\n\n" +
                        "Or tap one of the quick actions below! 👇"
                    );
                }
                break;
            }

            /* ─────────── TAXI: ask pickup ─────────── */
            case FLOW.TAXI_ASK_PICKUP: {
                if (intent === 'cancel') {
                    setFlow(FLOW.IDLE);
                    await addAIMsg("No problem! Let me know if you need anything else. 😊");
                    break;
                }
                const loc = matchLocation(text);
                if (loc) {
                    setTaxiCtx(prev => ({ ...prev, pickup: loc }));
                    setFlow(FLOW.TAXI_ASK_DEST);
                    await addAIMsg(
                        `📍 Pickup: ${loc.name} (${loc.area})\n\nNow, where are you headed?`
                    );
                } else {
                    await addAIMsg(
                        `I couldn't find "${text}" in Douala.\n\nTry one of these:\n${LOCATIONS.map(l => `• ${l.area} — ${l.name}`).join('\n')}`
                    );
                }
                break;
            }

            /* ─────────── TAXI: ask destination ─────────── */
            case FLOW.TAXI_ASK_DEST: {
                if (intent === 'cancel') {
                    setFlow(FLOW.IDLE);
                    setTaxiCtx({ pickup: null, dest: null, distance: 0, price: 0, driver: null });
                    await addAIMsg("Taxi booking cancelled. Let me know when you're ready! 🚗");
                    break;
                }
                const loc = matchLocation(text);
                if (loc) {
                    if (loc.id === taxiCtx.pickup?.id) {
                        await addAIMsg("That's the same as your pickup! 😅 Please choose a different destination.");
                        break;
                    }

                    // Calculate distance & price
                    const dist = getDistance(taxiCtx.pickup.id, loc.id) || simDistance();
                    const price = 500 + (300 * dist); // 500 XAF base + 300 XAF/km
                    const driver = pick(TAXIS.filter(t => t.available));
                    const eta = driver?.eta || '5 min';

                    setTaxiCtx(prev => ({ ...prev, dest: loc, distance: dist, price, driver }));
                    setFlow(FLOW.TAXI_CONFIRM);

                    await addAIMsg(
                        `🚖 Route calculated!\n\n` +
                        `📍 From: ${taxiCtx.pickup.name}\n` +
                        `📍 To: ${loc.name}\n` +
                        `📏 Distance: ${dist} km\n\n` +
                        `💰 Price breakdown:\n` +
                        `   Base fare: 500 XAF\n` +
                        `   Distance: ${dist} km × 300 XAF = ${(dist * 300).toLocaleString()} XAF\n` +
                        `   ─────────────────\n` +
                        `   Total: ${price.toLocaleString()} XAF\n\n` +
                        `🚕 Driver: ${driver.driverName} (⭐ ${driver.rating})\n` +
                        `🚗 ${driver.carModel} · ${driver.plate}\n` +
                        `⏱️ ETA: ${eta}\n\n` +
                        `Confirm this ride? (yes/no)`,
                        1200
                    );
                } else {
                    await addAIMsg(
                        `Hmm, I don't recognize "${text}".\n\nPick a destination:\n${LOCATIONS.filter(l => l.id !== taxiCtx.pickup?.id).map(l => `• ${l.area}`).join('\n')}`
                    );
                }
                break;
            }

            /* ─────────── TAXI: confirm ─────────── */
            case FLOW.TAXI_CONFIRM: {
                if (intent === 'confirm') {
                    const { pickup, dest, distance, price, driver } = taxiCtx;
                    setFlow(FLOW.IDLE);
                    setTaxiCtx({ pickup: null, dest: null, distance: 0, price: 0, driver: null });
                    await addAIMsg(
                        `✅ Ride confirmed!\n\n` +
                        `🚕 ${driver.driverName} is on the way!\n` +
                        `📍 ${pickup.name} → ${dest.name}\n` +
                        `💰 ${price.toLocaleString()} XAF\n\n` +
                        `Your taxi will arrive in 5 minutes. 🎉\n\n` +
                        `Have a safe trip! Need anything else?`,
                        1000
                    );
                } else {
                    setFlow(FLOW.IDLE);
                    setTaxiCtx({ pickup: null, dest: null, distance: 0, price: 0, driver: null });
                    await addAIMsg("No worries, ride cancelled! 🙂 What else can I help with?");
                }
                break;
            }

            /* ─────────── HOTEL: confirm ─────────── */
            case FLOW.HOTEL_SUGGEST: {
                if (intent === 'confirm') {
                    setFlow(FLOW.IDLE);
                    await addAIMsg(
                        `✅ Hotel booked!\n\n` +
                        `Your reservation is confirmed. A confirmation email has been sent.\n\n` +
                        `Check-in starts at 14:00. Enjoy your stay! 🏨✨\n\nNeed anything else?`,
                        1000
                    );
                } else {
                    setFlow(FLOW.IDLE);
                    await addAIMsg("No problem! Let me know if you'd like to see other options. 😊");
                }
                break;
            }

            /* ─────────── HOUSE: confirm ─────────── */
            case FLOW.HOUSE_SUGGEST: {
                if (intent === 'confirm') {
                    setFlow(FLOW.IDLE);
                    await addAIMsg(
                        `✅ Visit scheduled!\n\n` +
                        `A property agent will contact you within 24 hours to arrange a viewing.\n\n` +
                        `📞 Check your phone for details. Good luck house hunting! 🏡\n\nAnything else?`,
                        1000
                    );
                } else {
                    setFlow(FLOW.IDLE);
                    await addAIMsg("Alright! I have more listings if you're interested later. 🏠");
                }
                break;
            }

            /* ─────────── RESTAURANT: confirm ─────────── */
            case FLOW.RESTO_SUGGEST: {
                if (intent === 'confirm') {
                    setFlow(FLOW.IDLE);
                    await addAIMsg(
                        `✅ Table reserved!\n\n` +
                        `Your reservation for tonight at 19:30 is confirmed.\n` +
                        `📍 Show this confirmation at the entrance.\n\n` +
                        `Bon appétit! 🍽️✨\n\nNeed anything else?`,
                        1000
                    );
                } else {
                    setFlow(FLOW.IDLE);
                    await addAIMsg("No problem! Let me know if you'd like other restaurant suggestions. 🍲");
                }
                break;
            }

            default:
                setFlow(FLOW.IDLE);
                await addAIMsg("Something went wrong. Let's start fresh! How can I help? 😊");
        }

        setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 200);
    }, [flow, taxiCtx, addUserMsg, addAIMsg]);

    /* ── dynamic quick chips based on flow state ───────── */
    const getChips = () => {
        switch (flow) {
            case FLOW.TAXI_ASK_PICKUP:
            case FLOW.TAXI_ASK_DEST:
                return LOCATION_CHIPS.map(l => ({ label: `📍 ${l}`, value: l }));
            case FLOW.TAXI_CONFIRM:
            case FLOW.HOTEL_SUGGEST:
            case FLOW.HOUSE_SUGGEST:
            case FLOW.RESTO_SUGGEST:
                return [
                    { label: '✅ Yes, confirm', value: 'yes' },
                    { label: '❌ No thanks', value: 'no' },
                ];
            default:
                return [
                    { label: '🚖 Book a taxi', value: 'Book a taxi' },
                    { label: '🏨 Find hotel', value: 'Find a hotel' },
                    { label: '🏠 Rent house', value: 'Rent a house' },
                    { label: '🍽️ Restaurant', value: 'Book a restaurant' },
                ];
        }
    };

    /* ── render ────────────────────────────────────────── */
    return (
        <View style={styles.root}>
            <LinearGradient
                colors={['#F8F5FF', '#FBF9FC', '#F8F6F4']}
                style={StyleSheet.absoluteFillObject}
            />
            <Header
                title="Agent Mode"
                subtitle="AI Assistant"
                onBack={() => navigation.goBack()}
            />

            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={0}
            >
                {/* Messages list */}
                <FlatList
                    ref={listRef}
                    data={messages}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ChatBubble
                            message={item.message}
                            isUser={item.isUser}
                            timestamp={item.timestamp}
                        />
                    )}
                    ListFooterComponent={
                        typing ? (
                            <ChatBubble isUser={false} typing />
                        ) : null
                    }
                    contentContainerStyle={styles.list}
                    onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
                    showsVerticalScrollIndicator={false}
                />

                {/* Contextual quick chips */}
                <View style={styles.chipRow}>
                    {getChips().map((c) => (
                        <TouchableOpacity
                            key={c.label}
                            style={[
                                styles.chip,
                                (flow !== FLOW.IDLE) && styles.chipActive,
                            ]}
                            activeOpacity={0.7}
                            onPress={() => handleSend(c.value)}
                        >
                            <Text style={[
                                styles.chipText,
                                (flow !== FLOW.IDLE) && styles.chipTextActive,
                            ]}>{c.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Input bar */}
                <View style={styles.inputBar}>
                    <View style={styles.inputWrap}>
                        <TextInput
                            style={styles.input}
                            placeholder={
                                flow === FLOW.TAXI_ASK_PICKUP ? 'Enter pickup location…'
                                    : flow === FLOW.TAXI_ASK_DEST ? 'Enter destination…'
                                        : 'Type a message…'
                            }
                            placeholderTextColor={COLORS.textMuted}
                            value={input}
                            onChangeText={setInput}
                            onSubmitEditing={() => handleSend(input)}
                            returnKeyType="send"
                            editable={!typing}
                        />
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => handleSend(input)}
                        disabled={typing}
                    >
                        <LinearGradient
                            colors={typing ? [COLORS.bgElevated, COLORS.bgElevated] : COLORS.gradientPrimary}
                            style={styles.sendBtn}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <Text style={styles.sendIcon}>➤</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

/* ─── Styles ──────────────────────────────────────────── */
const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: COLORS.bg },
    flex: { flex: 1 },

    list: { padding: SPACING.lg, paddingBottom: SPACING.sm },

    /* quick chips */
    chipRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.sm,
        paddingBottom: SPACING.sm,
        borderTopWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.bg,
    },
    chip: {
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.pill,
        paddingVertical: 8,
        paddingHorizontal: SPACING.lg,
        marginRight: SPACING.sm,
        marginBottom: SPACING.xs,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    chipActive: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primaryMuted,
    },
    chipText: { fontSize: FONTS.small, color: COLORS.textSecondary },
    chipTextActive: { color: COLORS.primaryLight },

    /* input bar */
    inputBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        backgroundColor: COLORS.bgCard,
        borderTopWidth: 1,
        borderColor: COLORS.border,
    },
    inputWrap: {
        flex: 1,
        marginRight: SPACING.sm,
    },
    input: {
        height: 44,
        backgroundColor: COLORS.bgInput,
        borderRadius: RADIUS.pill,
        paddingHorizontal: SPACING.xl,
        fontSize: FONTS.body,
        color: COLORS.textPrimary,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    sendBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendIcon: { fontSize: 18, color: COLORS.white },
});
