// Fix: Provide full implementation for the Hero component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps, HandleSmoothScrollProps } from '../types.ts';

interface HeroProps extends LangProps, HandleSmoothScrollProps {}

export const Hero: React.FC<HeroProps> = ({ lang, handleSmoothScroll }) => {
    const copy = COPY[lang].hero;
    return (
        <section id="hero" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
                    {copy.title}
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
                    {copy.subtitle}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                     <a href="https://cal.com/novaworks/discovery" target="_blank" rel="noopener noreferrer" className="bg-indigo-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-transform transform hover:scale-105">
                        {copy.cta_primary}
                    </a>
                    <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-md font-semibold hover:bg-indigo-600 hover:text-white transition-colors">
                        {copy.cta_secondary}
                    </a>
                </div>
                <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">{copy.trustline}</p>
            </div>
        </section>
    );
};
