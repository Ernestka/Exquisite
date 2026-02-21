/**
 * mockData.js — Single source of truth for ALL mock data
 *
 * Contains: taxis, hotels, houses, restaurants, Douala locations,
 * a distance matrix for fare calculation, and the AI response engine.
 *
 * Everything is plain JS — no backend, no API calls.
 */

// ═══════════════════════════════════════════════════════════════
//  TAXIS
// ═══════════════════════════════════════════════════════════════
export const TAXIS = [
    {
        id: 'taxi-001',
        name: 'Jean-Pierre N.',
        driverName: 'Jean-Pierre Nkoulou',
        carModel: 'Toyota Corolla 2022',
        type: 'Confort',
        plate: 'LT 4521 CM',
        rating: 4.8,
        avatar: '👨🏿‍✈️',
        available: true,
        pricePerKm: 350,
        basePrice: 500,
        eta: '3 min',
        color: 'Jaune',
    },
    {
        id: 'taxi-002',
        name: 'Amadou B.',
        driverName: 'Amadou Bello',
        carModel: 'Hyundai Accent 2021',
        type: 'Standard',
        plate: 'LT 7833 CM',
        rating: 4.6,
        avatar: '👨🏿',
        available: true,
        pricePerKm: 300,
        basePrice: 400,
        eta: '5 min',
        color: 'Jaune',
    },
    {
        id: 'taxi-003',
        name: 'Marie-Claire F.',
        driverName: 'Marie-Claire Fotso',
        carModel: 'Kia Rio 2023',
        type: 'Premium',
        plate: 'LT 1298 CM',
        rating: 4.9,
        avatar: '👩🏿',
        available: true,
        pricePerKm: 400,
        basePrice: 600,
        eta: '2 min',
        color: 'Jaune',
    },
    {
        id: 'taxi-004',
        name: 'Paul E.',
        driverName: 'Paul Essomba',
        carModel: 'Nissan Sunny 2020',
        type: 'Économique',
        plate: 'LT 5567 CM',
        rating: 4.3,
        avatar: '👨🏿‍✈️',
        available: false,
        pricePerKm: 280,
        basePrice: 350,
        eta: '8 min',
        color: 'Jaune',
    },
    {
        id: 'taxi-005',
        name: 'Issa M.',
        driverName: 'Issa Moussa',
        carModel: 'Toyota Yaris 2022',
        type: 'Confort',
        plate: 'LT 9012 CM',
        rating: 4.7,
        avatar: '👨🏿',
        available: true,
        pricePerKm: 320,
        basePrice: 450,
        eta: '4 min',
        color: 'Jaune',
    },
];

// ═══════════════════════════════════════════════════════════════
//  HOTELS
// ═══════════════════════════════════════════════════════════════
export const HOTELS = [
    {
        id: 'hotel-001',
        name: 'Hôtel Akwa Palace',
        address: 'Boulevard de la Liberté, Akwa',
        location: 'Akwa',
        rating: 4.7,
        stars: 5,
        pricePerNight: 85000,
        icon: '🏨',
        amenities: ['Wi-Fi', 'Piscine', 'Restaurant', 'Spa', 'Parking'],
        description:
            "L'hôtel le plus prestigieux de Douala, situé au cœur d'Akwa avec vue panoramique.",
        rooms: 12,
        category: 'Luxe',
    },
    {
        id: 'hotel-002',
        name: 'Ibis Douala',
        address: 'Rue Joss, Bonanjo',
        location: 'Bonanjo',
        rating: 4.3,
        stars: 3,
        pricePerNight: 45000,
        icon: '🏨',
        amenities: ['Wi-Fi', 'Restaurant', 'Parking', 'Climatisation'],
        description: "Hôtel moderne et confortable. Idéal pour les voyages d'affaires.",
        rooms: 8,
        category: 'Affaires',
    },
    {
        id: 'hotel-003',
        name: 'Sawa Hotel',
        address: 'Rue de Trieste, Bonanjo',
        location: 'Bonanjo',
        rating: 4.5,
        stars: 4,
        pricePerNight: 65000,
        icon: '🏨',
        amenities: ['Wi-Fi', 'Piscine', 'Restaurant', 'Salle de sport', 'Bar'],
        description: 'Rooftop avec vue imprenable sur le Wouri.',
        rooms: 5,
        category: 'Premium',
    },
    {
        id: 'hotel-004',
        name: 'Pullman Douala Rabingha',
        address: 'Rue des Palmiers, Akwa',
        location: 'Akwa',
        rating: 4.8,
        stars: 5,
        pricePerNight: 120000,
        icon: '🏨',
        amenities: ['Wi-Fi', 'Piscine', 'Spa', 'Restaurant gastronomique', 'Navette aéroport'],
        description: 'Le summum du luxe à Douala. Service impeccable.',
        rooms: 20,
        category: 'Luxe',
    },
];

