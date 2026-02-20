import Navbar from '@/components/Navbar';
import PricingCard from '@/components/PricingCard';
import Link from 'next/link';
import { Check, X, HelpCircle } from 'lucide-react';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for getting started with basic forecasting.',
    features: [
      '30-day cash flow forecast',
      'QuickBooks/Xero sync',
      'Basic AR/AP timeline',
      'Email support',
      '1 user',
      'Manual data entry option',
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/month',
    description: 'For growing businesses that need serious forecasting.',
    features: [
      '90-day cash flow forecast',
      'Advanced AR/AP analyzer',
      'Cash crunch predictions',
      'Vendor negotiation templates',
      'Scenario planning (3 scenarios)',
      'Seasonal inventory alerts',
      'Priority email support',
      'Up to 5 users',
      'Bank reconciliation',
    ],
    cta: 'Start 14-Day Trial',
    popular: true,
  },
  {
    name: 'Business',
    price: '$49',
    period: '/month',
    description: 'For multi-location operations requiring full control.',
    features: [
      '180-day cash flow forecast',
      'Everything in Pro',
      'Unlimited scenario planning',
      'Advanced vendor negotiation AI',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
      'Unlimited users',
      'White-label reports',
      'Phone support',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const comparisonFeatures = [
  { name: 'Forecasting Horizon', free: '30 days', pro: '90 days', business: '180 days' },
  { name: 'Accounting Sync', free: true, pro: true, business: true },
  { name: 'Cash Crunch Alerts', free: 'Basic', pro: 'Advanced', business: 'Predictive' },
  { name: 'Vendor Negotiations', free: false, pro: 'Templates', business: 'AI-Powered' },
  { name: 'Scenario Planning', free: false, pro: '3 scenarios', business: 'Unlimited' },
  { name: 'Seasonal Alerts', free: false, pro: true, business: true },
  { name: 'Bank Reconciliation', free: false, pro: true, business: true },
  { name: 'Users', free: '1', pro: '5', business: 'Unlimited' },
  { name: 'API Access', free: false, pro: false, business: true },
  { name: 'Support', free: 'Email', pro: 'Priority', business: 'Dedicated' },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-slate-600">
              Start free, upgrade when you're ready. No hidden fees, no implementation costs.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            {tiers.map((tier) => (
              <PricingCard key={tier.name} tier={tier} />
            ))}
          </div>

          {/* Comparison Table */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
              Feature Comparison
            </h2>
            
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="grid grid-cols-4 gap-4 p-6 bg-slate-50 border-b border-slate-200 font-semibold text-slate-900">
                <div className="col-span-1">Feature</div>
                <div className="text-center">Free</div>
                <div className="text-center text-[#1B365D]">Pro</div>
                <div className="text-center">Business</div>
              </div>
              
              <div className="divide-y divide-slate-200">
                {comparisonFeatures.map((feature, index) => (
                  <div 
                    key={feature.name}
                    className={`grid grid-cols-4 gap-4 p-6 items-center ${
                      index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                    }`}
                  >
                    <div className="col-span-1 font-medium text-slate-900 flex items-center gap-2">
                      {feature.name}
                      <HelpCircle className="h-4 w-4 text-slate-400 cursor-help" />
                    </div>
                    <div className="text-center">
                      {renderValue(feature.free)}
                    </div>
                    <div className="text-center font-medium text-[#1B365D]">
                      {renderValue(feature.pro)}
                    </div>
                    <div className="text-center">
                      {renderValue(feature.business)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto mt-20">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Can I switch plans at any time?",
                  a: "Yes, you can upgrade or downgrade your plan at any time. Prorated charges will be applied to your next billing cycle."
                },
                {
                  q: "Do you offer discounts for annual billing?",
                  a: "Yes, annual billing saves you 2 months (17% discount). Contact us for enterprise pricing on annual contracts."
                },
                {
                  q: "What accounting software do you support?",
                  a: "We currently support QuickBooks Online, Xero, and Sage Intacct. FreshBooks and NetSuite are coming soon."
                },
                {
                  q: "Is my financial data secure?",
                  a: "Absolutely. We use bank-level 256-bit encryption, SOC 2 Type II compliance, and never store your banking credentials."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border border-slate-200">
                  <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-slate-600 mb-4">Still have questions?</p>
            <Link href="#" className="text-[#1B365D] font-semibold hover:underline">
              Contact our sales team →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function renderValue(value: boolean | string) {
  if (value === true) {
    return <Check className="h-5 w-5 text-green-600 mx-auto" />;
  }
  if (value === false) {
    return <X className="h-5 w-5 text-slate-300 mx-auto" />;
  }
  return <span className="text-slate-600">{value}</span>;
}
