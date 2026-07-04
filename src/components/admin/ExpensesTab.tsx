import React, { useState } from 'react';
import { 
  DollarSign, Calculator, Plus, Check, Calendar, Trash2, Tag, FileText 
} from 'lucide-react';
import { Expense } from '../../types.js';

interface ExpensesTabProps {
  expenses: Expense[];
  onAddExpense: (expense: any) => Promise<any>;
}

export default function ExpensesTab({ expenses, onAddExpense }: ExpensesTabProps) {
  
  const [category, setCategory] = useState('Fuel / Boiler');
  const [amount, setAmount] = useState(15000);
  const [approvedBy, setApprovedBy] = useState('admin');
  const [remarks, setRemarks] = useState('');
  
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      date: new Date().toISOString().split('T')[0],
      category,
      amount: Number(amount),
      approvedBy,
      remarks
    };

    try {
      await onAddExpense(payload);
      alert('Expense transaction added successfully!');
      setRemarks('');
      setAmount(5000);
    } catch (err: any) {
      alert(`Expense registration failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  // Categories list
  const categoriesList = [
    'Fuel / Boiler',
    'Electricity / Water',
    'Worker Salaries / Wages',
    'Packaging Materials',
    'Transport / Freight',
    'Maintenance / Spares',
    'Offices Supplies'
  ];

  // Calculated totals
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <DollarSign className="h-5.5 w-5.5 text-red-500" />
          <span>Operational Expenses Ledger</span>
        </h2>
        <p className="text-xs text-slate-500 font-mono">Log overhead items including boiler fuel wood, packaging pouches, electricity, and vehicle fuel</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs sm:text-sm">
        
        {/* Left: Register Expense Form (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
          <h3 className="font-display font-bold text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-3">
            Register New Expenditure
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Category */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Expense Category *</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-slate-900 dark:text-white outline-none"
                >
                  {categoriesList.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              {/* Amount */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Expenditure Amount (₹) *</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono font-bold"
                />
              </div>
            </div>

            {/* Approved By & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Authorized Signee *</label>
                <input
                  type="text"
                  required
                  value={approvedBy}
                  onChange={e => setApprovedBy(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-400 font-semibold">Transaction Date</label>
                <input
                  type="text"
                  readOnly
                  value={new Date().toISOString().split('T')[0]}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3.5 py-2.5 text-slate-400 outline-none font-mono"
                />
              </div>
            </div>

            {/* Remarks */}
            <div className="space-y-1.5">
              <label className="block text-slate-600 dark:text-slate-300 font-semibold">Receipt Description / Remarks *</label>
              <input
                type="text"
                required
                placeholder="e.g. Paid Rs.15000 for 3 tons of Boiler wood for steaming chamber"
                value={remarks}
                onChange={e => setRemarks(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-brown text-white hover:bg-brand-brown/95 py-3 text-xs sm:text-sm font-bold shadow-md transition-all duration-200 dark:bg-slate-800"
            >
              <Check className="h-4.5 w-4.5" />
              <span>{submitting ? 'Registering...' : 'Add Ledger Entry'}</span>
            </button>

          </form>
        </div>

        {/* Right: Category Breakdown Card (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm space-y-5">
          <div className="border-b border-slate-200/50 dark:border-slate-800 pb-3 flex justify-between items-center">
            <h4 className="font-display font-bold text-slate-900 dark:text-white">Expenditure Metrics</h4>
            <span className="font-mono text-[10px] text-slate-400 uppercase">MONTHLY REPORT</span>
          </div>

          {/* Cumulative amount */}
          <div className="p-4.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest block font-bold">Total Operations Cost</span>
            <span className="text-2xl font-extrabold text-red-600 font-mono">₹{totalExpenses.toLocaleString()}</span>
            <span className="block text-[10px] text-slate-400">Accrued across Vengurla and Kudal plants</span>
          </div>

          {/* Visual categories bars */}
          <div className="space-y-3.5 text-xs">
            {categoriesList.map(cat => {
              const catSum = expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0);
              const percentage = totalExpenses > 0 ? Math.round((catSum / totalExpenses) * 100) : 0;
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span className="font-medium">{cat}</span>
                    <span className="font-mono font-bold">₹{catSum.toLocaleString()} ({percentage}%)</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-orange rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Historical Logs List */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden text-xs sm:text-sm">
        <h3 className="p-5 font-display font-extrabold text-slate-900 dark:text-white border-b border-slate-50 dark:border-slate-800">
          Historical Operational Expenditures
        </h3>

        <div className="overflow-x-auto text-xs sm:text-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] font-mono text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-4">Transaction Date</th>
                <th className="p-4">Expense Category</th>
                <th className="p-4">Audit Description Remarks</th>
                <th className="p-4">Authorized By</th>
                <th className="p-4 text-right">Debit Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
              {expenses.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                  <td className="p-4 font-mono flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    <span>{e.date}</span>
                  </td>
                  <td className="p-4">
                    <span className="inline-block rounded bg-red-500/10 text-red-600 px-2 py-0.5 font-bold uppercase text-[9px] font-mono">
                      {e.category}
                    </span>
                  </td>
                  <td className="p-4 font-sans leading-normal">{e.description}</td>
                  <td className="p-4 font-mono">{e.paidBy}</td>
                  <td className="p-4 font-mono font-bold text-red-600 text-right">
                    ₹{e.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
