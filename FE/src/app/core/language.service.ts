import { Injectable, signal, computed, effect } from '@angular/core';

export type LanguageType = 'es' | 'en';

export interface TranslationDictionary {
  readonly about: string;
  readonly skills: string;
  readonly projects: string;
  readonly education: string;
  readonly languages: string;
  readonly interests: string;
  readonly contact: string;
  readonly downloadCv: string;
  readonly info: string;
  readonly madeWith: string;
  readonly selectLanguage: string;
  readonly spanish: string;
  readonly english: string;
  readonly tech: string;
}

const translations: Record<LanguageType, TranslationDictionary> = {
  es: {
    about: 'Sobre mí',
    skills: 'Habilidades',
    projects: 'Proyectos',
    education: 'Educación',
    languages: 'Idiomas',
    interests: 'Intereses',
    contact: 'Contacto',
    downloadCv: 'Descargar CV',
    info: 'Información',
    madeWith: 'Hecho con',
    selectLanguage: 'Seleccionar idioma',
    spanish: 'Español',
    english: 'Inglés',
    tech: 'Tecnologías',
  },
  en: {
    about: 'About me',
    skills: 'Technical Skills',
    projects: 'Projects',
    education: 'Education',
    languages: 'Languages',
    interests: 'Interests',
    contact: 'Contact',
    downloadCv: 'Download CV',
    info: 'Information',
    madeWith: 'Made with',
    selectLanguage: 'Select language',
    spanish: 'Spanish',
    english: 'English',
    tech: 'Technical Skills',
  },
};

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly STORAGE_KEY = 'portfolio_lang';

  readonly currentLang = signal<LanguageType>(this.getInitialLanguage());

  readonly t = computed(() => translations[this.currentLang()]);

  readonly isEn = computed(() => this.currentLang() === 'en');

  constructor() {
    effect(() => {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem(this.STORAGE_KEY, this.currentLang());
        }
      } catch (e) {
        // Fail-silent
      }
    });
  }

  toggleLanguage() {
    this.currentLang.update((lang) => (lang === 'es' ? 'en' : 'es'));
  }

  setLanguage(lang: LanguageType) {
    this.currentLang.set(lang);
  }

  private getInitialLanguage(): LanguageType {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved === 'es' || saved === 'en') {
          return saved;
        }
        const browserLang = navigator.language;
        if (browserLang && browserLang.startsWith('en')) {
          return 'en';
        }
      }
    } catch (e) {
      // Fail-silent
    }
    return 'es';
  }
}
