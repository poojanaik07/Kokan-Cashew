import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, Users, Scale, Package, DollarSign, ArrowUpRight, 
  ArrowDownLeft, Bell, Search, Menu, X, LogOut, Settings, ChevronRight
} from 'lucide-react';
import { User as UserType, BusinessSummary, Worker, CashewDistribution, CashewCollection, StockItem, StockMovement, Notification } from '../types.js';
import { api } from '../lib/api.js';

// Import subtabs (reusing our beautiful modular subtabs for extreme quality!)
import OverviewTab from './admin/OverviewTab.js';
import WorkersTab from './admin/WorkersTab.js';
import DistributionTab from './admin/DistributionTab.js';
import CollectionTab from './admin/CollectionTab.js';
import StockTab from './admin/StockTab.js';

interface StaffDashboardProps {
  currentUser: UserType;
  onLogout: () => void;
}

export default function StaffDashboard({ currentUser, onLogout }: StaffDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Data States
  const [summary, setSummary] = useState<BusinessSummary | null>(null);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [distributions, setDistributions] = useState<CashewDistribution[]>([]);
  const [collections, setCollections] = useState<CashewCollection[]>([]);
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [
        sumData, workersData, distsData, colsData, stocksData, movesData, notesData
      ] = await Promise.all([
        api.getDashboardSummary(),
        api.getWorkers(),
        api.getDistributions(),
        api.getCollections(),
        api.getStock(),
        api.getStockMovements(),
        api.getNotifications()
      ]);

      setSummary(sumData);
      setWorkers(workersData);
      setDistributions(distsData);
      setCollections(colsData);
      setStockItems(stocksData);
      setStockMovements(movesData);
      setNotifications(notesData);
    } catch (err) {
      console.error("Staff dashboard failed loading data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleQuickAction = (action: string) => {
    if (action === 'distribute') setActiveTab('distribution');
    if (action === 'collect') setActiveTab('collection');
    if (action === 'add-worker') setActiveTab('workers');
  };

  // Re-use API handlers
  const handleAddWorker = async (formData: any) => {
    await api.addWorker(formData);
    await loadData();
  };

  const handleUpdateWorker = async (id: string, formData: any) => {
    await api.updateWorker(id, formData);
    await loadData();
  };

  const handleDeleteWorker = async (id: string) => {
    await api.deleteWorker(id);
    await loadData();
  };

  const handleAddDistribution = async (payload: any) => {
    const res = await api.addDistribution(payload);
    await loadData();
    return res;
  };

  const handleAddCollection = async (payload: any) => {
    const res = await api.addCollection(payload);
    await loadData();
    return res;
  };

  // Menu items for staff role (limited view, security approved)
  const menuItems = [
    { id: 'overview', label: 'Office Overview', icon: TrendingUp },
    { id: 'workers', label: 'Worker Roster', icon: Users },
    { id: 'distribution', label: 'Assign Cashew', icon: ArrowUpRight },
    { id: 'collection', label: 'Receive Kernels', icon: ArrowDownLeft },
    { id: 'stock', label: 'Current Inventory', icon: Package },
  ];

  if (loading || !summary) {
    return (
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center bg-brand-cream/10 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-11 w-11 border-b-2 border-brand-green"></div>
        <p className="mt-4 text-xs font-mono text-slate-500">Decrypting Staff credentials...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex text-slate-800 dark:text-slate-100 relative bg-[#FDFBF7] dark:bg-slate-950">
      
      {/* SIDEBAR */}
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

        {/* User Context */}
        <div className="p-3.5 rounded-2xl bg-[#233A2A] dark:bg-slate-850 border border-[#2D5A27]/40 dark:border-slate-800 flex items-center space-x-2.5 mb-6 text-white">
          <div className="h-9 w-9 rounded-full bg-[#E67E22]/10 text-[#E67E22] flex items-center justify-center font-bold text-sm shrink-0">
            💼
          </div>
          <div className="space-y-0.5">
            <strong className="block text-xs font-bold text-white leading-none">{currentUser.fullName}</strong>
            <span className="text-[10px] uppercase font-mono font-bold text-[#E67E22] leading-none">{currentUser.role}</span>
          </div>
        </div>

        {/* Menu Navigation */}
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

        {/* Footer log out */}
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

      {/* MAIN VIEWPORT */}
      <div className="flex-1 lg:pl-64 flex flex-col w-full min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-slate-150 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md px-6 flex items-center justify-between sticky top-16 z-30">
          <div className="flex items-center space-x-3 flex-1 max-w-md">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-white"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <span className="font-display font-extrabold text-sm text-slate-950 dark:text-white hidden sm:inline">
              Office Staff Dashboard
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-xs font-mono text-slate-400 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse inline-block mr-1"></span>
              <span>STAFF ACCESS</span>
            </div>
          </div>
        </header>

        {/* Tab switcher view */}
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
          </motion.div>
        </main>

      </div>

    </div>
  );
}
