// Fix: Provide full implementation for the Pricing component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

export const Pricing: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].pricing;

    return (
        <section id="pricing" className="py-16 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8 items-stretch">
                    {copy.plans.map((plan, index) => (
                        <div key={index} className={`relative border rounded-lg p-8 flex flex-col ${plan.recommended ? 'border-indigo-600 border-2' : 'border-gray-200 dark:border-gray-700'} bg-white dark:bg-gray-900`}>
                            {plan.recommended && (
                                <div className="absolute top-0 -translate-y-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase left-1/2 -translate-x-1/2">{copy.recommended_badge}</div>
                            )}
                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <div className="mb-4">
                                <span className="text-4xl font-extrabold">{plan.price}</span>
                                <span className="text-gray-500 dark:text-gray-400 ml-1">{plan.frequency}</span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">{plan.description}</p>
                            <a href="https://cal.com/novaworks/discovery" target="_blank" rel="noopener noreferrer" className={`w-full text-center py-2 px-4 rounded-md font-semibold ${plan.recommended ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 dark:hover:bg-indigo-900'}`}>
                                {copy.cta}
                            </a>
                        </div>
                    ))}
                </div>
                <p className="text-center mt-8 text-gray-500 dark:text-gray-400">{copy.commonNote}</p>
            </div>
        </section>
    );
};
