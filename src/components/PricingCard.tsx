'use client';

import { Check } from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  disabled?: boolean;
}

interface PricingCardProps {
  tier: PricingTier;
}

export default function PricingCard({ tier }: PricingCardProps) {
  return (
    <div className={`relative rounded-xl border-2 p-8 transition-all duration-300 hover:shadow-xl ${
      tier.popular 
        ? 'border-[#1B365D] bg-white shadow-lg scale-105' 
        : 'border-slate-200 bg-white hover:border-[#1B365D]/50'
    }`}>
      {tier.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-[#1B365D] text-white px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
        <p className="text-slate-600 text-sm mb-4">{tier.description}</p>
        <div className="flex items-baseline justify-center">
          <span className="text-5xl font-bold text-[#1B365D]">{tier.price}</span>
          <span className="text-slate-600 ml-2">{tier.period}</span>
        </div>
      </div>

      <ul className="space-y-4 mb-8">
        {tier.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="h-5 w-5 text-[#1B365D] mr-3 flex-shrink-0 mt-0.5" />
            <span className="text-slate-700 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
          tier.popular
            ? 'btn-primary'
            : 'btn-secondary'
        } ${tier.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        disabled={tier.disabled}
      >
        {tier.cta}
      </button>
    </div>
  );
}
