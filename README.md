# Exquisite DoualAI 🇨🇲

A beautiful multi-service booking app for Douala, Cameroon. Built with React Native and Expo.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)

## Features

- 🚖 **Taxi Booking** - Book rides across Douala with real-time pricing
- 🏨 **Hotel Reservations** - Browse and book hotels with beautiful imagery
- 🏠 **House Rentals** - Find apartments, studios, and villas
- 🍽️ **Restaurant Bookings** - Reserve tables at top restaurants
- 🤖 **AI Agent Mode** - Conversational booking assistant

## Payment Methods

- 💳 Visa & Mastercard
- 📱 Orange Money
- 📱 MTN Mobile Money

## Screenshots

The app features:
- Elegant landing page with swipe-up gesture
- Warm, sophisticated color palette
- Gradient backgrounds and smooth animations
- Real images from Unsplash

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/DoualAI.git

# Navigate to project directory
cd DoualAI

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running the App

- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app on your phone

## Project Structure

```
DoualAI/
├── App.js                 # App entry point
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ChatBubble.js
│   │   ├── Header.js
│   │   ├── PaymentMethods.js
│   │   ├── PriceCard.js
│   │   └── ServiceCard.js
│   ├── data/
│   │   └── mockData.js    # Sample data for demos
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── screens/
│   │   ├── AgentModeScreen.js
│   │   ├── ConfirmationScreen.js
│   │   ├── HomeScreen.js
│   │   ├── HotelBookingScreen.js
│   │   ├── HouseRentScreen.js
│   │   ├── LandingScreen.js
│   │   ├── RestaurantBookingScreen.js
│   │   └── TaxiBookingScreen.js
│   └── theme/
│       └── theme.js       # Design system & colors
└── assets/                # Images and icons
```

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **expo-linear-gradient** - Beautiful gradient effects
- **expo-image** - Optimized image loading
- **@react-navigation/stack** - Screen navigation

## Color Palette

The app uses a warm, sophisticated color scheme:
- Primary: `#7C3AED` (Purple)
- Background: `#F8F6F4` (Warm Ivory)
- Accent colors for each service type

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

Made with ❤️ in Douala, Cameroon
