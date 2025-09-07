// Fix: Provide full implementation for the CaseStudies component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

export const CaseStudies: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].caseStudies;
    return (
        <section id="cases" className="py-16 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {copy.cases.map((caseStudy, index) => (
                        <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-2">{caseStudy.title}</h3>
                            <p className="text-2xl font-semibold text-gray-800 dark:text-white">{caseStudy.result}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
