// Fix: Provide full implementation for the Header component.
import React, { useState } from 'react';
import { COPY } from '../constants/copy.ts';
import { Language, Theme, ThemeProps, HandleSmoothScrollProps, LangProps } from '../types.ts';
import { LogoIcon } from './icons/LogoIcon.tsx';
import { SunIcon } from './icons/SunIcon.tsx';
import { MoonIcon } from './icons/MoonIcon.tsx';
import { SystemIcon } from './icons/SystemIcon.tsx';

interface HeaderProps extends LangProps, HandleSmoothScrollProps, ThemeProps {
    setLang: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, setLang, handleSmoothScroll, theme, setTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const copy = COPY[lang].nav;
    const navItems = ['services', 'pricing', 'process', 'cases', 'faqs', 'contact'];

    const cycleTheme = () => {
        const themes: Theme[] = ['light', 'dark', 'system'];
        const currentIndex = themes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
    };

    const ThemeIcon = () => {
        if (theme === 'light') return <SunIcon className="w-5 h-5" />;
        if (theme === 'dark') return <MoonIcon className="w-5 h-5" />;
        return <SystemIcon className="w-5 h-5" />;
    };

    return (
        <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <a href="#hero" onClick={handleSmoothScroll} className="flex items-center space-x-2 text-gray-900 dark:text-white">
                        <LogoIcon className="w-8 h-8 text-indigo-600" />
                        <span className="font-bold text-xl">Novaworks</span>
                    </a>
                    <nav className="hidden md:flex items-center space-x-6">
                        {navItems.map((item) => (
                            <a key={item} href={`#${item}`} onClick={handleSmoothScroll} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">
                                {copy[item as keyof typeof copy]}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center space-x-2 md:space-x-4">
                        <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                            <button onClick={() => setLang('en')} className={`px-2 py-1 text-sm rounded-l-md transition-colors ${lang === 'en' ? 'bg-indigo-600 text-white' : 'bg-transparent text-gray-600 dark:text-gray-300'}`}>EN</button>
                            <button onClick={() => setLang('es')} className={`px-2 py-1 text-sm rounded-r-md transition-colors ${lang === 'es' ? 'bg-indigo-600 text-white' : 'bg-transparent text-gray-600 dark:text-gray-300'}`}>ES</button>
                        </div>
                        
                        <button title="Cycle Theme" onClick={cycleTheme} className="p-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300">
                            <ThemeIcon />
                        </button>

                        <a href="https://cal.com/novaworks/discovery" target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-indigo-700">
                            {copy.cta}
                        </a>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-800 dark:text-gray-200">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} /></svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden absolute w-full bg-white/95 dark:bg-gray-900/95 shadow-lg">
                    <nav className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <a key={item} href={`#${item}`} onClick={(e) => { handleSmoothScroll(e); setIsMenuOpen(false); }} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                                {copy[item as keyof typeof copy]}
                            </a>
                        ))}
                         <a href="https://cal.com/novaworks/discovery" target="_blank" rel="noopener noreferrer" className="block w-full text-left bg-indigo-600 text-white mt-2 mx-3 px-3 py-2 rounded-md text-base font-medium hover:bg-indigo-700" style={{width: 'calc(100% - 1.5rem)'}}>
                            {copy.cta}
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
};
