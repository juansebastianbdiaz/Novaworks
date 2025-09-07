// Fix: Provide full implementation for the Services component.
import React, { useState } from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

export const Services: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].services;
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section id="services" className="py-16 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                </div>
                <div className="flex justify-center mb-8">
                    <div className="flex flex-wrap justify-center space-x-2 md:space-x-4 p-1 bg-gray-200 dark:bg-gray-700 rounded-lg">
                        {copy.tabs.map((tab, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className={`px-4 py-2 text-sm md:text-base font-semibold rounded-md transition-colors ${
                                    activeTab === index 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                                }`}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg">
                    <h3 className="text-2xl font-bold mb-2">{copy.tabs[activeTab].name}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">{copy.tabs[activeTab].description}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {copy.tabs[activeTab].deliverables.map((item, index) => (
                            <li key={index} className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};
