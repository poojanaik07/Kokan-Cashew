import React, { useState } from 'react';
import { 
  TrendingUp, Scale, Check, ShoppingBag, Landmark, Award, ShieldCheck, 
  HelpCircle, Receipt, ArrowDownLeft
} from 'lucide-react';
import { Worker, CashewDistribution, CashewCollection } from '../../types.js';

interface CollectionTabProps {
  workers: Worker[];
  distributions: CashewDistribution[];
  collections: CashewCollection[];
  onAddCollection: (col: any) => Promise<any>;
}

export default function CollectionTab({ 
  workers, distributions, collections, onAddCollection 
}: CollectionTabProps) {

  // Only show pending distributions
  const pendingDists = distributions.filter(d => d.status === 'PENDING');

  // Form states
  const [distId, setDistId] = useState('');
  const [weightReturned, setWeightReturned] = useState(4.5); // clean kernels weight
  const [wasteWeight, setWasteWeight] = useState(14.5); // shell waste weight
  const [qualityGrade, setQualityGrade] = useState('W240');
  const [moisture, setMoisture] = useState(4.5); // standard safe is under 5%
  const [acceptedBy, setAcceptedBy] = useState('Priya Parab');

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Quick select info
  const selectedDist = distributions.find(d => d.id === distId);
  const matchedWorker = selectedDist ? workers.find(w => w.id === selectedDist.workerId) : null;

  // Calculate dynamic stats
  const calculatedPayment = selectedDist ? Number((weightReturned * selectedDist.rateApplied).toFixed(2)) : 0;
  const yieldRatioPercent = selectedDist ? Number(((weightReturned / selectedDist.weightDistributed) * 100).toFixed(1)) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!distId) {
      alert('Please select a pending assignment record to receive cashew.');
      return;
    }

    setSubmitting(true);
    setSuccessMsg(null);

    const payload = {
      distributionId: distId,
      workerId: selectedDist!.workerId,
      workerName: selectedDist!.workerName,
      date: new Date().toISOString().split('T')[0],
      weightDistributed: selectedDist!.weightDistributed,
      weightReturned: Number(weightReturned),
      wasteWeight: Number(wasteWeight),
      qualityGrade,
      moisturePercent: Number(moisture),
      acceptedBy
    };

    try {
      await onAddCollection(payload);
      setSuccessMsg(`Successfully received ${weightReturned} KG clean kernels from ${selectedDist!.workerName}. Added ₹${calculatedPayment} to worker balance ledger.`);
      
      // Reset
      setDistId('');
      setWeightReturned(4.5);
      setWasteWeight(14.5);
      setQualityGrade('W240');
      setMoisture(4.5);
    } catch (err: any) {
      alert(`Collection failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <ArrowDownLeft className="h-5.5 w-5.5 text-brand-green" />
          <span>Cashew Collection & Grading Depot</span>
        </h2>
        <p className="text-xs text-slate-500 font-mono font-bold">Receive hand-cleaned cashew kernels, run grade classification, and record payouts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Collection Form (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
          <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-3">
            Register Clean Inflow
          </h3>

          {successMsg && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/15 text-emerald-600 text-xs font-semibold">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            
            {/* Active Assignment */}
            <div className="space-y-1.5">
              <label className="block text-slate-600 dark:text-slate-300 font-semibold">Select Pending Assignment *</label>
              <select
                required
                value={distId}
                onChange={e => { setDistId(e.target.value); setSuccessMsg(null); }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
              >
                <option value="">-- Choose active pending assignment --</option>
                {pendingDists.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.workerName} - {d.weightDistributed} KG raw ({d.date}, Bag: {d.bagNumber})
                  </option>
                ))}
              </select>
            </div>

            {selectedDist && (
              <div className="p-4 rounded-xl bg-brand-cream/60 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block text-slate-400 font-mono">Assigned Weight:</span>
                  <strong className="text-slate-800 dark:text-white">{selectedDist.weightDistributed} KG</strong>
                </div>
                <div>
                  <span className="block text-slate-400 font-mono">Contract Rate:</span>
                  <strong className="text-emerald-600 font-mono">₹{selectedDist.rateApplied.toFixed(2)}/KG</strong>
                </div>
                <div>
                  <span className="block text-slate-400 font-mono">Days Elapsed:</span>
                  <strong className="text-slate-800 dark:text-white">
                    {Math.max(1, Math.round((Date.now() - new Date(selectedDist.date).getTime()) / (1000 * 3600 * 24)))} Days
                  </strong>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Clean Kernels weight */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Clean Kernels Weight (KG) *</label>
                  {selectedDist && (
                    <span className="text-[10px] text-slate-400">Standard Yield ~22%</span>
                  )}
                </div>
                <input
                  type="number"
                  required
                  step={0.01}
                  min={0.1}
                  max={selectedDist ? selectedDist.weightDistributed * 0.4 : 50}
                  value={weightReturned}
                  onChange={e => setWeightReturned(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono font-bold"
                />
              </div>

              {/* Waste Weight */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Shell / Waste Weight (KG) *</label>
                <input
                  type="number"
                  required
                  step={0.1}
                  min={1}
                  value={wasteWeight}
                  onChange={e => setWasteWeight(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Quality Grade */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Kernel Grade Classification *</label>
                <select
                  value={qualityGrade}
                  onChange={e => setQualityGrade(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white outline-none"
                >
                  <option value="W180">W180 (King Size)</option>
                  <option value="W240">W240 (Standard Large)</option>
                  <option value="W320">W320 (Regular grade)</option>
                  <option value="JH">JH Splits</option>
                  <option value="Pieces">LWP Pieces</option>
                </select>
              </div>

              {/* Moisture */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Moisture % *</label>
                  <span className={`text-[10px] font-bold ${moisture > 5 ? 'text-red-500' : 'text-emerald-500'}`}>
                    {moisture > 5 ? 'Over damp!' : 'Airtight OK'}
                  </span>
                </div>
                <input
                  type="number"
                  required
                  step={0.1}
                  min={1}
                  max={20}
                  value={moisture}
                  onChange={e => setMoisture(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono"
                />
              </div>

              {/* Accepted By */}
              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Accepted Executive *</label>
                <input
                  type="text"
                  required
                  value={acceptedBy}
                  onChange={e => setAcceptedBy(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none"
                />
              </div>

            </div>

            <button
              type="submit"
              disabled={submitting || !distId}
              className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-green hover:bg-brand-green/90 py-3.5 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-200 dark:bg-emerald-600"
            >
              <Check className="h-4.5 w-4.5" />
              <span>{submitting ? 'Calculating values...' : 'Receive processed cashew'}</span>
            </button>

          </form>
        </div>

        {/* Dynamic Analytics Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          
          {selectedDist ? (
            <div className="bg-brand-cream/60 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800 p-6 rounded-3xl space-y-6 flex-1 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-slate-200/50 dark:border-slate-700 pb-3">
                  <span className="text-2xl">📊</span>
                  <div>
                    <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white">Batch Recovery Report</h4>
                    <p className="text-[10px] text-slate-400 font-mono">Automatic yield evaluation engine</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="space-y-3.5 text-xs">
                  
                  {/* Payout calculation */}
                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold block">Estimated Worker Credit</span>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                      ₹{calculatedPayment.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-slate-400 font-mono">Formula: {weightReturned} KG kernels × ₹{selectedDist.rateApplied.toFixed(2)} rate</span>
                  </div>

                  {/* Yield Recovery Ratio */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                      <span className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono">Kernel Yield %</span>
                      <strong className={`block text-base font-extrabold font-mono mt-1 ${yieldRatioPercent > 22 ? 'text-emerald-600' : 'text-brand-orange'}`}>
                        {yieldRatioPercent}%
                      </strong>
                      <span className="text-[9px] text-slate-400 block mt-0.5">Sheller efficiency</span>
                    </div>

                    <div className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                      <span className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono">Waste Factor</span>
                      <strong className="block text-base font-extrabold font-mono text-slate-800 dark:text-white mt-1">
                        {selectedDist ? (wasteWeight / selectedDist.weightDistributed * 100).toFixed(0) : 0}%
                      </strong>
                      <span className="text-[9px] text-slate-400 block mt-0.5">Shell waste byproducts</span>
                    </div>
                  </div>

                  {/* Health check */}
                  <div className="p-3.5 rounded-xl border bg-slate-50 dark:bg-slate-950 space-y-1 border-slate-100 dark:border-slate-800 text-xs">
                    <strong className="font-semibold text-slate-800 dark:text-white block flex items-center space-x-1">
                      <ShieldCheck className="h-4.5 w-4.5 text-brand-orange" />
                      <span>Security Grade Standards</span>
                    </strong>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                      {moisture <= 5.0 
                        ? 'Moisture content is within safety limits (< 5%). Cashews can be processed immediately for roasting and vacuum sealing without secondary drying.' 
                        : 'Moisture level is high. The kernels must go through the hot chamber (Borma drying room) for 4 hours prior to final packing.'
                      }
                    </p>
                  </div>

                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-mono text-center">
                Konkan Cashew Secure Trace Platform • MIDC Kudal
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800 p-8 rounded-3xl text-center space-y-4 flex-1 flex flex-col justify-center items-center">
              <Scale className="h-10 w-10 text-slate-300" />
              <h4 className="font-display font-bold text-slate-800 dark:text-white text-sm">Batch Analyzer Waiting</h4>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Select an active pending distribution on the left. The dynamic recovery analyzer will instantly calculate yield ratios, moisture margins, and net payout records.
              </p>
            </div>
          )}

        </div>

      </div>

      {/* Collections History log */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <h3 className="p-5 font-display font-extrabold text-sm text-slate-900 dark:text-white border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
          <span>Clean Kernel Collections Log</span>
          <span className="font-mono text-xs font-bold bg-brand-green/10 text-brand-green px-2.5 py-0.5 rounded">
            {collections.length} Batches Collected
          </span>
        </h3>

        <div className="overflow-x-auto text-xs sm:text-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] sm:text-xs font-mono text-slate-400 border-b border-slate-100 dark:border-slate-800 uppercase font-semibold">
              <tr>
                <th className="p-4">Worker Name</th>
                <th className="p-4">Receipt Date</th>
                <th className="p-4">Assigned Raw</th>
                <th className="p-4">Clean Kernels</th>
                <th className="p-4">Waste Shells</th>
                <th className="p-4">Grade</th>
                <th className="p-4">Moisture %</th>
                <th className="p-4">Calculated Pay</th>
                <th className="p-4">Pay Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {collections.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="p-4">
                    <strong className="font-semibold block">{c.workerName}</strong>
                    <span className="text-[10px] text-slate-400 font-mono">{c.id}</span>
                  </td>
                  <td className="p-4 font-mono">{c.date}</td>
                  <td className="p-4 font-mono text-slate-500">{c.weightDistributed} KG</td>
                  <td className="p-4 font-mono font-bold text-brand-green">{c.weightReturned} KG</td>
                  <td className="p-4 font-mono text-slate-500">{c.wasteWeight} KG</td>
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{c.qualityGrade}</td>
                  <td className="p-4 font-mono">{c.moisturePercent}%</td>
                  <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">₹{c.calculatedPayment.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                      c.paymentStatus === 'PAID' 
                        ? 'bg-emerald-500/10 text-emerald-600' 
                        : (c.paymentStatus === 'PARTIAL' ? 'bg-amber-500/10 text-brand-orange' : 'bg-red-500/10 text-red-600')
                    }`}>
                      {c.paymentStatus}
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
