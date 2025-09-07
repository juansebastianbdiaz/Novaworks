// Fix: Provide full implementation for the useTheme hook.
import { useState, useEffect, useCallback } from 'react';
import { Theme } from '../types.ts';

export const useTheme = () => {
    const [theme, setThemeState] = useState<Theme>('system');

    const applyTheme = useCallback((themeToApply: Theme) => {
        const root = window.document.documentElement;
        const isDark =
            themeToApply === 'dark' ||
            (themeToApply === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
        
        root.classList.remove(isDark ? 'light' : 'dark');
        root.classList.add(isDark ? 'dark' : 'light');
    }, []);

    useEffect(() => {
        const savedTheme = localStorage.getItem('novaworks-theme') as Theme | null;
        const initialTheme = savedTheme || 'system';
        setThemeState(initialTheme);
        applyTheme(initialTheme);
    }, [applyTheme]);
    
    const setTheme = (newTheme: Theme) => {
        localStorage.setItem('novaworks-theme', newTheme);
        setThemeState(newTheme);
        applyTheme(newTheme);
    };

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => {
            // Re-apply theme only if it's set to 'system'
            if (localStorage.getItem('novaworks-theme') === 'system' || !localStorage.getItem('novaworks-theme')) {
                applyTheme('system');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [applyTheme]);

    return { theme, setTheme };
};
