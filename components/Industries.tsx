// Fix: Provide full implementation for the Industries component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';
import { DentalIcon } from './icons/DentalIcon.tsx';
import { RealEstateIcon } from './icons/RealEstateIcon.tsx';
import { GymIcon } from './icons/GymIcon.tsx';
import { HomeServicesIcon } from './icons/HomeServicesIcon.tsx';

const iconMap: { [key: string]: React.FC<{className?: string}> } = {
    "Dental": DentalIcon,
    "Real Estate": RealEstateIcon,
    "Gyms/Studios": GymIcon,
    "Home Services": HomeServicesIcon,
    "Clínicas Dentales": DentalIcon,
    "Inmobiliarias": RealEstateIcon,
    "Gimnasios/Estudios": GymIcon,
    "Servicios del Hogar": HomeServicesIcon,
};

export const Industries: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].industries;

    return (
        <section id="industries" className="py-16 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {copy.items.map((industry, index) => {
                        const Icon = iconMap[industry];
                        return (
                            <div key={index} className="flex flex-col items-center text-center">
                                {Icon && <Icon className="w-12 h-12 text-indigo-600 mb-4" />}
                                <h3 className="text-lg font-semibold">{industry}</h3>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    );
};
