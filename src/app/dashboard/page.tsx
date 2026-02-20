'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardSidebar from '@/components/DashboardSidebar';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Calendar, 
  DollarSign, 
  Package,
  FileText,
  Send,
  Download,
  RefreshCw,
  ChevronRight,
  Clock,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';

// Mock data for the dashboard
const cashFlowData = {
  current: 1240000,
  day30: 890000,
  day60: 540000,
  day90: 340000,
  runway: 87,
};

const arData = [
  { client: 'Acme Distribution', amount: 145000, due: '2024-01-15', status: 'current' },
  { client: 'Metro Logistics', amount: 89000, due: '2024-01-18', status: 'current' },
  { client: 'Pacific Wholesale', amount: 234000, due: '2024-01-22', status: 'current' },
  { client: 'Heritage Wine', amount: 67000, due: '2024-01-10', status: 'overdue' },
];

const apData = [
  { vendor: 'Container Shipping Inc', amount: 180000, due: '2024-01-20', status: 'due' },
  { vendor: 'Warehouse Partners LLC', amount: 45000, due: '2024-01-25', status: 'due' },
  { vendor: 'Packaging Supplies Co', amount: 23000, due: '2024-01-30', status: 'due' },
];

const alerts = [
  { 
    id: 1, 
    type: 'critical', 
    title: 'Cash Crunch Predicted', 
    message: 'Day 87: Projected negative balance of -$340K due to Q1 inventory build',
    date: '87 days',
    action: 'Plan Mitigation'
  },
  { 
    id: 2, 
    type: 'warning', 
    title: 'Seasonal Build Starting', 
    message: 'Wine & spirits inventory cycle begins in 14 days. Historical cash impact: -$800K',
    date: '14 days',
    action: 'Review Strategy'
  },
  { 
    id: 3, 
    type: 'info', 
    title: 'Vendor Payment Due', 
    message: 'Container Shipping Inc ($180K) due in 5 days. Consider negotiating extension.',
    date: '5 days',
    action: 'Negotiate'
  },
];

