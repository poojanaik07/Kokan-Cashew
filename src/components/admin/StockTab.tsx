import React, { useState } from 'react';
import { 
  Package, Scale, ArrowUpRight, ArrowDownLeft, AlertCircle, RefreshCw, 
  Search, Filter, Plus, Calendar, QrCode
} from 'lucide-react';
import { StockItem, StockMovement } from '../../types.js';

interface StockTabProps {
  stockItems: StockItem[];
  stockMovements: StockMovement[];
  onRefresh?: () => void;
}

export default function StockTab({ stockItems, stockMovements, onRefresh }: StockTabProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');

  // Low Stock Safety Margin (e.g. alert if below 1000 KG for RAW, or 500 KG for PROCESSED)
  const isLowStock = (item: StockItem) => {
    if (item.type === 'RAW') return item.quantityKg < 10000; // raw warning if under 10 Tons
    if (item.type === 'PROCESSED_KERNEL') return item.quantityKg < 500; // kernel warning if under 500 KG
    return false;
  };

  const filteredItems = stockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.warehouseLocation.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'ALL' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Package className="h-5.5 w-5.5 text-brand-brown" />
            <span>Warehouse Inventory & Stock Control</span>
          </h2>
          <p className="text-xs text-slate-500 font-mono">Real-time balances across raw material depots and finished goods stores</p>
        </div>

        {onRefresh && (
          <button 
            onClick={onRefresh}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-slate-500 hover:text-brand-green bg-white dark:bg-slate-900 shadow-sm"
            title="Refresh Ledger"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Safety Alerts Banner */}
      {stockItems.some(isLowStock) && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/15 text-amber-900 dark:text-amber-200 text-xs flex items-start space-x-3 shadow-sm animate-pulse">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-brand-orange" />
          <div className="space-y-1">
            <strong className="font-bold">Inventory Alert: Critical low safety stock levels detected!</strong>
            <p className="text-[11px] leading-relaxed text-amber-800/80 dark:text-amber-300">
              The following products require procurement or packaging scheduling immediately:
              {stockItems.filter(isLowStock).map(item => ` ${item.name} (${item.quantityKg} KG)`).join(', ')}.
            </p>
          </div>
        </div>
      )}

      {/* Stats Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
        
        {/* Total Raw Stock */}
        <div className="p-4.5 rounded-2xl bg-brand-cream/50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Raw Warehouse Stock</span>
            <span className="text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {stockItems.filter(s => s.type === 'RAW').reduce((sum, s) => sum + s.quantityKg, 0).toLocaleString()} KG
            </span>
          </div>
          <span className="text-3xl">🪵</span>
        </div>

        {/* Total Processed Stock */}
        <div className="p-4.5 rounded-2xl bg-brand-cream/50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Clean Kernels Vault</span>
            <span className="text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {stockItems.filter(s => s.type === 'PROCESSED_KERNEL').reduce((sum, s) => sum + s.quantityKg, 0).toLocaleString()} KG
            </span>
          </div>
          <span className="text-3xl">✨</span>
        </div>

        {/* Shells Subproducts */}
        <div className="p-4.5 rounded-2xl bg-brand-cream/50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Shell Byproducts Yard</span>
            <span className="text-xl font-extrabold text-slate-800 dark:text-white font-mono">
              {stockItems.filter(s => s.type === 'BYPRODUCT').reduce((sum, s) => sum + s.quantityKg, 0).toLocaleString()} KG
            </span>
          </div>
          <span className="text-3xl">🥥</span>
        </div>

      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search items by product title, depot store..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-4 py-2.5 outline-none focus:border-brand-green text-xs sm:text-sm text-slate-900 dark:text-white"
          />
        </div>

        <select
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
          className="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2.5 outline-none text-xs text-slate-700 dark:text-slate-300"
        >
          <option value="ALL">All Categories</option>
          <option value="RAW">Raw Material Nuts</option>
          <option value="PROCESSED_KERNEL">Cleaned Kernels</option>
          <option value="BYPRODUCT">By-products (Shells)</option>
        </select>
      </div>

      {/* Stock Items Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto text-xs sm:text-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] sm:text-xs font-mono uppercase tracking-wider font-semibold text-slate-400">
              <tr>
                <th className="p-4">SKU Product</th>
                <th className="p-4">Type</th>
                <th className="p-4">Warehouse Depot Store</th>
                <th className="p-4 text-right">Available Weight</th>
                <th className="p-4">Last Logged</th>
                <th className="p-4">Security Safety Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="p-4">
                    <strong className="block text-slate-900 dark:text-white font-semibold">{item.name}</strong>
                    <span className="text-[10px] text-slate-400 font-mono">{item.id}</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[9px] font-semibold tracking-wider uppercase font-mono ${
                      item.type === 'RAW' 
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200' 
                        : (item.type === 'PROCESSED_KERNEL' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200' : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200')
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="p-4 text-xs">{item.warehouseLocation}</td>
                  <td className="p-4 font-mono font-extrabold text-slate-900 dark:text-white text-right">
                    {item.quantityKg.toLocaleString()} KG
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-500">{item.lastUpdated}</td>
                  <td className="p-4">
                    {isLowStock(item) ? (
                      <span className="inline-flex items-center space-x-1 rounded bg-red-500/10 border border-red-500/15 text-red-600 px-1.5 py-0.5 text-[10px] font-bold">
                        <span>⚠️</span><span>CRITICAL LOW</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 rounded bg-emerald-500/10 border border-emerald-500/15 text-emerald-600 px-1.5 py-0.5 text-[10px] font-bold dark:bg-emerald-500/20">
                        <span>✓</span><span>HEALTHY</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Movement Audit Log */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <h3 className="p-5 font-display font-extrabold text-sm text-slate-900 dark:text-white border-b border-slate-50 dark:border-slate-800">
          Traceable Stock Ledger Auditing
        </h3>

        <div className="overflow-x-auto text-xs sm:text-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] font-mono border-b border-slate-100 dark:border-slate-800 uppercase text-slate-400">
              <tr>
                <th className="p-4">Log ID</th>
                <th className="p-4">Date</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Inflow/Outflow</th>
                <th className="p-4 text-right">Qty changed</th>
                <th className="p-4">Description Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
              {stockMovements.map((move) => (
                <tr key={move.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 font-mono text-xs">
                  <td className="p-4 font-bold text-slate-400">{move.id}</td>
                  <td className="p-4 flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>{move.date}</span>
                  </td>
                  <td className="p-4 font-sans font-semibold text-slate-800 dark:text-white">{move.stockItemName}</td>
                  <td className="p-4">
                    {move.type === 'IN' ? (
                      <span className="text-emerald-600 font-bold flex items-center space-x-0.5">
                        <ArrowDownLeft className="h-4 w-4" /> <span>STOCK IN</span>
                      </span>
                    ) : (
                      <span className="text-brand-orange font-bold flex items-center space-x-0.5">
                        <ArrowUpRight className="h-4 w-4" /> <span>STOCK OUT</span>
                      </span>
                    )}
                  </td>
                  <td className={`p-4 font-extrabold text-right ${move.type === 'IN' ? 'text-emerald-600' : 'text-slate-800 dark:text-white'}`}>
                    {move.type === 'IN' ? '+' : '-'}{move.quantityKg} KG
                  </td>
                  <td className="p-4 font-sans text-slate-500 text-[11px] leading-snug">{move.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
