// Fix: Provide full implementation for the Process component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

export const Process: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].process;

    return (
        <section id="process" className="py-16 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                </div>
                <div className="max-w-3xl mx-auto">
                    {copy.steps.map((step, index) => (
                        <div key={index} className="flex items-start my-8">
                            <div className="flex flex-col items-center mr-4">
                                <div className="bg-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">{index + 1}</div>
                                {index < copy.steps.length - 1 && <div className="w-0.5 h-16 bg-gray-200 dark:bg-gray-700"></div>}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold">{step.name}</h3>
                                {step.duration && <p className="text-gray-500 dark:text-gray-400">{step.duration}</p>}
                            </div>
                        </div>
                    ))}
                </div>
                <p className="text-center mt-12 text-gray-500 dark:text-gray-400">{copy.sla}</p>
            </div>
        </section>
    );
};
