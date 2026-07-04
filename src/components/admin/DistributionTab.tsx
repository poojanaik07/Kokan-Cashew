import React, { useState } from 'react';
import { 
  ArrowUpRight, Users, Scale, FileSpreadsheet, Plus, Check, Printer, 
  MapPin, ShieldAlert, Sparkles, Receipt, QrCode
} from 'lucide-react';
import { Worker, CashewDistribution } from '../../types.js';

interface DistributionTabProps {
  workers: Worker[];
  distributions: CashewDistribution[];
  onAddDistribution: (dist: any) => Promise<any>;
}

export default function DistributionTab({ 
  workers, distributions, onAddDistribution 
}: DistributionTabProps) {

  const activeWorkers = workers.filter(w => w.status === 'ACTIVE');

  // Form states
  const [workerId, setWorkerId] = useState('');
  const [weight, setWeight] = useState(20); // standard starting bag weight
  const [bagNumber, setBagNumber] = useState('BAG-A125');
  const [expectedReturnDays, setExpectedReturnDays] = useState(5); // usually returned in 5 days
  const [remarks, setRemarks] = useState('');
  
  // Receipt view state
  const [recentReceipt, setRecentReceipt] = useState<CashewDistribution | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!workerId) {
      alert('Please select an active village home-worker.');
      return;
    }

    setSubmitting(true);
    const selectedWorker = workers.find(w => w.id === workerId);
    
    // Calculate expected return date
    const expectedDate = new Date();
    expectedDate.setDate(expectedDate.getDate() + expectedReturnDays);

    const distPayload = {
      workerId,
      workerName: selectedWorker!.fullName,
      date: new Date().toISOString().split('T')[0],
      weightDistributed: Number(weight),
      bagNumber,
      rateApplied: selectedWorker!.ratePerKg,
      expectedReturnDate: expectedDate.toISOString().split('T')[0],
      remarks
    };

    try {
      const added = await onAddDistribution(distPayload);
      setRecentReceipt(added);
      
      // Reset form variables
      setWorkerId('');
      setWeight(20);
      setBagNumber(`BAG-A${Math.floor(Math.random() * 800) + 100}`);
      setRemarks('');
    } catch (err: any) {
      alert(`Distribution failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const printReceipt = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <ArrowUpRight className="h-5.5 w-5.5 text-brand-orange" />
          <span>Cashew Bag Distribution Engine</span>
        </h2>
        <p className="text-xs text-slate-500 font-mono">Deduct raw cashew nuts stock and assign bags to registered micro-artisans</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Assignment Form (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
          <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-3">
            Register Bag Outflow
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            
            {/* Worker Selection */}
            <div className="space-y-1.5">
              <label className="block text-slate-600 dark:text-slate-300 font-semibold">Select Home-Worker *</label>
              <select
                required
                value={workerId}
                onChange={e => setWorkerId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
              >
                <option value="">-- Choose active village worker --</option>
                {activeWorkers.map(w => (
                  <option key={w.id} value={w.id}>
                    {w.fullName} ({w.village}, Rate: ₹{w.ratePerKg}/KG)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Weight */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Net Steamed Weight (KG) *</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={200}
                  value={weight}
                  onChange={e => setWeight(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>

              {/* Bag Tag */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Bag Number ID *</label>
                <input
                  type="text"
                  required
                  value={bagNumber}
                  onChange={e => setBagNumber(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>

              {/* Days Limit */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Expected Days Limit *</label>
                <select
                  value={expectedReturnDays}
                  onChange={e => setExpectedReturnDays(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none"
                >
                  <option value={3}>3 Days (Express)</option>
                  <option value={5}>5 Days (Standard)</option>
                  <option value={7}>7 Days (Extended)</option>
                  <option value={10}>10 Days (Remote)</option>
                </select>
              </div>
            </div>

            {/* Remarks */}
            <div className="space-y-1.5">
              <label className="block text-slate-600 dark:text-slate-300 font-semibold">Batch / Quality Remarks</label>
              <input
                type="text"
                placeholder="e.g. Premium local Vengurla harvest, high moisture"
                value={remarks}
                onChange={e => setRemarks(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/15 text-amber-950 dark:text-amber-200 text-[11px] flex items-start space-x-2">
              <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5 text-brand-orange" />
              <span>
                <strong>Inventory Warning:</strong> Submitting this allocation reduces raw material stocks by <strong>{weight} KG</strong> in the central Kudal warehouse and transfers the liability to the selected home artisan.
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || !workerId}
              className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-green hover:bg-brand-green/90 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-200 dark:bg-emerald-600"
            >
              <Check className="h-4.5 w-4.5" />
              <span>{submitting ? 'Updating stocks...' : 'Generate Distribution Receipt'}</span>
            </button>

          </form>
        </div>

        {/* Right Side: Interactive Printed Receipt (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          
          {recentReceipt ? (
            <div className="bg-amber-50/50 dark:bg-slate-900/40 p-6 rounded-3xl border border-brand-brown/15 shadow-md flex flex-col justify-between space-y-6 relative print-receipt-card">
              
              <div className="space-y-4">
                
                {/* Receipt Header */}
                <div className="flex justify-between items-start border-b border-dashed border-slate-300 dark:border-slate-700 pb-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-mono font-bold text-brand-orange tracking-widest block">OUTFLOW INVOICE</span>
                    <h4 className="font-display font-extrabold text-sm text-slate-800 dark:text-white">{recentReceipt.receiptNumber}</h4>
                  </div>
                  <Receipt className="h-6 w-6 text-brand-brown" />
                </div>

                {/* Receipt Details Grid */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Issued Date:</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-white">{recentReceipt.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Home Worker:</span>
                    <span className="font-bold text-brand-brown dark:text-amber-100">{recentReceipt.workerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Weight Assigned:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{recentReceipt.weightDistributed} KG</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Bags Handed Over:</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-white">{recentReceipt.bagNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Agreed Contract Rate:</span>
                    <span className="font-mono font-bold text-emerald-600">₹{recentReceipt.rateApplied.toFixed(2)}/KG</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-mono">Expected Return:</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-white">{recentReceipt.expectedReturnDate}</span>
                  </div>
                  {recentReceipt.remarks && (
                    <div className="pt-1.5 border-t border-slate-200/50 dark:border-slate-800">
                      <span className="block text-[10px] text-slate-400 font-mono">Remarks:</span>
                      <p className="text-slate-500 italic text-[11px] leading-relaxed">{recentReceipt.remarks}</p>
                    </div>
                  )}
                </div>

                {/* Simulated Barcode & QR Block */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/40 dark:border-slate-800 mt-2">
                  <div className="space-y-1.5 flex-1">
                    <div className="h-6.5 w-full bg-slate-900 dark:bg-slate-700 flex flex-col justify-between p-1">
                      {/* Barcode representation */}
                      <div className="flex justify-around items-stretch h-full w-full">
                        <span className="w-1 bg-white h-full"></span>
                        <span className="w-0.5 bg-white h-full"></span>
                        <span className="w-1.5 bg-white h-full"></span>
                        <span className="w-0.5 bg-white h-full"></span>
                        <span className="w-1 bg-white h-full"></span>
                        <span className="w-0.5 bg-white h-full"></span>
                        <span className="w-2 bg-white h-full"></span>
                      </div>
                    </div>
                    <span className="block text-center font-mono text-[9px] text-slate-400 tracking-widest">{recentReceipt.id}</span>
                  </div>
                  <QrCode className="h-10 w-10 text-slate-900 dark:text-white ml-6" />
                </div>

                {/* Signatures Row */}
                <div className="grid grid-cols-2 gap-4 pt-12 border-t border-dashed border-slate-300 dark:border-slate-700 text-[10px] font-mono">
                  <div className="text-center space-y-1.5">
                    <div className="h-0.5 w-3/4 bg-slate-400 mx-auto"></div>
                    <span className="block text-slate-400">Worker Signature</span>
                  </div>
                  <div className="text-center space-y-1.5">
                    <div className="h-0.5 w-3/4 bg-slate-400 mx-auto"></div>
                    <span className="block text-slate-400">Admin/Staff sign</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons inside receipt card */}
              <div className="pt-2 border-t border-dashed border-slate-300 dark:border-slate-700 flex gap-2">
                <button
                  onClick={printReceipt}
                  className="flex-1 flex items-center justify-center space-x-1 rounded-xl bg-brand-brown text-white py-2 text-xs font-bold shadow-sm"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={() => setRecentReceipt(null)}
                  className="rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 text-slate-700 dark:text-slate-300 px-3 py-2 text-xs font-bold"
                >
                  Dismiss
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800 p-8 rounded-3xl text-center space-y-4 flex-1 flex flex-col justify-center items-center">
              <Receipt className="h-10 w-10 text-slate-300" />
              <h4 className="font-display font-bold text-slate-800 dark:text-white text-sm">Receipt Generator Waiting</h4>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Submit the distribution form on the left. The system will process raw stocks and render a legal printed PDF transaction receipt instantly.
              </p>
            </div>
          )}

        </div>

      </div>

      {/* Distribution logs table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <h3 className="p-5 font-display font-extrabold text-sm text-slate-900 dark:text-white border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
          <span>Outflow Assignment Log</span>
          <span className="font-mono text-xs font-bold bg-amber-500/10 text-brand-orange px-2 py-0.5 rounded">
            {distributions.length} Total Batches
          </span>
        </h3>

        <div className="overflow-x-auto text-xs sm:text-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] sm:text-xs font-mono text-slate-400 border-b border-slate-100 dark:border-slate-800 uppercase font-semibold">
              <tr>
                <th className="p-4">Receipt Num</th>
                <th className="p-4">Worker Name</th>
                <th className="p-4">Weight</th>
                <th className="p-4">Bag Details</th>
                <th className="p-4">Issue Date</th>
                <th className="p-4">Expected Date</th>
                <th className="p-4">State Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {distributions.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">{d.receiptNumber}</td>
                  <td className="p-4 font-semibold">{d.workerName}</td>
                  <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">{d.weightDistributed} KG</td>
                  <td className="p-4 font-mono">{d.bagNumber}</td>
                  <td className="p-4 font-mono">{d.date}</td>
                  <td className="p-4 font-mono">{d.expectedReturnDate}</td>
                  <td className="p-4">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                      d.status === 'COLLECTED' 
                        ? 'bg-emerald-500/10 text-emerald-600' 
                        : 'bg-amber-500/10 text-brand-orange'
                    }`}>
                      {d.status}
                    </span>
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
