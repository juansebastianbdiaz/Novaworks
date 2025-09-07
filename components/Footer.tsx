// Fix: Provide full implementation for the Footer component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { Language } from '../types.ts';
import { LogoIcon } from './icons/LogoIcon.tsx';
import { LinkedInIcon } from './icons/LinkedInIcon.tsx';
import { TwitterIcon } from './icons/TwitterIcon.tsx';
import { useCookieConsent } from '../hooks/useCookieConsent.ts';

interface FooterProps {
    lang: Language;
    handleSmoothScroll: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, handleSmoothScroll }) => {
    const copy = COPY[lang].footer;
    const navCopy = COPY[lang].nav;
    const stickyCopy = COPY[lang].stickyCta;
    const { showCookieBanner, handleAcceptCookies, handleDeclineCookies } = useCookieConsent();

    return (
        <>
            <div className="sticky bottom-4 mx-4 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-3 shadow-lg ring-1 ring-black ring-opacity-5 md:hidden z-30">
                <div className="container mx-auto flex justify-between items-center">
                    <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">{stickyCopy.text}</span>
                    <a href="https://cal.com/novaworks/discovery" target="_blank" rel="noopener noreferrer" className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-indigo-700 transition-colors">
                        {stickyCopy.cta}
                    </a>
                </div>
            </div>
            <footer id="footer" className="bg-gray-800 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <LogoIcon className="w-8 h-8 text-white" />
                                <span className="text-xl font-bold">Novaworks</span>
                            </div>
                            <p className="text-gray-400">{copy.company}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4 uppercase tracking-wider">{navCopy.services}</h4>
                            <ul className="space-y-2">
                                <li><a href="#services" onClick={handleSmoothScroll} className="text-gray-400 hover:text-white">Websites & SEO</a></li>
                                <li><a href="#services" onClick={handleSmoothScroll} className="text-gray-400 hover:text-white">AI & Chatbots</a></li>
                                <li><a href="#services" onClick={handleSmoothScroll} className="text-gray-400 hover:text-white">Integrations</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4 uppercase tracking-wider">Company</h4>
                            <ul className="space-y-2">
                                <li><a href="#process" onClick={handleSmoothScroll} className="text-gray-400 hover:text-white">{navCopy.process}</a></li>
                                <li><a href="#contact" onClick={handleSmoothScroll} className="text-gray-400 hover:text-white">{navCopy.contact}</a></li>
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold mb-4 uppercase tracking-wider">Legal</h4>
                            <ul className="space-y-2">
                                {copy.links.map(link => (
                                    <li key={link}><a href="#" className="text-gray-400 hover:text-white">{link}</a></li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center">
                        <p className="text-gray-400">&copy; {new Date().getFullYear()} Novaworks. {copy.copyright}</p>
                        <div className="flex space-x-4 mt-4 sm:mt-0">
                            <a href="#" className="text-gray-400 hover:text-white"><TwitterIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-gray-400 hover:text-white"><LinkedInIcon className="w-6 h-6" /></a>
                        </div>
                    </div>
                </div>
            </footer>
             {showCookieBanner && (
                <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 shadow-lg z-50 flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-sm mb-4 sm:mb-0">{copy.cookieBanner.text}</p>
                    <div className="flex space-x-4">
                        <button onClick={handleAcceptCookies} className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-indigo-700">{copy.cookieBanner.accept}</button>
                        <button onClick={handleDeclineCookies} className="bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-600">{copy.cookieBanner.decline}</button>
                    </div>
                </div>
            )}
        </>
    );
};
