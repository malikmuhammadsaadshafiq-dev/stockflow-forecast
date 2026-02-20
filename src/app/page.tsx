import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { 
  TrendingUp, 
  Wallet, 
  AlertTriangle, 
  FileText, 
  Calculator, 
  Calendar,
  ArrowRight,
  CheckCircle2,
  Building2,
  Truck,
  Package
} from 'lucide-react';

const features = [
  {
    icon: Wallet,
    title: 'AR/AP Timeline Analyzer',
    description: 'Sync with QuickBooks/Xero to map incoming receivables against outgoing payables with date-specific cash impact calculations.',
  },
  {
    icon: TrendingUp,
    title: 'Inventory Cycle Cash Impact',
    description: 'Algorithm that weights inventory purchase dates against historical sell-through rates to predict exact cash positions 30/60/90 days out.',
  },
  {
    icon: AlertTriangle,
    title: 'Cash Crunch Predictor',
    description: 'Automated detection of upcoming negative cash flow periods with severity scoring and root cause analysis.',
  },
  {
    icon: FileText,
    title: 'Vendor Negotiation Generator',
    description: 'Creates customized payment extension request emails and PDF proposals based on current cash position and vendor history.',
  },
  {
    icon: Calculator,
    title: 'Scenario Planning Engine',
    description: 'What-if modeling for delaying shipments, accelerating collections, or securing short-term financing with real-time updates.',
  },
  {
    icon: Calendar,
    title: 'Seasonal Inventory Alerts',
    description: 'Predictive warnings for cyclical inventory builds that historically cause cash squeezes.',
  },
];

const testimonials = [
  {
    quote: "StockFlow predicted our Q4 cash crunch 87 days before it happened. We secured financing at 4% instead of 18% when we were desperate.",
    author: "Michael Rodriguez",
    role: "COO, Pacific Wholesale Distribution",
    revenue: "$32M Annual Revenue"
  },
  {
    quote: "The vendor negotiation templates alone saved us $140K in extended terms during our holiday inventory build. Game changer.",
    author: "Jennifer Walsh",
    role: "CFO, Heritage Wine & Spirits",
    revenue: "$18M Annual Revenue"
  },
  {
    quote: "Finally, a tool that understands inventory-heavy businesses. We went from flying blind to precise 90-day visibility.",
    author: "David Park",
    role: "President, Metro Logistics Group",
    revenue: "$45M Annual Revenue"
  }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#1B365D]/10 text-[#1B365D] text-sm font-semibold">
                <span className="flex h-2 w-2 rounded-full bg-[#1B365D] mr-2"></span>
                Trusted by 500+ logistics companies
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Predict Cash Crunches{' '}
                <span className="text-[#1B365D]">90 Days Early</span>
              </h1>
              
              <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                AI-powered cash flow forecasting specifically for inventory-heavy logistics businesses. 
                Stop guessing. Start knowing.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth?mode=signup" className="btn-primary text-center text-lg">
                  Start Free 14-Day Trial
                </Link>
                <Link href="/dashboard" className="btn-secondary text-center text-lg flex items-center justify-center gap-2">
                  View Demo Dashboard
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
              
              <div className="flex items-center gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span>QuickBooks/Xero sync</span>
                </div>
              </div>
            </div>
            
            {/* Hero Visual */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#1B365D]/20 to-blue-600/20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-white rounded-xl shadow-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <span className="text-sm text-slate-400 font-medium">Cash Flow Forecast</span>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-end h-48 gap-2">
                    {[65, 45, 80, 55, 40, 30, 25, 35, 50, 70, 85, 60].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end">
                        <div 
                          className={`rounded-t-sm transition-all duration-500 ${
                            i > 8 ? 'bg-red-500' : 'bg-[#1B365D]'
                          }`}
                          style={{ height: `${h}%` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Today</span>
                    <span>30 Days</span>
                    <span>60 Days</span>
                    <span>90 Days</span>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-900">Cash Crunch Predicted</p>
                    <p className="text-xs text-red-700 mt-1">Day 87: -$340K projected balance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-[#1B365D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-300 text-sm font-semibold uppercase tracking-wider mb-8">
            Trusted by family-owned logistics businesses
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-70">
            <div className="flex items-center gap-2 text-white">
              <Truck className="h-8 w-8" />
              <span className="text-xl font-bold">MetroLogistics</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Package className="h-8 w-8" />
              <span className="text-xl font-bold">Heritage Wholesale</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <Building2 className="h-8 w-8" />
              <span className="text-xl font-bold">Pacific Distribution</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <TrendingUp className="h-8 w-8" />
              <span className="text-xl font-bold">Midwest Supply Co</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Built for Inventory-Heavy Businesses
            </h2>
            <p className="text-xl text-slate-600">
              Unlike generic forecasting tools, StockFlow understands that your cash is tied up in containers, 
              warehouses, and net-60 vendor terms.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div 
                key={feature.title}
                className="group p-8 rounded-xl border border-slate-200 hover:border-[#1B365D] hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#1B365D]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#1B365D] transition-colors">
                  <feature.icon className="h-6 w-6 text-[#1B365D] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              CFOs Sleep Better With StockFlow
            </h2>
            <p className="text-xl text-slate-600">
              Join hundreds of family-owned businesses that eliminated cash flow surprises.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="border-t border-slate-100 pt-4">
                  <p className="font-semibold text-slate-900">{testimonial.author}</p>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                  <p className="text-xs text-[#1B365D] font-semibold mt-1">{testimonial.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1B365D] rounded-2xl p-8 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Simple Pricing for Growing Businesses
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Start free. Scale as you grow. No implementation fees. No surprises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/pricing" className="bg-white text-[#1B365D] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-slate-100 transition-colors">
                View Pricing Plans
              </Link>
              <Link href="/auth?mode=signup" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors">
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Stop Guessing. Start Knowing.
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Join the 500+ logistics companies that have eliminated cash flow surprises 
            and sleep better at night.
          </p>
          <Link 
            href="/auth?mode=signup" 
            className="inline-block btn-primary text-lg px-10 py-4"
          >
            Get Started in 5 Minutes
          </Link>
          <p className="mt-4 text-sm text-slate-500">
            Free 14-day trial • No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6 text-white" />
                <span className="text-xl font-bold text-white">StockFlow</span>
              </div>
              <p className="text-sm text-slate-400">
                AI-powered cash flow forecasting for inventory-heavy logistics businesses.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Demo</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <p className="text-sm text-slate-400">
                support@stockflow.com<br />
                1-800-STOCKFLOW
              </p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-sm text-center text-slate-500">
            © 2024 StockFlow Forecast. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
