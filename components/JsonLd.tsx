// Fix: Provide full implementation for the JsonLd component.
import React from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';

export const JsonLd: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang];

    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Novaworks",
        "url": "https://novaworks.dev", // assuming a domain
        "logo": "https://novaworks.dev/logo.png",
        "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "Sales",
            "email": "sales@novaworks.dev"
        },
        "sameAs": [
            "https://twitter.com/novaworks",
            "https://linkedin.com/company/novaworks"
        ]
    };
    
    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": copy.meta.title,
        "url": "https://novaworks.dev",
        "description": copy.meta.description,
        "inLanguage": lang,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />
    );
};
