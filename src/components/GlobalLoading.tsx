import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useLoading } from '../context/LoadingContext.tsx';
import { useThemeStore } from '../stores/theme.ts';
import { darkTheme, lightTheme } from '../styles/theme';

const GlobalLoading = () => {
    const { isLoading } = useLoading();
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? darkTheme : lightTheme;

    if (!isLoading) {
        return null;
    }

    return (
        <View style={styles.overlay}>
            <View style={[styles.container, { backgroundColor: currentTheme.colors.background }]}>
                <ActivityIndicator size="large" color={currentTheme.colors.primary} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
    },
    container: {
        padding: 20,
        borderRadius: 10,
    },
});

export default GlobalLoading;
