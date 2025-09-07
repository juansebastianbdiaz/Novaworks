// Fix: Provide full implementation for the Testimonials component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

export const Testimonials: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].testimonials;
    return (
        <section id="testimonials" className="py-16 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {copy.quotes.map((quote, index) => (
                        <figure key={index} className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
                            <blockquote className="text-lg italic mb-4">“{quote.text}”</blockquote>
                            <figcaption className="font-semibold">
                                {quote.author}, <span className="text-gray-500 dark:text-gray-400">{quote.company}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};