// ═══════════════════════════════════════════════════════════════
//  HOUSES  (rental)
// ═══════════════════════════════════════════════════════════════
export const HOUSES = [
    {
        id: 'house-001',
        title: 'Appartement 3 pièces — Bonapriso',
        address: "Rue de l'Hôpital, Bonapriso",
        neighbourhood: 'Bonapriso',
        type: 'Apartment',
        bedrooms: 2,
        bathrooms: 2,
        area: 85,
        pricePerMonth: 250000,
        monthlyRent: 250000,
        icon: '🏢',
        amenities: ['Meublé', 'Climatisation', 'Gardien', 'Parking'],
        features: ['Furnished', 'AC', 'Security', 'Parking'],
        description: 'Bel appartement meublé, quartier résidentiel calme.',
        available: true,
        landlord: 'M. Tchounté',
    },
    {
        id: 'house-002',
        title: 'Studio moderne — Akwa',
        address: 'Boulevard de la Liberté, Akwa',
        neighbourhood: 'Akwa',
        type: 'Studio',
        bedrooms: 1,
        bathrooms: 1,
        area: 35,
        pricePerMonth: 120000,
        monthlyRent: 120000,
        icon: '🏠',
        amenities: ['Meublé', 'Climatisation', 'Wi-Fi inclus'],
        features: ['Furnished', 'AC', 'WiFi'],
        description: "Studio tout confort au cœur d'Akwa.",
        available: true,
        landlord: 'Mme Eyinga',
    },
    {
        id: 'house-003',
        title: 'Villa 5 pièces — Bonamoussadi',
        address: 'Carrefour Ange Raphael, Bonamoussadi',
        neighbourhood: 'Bonamoussadi',
        type: 'Villa',
        bedrooms: 4,
        bathrooms: 3,
        area: 200,
        pricePerMonth: 500000,
        monthlyRent: 500000,
        icon: '🏡',
        amenities: ['Jardin', 'Garage', 'Gardien', 'Groupe électrogène'],
        features: ['Garden', 'Garage', 'Security', 'Generator'],
        description: 'Spacieuse villa familiale avec grand jardin.',
        available: true,
        landlord: 'M. Kamga',
    },
    {
        id: 'house-004',
        title: 'Duplex luxe — Logbessou',
        address: 'Logbessou Plateau',
        neighbourhood: 'Logbessou',
        type: 'House',
        bedrooms: 3,
        bathrooms: 2,
        area: 150,
        pricePerMonth: 350000,
        monthlyRent: 350000,
        icon: '🏢',
        amenities: ['Meublé', 'Climatisation', 'Balcon', 'Parking'],
        features: ['Furnished', 'AC', 'Balcony', 'Parking'],
        description: 'Magnifique duplex avec finitions haut de gamme.',
        available: false,
        landlord: 'Mme Onana',
    },
];

// ═══════════════════════════════════════════════════════════════
//  RESTAURANTS
// ═══════════════════════════════════════════════════════════════
export const RESTAURANTS = [
    {
        id: 'resto-001',
        name: 'Le Moulin Rouge',
        address: 'Rue Joss, Bonanjo',
        location: 'Bonanjo',
        cuisine: 'French',
        rating: 4.6,
        priceRange: '💰💰💰',
        avgPrice: 8500,
        speciality: 'Ndolé revisité',
        icon: '🍽️',
        hours: '11:00 – 23:00',
        description: 'Cuisine raffinée mêlant saveurs françaises et camerounaises.',
        specialties: ['Ndolé revisité', 'Filet de capitaine', 'Crème brûlée cacao'],
        tables: 5,
        maxGuests: 8,
    },
    {
        id: 'resto-002',
        name: 'Chez Mama Africa',
        address: 'Rue Franqueville, Akwa',
        location: 'Akwa',
        cuisine: 'African',
        rating: 4.8,
        priceRange: '💰💰',
        avgPrice: 5000,
        speciality: 'Poulet DG',
        icon: '🍲',
        hours: '08:00 – 22:00',
        description: 'Le meilleur de la cuisine camerounaise authentique.',
        specialties: ['Eru & Water fufu', 'Poulet DG', 'Koki beans'],
        tables: 8,
        maxGuests: 6,
    },
    {
        id: 'resto-003',
        name: "La Fourchette d'Or",
        address: 'Bonapriso',
        location: 'Bonapriso',
        cuisine: 'Italian',
        rating: 4.4,
        priceRange: '💰💰💰',
        avgPrice: 9000,
        speciality: 'Sushi fusion',
        icon: '🥩',
        hours: '12:00 – 00:00',
        description: "Carte internationale variée, événements d'affaires.",
        specialties: ['Entrecôte grillée', 'Sushi fusion', 'Tiramisu maison'],
        tables: 3,
        maxGuests: 10,
    },
    {
        id: 'resto-004',
        name: 'Le Jardin des Saveurs',
        address: 'Rond-point Deido',
        location: 'Deido',
        cuisine: 'Seafood',
        rating: 4.5,
        priceRange: '💰',
        avgPrice: 3500,
        speciality: 'Poisson braisé',
        icon: '🔥',
        hours: '16:00 – 02:00',
        description: 'Meilleures grillades de Douala, musique live le weekend.',
        specialties: ['Soya épicé', 'Poisson braisé', 'Plantain grillé'],
        tables: 15,
        maxGuests: 4,
    },
];

