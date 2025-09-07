import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { storage } from '../stores/mmkv-storage';

// Çeviri dosyalarınız
const resources = {
    en: {
        translation: {
            "welcome": "Welcome",
            "language": "Language",
        },
    },
    tr: {
        translation: {
            "welcome": "Hoş Geldiniz",
            "language": "Dil",
        },
    },
};

// MMKV'den kaydedilmiş dil ayarını oku
const savedLanguage = storage.getString('language-storage')
    ? JSON.parse(storage.getString('language-storage')!).state.language
    : 'en';

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: savedLanguage, // Varsayılan dil olarak kaydedilen dili kullan
        fallbackLng: "en",
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
