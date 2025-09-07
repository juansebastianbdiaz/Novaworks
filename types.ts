// Fix: Provide full implementation for application-wide types.
export type Language = 'en' | 'es';
export type Theme = 'light' | 'dark' | 'system';

export interface LangProps {
    lang: Language;
}

export interface HandleSmoothScrollProps {
    handleSmoothScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface ThemeProps {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}
