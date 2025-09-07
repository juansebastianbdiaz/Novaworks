// Fix: Provide full implementation for the ProblemSolution component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

export const ProblemSolution: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].problemSolution;
    return (
        <section className="py-16 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="bg-red-50 dark:bg-red-900/20 p-8 rounded-lg">
                        <h3 className="text-2xl font-bold mb-4 text-red-800 dark:text-red-300">{copy.problemTitle}</h3>
                        <ul className="space-y-3 text-gray-800 dark:text-gray-200">
                            {copy.problems.map((problem, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="text-red-500 mr-3 mt-1">✖</span>
                                    <span>{problem}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 p-8 rounded-lg">
                        <h3 className="text-2xl font-bold mb-4 text-green-800 dark:text-green-300">{copy.solutionTitle}</h3>
                        <ul className="space-y-3 text-gray-800 dark:text-gray-200">
                            {copy.solutions.map((solution, index) => (
                                <li key={index} className="flex items-start">
                                    <span className="text-green-500 mr-3 mt-1">✔</span>
                                    <span>{solution}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
