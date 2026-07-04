import React, { useState } from 'react';
import { 
  Users, Search, Filter, ArrowUpDown, Plus, Edit, Trash, Check, X,
  FileSpreadsheet, UserPlus, Shield, Smartphone, Landmark, Calendar, MapPin
} from 'lucide-react';
import { Worker } from '../../types.js';

interface WorkersTabProps {
  workers: Worker[];
  onAddWorker: (worker: any) => Promise<any>;
  onUpdateWorker: (id: string, updated: any) => Promise<any>;
  onDeleteWorker: (id: string) => Promise<any>;
}

export default function WorkersTab({ 
  workers, onAddWorker, onUpdateWorker, onDeleteWorker 
}: WorkersTabProps) {

  // Search & Filters state
  const [search, setSearch] = useState('');
  const [villageFilter, setVillageFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortField, setSortField] = useState<'fullName' | 'ratePerKg' | 'joiningDate'>('fullName');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    village: 'Pinguli',
    taluka: 'Kudal',
    district: 'Sindhudurg',
    address: '',
    aadhar: '',
    bankName: 'State Bank of India',
    accountNumber: '',
    ifscCode: '',
    ratePerKg: 35,
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
  });

  const villages = Array.from(new Set(workers.map(w => w.village)));

  // Handle Sort Toggle
  const toggleSort = (field: 'fullName' | 'ratePerKg' | 'joiningDate') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleEdit = (w: Worker) => {
    setEditingWorker(w);
    setFormData({
      fullName: w.fullName,
      phone: w.phone,
      village: w.village,
      taluka: w.taluka,
      district: w.district,
      address: w.address,
      aadhar: w.aadhar,
      bankName: w.bankName,
      accountNumber: w.accountNumber,
      ifscCode: w.ifscCode,
      ratePerKg: w.ratePerKg,
      status: w.status,
      photoUrl: w.photoUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
    });
    setShowForm(true);
  };

  const handleResetForm = () => {
    setEditingWorker(null);
    setShowForm(false);
    setFormData({
      fullName: '',
      phone: '',
      village: 'Pinguli',
      taluka: 'Kudal',
      district: 'Sindhudurg',
      address: '',
      aadhar: '',
      bankName: 'State Bank of India',
      accountNumber: '',
      ifscCode: '',
      ratePerKg: 35,
      status: 'ACTIVE',
      photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingWorker) {
      await onUpdateWorker(editingWorker.id, formData);
    } else {
      await onAddWorker({
        ...formData,
        joiningDate: new Date().toISOString().split('T')[0]
      });
    }
    handleResetForm();
  };

  // Filter & Sort logic
  const filteredWorkers = workers.filter(w => {
    const matchesSearch = w.fullName.toLowerCase().includes(search.toLowerCase()) || 
                          w.phone.includes(search) || 
                          w.village.toLowerCase().includes(search.toLowerCase());
    const matchesVillage = villageFilter === 'ALL' || w.village === villageFilter;
    const matchesStatus = statusFilter === 'ALL' || w.status === statusFilter;
    return matchesSearch && matchesVillage && matchesStatus;
  }).sort((a, b) => {
    let compA = a[sortField];
    let compB = b[sortField];
    if (typeof compA === 'string') {
      return sortOrder === 'asc' 
        ? compA.localeCompare(compB as string) 
        : (compB as string).localeCompare(compA);
    } else {
      return sortOrder === 'asc' 
        ? (compA as number) - (compB as number) 
        : (compB as number) - (compA as number);
    }
  });

  // Export to spreadsheet (Simulation)
  const handleExportExcel = () => {
    const headers = 'ID,Full Name,Phone,Village,Taluka,District,Address,Aadhar,Bank,Account,IFSC,Rate/KG,Joining Date,Status\n';
    const rows = filteredWorkers.map(w => 
      `"${w.id}","${w.fullName}","${w.phone}","${w.village}","${w.taluka}","${w.district}","${w.address}","${w.aadhar}","${w.bankName}","${w.accountNumber}","${w.ifscCode}",${w.ratePerKg},"${w.joiningDate}","${w.status}"`
    ).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Konkan_Cashew_Workers_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Users className="h-5.5 w-5.5 text-brand-green" />
            <span>Village Artisans & Workers</span>
          </h2>
          <p className="text-xs text-slate-500 font-mono">Onboard village homemakers and set standard hand-shelling rates (Rs./KG)</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportExcel}
            className="flex items-center space-x-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-all shadow-sm"
            title="Download CSV for Excel"
          >
            <FileSpreadsheet className="h-4.5 w-4.5 text-brand-green" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          
          <button
            onClick={() => { setShowForm(!showForm); setEditingWorker(null); }}
            className="flex items-center space-x-1.5 rounded-xl bg-brand-green hover:bg-brand-green/90 px-4.5 py-2.5 text-xs font-bold text-white shadow-md transition-all"
          >
            <UserPlus className="h-4.5 w-4.5" />
            <span>Onboard Worker</span>
          </button>
        </div>
      </div>

      {/* Onboard Form Box */}
      {showForm && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm relative">
          <button 
            onClick={handleResetForm}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-4.5 flex items-center space-x-1.5">
            <Shield className="h-4.5 w-4.5 text-brand-orange" />
            <span>{editingWorker ? 'Modify Worker Profile' : 'Register New Village Home-Worker'}</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Photo & Name */}
              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Full Legal Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rupali Gawade"
                  value={formData.fullName}
                  onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Aadhar Registered Phone *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>

              {/* Aadhar */}
              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Aadhar ID Number *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 4501-9284-1029"
                  value={formData.aadhar}
                  onChange={e => setFormData({ ...formData, aadhar: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>
            </div>

            {/* Village, Taluka, District, Address */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Village *</label>
                <input
                  type="text"
                  required
                  value={formData.village}
                  onChange={e => setFormData({ ...formData, village: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Taluka *</label>
                <input
                  type="text"
                  required
                  value={formData.taluka}
                  onChange={e => setFormData({ ...formData, taluka: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">District *</label>
                <input
                  type="text"
                  readOnly
                  value={formData.district}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3.5 py-2.5 text-slate-500 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Rate Per KG Returned (₹) *</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={formData.ratePerKg}
                  onChange={e => setFormData({ ...formData, ratePerKg: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                />
              </div>
            </div>

            {/* Full Street Address */}
            <div className="space-y-1">
              <label className="block text-slate-600 dark:text-slate-300 font-semibold">Street / Locality Address *</label>
              <input
                type="text"
                required
                placeholder="House No, Ward No, Near Landmark"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
              />
            </div>

            {/* Bank Details */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/40 dark:border-slate-700 space-y-4">
              <span className="block font-semibold text-brand-brown dark:text-amber-100 flex items-center space-x-1">
                <Landmark className="h-4 w-4 text-brand-orange" />
                <span>Bank Payout Credentials (Direct Deposit)</span>
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 text-xs font-semibold">Bank Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.bankName}
                    onChange={e => setFormData({ ...formData, bankName: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-brand-green text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 text-xs font-semibold">Account Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter savings account number"
                    value={formData.accountNumber}
                    onChange={e => setFormData({ ...formData, accountNumber: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-brand-green text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 text-xs font-semibold">IFSC Bank Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SBIN0001245"
                    value={formData.ifscCode}
                    onChange={e => setFormData({ ...formData, ifscCode: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-brand-green text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Status & Submit */}
            <div className="flex justify-between items-center pt-2">
              <div className="flex items-center space-x-3 text-xs font-semibold">
                <label className="text-slate-600 dark:text-slate-400">Worker Activity State:</label>
                <select
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                  className="rounded border border-slate-300 dark:border-slate-700 px-2 py-1 text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-800"
                >
                  <option value="ACTIVE">ACTIVE (Receives cashew bags)</option>
                  <option value="INACTIVE">INACTIVE (Frozen ledger)</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-4.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-brand-brown text-white hover:bg-brand-brown/95 text-xs font-bold shadow-sm"
                >
                  {editingWorker ? 'Save Updates' : 'Onboard & Create Account'}
                </button>
              </div>
            </div>

          </form>
        </div>
      )}

      {/* Filters & Search Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 relative flex items-center">
          <Search className="absolute left-3 w-4.5 h-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search worker by Name, Phone, or Village..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 outline-none focus:border-brand-green text-xs sm:text-sm text-slate-900 dark:text-white shadow-sm"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          {/* Village */}
          <div className="relative flex items-center">
            <Filter className="absolute left-3 w-4 h-4 text-slate-400" />
            <select
              value={villageFilter}
              onChange={e => setVillageFilter(e.target.value)}
              className="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 pl-9 pr-3 py-2.5 outline-none text-xs text-slate-700 dark:text-slate-300 shadow-sm"
            >
              <option value="ALL">All Villages</option>
              {villages.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2.5 outline-none text-xs text-slate-700 dark:text-slate-300 shadow-sm"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
      </div>

      {/* Workers Grid Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] sm:text-xs uppercase tracking-wider font-semibold font-mono text-slate-400">
              <tr>
                <th className="py-4 px-4">Artisan profile</th>
                <th className="py-4 px-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => toggleSort('fullName')}>
                  <div className="flex items-center space-x-1">
                    <span>Name / ID</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-4 px-4">Contact Info</th>
                <th className="py-4 px-4">Village Location</th>
                <th className="py-4 px-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => toggleSort('ratePerKg')}>
                  <div className="flex items-center space-x-1">
                    <span>Rate/KG</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-4 px-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => toggleSort('joiningDate')}>
                  <div className="flex items-center space-x-1">
                    <span>Onboard Date</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-4 px-4">Ledger Status</th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {filteredWorkers.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  
                  {/* Photo representation */}
                  <td className="py-3 px-4">
                    <div className="h-9 w-9 rounded-full bg-brand-green/10 text-brand-green font-bold flex items-center justify-center border border-brand-green/20 overflow-hidden dark:bg-emerald-500/10">
                      {w.photoUrl ? (
                        <img src={w.photoUrl} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <span>{w.fullName.substring(0,2).toUpperCase()}</span>
                      )}
                    </div>
                  </td>

                  {/* Name / ID */}
                  <td className="py-3 px-4">
                    <strong className="block text-slate-900 dark:text-white font-semibold">{w.fullName}</strong>
                    <span className="text-[10px] font-mono text-slate-400">{w.id}</span>
                  </td>

                  {/* Contact */}
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <Smartphone className="h-3.5 w-3.5 text-slate-400" />
                      <span>{w.phone}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">Aadhar: {w.aadhar}</span>
                  </td>

                  {/* Location */}
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3.5 w-3.5 text-brand-orange" />
                      <span>{w.village}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{w.taluka}, {w.district}</span>
                  </td>

                  {/* Rate */}
                  <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">
                    ₹{w.ratePerKg.toFixed(2)}
                  </td>

                  {/* Joining Date */}
                  <td className="py-3 px-4 text-xs font-mono">
                    <div className="flex items-center space-x-1 text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{w.joiningDate}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center space-x-1 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${
                      w.status === 'ACTIVE' 
                        ? 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20' 
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-800'
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${w.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                      <span>{w.status}</span>
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleEdit(w)}
                        className="rounded p-1.5 text-slate-400 hover:text-brand-green hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Edit Worker Profile"
                      >
                        <Edit className="h-4.5 w-4.5" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm(`Are you absolutely sure you want to de-register ${w.fullName}? This cannot be undone.`)) {
                            await onDeleteWorker(w.id);
                          }
                        }}
                        className="rounded p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-500/10"
                        title="Remove Worker"
                      >
                        <Trash className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {filteredWorkers.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400 text-xs">
                    No registered village homemakers found matching that criteria.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}
