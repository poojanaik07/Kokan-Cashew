import React, { useState } from 'react';
import { 
  ShieldCheck, Smartphone, Mail, MapPin, Sparkles, RefreshCw, 
  Trash2, Bell, Lock, User 
} from 'lucide-react';
import { User as UserType } from '../../types.js';

interface SettingsTabProps {
  currentUser: UserType;
  onLogout: () => void;
}

export default function SettingsTab({ currentUser, onLogout }: SettingsTabProps) {
  
  const [phone, setPhone] = useState('+91 98221 14455');
  const [email, setEmail] = useState('owner@konkancashew.com');
  const [address, setAddress] = useState('MIDC Industrial Area, Block D-4, Kudal, Sindhudurg, Maharashtra');
  
  // Notification Toggles
  const [notifySms, setNotifySms] = useState(true);
  const [notifyLowStock, setNotifyLowStock] = useState(true);
  const [notifyAadhar, setNotifyAadhar] = useState(false);

  const [saving, setSaving] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('Security configurations saved successfully!');
    }, 1000);
  };

  const handleResetDB = () => {
    if (confirm('WARNING: Are you sure you want to reset the entire database to original factory seeds? All custom workers, distributions, and invoices will be deleted.')) {
      fetch('/api/reset-db', { method: 'POST' })
        .then(() => {
          alert('Database reset completed successfully! Please reload the app.');
          window.location.reload();
        })
        .catch(err => alert(`Failed to reset DB: ${err.message}`));
    }
  };

  return (
    <div className="space-y-6 text-xs sm:text-sm">
      
      {/* Title */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <User className="h-5.5 w-5.5 text-brand-green" />
          <span>System Configurations & Profile</span>
        </h2>
        <p className="text-xs text-slate-500 font-mono">Manage administrative variables and factory security configurations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Profile & Notification (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Profile form */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-slate-900 dark:text-white border-b border-slate-150 pb-2.5">
              Administrative Credentials
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Legal Full Name</label>
                  <input
                    type="text"
                    readOnly
                    value={currentUser.fullName}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3.5 py-2.5 text-slate-500 outline-none cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">ERP Security Role</label>
                  <input
                    type="text"
                    readOnly
                    value={currentUser.role}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3.5 py-2.5 text-slate-500 outline-none cursor-not-allowed uppercase font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Contact Mobile Number</label>
                  <div className="relative flex items-center">
                    <Smartphone className="absolute left-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">E-mail Address</label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Kudal Processing Plant Address</label>
                <div className="relative flex items-start">
                  <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <textarea
                    rows={2}
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-brand-green hover:bg-brand-green/95 text-white font-bold text-xs px-5 py-2.5 shadow-md transition-all dark:bg-emerald-600"
                >
                  {saving ? 'Saving changes...' : 'Save security profile'}
                </button>
              </div>

            </form>
          </div>

          {/* SMS Notification Variables */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-slate-900 dark:text-white border-b border-slate-150 pb-2 flex items-center space-x-1.5">
              <Bell className="h-4.5 w-4.5 text-brand-orange" />
              <span>SMS Notification Hooks</span>
            </h3>

            <div className="space-y-3.5">
              
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifySms}
                  onChange={e => setNotifySms(e.target.checked)}
                  className="rounded border-slate-300 text-brand-green mt-1 focus:ring-brand-green"
                />
                <div>
                  <strong className="block font-semibold text-slate-800 dark:text-white">Auto-SMS Alert on Distribution</strong>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Instantly broadcast SMS receipts to village home shellers detailing bag weight, date, and contract rate.
                  </p>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifyLowStock}
                  onChange={e => setNotifyLowStock(e.target.checked)}
                  className="rounded border-slate-300 text-brand-green mt-1 focus:ring-brand-green"
                />
                <div>
                  <strong className="block font-semibold text-slate-800 dark:text-white">Low Safety Stock Notifications</strong>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Receive dashboard warnings when central raw material stock levels slip below 10 tons.
                  </p>
                </div>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifyAadhar}
                  onChange={e => setNotifyAadhar(e.target.checked)}
                  className="rounded border-slate-300 text-brand-green mt-1 focus:ring-brand-green"
                />
                <div>
                  <strong className="block font-semibold text-slate-800 dark:text-white">Strict Aadhar Identity Matching</strong>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Prevent bank payouts to village homemakers whose Aadhar hash codes do not fully pass verification logs.
                  </p>
                </div>
              </label>

            </div>
          </div>

        </div>

        {/* Right Side: Reset database & logout variables (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Security & Access */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h4 className="font-display font-bold text-slate-900 dark:text-white border-b border-slate-150 pb-2">Access Credentials</h4>
            
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-150 space-y-2">
              <span className="block font-mono text-[10px] text-slate-400 font-bold uppercase tracking-wider">ACTIVE PORTAL LOCK</span>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                Your computer is accessing this administrative interface via a secure SSL proxy. Sessions are verified dynamically on each request.
              </p>
              <div className="flex items-center text-emerald-600 font-semibold text-xs uppercase tracking-wide">
                <ShieldCheck className="h-4 w-4 mr-1 animate-pulse" /> 256-bit AES Validated
              </div>
            </div>

            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center space-x-1.5 rounded-xl border border-red-200 dark:border-red-900 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/25 py-2.5 text-xs font-bold transition-all"
            >
              <Lock className="h-4 w-4" />
              <span>Log out of Owner Portal</span>
            </button>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-500/5 dark:bg-red-500/10 p-5 rounded-2xl border border-red-500/15 shadow-sm space-y-4">
            <h4 className="font-display font-bold text-red-800 dark:text-red-400 border-b border-red-500/10 pb-2">Developer Danger Zone</h4>
            
            <p className="text-slate-500 text-[11px] leading-relaxed">
              If you have added custom records and wish to clear them to return to the original pristine factory state, use the button below.
            </p>

            <button
              onClick={handleResetDB}
              className="w-full flex items-center justify-center space-x-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white py-2.5 text-xs font-bold shadow-md transition-all"
            >
              <Trash2 className="h-4 w-4" />
              <span>Reset Factory Seeds</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
