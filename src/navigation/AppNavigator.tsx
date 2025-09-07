import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TestScreen from '../screens/TestScreen.tsx';
import { AppRoutes } from './AppRoutes.ts';

// Ekranlar için tip tanımlamaları
export type RootStackParamList = {
    [AppRoutes.TestScreen]: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name={AppRoutes.TestScreen} component={TestScreen} />
        </Stack.Navigator>
    );
};

export default AppNavigator;
