import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  User, Award, Landmark, Calendar, ShieldCheck, Scale, DollarSign, 
  HelpCircle, Printer, ArrowDownLeft, Bell, KeyRound, Lock, LogOut 
} from 'lucide-react';
import { User as UserType, Worker, CashewDistribution, CashewCollection, Notification } from '../types.js';
import { api } from '../lib/api.js';

interface WorkerDashboardProps {
  currentUser: UserType;
  onLogout: () => void;
}

export default function WorkerDashboard({ currentUser, onLogout }: WorkerDashboardProps) {
  
  const [loading, setLoading] = useState(true);
  
  // Data States
  const [workerProfile, setWorkerProfile] = useState<Worker | null>(null);
  const [distributions, setDistributions] = useState<CashewDistribution[]>([]);
  const [collections, setCollections] = useState<CashewCollection[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Simulation state for earnings calculator
  const [simulateWeight, setSimulateWeight] = useState(5); // estimate how much they return

  const loadWorkerData = async () => {
    setLoading(true);
    try {
      // Find the matched worker profile based on the current user's phone or username
      const allWorkers = await api.getWorkers();
      const matched = allWorkers.find(w => w.phone === currentUser.username || w.fullName === currentUser.fullName);
      
      if (matched) {
        setWorkerProfile(matched);
        
        // Load distributions and collections for this worker
        const [distsData, colsData, notesData] = await Promise.all([
          api.getDistributions(),
          api.getCollections(),
          api.getNotifications()
        ]);

        setDistributions(distsData.filter(d => d.workerId === matched.id));
        setCollections(colsData.filter(c => c.workerId === matched.id));
        
        // Filter notifications that mention this worker or are general alerts
        setNotifications(notesData.filter(n => n.message.includes(matched.fullName) || n.type === 'ALERT'));
      }
    } catch (err) {
      console.error("Worker Dashboard loaded data error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkerData();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center bg-brand-cream/10 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-11 w-11 border-b-2 border-brand-green"></div>
        <p className="mt-4 text-xs font-mono text-slate-500">Decrypting Home-Worker portal...</p>
      </div>
    );
  }

  if (!workerProfile) {
    return (
      <div className="p-8 text-center space-y-4 max-w-md mx-auto text-xs sm:text-sm">
        <h2 className="text-xl font-bold text-slate-800">Worker Profile Not Loaded</h2>
        <p className="text-slate-500">
          We could not associate your user credentials with a registered village artisan profile. Please call the administrator to verify your phone number matches the ERP registry.
        </p>
        <button onClick={onLogout} className="px-5 py-2.5 rounded bg-brand-brown text-white font-bold">
          Return to Login
        </button>
      </div>
    );
  }

  // Financial Ledger calculations
  const pendingDists = distributions.filter(d => d.status === 'PENDING');
  const completedCols = collections;

  // Earnings
  const unpaidEarnings = completedCols.filter(c => c.paymentStatus === 'UNPAID').reduce((sum, c) => sum + c.calculatedPayment, 0);
  const paidEarnings = completedCols.filter(c => c.paymentStatus === 'PAID').reduce((sum, c) => sum + c.calculatedPayment, 0);
  const totalEarnings = unpaidEarnings + paidEarnings;

  // Total raw bags weight currently at home
  const rawWeightAtHome = pendingDists.reduce((sum, d) => sum + d.weightDistributed, 0);

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 text-xs sm:text-sm">
      
      {/* 1. Header welcome block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-3xl bg-gradient-to-r from-brand-brown to-amber-950 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-44 h-44 rounded-full bg-brand-green/20 blur-2xl"></div>
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center space-x-1">
            <Award className="h-4.5 w-4.5 text-brand-orange" />
            <span className="text-[10px] tracking-widest uppercase font-mono text-brand-orange font-bold">Village Artisan Portal</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">Namaskar, {workerProfile.fullName}</h2>
          <p className="text-xs text-amber-200/70 font-mono">
            Village: <strong className="text-white font-sans">{workerProfile.village}</strong> • Kudal region
          </p>
        </div>

        {/* Ledger quick balances */}
        <div className="mt-4 md:mt-0 flex flex-wrap gap-4 text-center">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/5">
            <span className="block text-[10px] font-mono text-amber-200/50 uppercase">Total Completed pay</span>
            <span className="font-mono text-base font-extrabold text-white">₹{totalEarnings.toLocaleString()}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/5">
            <span className="block text-[10px] font-mono text-amber-200/50 uppercase">Pending Bank Deposit</span>
            <span className="font-mono text-base font-extrabold text-brand-orange">₹{unpaidEarnings.toLocaleString()}</span>
          </div>
          <button 
            onClick={onLogout}
            className="rounded-2xl bg-brand-green hover:bg-brand-green/90 text-white font-bold px-4 py-2 text-xs flex items-center justify-center space-x-1.5"
          >
            <LogOut className="h-4 w-4" />
            <span>Secure Out</span>
          </button>
        </div>
      </div>

      {/* Grid of Main Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Today's Work & Work History (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active Pending Raw Cashews at Home */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white border-b border-slate-150 pb-2.5 flex items-center justify-between">
              <span>Active Raw Bags At Home ({pendingDists.length})</span>
              <span className="text-xs font-mono font-bold bg-amber-500/10 text-brand-orange px-2 py-0.5 rounded">
                Total Weight: {rawWeightAtHome} KG
              </span>
            </h3>

            {pendingDists.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pendingDists.map((d) => (
                  <div key={d.id} className="p-4 rounded-xl border border-slate-150 bg-slate-50 dark:bg-slate-850 dark:border-slate-700 relative overflow-hidden space-y-2.5 text-xs">
                    <span className="absolute top-3 right-3 text-[10px] font-mono font-bold uppercase text-brand-orange bg-amber-500/10 px-1.5 py-0.5 rounded">
                      PENDING RETURN
                    </span>
                    <div className="space-y-0.5">
                      <span className="block text-[10px] uppercase font-mono font-bold text-slate-400">BAG REFERENCE ID</span>
                      <strong className="text-sm font-bold text-slate-800 dark:text-white">{d.bagNumber}</strong>
                    </div>

                    <div className="grid grid-cols-2 gap-2 font-mono text-slate-600 dark:text-slate-300">
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase font-sans">Distributed Wt:</span>
                        <strong className="text-slate-900 dark:text-white font-extrabold">{d.weightDistributed} KG</strong>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase font-sans">Contract Rate:</span>
                        <strong className="text-emerald-600">₹{d.rateApplied}/KG</strong>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase font-sans">Issue Date:</span>
                        <span>{d.date}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 uppercase font-sans">Due Date:</span>
                        <span className="text-brand-orange font-bold">{d.expectedReturnDate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center text-slate-400 border border-dashed border-slate-200 rounded-xl space-y-1">
                <span>🎒</span>
                <p className="font-semibold text-slate-850 dark:text-white text-xs">No active cashew bags checked out!</p>
                <p className="text-[11px] text-slate-500 max-w-xs mx-auto">Please visit the Kudal processing depot office to collect your next raw bag batch of 10-20 KG cashew nuts.</p>
              </div>
            )}
          </div>

          {/* Completed Jobs History */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <h3 className="p-5 font-display font-extrabold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span>Completed Work History Log</span>
              <span className="font-mono text-xs font-bold bg-brand-green/10 text-brand-green px-2.5 py-0.5 rounded">
                {completedCols.length} Jobs Returned
              </span>
            </h3>

            <div className="overflow-x-auto text-xs sm:text-sm">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] font-mono border-b border-slate-100 dark:border-slate-800 uppercase text-slate-400">
                  <tr>
                    <th className="p-4">Receipt Date</th>
                    <th className="p-4">Assigned Raw</th>
                    <th className="p-4">Kernels Returned</th>
                    <th className="p-4">Grade Classification</th>
                    <th className="p-4 text-right">Calculated wages</th>
                    <th className="p-4 text-right">Payout Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                  {completedCols.map((col) => (
                    <tr key={col.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10">
                      <td className="p-4 flex items-center space-x-1 text-slate-500 font-sans">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>{col.date}</span>
                      </td>
                      <td className="p-4">{col.weightDistributed} KG</td>
                      <td className="p-4 font-bold text-brand-green">{col.weightReturned} KG</td>
                      <td className="p-4 font-sans font-bold text-slate-900 dark:text-white">{col.qualityGrade}</td>
                      <td className="p-4 font-extrabold text-slate-900 dark:text-white text-right">₹{col.calculatedPayment.toLocaleString()}</td>
                      <td className="p-4 text-right font-sans">
                        <span className={`inline-block rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                          col.paymentStatus === 'PAID' 
                            ? 'bg-emerald-500/10 text-emerald-600' 
                            : 'bg-red-500/10 text-red-600'
                        }`}>
                          {col.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {completedCols.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400 font-sans text-xs">
                        No returned cashew batches logged on your ledger yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column: Earnings Estimator & Bank Details (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Earnings Estimator */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="font-display font-extrabold text-slate-900 dark:text-white border-b border-slate-150 pb-2">
              Shelling Earnings Estimator
            </h4>

            <p className="text-slate-500 text-[11px] leading-relaxed">
              Drag the slider below to estimate your wages based on clean kernels returned:
            </p>

            <div className="space-y-4 pt-1.5">
              <input
                type="range"
                min={0}
                max={25}
                step={0.5}
                value={simulateWeight}
                onChange={e => setSimulateWeight(Number(e.target.value))}
                className="w-full accent-brand-green cursor-pointer"
              />

              <div className="flex justify-between font-mono text-xs text-slate-500">
                <span>0 KG</span>
                <span>12.5 KG</span>
                <span>25 KG</span>
              </div>

              <div className="p-4.5 rounded-xl bg-slate-50 dark:bg-slate-950 text-center space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest font-bold block">Estimated Return Credit</span>
                <span className="text-2xl font-extrabold text-brand-green dark:text-emerald-400 font-mono">
                  ₹{(simulateWeight * workerProfile.ratePerKg).toFixed(2)}
                </span>
                <span className="block text-[10px] text-slate-400 font-mono">Calculated at your contract rate ₹{workerProfile.ratePerKg}/KG</span>
              </div>
            </div>
          </div>

          {/* Secure Direct Payout Bank Account */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-3.5">
            <h4 className="font-display font-extrabold text-slate-900 dark:text-white border-b border-slate-150 pb-2 flex items-center space-x-1.5">
              <Landmark className="h-4.5 w-4.5 text-brand-orange" />
              <span>Direct Deposit Credentials</span>
            </h4>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Bank:</span>
                <span className="font-bold font-sans">{workerProfile.bankName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Account:</span>
                <span className="font-bold">••••••{workerProfile.accountNumber.slice(-4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Bank IFSC:</span>
                <span className="font-bold">{workerProfile.ifscCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Pay rate / KG:</span>
                <span className="font-bold text-emerald-600">₹{workerProfile.ratePerKg.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-3 bg-brand-green/5 rounded-xl border border-brand-green/10 text-[11px] leading-relaxed text-slate-500">
              <span className="font-bold block text-brand-brown dark:text-amber-100 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-orange" /> Government DB Connected
              </span>
              Wages are paid automatically via direct bank deposit after quality grading matches Aadhar records.
            </div>
          </div>

          {/* Reminders / notifications */}
          {notifications.length > 0 && (
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-3">
              <h4 className="font-display font-bold text-slate-900 dark:text-white border-b border-slate-150 pb-2 flex items-center space-x-1">
                <Bell className="h-4.5 w-4.5 text-brand-orange animate-bounce" />
                <span>Urgent Office Messages</span>
              </h4>

              <div className="space-y-2.5">
                {notifications.map(n => (
                  <div key={n.id} className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/15 text-amber-950 dark:text-amber-200 text-xs">
                    <strong className="block font-semibold mb-0.5">{n.title}</strong>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
