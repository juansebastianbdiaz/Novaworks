// Fix: Provide full implementation for the Chatbot component.
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { GoogleGenAI } from "@google/genai";
import { COPY } from '../constants/copy.ts';
import { LangProps } from '../types.ts';
import { ChatIcon } from './icons/ChatIcon.tsx';

interface Message {
    text: string;
    sender: 'user' | 'bot';
}

export const Chatbot: React.FC<LangProps> = ({ lang }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const copy = COPY[lang].chatbot;
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    // Fix: Initialize the GoogleGenAI client using the API_KEY from environment variables.
    const ai = useMemo(() => new GoogleGenAI({apiKey: process.env.API_KEY || ''}), []);

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([{ text: copy.welcome, sender: 'bot' }]);
        }
    }, [isOpen, copy.welcome, messages.length]);
    
    useEffect(() => {
        setMessages(prev => {
            if (prev.length > 0 && prev[0].sender === 'bot') {
                return [{ text: copy.welcome, sender: 'bot' }, ...prev.slice(1)];
            }
            return prev;
        });
    }, [lang, copy.welcome]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = input;
        setInput('');
        setIsLoading(true);

        try {
            if (!process.env.API_KEY) {
                throw new Error("API_KEY is not set.");
            }
            const systemInstruction = `You are a helpful assistant for Novaworks, a company that builds websites, AI chatbots, and automations for small and medium businesses. Your goal is to answer user questions about services, pricing, and process. Be concise and helpful. The user is browsing the website, so you have context. Use the provided copy to answer questions. Current language is ${lang}. All the information about the company is in this JSON: ${JSON.stringify(COPY[lang])}`;
            
            // Fix: Use the 'gemini-2.5-flash' model and call ai.models.generateContent to get a response.
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: currentInput,
                config: {
                    systemInstruction,
                }
            });

            // Fix: Extract the text response directly from the `response.text` property.
            const botMessage: Message = { text: response.text, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Error generating content:", error);
            const errorMessage: Message = { text: 'Sorry, I am having trouble connecting. Please try again later.', sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="fixed bottom-5 right-5 z-50">
                <button onClick={() => setIsOpen(!isOpen)} className="bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-110">
                    {!isOpen ? <ChatIcon className="w-8 h-8" /> : 
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    }
                </button>
            </div>
            {isOpen && (
                <div className="fixed bottom-24 right-5 w-80 sm:w-96 h-[450px] bg-white dark:bg-gray-800 rounded-lg shadow-xl flex flex-col z-50">
                    <div className="p-4 bg-indigo-600 text-white rounded-t-lg flex justify-between items-center">
                        <h3 className="font-bold text-lg">{copy.title}</h3>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto">
                        {messages.map((msg, index) => (
                            <div key={index} className={`mb-3 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`p-2 rounded-lg max-w-xs break-words ${msg.sender === 'user' ? 'bg-indigo-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && <div className="flex justify-start"><div className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700">...</div></div>}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder={copy.placeholder}
                                className="flex-1 p-2 border rounded-l-md dark:bg-gray-700 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500"
                                disabled={isLoading}
                            />
                            <button onClick={handleSendMessage} className="bg-indigo-600 text-white p-2 rounded-r-md disabled:bg-indigo-400" disabled={isLoading || !input.trim()}>
                                ➤
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
