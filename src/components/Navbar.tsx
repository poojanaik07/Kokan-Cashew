import React from 'react';
import { Leaf, LogIn, LayoutDashboard, Sun, Moon, Phone } from 'lucide-react';
import { User } from '../types.js';

interface NavbarProps {
  activeTab: 'home' | 'about' | 'contact' | 'login' | 'dashboard';
  setActiveTab: (tab: 'home' | 'about' | 'contact' | 'login' | 'dashboard') => void;
  user: User | null;
  onLogout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({ activeTab, setActiveTab, user, onLogout, theme, toggleTheme }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 shadow-sm transition-all duration-300 dark:bg-slate-900/80 dark:border-slate-800">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex cursor-pointer items-center space-x-2.5 group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green text-brand-cream shadow-md shadow-brand-green/20 group-hover:scale-105 transition-transform duration-300 dark:bg-emerald-600">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-brand-brown dark:text-amber-100">
              Konkan Cashew
            </span>
            <span className="ml-1 rounded bg-brand-orange/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-orange dark:bg-orange-500/20 dark:text-orange-400">
              ERP
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8 font-medium text-sm">
          <button
            onClick={() => setActiveTab('home')}
            className={`transition-colors duration-200 hover:text-brand-green dark:hover:text-emerald-400 ${
              activeTab === 'home' 
                ? 'text-brand-green font-semibold dark:text-emerald-400' 
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`transition-colors duration-200 hover:text-brand-green dark:hover:text-emerald-400 ${
              activeTab === 'about' 
                ? 'text-brand-green font-semibold dark:text-emerald-400' 
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Our Story & Process
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`transition-colors duration-200 hover:text-brand-green dark:hover:text-emerald-400 ${
              activeTab === 'contact' 
                ? 'text-brand-green font-semibold dark:text-emerald-400' 
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Quick Contacts & Actions */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors duration-200 dark:text-slate-400 dark:hover:bg-slate-800"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5 text-brand-brown" />
            ) : (
              <Sun className="h-5 w-5 text-amber-300" />
            )}
          </button>

          {/* Call Us Quick Access */}
          <a
            href="tel:+919876543210"
            className="hidden lg:flex items-center space-x-1.5 text-xs text-brand-brown dark:text-amber-100 hover:underline"
          >
            <Phone className="h-4 w-4 text-brand-orange" />
            <span>+91 98765 43210</span>
          </a>

          {/* Logged in state or login button */}
          {user ? (
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setActiveTab('dashboard')}
                className="flex items-center space-x-1.5 rounded-xl bg-brand-green px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-green/10 hover:bg-brand-green/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </button>
              <button
                onClick={onLogout}
                className="hidden sm:inline-block rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
              >
                Log Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => setActiveTab('login')}
              className="flex items-center space-x-1.5 rounded-xl bg-brand-brown px-4.5 py-2 text-sm font-semibold text-brand-cream shadow-md hover:bg-brand-brown/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border dark:border-slate-700"
            >
              <LogIn className="h-4 w-4 text-brand-orange" />
              <span>Portal Login</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
