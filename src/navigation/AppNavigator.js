/**
 * AppNavigator.js — Stack navigator
 *
 * Landing is the initial route. All screens use headerShown: false
 * so each screen controls its own Header component.
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { COLORS } from '../theme/theme';

import LandingScreen from '../screens/LandingScreen';
import HomeScreen from '../screens/HomeScreen';
import AgentModeScreen from '../screens/AgentModeScreen';
import TaxiBookingScreen from '../screens/TaxiBookingScreen';
import HotelBookingScreen from '../screens/HotelBookingScreen';
import HouseRentScreen from '../screens/HouseRentScreen';
import RestaurantBookingScreen from '../screens/RestaurantBookingScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Landing"
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: COLORS.bg },
                    animationEnabled: true,
                }}
            >
                <Stack.Screen name="Landing" component={LandingScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="AgentMode" component={AgentModeScreen} />
                <Stack.Screen name="TaxiBooking" component={TaxiBookingScreen} />
                <Stack.Screen name="HotelBooking" component={HotelBookingScreen} />
                <Stack.Screen name="HouseRent" component={HouseRentScreen} />
                <Stack.Screen name="RestaurantBooking" component={RestaurantBookingScreen} />
                <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
