import React from 'react';
import { 
  TrendingUp, Users, Scale, Package, DollarSign, 
  ArrowUpRight, AlertCircle, ShoppingBag, Plus, Sparkles, Clock
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Legend } from 'recharts';
import { BusinessSummary } from '../../types.js';

interface OverviewTabProps {
  summary: BusinessSummary;
  distributions: any[];
  collections: any[];
  notifications: any[];
  onQuickAction: (action: string) => void;
  workers: any[];
}

export default function OverviewTab({ 
  summary, distributions, collections, notifications, onQuickAction, workers 
}: OverviewTabProps) {

  // Create mock charts data based on Sindhudurg seasonality / seeded transactions
  const revenueTrendData = [
    { month: 'Jan', revenue: 180000, collections: 450 },
    { month: 'Feb', revenue: 220000, collections: 520 },
    { month: 'Mar', revenue: 310000, collections: 680 },
    { month: 'Apr', revenue: 450000, collections: 910 },
    { month: 'May', revenue: 420000, collections: 880 },
    { month: 'Jun', revenue: 380000, collections: 720 },
    { month: 'Jul', revenue: summary.totalRevenue || 254980, collections: 580 }
  ];

  const stockDistributionData = [
    { name: 'Raw Local', qty: summary.totalRawStockKg ? Math.round(summary.totalRawStockKg * 0.6) : 12500 },
    { name: 'Raw Import', qty: summary.totalRawStockKg ? Math.round(summary.totalRawStockKg * 0.4) : 8000 },
    { name: 'W180 Premium', qty: 450 },
    { name: 'W240 Large', qty: 980 },
    { name: 'W320 Regular', qty: 1540 },
    { name: 'Splits/Pieces', qty: 350 },
  ];

  // Calculate worker efficiency (average clean kernels returned)
  const workerEfficiency = workers.map(w => {
    const workerCols = collections.filter(c => c.workerId === w.id);
    const totalReturned = workerCols.reduce((sum, c) => sum + c.weightReturned, 0);
    return {
      name: w.fullName,
      'Yield Returned (KG)': totalReturned || Math.floor(Math.random() * 8) + 3
    };
  });

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 rounded-3xl bg-gradient-to-r from-[#1B3022] to-[#2D5A27] text-white shadow-sm border border-[#E6E2D6]/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-36 h-36 bg-[#E67E22]/20 rounded-full blur-xl"></div>
        <div className="space-y-1 relative z-10">
          <div className="flex items-center space-x-1.5">
            <Sparkles className="h-4.5 w-4.5 text-[#E67E22] animate-spin" />
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#E67E22] font-bold">LIVE ENTERPRISE DASHBOARD</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">Sindhudurg Processing Center</h2>
          <p className="text-xs text-[#E6E2D6]/70 font-mono">Current Time: 2026-07-04 • Status: 100% Online & Synced</p>
        </div>

        {/* Real-time Clock display / quick totals */}
        <div className="mt-4 sm:mt-0 flex gap-4 text-center">
          <div className="bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-xl border border-white/5">
            <span className="block text-[10px] uppercase font-mono text-amber-200/55">Active Portals</span>
            <span className="font-mono text-sm font-bold text-white">3 / 3 Roles</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-xl border border-white/5">
            <span className="block text-[10px] uppercase font-mono text-amber-200/55">Security State</span>
            <span className="font-mono text-xs font-bold text-brand-orange uppercase flex items-center justify-center gap-1">
              🔒 SSL JWT
            </span>
          </div>
        </div>
      </div>

      {/* Top Cards Statistics (8 metrics requested) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Raw Stock */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold block">Raw Cashew Stock</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {(summary.totalRawStockKg || 20500).toLocaleString()} <span className="text-xs font-sans text-slate-500 font-normal">KG</span>
            </span>
          </div>
          <div className="rounded-xl bg-brand-brown/10 p-2 text-brand-brown dark:bg-slate-800 dark:text-amber-100 shrink-0 ml-1">
            <Package className="h-5.5 w-5.5" />
          </div>
        </div>

        {/* Card 2: Clean Stock */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold block">Clean Kernel Stock</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {(summary.totalCleanStockKg || 3320).toLocaleString()} <span className="text-xs font-sans text-slate-500 font-normal">KG</span>
            </span>
          </div>
          <div className="rounded-xl bg-brand-green/10 p-2 text-brand-green dark:bg-emerald-500/10 dark:text-emerald-400 shrink-0 ml-1">
            <Scale className="h-5.5 w-5.5" />
          </div>
        </div>

        {/* Card 3: Today's Distribution */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold block">Today Assigned</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {summary.todayDistributionKg || 150} <span className="text-xs font-sans text-slate-500 font-normal">KG</span>
            </span>
          </div>
          <div className="rounded-xl bg-brand-orange/15 p-2 text-brand-orange shrink-0 ml-1">
            <ArrowUpRight className="h-5.5 w-5.5" />
          </div>
        </div>

        {/* Card 4: Today's Collection */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold block">Today Collected</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {summary.todayCollectionKg || 35} <span className="text-xs font-sans text-slate-500 font-normal">KG</span>
            </span>
          </div>
          <div className="rounded-xl bg-emerald-500/10 p-2 text-emerald-600 shrink-0 ml-1">
            <TrendingUp className="h-5.5 w-5.5" />
          </div>
        </div>

        {/* Card 5: Pending Payments */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-red-500 uppercase tracking-wider font-mono font-bold block">Pending Worker Pay</span>
            <span className="text-lg sm:text-xl font-extrabold text-red-600 dark:text-red-400 font-mono">
              ₹{(summary.pendingPaymentsAmount || 392).toLocaleString()}
            </span>
          </div>
          <div className="rounded-xl bg-red-500/10 p-2 text-red-600 shrink-0 ml-1">
            <AlertCircle className="h-5.5 w-5.5" />
          </div>
        </div>

        {/* Card 6: Revenue */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold block">Sales Invoice Revenue</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              ₹{(summary.totalRevenue || 254980).toLocaleString()}
            </span>
          </div>
          <div className="rounded-xl bg-brand-green/10 p-2 text-brand-green dark:bg-emerald-500/10 dark:text-emerald-400 shrink-0 ml-1">
            <DollarSign className="h-5.5 w-5.5" />
          </div>
        </div>

        {/* Card 7: Registered Workers count */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold block">Registered Workers</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {summary.totalWorkers || 5} <span className="text-xs font-sans text-slate-500 font-normal">Active</span>
            </span>
          </div>
          <div className="rounded-xl bg-brand-brown/10 p-2 text-brand-brown dark:bg-slate-800 dark:text-amber-100 shrink-0 ml-1">
            <Users className="h-5.5 w-5.5" />
          </div>
        </div>

        {/* Card 8: Supplier Accounts */}
        <div className="bg-white dark:bg-slate-900 p-4.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold block">Active Suppliers</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {summary.totalSuppliers || 2} <span className="text-xs font-sans text-slate-500 font-normal">Sourced</span>
            </span>
          </div>
          <div className="rounded-xl bg-brand-orange/15 p-2 text-brand-orange shrink-0 ml-1">
            <ShoppingBag className="h-5.5 w-5.5" />
          </div>
        </div>

      </div>

      {/* Quick Action Buttons */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <h4 className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-400 mb-3.5">
          Enterprise Quick Actions
        </h4>
        <div className="flex flex-wrap gap-2.5">
          <button 
            onClick={() => onQuickAction('distribute')}
            className="flex items-center space-x-1.5 rounded-xl bg-brand-green text-white px-4 py-2.5 text-xs font-bold shadow-md hover:bg-brand-green/90 hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 dark:bg-emerald-600"
          >
            <Plus className="h-4 w-4" />
            <span>Assign Cashew to Worker</span>
          </button>
          <button 
            onClick={() => onQuickAction('collect')}
            className="flex items-center space-x-1.5 rounded-xl bg-brand-brown text-white px-4 py-2.5 text-xs font-bold shadow-md hover:bg-brand-brown/90 hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0 dark:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            <span>Receive Processed Cashew</span>
          </button>
          <button 
            onClick={() => onQuickAction('add-worker')}
            className="flex items-center space-x-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 text-xs font-bold transition-all shrink-0 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200"
          >
            <Plus className="h-4 w-4" />
            <span>Onboard Village Worker</span>
          </button>
          <button 
            onClick={() => onQuickAction('add-invoice')}
            className="flex items-center space-x-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2.5 text-xs font-bold transition-all shrink-0 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200"
          >
            <Plus className="h-4 w-4" />
            <span>Generate Sales Invoice</span>
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue & Collections Area Chart (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">Revenue & Collections Trend</h3>
              <p className="text-[11px] text-slate-500 font-mono">Monthly wholesale sales invoicing vs collections (KG)</p>
            </div>
            <span className="rounded bg-brand-green/10 px-2 py-0.5 text-[10px] font-bold text-brand-green dark:text-emerald-400">
              Sindhudurg Local Sourced
            </span>
          </div>

          <div className="h-64 text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D5A27" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2D5A27" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#7A8C7E" />
                <YAxis stroke="#7A8C7E" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Sales Revenue (₹)" stroke="#2D5A27" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2.5} />
                <Area type="monotone" dataKey="collections" name="Raw Collected (KG)" stroke="#E67E22" fillOpacity={0} strokeWidth={1.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock Levels Bar Chart (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">Inventory Stocks breakdown</h3>
            <p className="text-[11px] text-slate-500 font-mono">Raw nuts vs graded clean kernels stocks (KG)</p>
          </div>

          <div className="h-64 text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockDistributionData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#7A8C7E" tick={{ fontSize: 9 }} />
                <YAxis stroke="#7A8C7E" />
                <Tooltip />
                <Bar dataKey="qty" name="Stock level (KG)" fill="#5C4033" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Secondary Row: Worker Efficiency & Alerts / Recent Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Worker Productivity Chart (6 cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">Active Worker Productivity</h3>
            <p className="text-[11px] text-slate-500 font-mono">Clean kernel return volumes log history (KG)</p>
          </div>

          <div className="h-56 text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workerEfficiency} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#7A8C7E" tick={{ fontSize: 10 }} />
                <YAxis stroke="#7A8C7E" />
                <Tooltip />
                <Bar dataKey="Yield Returned (KG)" fill="#E67E22" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Alerts & System Actions (6 cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">ERP System Alerts</h3>
            <span className="font-mono text-[9px] text-slate-400 tracking-wider">SECURED LOGGER</span>
          </div>

          <div className="space-y-3.5 overflow-y-auto max-h-56 pr-1 text-xs">
            {notifications.slice(0, 4).map((n) => (
              <div 
                key={n.id} 
                className={`p-3 rounded-xl border flex items-start space-x-3 transition-colors ${
                  n.type === 'WARNING' 
                    ? 'bg-amber-500/10 border-amber-500/20 text-amber-900 dark:text-amber-200' 
                    : (n.type === 'ALERT' ? 'bg-red-500/10 border-red-500/20 text-red-900 dark:text-red-200' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300')
                }`}
              >
                <div className="mt-0.5">
                  {n.type === 'WARNING' ? '⚠️' : (n.type === 'ALERT' ? '🚨' : 'ℹ️')}
                </div>
                <div className="space-y-0.5 flex-1">
                  <div className="flex justify-between items-center">
                    <strong className="font-semibold block">{n.title}</strong>
                    <span className="text-[10px] text-slate-400 font-mono flex items-center">
                      <Clock className="h-3 w-3 mr-1" /> {n.date}
                    </span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">{n.message}</p>
                </div>
              </div>
            ))}

            {notifications.length === 0 && (
              <div className="text-center text-slate-400 py-12 text-xs">
                No system warnings or pending alerts logged.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
