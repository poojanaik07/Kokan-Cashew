import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, Users, Scale, Package, DollarSign, ArrowUpRight, 
  ArrowDownLeft, AlertCircle, ShoppingBag, Plus, Bell, Search, 
  Menu, X, User, LogOut, Settings, Award, FileSpreadsheet, ChevronRight
} from 'lucide-react';
import { User as UserType, BusinessSummary, Worker, CashewDistribution, CashewCollection, StockItem, StockMovement, Supplier, Customer, SupplierPurchase, CustomerInvoice, Expense, Notification } from '../types.js';
import { api } from '../lib/api.js';

// Import subtabs
import OverviewTab from './admin/OverviewTab.js';
import WorkersTab from './admin/WorkersTab.js';
import DistributionTab from './admin/DistributionTab.js';
import CollectionTab from './admin/CollectionTab.js';
import StockTab from './admin/StockTab.js';
import BusinessTab from './admin/BusinessTab.js';
import ExpensesTab from './admin/ExpensesTab.js';
import ReportsTab from './admin/ReportsTab.js';
import SettingsTab from './admin/SettingsTab.js';

interface AdminDashboardProps {
  currentUser: UserType;
  onLogout: () => void;
}

export default function AdminDashboard({ currentUser, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Consolidated loading states
  const [loading, setLoading] = useState(true);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  
  // Data State
  const [summary, setSummary] = useState<BusinessSummary | null>(null);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [distributions, setDistributions] = useState<CashewDistribution[]>([]);
  const [collections, setCollections] = useState<CashewCollection[]>([]);
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [purchases, setPurchases] = useState<SupplierPurchase[]>([]);
  const [invoices, setInvoices] = useState<CustomerInvoice[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Function to fetch all data from backend
  const loadData = async () => {
    setLoading(true);
    try {
      const [
        sumData, workersData, distsData, colsData, stocksData,
        movesData, supsData, custsData, purData, invsData, expData, notesData
      ] = await Promise.all([
        api.getDashboardSummary(),
        api.getWorkers(),
        api.getDistributions(),
        api.getCollections(),
        api.getStock(),
        api.getStockMovements(),
        api.getSuppliers(),
        api.getCustomers(),
        api.getSupplierPurchases(),
        api.getCustomerInvoices(),
        api.getExpenses(),
        api.getNotifications()
      ]);

      setSummary(sumData);
      setWorkers(workersData);
      setDistributions(distsData);
      setCollections(colsData);
      setStockItems(stocksData);
      setStockMovements(movesData);
      setSuppliers(supsData);
      setCustomers(custsData);
      setPurchases(purData);
      setInvoices(invsData);
      setExpenses(expData);
      setNotifications(notesData);
    } catch (err) {
      console.error("Error loading dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Quick Action triggers from Overview
  const handleQuickAction = (action: string) => {
    if (action === 'distribute') {
      setActiveTab('distribution');
    } else if (action === 'collect') {
      setActiveTab('collection');
    } else if (action === 'add-worker') {
      setActiveTab('workers');
    } else if (action === 'add-invoice') {
      setActiveTab('business');
    }
  };

  // Onboard Worker API
  const handleAddWorker = async (formData: any) => {
    try {
      const res = await api.addWorker(formData);
      await loadData();
      return res;
    } catch (err) {
      alert("Error adding worker");
    }
  };

  // Edit Worker API
  const handleUpdateWorker = async (id: string, formData: any) => {
    try {
      const res = await api.updateWorker(id, formData);
      await loadData();
      return res;
    } catch (err) {
      alert("Error updating worker");
    }
  };

  // Remove Worker API
  const handleDeleteWorker = async (id: string) => {
    try {
      const res = await api.deleteWorker(id);
      await loadData();
      return res;
    } catch (err) {
      alert("Error removing worker");
    }
  };

  // Add Distribution API
  const handleAddDistribution = async (payload: any) => {
    const res = await api.addDistribution(payload);
    await loadData();
    return res;
  };

  // Add Collection API
  const handleAddCollection = async (payload: any) => {
    const res = await api.addCollection(payload);
    await loadData();
    return res;
  };

  // Add Purchase API
  const handleAddPurchase = async (payload: any) => {
    const res = await api.addSupplierPurchase(payload);
    await loadData();
    return res;
  };

  // Add Invoice API
  const handleAddInvoice = async (payload: any) => {
    const res = await api.addCustomerInvoice(payload);
    await loadData();
    return res;
  };

  // Add Expense API
  const handleAddExpense = async (payload: any) => {
    const res = await api.addExpense(payload);
    await loadData();
    return res;
  };

  // Global Search function
  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSearchQuery) return;
    
    const query = globalSearchQuery.toLowerCase();
    
    // Check if worker matches
    const matchedWorker = workers.find(w => w.fullName.toLowerCase().includes(query) || w.phone.includes(query));
    if (matchedWorker) {
      setActiveTab('workers');
      setGlobalSearchQuery('');
      alert(`Navigating to Workers Tab! Found matched worker: ${matchedWorker.fullName}`);
      return;
    }

    // Check if invoice matches
    const matchedInvoice = invoices.find(inv => inv.invoiceNumber.toLowerCase().includes(query) || inv.customerName.toLowerCase().includes(query));
    if (matchedInvoice) {
      setActiveTab('business');
      setGlobalSearchQuery('');
      alert(`Navigating to B2B Invoices Tab! Found matched invoice: ${matchedInvoice.invoiceNumber} for ${matchedInvoice.customerName}`);
      return;
    }

    // Default warn
    alert(`Global search results for "${globalSearchQuery}": No direct matches found. Try searching full names (e.g. Sunita) or Invoice IDs (e.g. INV-).`);
  };

  // Sidebar Menu Array
  const menuItems = [
    { id: 'overview', label: 'Dashboard overview', icon: TrendingUp },
    { id: 'workers', label: 'Village Artisans', icon: Users },
    { id: 'distribution', label: 'Bag Distribution', icon: ArrowUpRight },
    { id: 'collection', label: 'Collection Depot', icon: ArrowDownLeft },
    { id: 'stock', label: 'Inventory Stocks', icon: Package },
    { id: 'business', label: 'B2B Commercials', icon: DollarSign },
    { id: 'expenses', label: 'Overhead Costs', icon: ShoppingBag },
    { id: 'reports', label: 'Balance Sheets', icon: FileSpreadsheet },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  if (loading || !summary) {
    return (
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center bg-brand-cream/10 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-11 w-11 border-b-2 border-brand-green"></div>
        <p className="mt-4 text-xs font-mono text-slate-500">Decrypting ERP ledger caches...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex text-slate-800 dark:text-slate-100 relative bg-[#FDFBF7] dark:bg-slate-950">
      
      {/* 1. SIDEBAR (Hidden on mobile by default) */}
      <aside className={`fixed inset-y-16 left-0 z-40 w-64 bg-[#1B3022] dark:bg-slate-900 border-r border-[#E6E2D6] dark:border-slate-800 p-4 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Brand header */}
        <div className="p-2 flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-[#E67E22] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-[#1B3022]/40">K</div>
          <div className="flex flex-col">
            <span className="text-white font-bold leading-none tracking-tight">Konkan Cashew</span>
            <span className="text-[#7A8C7E] text-[10px] uppercase font-bold tracking-wider">Enterprise ERP</span>
          </div>
        </div>

        {/* User context banner */}
        <div className="p-3.5 rounded-2xl bg-[#233A2A] dark:bg-slate-850 border border-[#2D5A27]/40 dark:border-slate-800 flex items-center space-x-2.5 mb-6 text-white">
          <div className="h-9 w-9 rounded-full bg-[#E67E22]/10 text-[#E67E22] flex items-center justify-center font-bold text-sm shrink-0">
            🌿
          </div>
          <div className="space-y-0.5">
            <strong className="block text-xs font-bold text-white leading-none">{currentUser.fullName}</strong>
            <span className="text-[10px] uppercase font-mono font-bold text-[#E67E22] leading-none">{currentUser.role}</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5 text-xs flex-grow">
          {menuItems.map((item) => {
            const IconComp = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl font-bold transition-all duration-200 ${
                  active 
                    ? 'bg-[#2D5A27] text-white shadow-sm' 
                    : 'text-[#7A8C7E] hover:bg-[#233A2A] hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <IconComp className="h-4.5 w-4.5" />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className={`h-3.5 w-3.5 transition-transform ${active ? 'rotate-90 text-white' : 'text-[#7A8C7E]'}`} />
              </button>
            );
          })}
        </nav>

        {/* Warehouse capacity stats as in theme HTML */}
        <div className="p-4 bg-[#233A2A] rounded-2xl mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-bold text-[#7A8C7E]">Warehouse Cap</span>
            <span className="text-[10px] text-white">82%</span>
          </div>
          <div className="w-full h-1.5 bg-[#1B3022] rounded-full overflow-hidden">
            <div className="w-[82%] h-full bg-[#E67E22]"></div>
          </div>
        </div>

        {/* Footer log out inside sidebar */}
        <div className="pt-4 border-t border-[#233A2A]">
          <button 
            onClick={onLogout}
            className="w-full flex items-center space-x-3 p-3 rounded-xl font-bold text-red-400 hover:bg-red-950/20 text-xs transition-colors"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Secure Log Out</span>
          </button>
        </div>

      </aside>

      {/* 2. MAIN LAYOUT CONTAINER (With responsive margin for sidebar) */}
      <div className="flex-1 lg:pl-64 flex flex-col w-full min-w-0">
        
        {/* Top Header Section (Search & Notifications) */}
        <header className="h-16 border-b border-slate-150 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between sticky top-16 z-30">
          
          <div className="flex items-center space-x-3 flex-1 max-w-md">
            {/* Sidebar toggle button (Mobile only) */}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-white"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Global Search Bar */}
            <form onSubmit={handleGlobalSearch} className="flex-1 relative flex items-center">
              <Search className="absolute left-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Global instant search (names, invoices)..."
                value={globalSearchQuery}
                onChange={e => setGlobalSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-9 pr-3 py-2 text-xs outline-none focus:border-brand-green"
              />
            </form>
          </div>

          {/* Quick status displays */}
          <div className="flex items-center space-x-4">
            
            {/* Notification bell widget */}
            <div className="relative">
              <button 
                onClick={() => setActiveTab('overview')} 
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-white relative"
                title="System Alert Monitor"
              >
                <Bell className="h-4 w-4" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-brand-orange text-[8px] font-bold text-white rounded-full flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </button>
            </div>

            <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>LIVE CLOUD SECURE</span>
            </div>

          </div>

        </header>

        {/* 3. DYNAMIC TAB CONTENT VIEWPORT */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1 w-full max-w-7xl mx-auto overflow-hidden">
          
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {activeTab === 'overview' && (
              <OverviewTab 
                summary={summary} 
                distributions={distributions} 
                collections={collections}
                notifications={notifications}
                workers={workers}
                onQuickAction={handleQuickAction}
              />
            )}

            {activeTab === 'workers' && (
              <WorkersTab 
                workers={workers}
                onAddWorker={handleAddWorker}
                onUpdateWorker={handleUpdateWorker}
                onDeleteWorker={handleDeleteWorker}
              />
            )}

            {activeTab === 'distribution' && (
              <DistributionTab 
                workers={workers}
                distributions={distributions}
                onAddDistribution={handleAddDistribution}
              />
            )}

            {activeTab === 'collection' && (
              <CollectionTab 
                workers={workers}
                distributions={distributions}
                collections={collections}
                onAddCollection={handleAddCollection}
              />
            )}

            {activeTab === 'stock' && (
              <StockTab 
                stockItems={stockItems}
                stockMovements={stockMovements}
                onRefresh={loadData}
              />
            )}

            {activeTab === 'business' && (
              <BusinessTab 
                suppliers={suppliers}
                customers={customers}
                purchases={purchases}
                invoices={invoices}
                onAddPurchase={handleAddPurchase}
                onAddInvoice={handleAddInvoice}
              />
            )}

            {activeTab === 'expenses' && (
              <ExpensesTab 
                expenses={expenses}
                onAddExpense={handleAddExpense}
              />
            )}

            {activeTab === 'reports' && (
              <ReportsTab 
                summary={summary}
                purchases={purchases}
                invoices={invoices}
                expenses={expenses}
                collections={collections}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsTab 
                currentUser={currentUser}
                onLogout={onLogout}
              />
            )}

          </motion.div>

        </main>

      </div>

    </div>
  );
}
