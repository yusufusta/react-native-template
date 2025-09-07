import React from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../stores/theme';
import { useLanguageStore } from '../stores/language';
import { useAuth } from '../context/AuthContext';
import { useLoading } from '../context/LoadingContext';
import { lightTheme, darkTheme } from '../styles/theme';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

// Örnek bir API çağrısı
const fetchTestData = async () => {
    const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    return data;
};

const TestScreen = () => {
    const { t } = useTranslation();
    const { isDark, toggleTheme } = useThemeStore();
    const { language, setLanguage } = useLanguageStore();
    const { user, login, logout, isLoadingAuth } = useAuth();
    const { isLoading: globalLoading, setLoading } = useLoading();
    const currentTheme = isDark ? darkTheme : lightTheme;

    // React Query ile API çağrısı
    const { data, isLoading, isError } = useQuery({
        queryKey: ['testData'],
        queryFn: fetchTestData,
    });

    const themedStyles = StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: currentTheme.colors.background,
        },
        title: {
            fontSize: 24,
            fontWeight: 'bold',
            marginBottom: 20,
            color: currentTheme.colors.text,
        },
        text: {
            fontSize: 16,
            color: currentTheme.colors.text,
            textAlign: 'center',
            marginHorizontal: 20,
            marginBottom: 10,
        },
        buttonContainer: {
            marginTop: 20,
        },
        input: {
            height: 40,
            borderColor: currentTheme.colors.text,
            borderWidth: 1,
            marginBottom: 10,
            paddingHorizontal: 10,
            color: currentTheme.colors.text,
            width: 200,
        },
    });

    const handleLogin = async () => {
        setLoading(true);
        await login('testuser');
        setLoading(false);
    };

    const handleLogout = async () => {
        setLoading(true);
        await logout();
        setLoading(false);
    };

    return (
        <View style={themedStyles.container}>
            <Text style={themedStyles.title}>{t('welcome')}</Text>

            {user && (
                <Text style={themedStyles.text}>Kullanıcı: {user.username}</Text>
            )}

            <View style={themedStyles.buttonContainer}>
                {!user ? (
                    <Button
                        onPress={handleLogin}
                        title="Giriş Yap"
                    />
                ) : (
                    <Button
                        onPress={handleLogout}
                        title="Çıkış Yap"
                    />
                )}
                <View style={{ height: 10 }} />
                <Button
                    onPress={() => setLanguage(language === 'en' ? 'tr' : 'en')}
                    title={language === 'en' ? 'Dili Türkçe Yap' : 'Change Language to English'}
                />
                <View style={{ height: 10 }} />
                <Button
                    onPress={toggleTheme}
                    title={isDark ? 'Temayı Açık Yap' : 'Temayı Koyu Yap'}
                />
            </View>

            {(isLoadingAuth || globalLoading) && (
                <ActivityIndicator size="large" color={currentTheme.colors.primary} />
            )}

            <Text style={[themedStyles.text, { marginTop: 40 }]}>--- API Veri Testi ---</Text>
            {isLoading ? (
                <ActivityIndicator size="large" color={currentTheme.colors.primary} />
            ) : isError ? (
                <Text style={themedStyles.text}>API verisi alınamadı.</Text>
            ) : (
                <>
                    <Text style={themedStyles.text}>Başlık: {data?.title}</Text>
                    <Text style={themedStyles.text}>ID: {data?.id}</Text>
                </>
            )}
        </View>
    );
};

export default TestScreen;