const scenarios = [
  { name: 'Delay Container Shipment', impact: '+$180K', days: '+15 days runway', type: 'positive' },
  { name: 'Accelerate AR Collection', impact: '+$200K', days: '+12 days runway', type: 'positive' },
  { name: 'Early Inventory Purchase', impact: '-$300K', days: '-20 days runway', type: 'negative' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showNegotiationModal, setShowNegotiationModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<typeof apData[0] | null>(null);
  const [negotiationText, setNegotiationText] = useState('');

  useEffect(() => {
    // Check auth
    const auth = localStorage.getItem('stockflow_auth');
    if (!auth) {
      router.push('/auth');
      return;
    }
    
    // Simulate data loading
    setTimeout(() => setIsLoading(false), 800);
  }, [router]);

  const generateNegotiationEmail = (vendor: typeof apData[0]) => {
    const template = `Subject: Payment Terms Extension Request - ${vendor.vendor}

Dear Accounts Payable Team,

I hope this email finds you well. I'm writing to discuss our upcoming payment of $${vendor.amount.toLocaleString()} due on ${vendor.due}.

Due to seasonal inventory cycles and recent logistics delays, we're experiencing a temporary cash flow timing mismatch. We've been a loyal customer for 3+ years with a perfect payment history.

Would it be possible to extend the due date by 15 days to ${new Date(new Date(vendor.due).getTime() + 15*24*60*60*1000).toISOString().split('T')[0]}? We can offer a 2% early payment discount on our next three invoices in exchange.

Please let me know if this works for your team. I'm happy to discuss further.

Best regards,
Sarah Chen
CFO, Midwest Distribution`;
    
    setNegotiationText(template);
    setSelectedVendor(vendor);
    setShowNegotiationModal(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-8 w-8 text-[#1B365D] animate-spin" />
          <p className="text-slate-600 font-medium">Loading your forecast...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <DashboardSidebar />
      
      <main className="flex-1 lg:ml-64">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-30">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Cash Flow Dashboard</h1>
              <p className="text-sm text-slate-500">Last updated: Today at 9:42 AM</p>
            </div>
            <div className="flex items-center gap-4">
              <select className="input-field py-2 text-sm w-48">
                <option>Last 90 Days</option>
                <option>Last 30 Days</option>
                <option>Next 90 Days</option>
                <option>Custom Range</option>
              </select>
              <button className="btn-primary text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Sync Data
              </button>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-700" />
                </div>
                <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">+12% vs last month</span>
              </div>
              <p className="text-sm text-slate-600 mb-1">Current Cash Position</p>
              <p className="text-3xl font-bold text-slate-900">${(cashFlowData.current / 1000000).toFixed(2)}M</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-[#1B365D]/10 rounded-lg">
                  <Calendar className="h-5 w-5 text-[#1B365D]" />
                </div>
                <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-full">Declining</span>
              </div>
              <p className="text-sm text-slate-600 mb-1">90-Day Forecast</p>
              <p className="text-3xl font-bold text-slate-900">${(cashFlowData.day90 / 1000).toFixed(0)}K</p>
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <TrendingDown className="h-3 w-3" />
                -72% from current
              </p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Clock className="h-5 w-5 text-orange-700" />
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-1">Cash Runway</p>
              <p className="text-3xl font-bold text-slate-900">{cashFlowData.runway} days</p>
              <p className="text-xs text-slate-500 mt-1">Until zero balance</p>
            </div>

            <div className="card p-6 border-red-200 bg-red-50/50">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-red-700" />
                </div>
                <span className="text-xs font-semibold text-red-700 bg-red-100 px-2 py-1 rounded-full">Action Needed</span>
              </div>
              <p className="text-sm text-slate-600 mb-1">Next Cash Crunch</p>
              <p className="text-3xl font-bold text-red-700">Day 87</p>
              <p className="text-xs text-red-600 mt-1">-$340K projected</p>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cash Flow Chart */}
            <div className="lg:col-span-2 card p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-900">90-Day Cash Flow Projection</h2>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#1B365D]"></div>
                    <span className="text-slate-600">Projected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-slate-600">Negative</span>
                  </div>
                </div>
              </div>
              
              <div className="h-64 flex items-end justify-between gap-2 mb-4">
                {[100, 85, 72, 68, 55, 48, 42, 38, 35, 32, 28, -5, -12, -25, -28].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end group relative">
                    <div 
                      className={`w-full rounded-t transition-all duration-500 ${
                        h < 0 ? 'bg-red-500' : 'bg-[#1B365D]'
                      }`}
                      style={{ height: `${Math.abs(h)}%` }}
                    ></div>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Day {i * 6}: ${h}0K
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between text-xs text-slate-500 border-t border-slate-200 pt-4">
                <span>Today</span>
                <span>30 Days</span>
                <span>60 Days</span>
                <span>90 Days</span>
              </div>

              {/* AR/AP Summary */}
              <div className="grid grid-cols-2 gap-6 mt-8 pt-6 border-t border-slate-200">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                      Incoming (AR)
                    </h3>
                    <span className="text-green-600 font-bold">$535K</span>
                  </div>
                  <div className="space-y-2">
                    {arData.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-slate-600 truncate">{item.client}</span>
                        <span className="font-medium">${(item.amount / 1000).toFixed(0)}K</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                      Outgoing (AP)
                    </h3>
                    <span className="text-red-600 font-bold">$248K</span>
                  </div>
                  <div className="space-y-2">
                    {apData.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-slate-600 truncate">{item.vendor}</span>
                        <span className="font-medium">${(item.amount / 1000).toFixed(0)}K</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Alerts */}
              <div className="card p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Active Alerts
                </h2>
                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${
                      alert.type === 'critical' ? 'bg-red-50 border-red-500' :
                      alert.type === 'warning' ? 'bg-orange-50 border-orange-500' :
                      'bg-blue-50 border-blue-500'
                    }`}>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className={`font-semibold text-sm ${
                          alert.type === 'critical' ? 'text-red-900' :
                          alert.type === 'warning' ? 'text-orange-900' :
                          'text-blue-900'
                        }`}>
                          {alert.title}
                        </h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          alert.type === 'critical' ? 'bg-red-200 text-red-800' :
                          alert.type === 'warning' ? 'bg-orange-200 text-orange-800' :
                          'bg-blue-200 text-blue-800'
                        }`}>
                          {alert.date}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 mb-3">{alert.message}</p>
                      <button className={`text-sm font-semibold ${
                        alert.type === 'critical' ? 'text-red-700 hover:text-red-800' :
                        alert.type === 'warning' ? 'text-orange-700 hover:text-orange-800' :
                        'text-blue-700 hover:text-blue-800'
                      }`}>
                        {alert.action} →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scenario Planner */}
              <div className="card p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-[#1B365D]" />
                  Scenario Impact
                </h2>
                <div className="space-y-3">
                  {scenarios.map((scenario, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                      <div>
                        <p className="font-medium text-sm text-slate-900">{scenario.name}</p>
                        <p className={`text-xs ${scenario.type === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                          {scenario.impact} • {scenario.days}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-2 text-sm font-semibold text-[#1B365D] border-2 border-[#1B365D] rounded-lg hover:bg-[#1B365D] hover:text-white transition-colors">
                  Create New Scenario
                </button>
              </div>
            </div>
          </div>

          {/* Vendor Negotiations Section */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[#1B365D]" />
                  Vendor Negotiation Center
                </h2>
                <p className="text-sm text-slate-600 mt-1">Generate payment extension requests based on your current cash position</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">
                  View History
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Vendor</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Amount Due</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Due Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {apData.map((vendor, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-[#1B365D]/10 flex items-center justify-center">
                            <Building2 className="h-4 w-4 text-[#1B365D]" />
                          </div>
                          <span className="font-medium text-slate-900">{vendor.vendor}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-medium text-slate-900">
                        ${vendor.amount.toLocaleString()}
                      </td>
                      <td className="py-4 px-4 text-slate-600">
                        {vendor.due}
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          Upcoming
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button 
                          onClick={() => generateNegotiationEmail(vendor)}
                          className="text-sm font-semibold text-[#1B365D] hover:text-[#122540] flex items-center gap-1"
                        >
                          Generate Request
                          <Send className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Seasonal Alert Banner */}
          <div className="bg-gradient-to-r from-[#1B365D] to-[#2A4A7C] rounded-xl p-6 text-white flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Seasonal Inventory Build Starting Soon</h3>
                <p className="text-slate-200 text-sm max-w-2xl">
                  Based on your historical data, Q1 wine & spirits stocking typically requires $800K in cash reserves. 
                  Your current trajectory shows a potential shortfall. Review financing options or adjust purchase timing.
                </p>
              </div>
            </div>
            <button className="bg-white text-[#1B365D] px-6 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors flex items-center gap-2 whitespace-nowrap">
              Review Strategy
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>

      {/* Negotiation Modal */}
      {showNegotiationModal && selectedVendor && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Payment Extension Request</h3>
                <p className="text-sm text-slate-600">{selectedVendor.vendor} • ${selectedVendor.amount.toLocaleString()}</p>
              </div>
              <button 
                onClick={() => setShowNegotiationModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <XCircle className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <div className="p-6">
              <textarea
                value={negotiationText}
                onChange={(e) => setNegotiationText(e.target.value)}
                className="w-full h-64 p-4 border border-slate-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1B365D]"
              />
              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => setShowNegotiationModal(false)}
                  className="flex-1 py-3 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Edit
                </button>
                <button 
                  onClick={() => setShowNegotiationModal(false)}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Send Email
                </button>
                <button 
                  onClick={() => setShowNegotiationModal(false)}
                  className="flex-1 py-3 border border-[#1B365D] text-[#1B365D] rounded-lg font-semibold hover:bg-[#1B365D]/5 flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  Save PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
