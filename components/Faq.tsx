// Fix: Provide full implementation for the Faq component.
import React, { useState } from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

const FaqItem: React.FC<{ q: string, a: string }> = ({ q, a }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-200 dark:border-gray-700 py-4">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left">
                <span className="font-semibold text-lg">{q}</span>
                <span className="text-xl">{isOpen ? '-' : '+'}</span>
            </button>
            {isOpen && <p className="mt-4 text-gray-600 dark:text-gray-300">{a}</p>}
        </div>
    );
};

export const Faq: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].faq;
    return (
        <section id="faqs" className="py-16 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                </div>
                <div>
                    {copy.questions.map((item, index) => (
                        <FaqItem key={index} q={item.q} a={item.a} />
                    ))}
                </div>
            </div>
        </section>
    );
};
