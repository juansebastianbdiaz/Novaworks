// Fix: Provide full implementation for the Contact component.
import React, { useState } from 'react';
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';
import { Toast } from './Toast.tsx';

export const Contact: React.FC<LangProps> = ({ lang }) => {
    const copy = COPY[lang].contact;
    const [formData, setFormData] = useState({ name: '', email: '', company: '', budget: '', message: '', consent: false });
    const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message || !formData.consent) {
            setToast({ message: copy.form.error, type: 'error' });
            return;
        }
        if (!validateEmail(formData.email)) {
            setToast({ message: copy.form.invalid_email, type: 'error' });
            return;
        }
        console.log('Form submitted:', formData);
        setToast({ message: copy.form.success, type: 'success' });
        setFormData({ name: '', email: '', company: '', budget: '', message: '', consent: false });
    };

    return (
        <section id="contact" className="py-16 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">{copy.title}</h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{copy.subtitle}</p>
                </div>
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="sr-only">{copy.form.name}</label>
                            <input type="text" name="name" id="name" placeholder={copy.form.name} value={formData.name} onChange={handleChange} className="w-full p-3 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" required />
                        </div>
                        <div>
                            <label htmlFor="email" className="sr-only">{copy.form.email}</label>
                            <input type="email" name="email" id="email" placeholder={copy.form.email} value={formData.email} onChange={handleChange} className="w-full p-3 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" required />
                        </div>
                        <div>
                            <label htmlFor="company" className="sr-only">{copy.form.company}</label>
                            <input type="text" name="company" id="company" placeholder={copy.form.company} value={formData.company} onChange={handleChange} className="w-full p-3 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" />
                        </div>
                        <div>
                            <label htmlFor="budget" className="sr-only">{copy.form.budget}</label>
                            <select name="budget" id="budget" value={formData.budget} onChange={handleChange} className="w-full p-3 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                                <option value="" disabled>{copy.form.budget}</option>
                                {copy.form.budgets.map(b => <option key={b} value={b}>{b}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="message" className="sr-only">{copy.form.message}</label>
                            <textarea name="message" id="message" rows={4} placeholder={copy.form.message} value={formData.message} onChange={handleChange} className="w-full p-3 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700" required></textarea>
                        </div>
                        <div className="flex items-center">
                            <input type="checkbox" name="consent" id="consent" checked={formData.consent} onChange={handleChange} className="h-4 w-4 text-indigo-600 border-gray-300 rounded" required />
                            <label htmlFor="consent" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">{copy.form.consent}</label>
                        </div>
                        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700">{copy.form.submit}</button>
                    </form>
                    <div className="text-center">
                        <div className="flex items-center justify-center my-6">
                            <span className="w-full h-px bg-gray-200 dark:bg-gray-700"></span>
                            <span className="mx-4 text-gray-500">{copy.or}</span>
                            <span className="w-full h-px bg-gray-200 dark:bg-gray-700"></span>
                        </div>
                        <div className="space-y-4">
                            <a href="https://cal.com/novaworks/discovery" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-3 px-4 rounded-md font-semibold bg-gray-800 dark:bg-gray-700 text-white hover:bg-gray-900 dark:hover:bg-gray-600">Book on Calendly</a>
                            <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="block w-full text-center py-3 px-4 rounded-md font-semibold bg-green-500 text-white hover:bg-green-600">Chat on WhatsApp</a>
                        </div>
                    </div>
                </div>
            </div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </section>
    );
};
