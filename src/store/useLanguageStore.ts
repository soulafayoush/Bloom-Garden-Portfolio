import { create } from 'zustand';

interface LanguageState {
  locale: 'ar' | 'en';
  direction: 'rtl' | 'ltr';
  setLocale: (locale: 'ar' | 'en') => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  locale: 'ar',
  direction: 'rtl',
  setLocale: (locale) =>
    set({
      locale,
      direction: locale === 'ar' ? 'rtl' : 'ltr',
    }),
}));