// ═══════════════════════════════════════════════════════════════
//  DOUALA LOCATIONS  (for taxi pickup / drop-off)
// ═══════════════════════════════════════════════════════════════
export const LOCATIONS = [
    { id: 'loc-01', name: 'Aéroport International', area: 'Japoma' },
    { id: 'loc-02', name: 'Gare de Bessengue', area: 'Bessengue' },
    { id: 'loc-03', name: 'Marché Central', area: 'Akwa' },
    { id: 'loc-04', name: 'Carrefour Ndokoti', area: 'Ndokoti' },
    { id: 'loc-05', name: 'Rond-point Deido', area: 'Deido' },
    { id: 'loc-06', name: 'Hôpital Général', area: 'Bonapriso' },
    { id: 'loc-07', name: 'Université de Douala', area: 'Logbessou' },
    { id: 'loc-08', name: 'Port Autonome', area: 'Bonabéri' },
    { id: 'loc-09', name: 'Stade Réunification', area: 'Akwa' },
    { id: 'loc-10', name: 'Carrefour Ange Raphael', area: 'Bonamoussadi' },
];

// Simulated distance matrix (km) between location pairs
export const DISTANCES = {
    'loc-01': { 'loc-02': 12, 'loc-03': 15, 'loc-04': 10, 'loc-05': 18, 'loc-06': 20, 'loc-07': 8, 'loc-08': 25, 'loc-09': 16, 'loc-10': 7 },
    'loc-02': { 'loc-01': 12, 'loc-03': 4, 'loc-04': 6, 'loc-05': 5, 'loc-06': 7, 'loc-07': 15, 'loc-08': 10, 'loc-09': 3, 'loc-10': 13 },
    'loc-03': { 'loc-01': 15, 'loc-02': 4, 'loc-04': 5, 'loc-05': 3, 'loc-06': 6, 'loc-07': 18, 'loc-08': 12, 'loc-09': 2, 'loc-10': 14 },
    'loc-04': { 'loc-01': 10, 'loc-02': 6, 'loc-03': 5, 'loc-05': 8, 'loc-06': 9, 'loc-07': 12, 'loc-08': 15, 'loc-09': 7, 'loc-10': 9 },
    'loc-05': { 'loc-01': 18, 'loc-02': 5, 'loc-03': 3, 'loc-04': 8, 'loc-06': 4, 'loc-07': 20, 'loc-08': 8, 'loc-09': 4, 'loc-10': 16 },
    'loc-06': { 'loc-01': 20, 'loc-02': 7, 'loc-03': 6, 'loc-04': 9, 'loc-05': 4, 'loc-07': 22, 'loc-08': 9, 'loc-09': 5, 'loc-10': 17 },
    'loc-07': { 'loc-01': 8, 'loc-02': 15, 'loc-03': 18, 'loc-04': 12, 'loc-05': 20, 'loc-06': 22, 'loc-08': 28, 'loc-09': 17, 'loc-10': 5 },
    'loc-08': { 'loc-01': 25, 'loc-02': 10, 'loc-03': 12, 'loc-04': 15, 'loc-05': 8, 'loc-06': 9, 'loc-07': 28, 'loc-09': 11, 'loc-10': 22 },
    'loc-09': { 'loc-01': 16, 'loc-02': 3, 'loc-03': 2, 'loc-04': 7, 'loc-05': 4, 'loc-06': 5, 'loc-07': 17, 'loc-08': 11, 'loc-10': 13 },
    'loc-10': { 'loc-01': 7, 'loc-02': 13, 'loc-03': 14, 'loc-04': 9, 'loc-05': 16, 'loc-06': 17, 'loc-07': 5, 'loc-08': 22, 'loc-09': 13 },
};

