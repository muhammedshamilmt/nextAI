"use client"

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 mb-4 ${isOpen ? 'bg-white/5 border-[#10b981]/20' : 'bg-[#0c0c0c] hover:border-white/20'}`}>
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
      >
        <span className={`text-sm md:text-base font-medium transition-colors ${isOpen ? 'text-white' : 'text-white/80'}`}>
          {question}
        </span>
        {isOpen ? <ChevronUp size={18} className="text-[#10b981]" /> : <ChevronDown size={18} className="text-white/40" />}
      </button>
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 pt-0 text-sm text-white/40 leading-relaxed border-t border-white/5">
          {answer}
        </div>
      </div>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(2);

  const faqs = [
    {
      question: "What is AI Code Generator?",
      answer: "An AI Code Generator uses advanced machine learning models to assist developers in writing, optimizing, and debugging code through natural language prompts."
    },
    {
      question: "Who can benefit from using your AI SaaS?",
      answer: "From solo developers and startups to enterprise engineering teams looking to accelerate their shipping velocity and maintain high code quality standards."
    },
    {
      question: "What features does your AI SaaS offer?",
      answer: "Businesses across various sectors, including marketing, finance, healthcare, and customer service, can leverage our AI tools to improve efficiency, gain insights, and enhance decision-making."
    },
    {
      question: "Is your AI solution customizable?",
      answer: "Yes, our tools can be fine-tuned on your private codebase or specific architectural standards to ensure the generated suggestions are relevant and secure."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-16 relative">
       {/* Section Accent Glow */}
       <div className="absolute top-0 left-0 w-64 h-64 bg-[#10b981]/10 blur-[120px] pointer-events-none" />

      <div className="lg:col-span-5">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
          Frequently <br />
          asked <br />
          <span className="text-[#10b981]">questions.</span>
        </h2>
        <p className="text-white/40 text-lg mb-10 max-w-md">
          Discover clarity and insights as we unravel answers to your questions.
        </p>
        <button className="px-8 py-3 bg-transparent border border-[#10b981]/30 text-[#10b981] rounded-full text-sm font-bold hover:bg-[#10b981]/10 transition-all flex items-center gap-2">
          Contact us Now
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="lg:col-span-7">
        {faqs.map((faq, index) => (
          <FAQItem 
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </section>
  );
};
