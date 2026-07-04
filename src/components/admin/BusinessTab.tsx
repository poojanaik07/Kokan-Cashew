import React, { useState } from 'react';
import { 
  DollarSign, ShoppingBag, Landmark, ArrowUpRight, ArrowDownLeft, 
  FileText, Plus, Check, Printer, Search, Building2, UserCheck, QrCode
} from 'lucide-react';
import { Supplier, Customer, CustomerInvoice, SupplierPurchase } from '../../types.js';

interface BusinessTabProps {
  suppliers: Supplier[];
  customers: Customer[];
  purchases: SupplierPurchase[];
  invoices: CustomerInvoice[];
  onAddPurchase: (purchase: any) => Promise<any>;
  onAddInvoice: (invoice: any) => Promise<any>;
}

export default function BusinessTab({
  suppliers, customers, purchases, invoices, onAddPurchase, onAddInvoice
}: BusinessTabProps) {

  const [activeSubTab, setActiveSubTab] = useState<'purchases' | 'sales' | 'suppliers' | 'customers'>('purchases');

  // Supplier Purchase Form States
  const [supplierId, setSupplierId] = useState('');
  const [purchaseWeight, setPurchaseWeight] = useState(1000); // bulk raw nuts in KG
  const [purchaseRate, setPurchaseRate] = useState(140); // standard starting rate per KG
  const [purchaseStatus, setPurchaseStatus] = useState<'PAID' | 'UNPAID'>('PAID');
  const [purchasing, setPurchasing] = useState(false);

  // Customer Invoice Form States
  const [customerId, setCustomerId] = useState('');
  const [salesGrade, setSalesGrade] = useState('W240');
  const [salesWeight, setSalesWeight] = useState(250); // wholesale kernels in KG
  const [salesRate, setSalesRate] = useState(720); // standard wholesale rate per KG
  const [salesStatus, setSalesStatus] = useState<'PAID' | 'UNPAID'>('PAID');
  const [selling, setSelling] = useState(false);

  // Active printed receipt state
  const [activeInvoiceReceipt, setActiveInvoiceReceipt] = useState<CustomerInvoice | null>(null);

  const handleCreatePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supplierId) {
      alert('Please select a registered raw supplier.');
      return;
    }
    setPurchasing(true);
    const selectedSupplier = suppliers.find(s => s.id === supplierId);

    const payload = {
      supplierId,
      supplierName: selectedSupplier!.fullName,
      date: new Date().toISOString().split('T')[0],
      weightKg: Number(purchaseWeight),
      ratePerKg: Number(purchaseRate),
      totalAmount: Number(purchaseWeight) * Number(purchaseRate),
      paymentStatus: purchaseStatus
    };

    try {
      await onAddPurchase(payload);
      alert(`Supplier Purchase Registered! Added ${purchaseWeight} KG raw cashew nuts to central Kudal stock.`);
      setSupplierId('');
      setPurchaseWeight(1000);
    } catch (err: any) {
      alert(`Failed to add purchase: ${err.message}`);
    } finally {
      setPurchasing(false);
    }
  };

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerId) {
      alert('Please select a wholesale customer.');
      return;
    }
    setSelling(true);
    const selectedCustomer = customers.find(c => c.id === customerId);

    const totalAmount = Number(salesWeight) * Number(salesRate);
    const payload = {
      customerId,
      customerName: selectedCustomer!.fullName,
      invoiceNumber: `INV-${Date.now().toString().substring(7)}`,
      date: new Date().toISOString().split('T')[0],
      items: [
        {
          productId: salesGrade,
          productName: `Premium Kernels ${salesGrade}`,
          quantityKg: Number(salesWeight),
          pricePerKg: Number(salesRate),
          total: totalAmount
        }
      ],
      subtotal: totalAmount,
      gstPercent: 5,
      gstAmount: totalAmount * 0.05,
      transportCharge: 0,
      discount: 0,
      totalAmount: totalAmount * 1.05,
      amountPaid: salesStatus === 'PAID' ? totalAmount * 1.05 : 0,
      paymentStatus: salesStatus,
      paymentMethod: 'BANK' as 'BANK'
    };

    try {
      const addedInvoice = await onAddInvoice(payload);
      setActiveInvoiceReceipt(addedInvoice);
      alert(`Wholesale Invoice Generated! Deducted ${salesWeight} KG ${salesGrade} stock from vault.`);
      setCustomerId('');
      setSalesWeight(250);
    } catch (err: any) {
      alert(`Failed to generate invoice: ${err.message}`);
    } finally {
      setSelling(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <DollarSign className="h-5.5 w-5.5 text-brand-green" />
          <span>B2B Commercials & Invoicing Hub</span>
        </h2>
        <p className="text-xs text-slate-500 font-mono">Manage bulk purchases from cashew farmers and process customer sales invoices</p>
      </div>

      {/* Sub-tabs menu */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 text-xs sm:text-sm font-bold pb-0.5">
        <button
          onClick={() => { setActiveSubTab('purchases'); setActiveInvoiceReceipt(null); }}
          className={`pb-3 border-b-2 transition-all ${activeSubTab === 'purchases' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-slate-400 hover:text-slate-800'}`}
        >
          Raw Purchases ({purchases.length})
        </button>
        <button
          onClick={() => { setActiveSubTab('sales'); setActiveInvoiceReceipt(null); }}
          className={`pb-3 border-b-2 transition-all ${activeSubTab === 'sales' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-slate-400 hover:text-slate-800'}`}
        >
          Customer Invoices ({invoices.length})
        </button>
        <button
          onClick={() => { setActiveSubTab('suppliers'); setActiveInvoiceReceipt(null); }}
          className={`pb-3 border-b-2 transition-all ${activeSubTab === 'suppliers' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-slate-400 hover:text-slate-800'}`}
        >
          Suppliers Directory ({suppliers.length})
        </button>
        <button
          onClick={() => { setActiveSubTab('customers'); setActiveInvoiceReceipt(null); }}
          className={`pb-3 border-b-2 transition-all ${activeSubTab === 'customers' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-slate-400 hover:text-slate-800'}`}
        >
          Customers Directory ({customers.length})
        </button>
      </div>

      {/* RENDER ACTIVE SUBTAB */}
      {activeSubTab === 'purchases' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Purchase form (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-3">
              Purchase Raw Nuts from Farmer / Trader
            </h3>

            <form onSubmit={handleCreatePurchase} className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Select Supplier farmer *</label>
                <select
                  required
                  value={supplierId}
                  onChange={e => setSupplierId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                >
                  <option value="">-- Choose raw supplier --</option>
                  {suppliers.map(s => <option key={s.id} value={s.id}>{s.fullName} ({s.village}, Phone: {s.phone})</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Net Raw Weight (KG) *</label>
                  <input
                    type="number"
                    required
                    min={10}
                    value={purchaseWeight}
                    onChange={e => setPurchaseWeight(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Raw Rate Per KG (₹) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={purchaseRate}
                    onChange={e => setPurchaseRate(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Payment Status *</label>
                  <select
                    value={purchaseStatus}
                    onChange={e => setPurchaseStatus(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="PAID">PAID (Closed Ledger)</option>
                    <option value="UNPAID">UNPAID (Pending Account)</option>
                  </select>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-850 text-slate-800 dark:text-slate-300 flex justify-between items-center text-xs border border-slate-200/55 dark:border-slate-800 font-bold">
                <span>Calculated Outlay Amount:</span>
                <span className="font-mono text-base text-red-600">₹{(purchaseWeight * purchaseRate).toLocaleString()}</span>
              </div>

              <button
                type="submit"
                disabled={purchasing || !supplierId}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-green hover:bg-brand-green/90 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all dark:bg-emerald-600"
              >
                <Check className="h-4.5 w-4.5" />
                <span>{purchasing ? 'Registering transaction...' : 'Register Supplier Purchase'}</span>
              </button>
            </form>
          </div>

          {/* Historical purchases log (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-2">Recent Farmer Purchases</h4>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {purchases.map(p => (
                <div key={p.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs">
                  <div>
                    <strong className="block font-semibold text-slate-800 dark:text-white">{p.supplierName}</strong>
                    <span className="text-[10px] text-slate-400 font-mono">{p.date} • {p.weightKg} KG @ ₹{p.ratePerKg}/KG</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-red-600 font-mono">₹{p.totalAmount.toLocaleString()}</span>
                    <span className={`inline-block rounded px-1.5 py-0.5 text-[9px] font-bold ${p.paymentStatus === 'PAID' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'}`}>
                      {p.paymentStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'sales' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sales Form (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-3">
              Generate B2B Wholesale Customer Invoice
            </h3>

            <form onSubmit={handleCreateInvoice} className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <label className="block text-slate-600 dark:text-slate-300 font-semibold">Select Customer *</label>
                <select
                  required
                  value={customerId}
                  onChange={e => setCustomerId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green"
                >
                  <option value="">-- Choose wholesale client --</option>
                  {customers.map(c => <option key={c.id} value={c.id}>{c.fullName} (Phone: {c.phone})</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Cashew Grade *</label>
                  <select
                    value={salesGrade}
                    onChange={e => setSalesGrade(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="W180">W180 Jumbo</option>
                    <option value="W240">W240 Large</option>
                    <option value="W320">W320 Standard</option>
                    <option value="JH">JH Split</option>
                    <option value="Pieces">LWP Pieces</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Weight (KG) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={salesWeight}
                    onChange={e => setSalesWeight(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Wholesale Rate/KG *</label>
                  <input
                    type="number"
                    required
                    min={100}
                    value={salesRate}
                    onChange={e => setSalesRate(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:border-brand-green font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold">Payment State *</label>
                  <select
                    value={salesStatus}
                    onChange={e => setSalesStatus(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="PAID">PAID (Closed Invoice)</option>
                    <option value="UNPAID">UNPAID (Pending collection)</option>
                  </select>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-brand-cream/60 dark:bg-slate-850 text-slate-800 dark:text-slate-300 flex justify-between items-center text-xs border border-slate-200/55 dark:border-slate-800 font-bold">
                <span>Total Wholesale Revenue:</span>
                <span className="font-mono text-base text-brand-green dark:text-emerald-400">₹{(salesWeight * salesRate).toLocaleString()}</span>
              </div>

              <button
                type="submit"
                disabled={selling || !customerId}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-brown text-white hover:bg-brand-brown/95 py-3 text-xs sm:text-sm font-bold shadow-md transition-all dark:bg-slate-850"
              >
                <Check className="h-4.5 w-4.5" />
                <span>{selling ? 'Writing invoice ledger...' : 'Generate Invoice Receipt'}</span>
              </button>
            </form>
          </div>

          {/* Customer printed invoice panel / Recent invoices list (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            {activeInvoiceReceipt ? (
              <div className="bg-amber-50/50 dark:bg-slate-900 p-5 rounded-2xl border border-brand-brown/15 shadow-md space-y-4">
                <div className="flex justify-between items-start border-b border-dashed border-slate-300 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-brand-orange font-bold block">TAX INVOICE</span>
                    <strong className="text-sm font-display text-slate-800 dark:text-white font-extrabold">{activeInvoiceReceipt.invoiceNumber}</strong>
                  </div>
                  <Building2 className="h-5.5 w-5.5 text-slate-500" />
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date:</span>
                    <span className="font-bold">{activeInvoiceReceipt.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Client Customer:</span>
                    <span className="font-bold font-sans">{activeInvoiceReceipt.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Material Grade:</span>
                    <span className="font-bold text-brand-brown">{activeInvoiceReceipt.qualityGrade}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Shipped Qty:</span>
                    <span className="font-bold">{activeInvoiceReceipt.weightKg} KG</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Grade Rate/KG:</span>
                    <span className="font-bold">₹{activeInvoiceReceipt.ratePerKg}</span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-dashed border-slate-300">
                    <span className="text-slate-400 font-bold">Total Bill:</span>
                    <span className="font-bold text-brand-green text-sm">₹{activeInvoiceReceipt.totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-slate-950 border border-slate-200 text-[10px] font-mono">
                  <span>SGST/CGST Included (MIDC)</span>
                  <QrCode className="h-8 w-8 text-slate-800 dark:text-white" />
                </div>

                <button
                  onClick={() => window.print()}
                  className="w-full flex items-center justify-center space-x-1 rounded-xl bg-brand-green text-white py-2 text-xs font-bold"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print Wholesale Invoice</span>
                </button>
              </div>
            ) : (
              <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 space-y-3.5">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Recent Sales Invoices</h4>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1 text-xs">
                  {invoices.map(inv => (
                    <div 
                      key={inv.id} 
                      onClick={() => setActiveInvoiceReceipt(inv)}
                      className="p-3 bg-white dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-700 flex justify-between items-center cursor-pointer hover:border-brand-orange transition-colors"
                    >
                      <div>
                        <strong className="block font-semibold text-slate-850 dark:text-white">{inv.customerName}</strong>
                        <span className="text-[10px] text-slate-400 font-mono">{inv.invoiceNumber} • {inv.items.map(it => `${it.quantityKg} KG ${it.productId}`).join(', ')}</span>
                      </div>
                      <div className="text-right font-mono font-bold text-brand-green">
                        ₹{inv.totalAmount.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
            {activeSubTab === 'suppliers' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden text-xs sm:text-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] font-mono text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-4">Supplier Farmer Name</th>
                <th className="p-4">Village Location</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4 text-right">Outstanding Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {suppliers.map(s => (
                <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{s.fullName}</td>
                  <td className="p-4">{s.village}</td>
                  <td className="p-4 font-mono">{s.phone}</td>
                  <td className="p-4 text-right font-mono text-red-600">₹{s.outstandingBalance.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}         {activeSubTab === 'customers' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden text-xs sm:text-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] font-mono text-slate-400 uppercase font-semibold">
              <tr>
                <th className="p-4">Customer Firm Name</th>
                <th className="p-4">Address Location</th>
                <th className="p-4">E-mail</th>
                <th className="p-4 font-mono">Phone</th>
                <th className="p-4 text-right">Outstanding Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {customers.map(c => (
                <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{c.fullName}</td>
                  <td className="p-4">{c.address}</td>
                  <td className="p-4 font-mono">{c.email}</td>
                  <td className="p-4 font-mono">{c.phone}</td>
                  <td className="p-4 text-right font-mono text-red-600">₹{c.outstandingBalance.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}     </div>
      )}

    </div>
  );
}