/** look up the distance between two location ids (returns km) */
export function getDistance(fromId, toId) {
    return DISTANCES[fromId]?.[toId] ?? 10; // fallback 10 km
}

// ═══════════════════════════════════════════════════════════════
//  TIME SLOTS  (restaurant booking)
// ═══════════════════════════════════════════════════════════════
export const TIME_SLOTS = [
    '12:00', '12:30', '13:00', '19:00', '19:30', '20:00', '20:30', '21:00',
];

// ═══════════════════════════════════════════════════════════════
//  AI  RESPONSE  ENGINE  (Agent Mode)
// ═══════════════════════════════════════════════════════════════

/** Pre-written responses grouped by intent */
const AI_POOL = {
    greeting: [
        "Bonjour ! 👋 Je suis Exquisite, votre assistant intelligent pour Douala. Taxi 🚕, hôtel 🏨, logement 🏠 ou restaurant 🍽️ — dites-moi !",
        "Bienvenue ! 🌍 Comment puis-je vous aider aujourd'hui à Douala ?",
        "Salut ! 😊 Que recherchez-vous à Douala ?",
    ],
    taxi: [
        "🚕 J'ai trouvé plusieurs taxis près de vous. Le plus proche arrive en 2 min à 350 XAF/km. On réserve ?",
        "🚖 3 taxis disponibles ! Le mieux noté : Jean-Pierre (4.8⭐) en Toyota Corolla. Souhaitez-vous le réserver ?",
        "🚕 Trajet estimé : 2 500 XAF. Chauffeur en 3 min. Je confirme ?",
    ],
    hotel: [
        "🏨 L'Akwa Palace (5⭐) est dispo à 85 000 XAF/nuit avec piscine & spa. Ça vous tente ?",
        "🏨 5 hôtels trouvés. Meilleur rapport qualité-prix : Ibis Douala à 45 000 XAF/nuit.",
        "🏨 Le Pullman propose la navette aéroport incluse — 120 000 XAF/nuit. Intéressé ?",
    ],
    house: [
        "🏠 Bel appart meublé à Bonapriso — 250 000 XAF/mois, parking + gardien. On planifie une visite ?",
        "🏡 4 logements correspondent. La villa Bonamoussadi (4 ch.) est très demandée.",
        "🏠 Studio Akwa à 120 000 XAF/mois, Wi-Fi inclus, centre-ville.",
    ],
    restaurant: [
        "🍽️ Chez Mama Africa (4.8⭐) : cuisine camerounaise authentique. Je réserve ?",
        "🍲 Le Moulin Rouge propose un Ndolé revisité incroyable. Combien de convives ?",
        "🔥 Le Jardin des Saveurs — grillades + musique live. Tables dispo dès 18 h.",
    ],
    confirm: [
        "✅ Réservation confirmée ! Un SMS de confirmation arrive. Bonne journée ! 🌴",
        "✅ C'est réservé ! Tous les détails ont été envoyés. 😊",
    ],
    fallback: [
        "🤔 Je n'ai pas compris. Essayez : « taxi pour Akwa » ou « restaurant ce soir ».",
        "Je peux vous aider avec : taxi 🚕, hôtel 🏨, logement 🏠 ou restaurant 🍽️.",
    ],
};

/** Keywords → intent mapping */
const INTENT_MAP = {
    taxi: ['taxi', 'voiture', 'transport', 'chauffeur', 'course', 'trajet'],
    hotel: ['hôtel', 'hotel', 'hébergement', 'chambre', 'dormir', 'nuit'],
    house: ['maison', 'appartement', 'louer', 'logement', 'studio', 'villa', 'location'],
    restaurant: ['restaurant', 'manger', 'dîner', 'déjeuner', 'table', 'repas', 'bouffe'],
    greeting: ['bonjour', 'salut', 'hello', 'hi', 'hey', 'bonsoir', 'coucou'],
    confirm: ['oui', 'confirmer', 'réserver', 'ok', 'd\'accord', 'yes', 'parfait', 'go'],
};

/** Detect the user intent from a message string */
export function detectIntent(message) {
    const lower = message.toLowerCase();
    for (const [intent, keywords] of Object.entries(INTENT_MAP)) {
        if (keywords.some((k) => lower.includes(k))) return intent;
    }
    return 'fallback';
}

/** Return a random response for the given raw user message */
export function getAIResponse(message) {
    const intent = detectIntent(message);
    const pool = AI_POOL[intent] || AI_POOL.fallback;
    return pool[Math.floor(Math.random() * pool.length)];
}
