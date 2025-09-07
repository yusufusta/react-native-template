// src/styles/theme.ts
import { StyleSheet } from 'react-native';

export const lightTheme = {
    colors: {
        primary: '#1E88E5',
        background: '#FFFFFF',
        text: '#212121',
    },
};

export const darkTheme = {
    colors: {
        primary: '#64B5F6',
        background: '#212121',
        text: '#E0E0E0',
    },
};

// Global stiller
export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});