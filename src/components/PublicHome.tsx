import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Truck, Users, HardHat, TrendingUp, Sparkles, Sprout, Award, HelpCircle } from 'lucide-react';

interface PublicHomeProps {
  setActiveTab: (tab: 'home' | 'about' | 'contact' | 'login' | 'dashboard') => void;
}

export default function PublicHome({ setActiveTab }: PublicHomeProps) {
  // Stats counters state to simulate interactive reveal
  const [stats, setStats] = useState({
    farmers: 1200,
    villages: 45,
    workers: 350,
    production: 1500
  });

  return (
    <div className="w-full">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-cream via-brand-cream to-orange-50/40 py-20 lg:py-32 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        {/* Floating Cashew Decorative Elements */}
        <div className="absolute top-1/4 left-10 h-16 w-16 opacity-10 animate-bounce delay-100 select-none pointer-events-none">
          🍋
        </div>
        <div className="absolute bottom-1/3 right-12 h-20 w-20 opacity-15 animate-pulse delay-500 select-none pointer-events-none">
          🍃
        </div>
        <div className="absolute top-1/2 right-1/4 h-12 w-12 opacity-10 animate-bounce select-none pointer-events-none">
          🥜
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Heading */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center space-x-2 rounded-full bg-brand-green/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-green dark:bg-emerald-500/10 dark:text-emerald-400">
                <Sparkles className="h-4 w-4 text-brand-orange animate-spin" />
                <span>Premium Quality Sindhudurg Cashews</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Empowering Villages,<br/>
                <span className="text-brand-green dark:text-emerald-400">Perfecting Cashews.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Welcome to Konkan Cashew ERP — Sindhudurg's premiere enterprise platform. We harmonize raw cashew collections from organic coastal farms with home-based women workers across dozens of nearby Konkan villages, bringing premium-grade, hand-cleaned cashews to the global market.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => setActiveTab('login')}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 rounded-xl bg-brand-green px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-green/20 hover:bg-brand-green/95 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <span>Access ERP Portal</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setActiveTab('about')}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 rounded-xl border-2 border-brand-brown/10 bg-white/40 px-8 py-4 text-base font-bold text-slate-700 hover:bg-white hover:text-brand-green transition-all duration-300 dark:bg-slate-800/40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span>Explore Our Process</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Dynamic Framed Graphics */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative flex justify-center items-center"
            >
              {/* Stacked layered visual cards */}
              <div className="relative w-full max-w-md h-[380px] sm:h-[420px]">
                {/* Main Graphic Card */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-brown to-amber-950 p-8 shadow-2xl flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-brand-green/25 blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-brand-orange/20 blur-2xl"></div>

                  <div className="relative z-10 flex justify-between items-start">
                    <span className="rounded-xl bg-white/10 px-3.5 py-1.5 text-xs font-mono font-semibold text-brand-orange backdrop-blur-sm uppercase tracking-widest">
                      Enterprise Suite
                    </span>
                    <span className="text-3xl">🌿</span>
                  </div>

                  <div className="relative z-10 my-auto text-center space-y-4">
                    <p className="font-display text-2xl font-bold text-white tracking-wide leading-snug">
                      Sindhudurg’s Traditional Hand-Shelling Meets High Tech Control
                    </p>
                    <div className="inline-flex space-x-1 justify-center text-amber-300 text-lg">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-between items-center pt-6 border-t border-white/15 text-xs text-amber-100/70">
                    <span>MALVAN • KUDAL • SAWANTWADI</span>
                    <span className="font-mono">ESTD 1998</span>
                  </div>
                </div>

                {/* Floating Overlay Stat Card */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute bottom-6 -right-4 bg-white/95 dark:bg-slate-900/95 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center space-x-3 backdrop-blur"
                >
                  <div className="rounded-xl bg-brand-green/10 p-2.5 text-brand-green dark:bg-emerald-500/10 dark:text-emerald-400">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Clean Yield Rate</p>
                    <p className="text-lg font-extrabold text-slate-800 dark:text-white">99.4% Premium</p>
                  </div>
                </motion.div>

                {/* Floating Overlay Village Card */}
                <motion.div 
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
                  className="absolute -top-4 -left-4 bg-white/95 dark:bg-slate-900/95 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center space-x-3 backdrop-blur"
                >
                  <div className="rounded-xl bg-brand-orange/15 p-2.5 text-brand-orange">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Active Artisans</p>
                    <p className="text-lg font-extrabold text-slate-800 dark:text-white">350+ Women</p>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Business Introduction Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              De-centralized Processing, Centralized Management
            </h2>
            <div className="h-1 w-20 bg-brand-orange mx-auto rounded-full"></div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              In the rolling valleys of Sawantwadi and Vengurla, premium cashew apple orchards bear excellent fruit. However, processing cashews is a highly skilled craft. By distributing premium raw nuts to hundreds of skilled women workers to work comfortably in their own homes, we support rural village livelihoods while securing perfect hand-shelled kernel yields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-brand-cream dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all duration-300 group">
              <div className="h-12 w-12 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 dark:bg-emerald-500/10 dark:text-emerald-400">
                <Sprout className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">100% Sindhudurg Sourced</h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                Our cashews are procured directly from smallholder farmers across Vengurla, Kudal, and Sawantwadi talukas, ensuring raw nuts of pristine coastal origin.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-brand-cream dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all duration-300 group">
              <div className="h-12 w-12 rounded-xl bg-brand-orange/15 text-brand-orange flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">Home Worker Micro-Credits</h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                By enabling home-based processing (peeling and cleaning), we provide dignified financial independence to women who can balance earning with household responsibilities.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-brand-cream dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all duration-300 group">
              <div className="h-12 w-12 rounded-xl bg-brand-brown/15 text-brand-brown flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 dark:bg-amber-100/10 dark:text-amber-100">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">Premium Export Quality</h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                Every cashew kernel returned is inspected for moisture, sorted to standard international grades (W180, W240, W320), packed with food-grade carbon dioxide, and vacuum sealed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Services / ERP Solution Features */}
      <section className="py-20 bg-brand-cream/40 dark:bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-wider font-bold text-brand-orange">Enterprise Features</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              SaaS Solutions for Cashew Business Operations
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              Our bespoke software digitizes every physical parameter of raw cashew handling, sorting, peeling, payroll, and warehouse distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
              <span className="text-2xl">⚖️</span>
              <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">Traceable Distribution</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Deduct raw inventory automatically when bags are distributed to home workers. Generate printed QR receipt tracking codes.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
              <span className="text-2xl">⚙️</span>
              <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">Granular Kernels Collection</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Log the weight of clean kernels returned, waste shell weights, and moisture percentages to calculate yield quality ratings.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
              <span className="text-2xl">💰</span>
              <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">Automated Payroll Ledger</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Calculate payouts dynamically based on returned weight and specific worker rates. Track cash, UPI, or bank ledgers instantly.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
              <span className="text-2xl">📈</span>
              <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">Interactive Analytics</h4>
              <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                Unlock robust cash flows, stock status, purchase patterns, supplier bills, customer invoices, and worker productivity reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How Our Process Works */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              The Decentered Processing Cycle
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
              Our streamlined end-to-end processing pipeline, from orchards to global shipments.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-orange/20 -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-12">
              
              {/* Step 1 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 md:pr-12 text-center md:text-right space-y-2">
                  <span className="text-xs font-mono font-bold text-brand-orange">STEP 1</span>
                  <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">Raw Material Purchase</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md md:ml-auto">
                    We buy fresh raw cashew nuts from certified local growers in Sindhudurg during harvest seasons or import via cargo containers, logged securely in our stock database.
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-white font-bold text-sm shadow relative z-10 my-4 md:my-0 dark:bg-emerald-600">
                  1
                </div>
                <div className="w-full md:w-1/2 md:pl-12 hidden md:block"></div>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 md:pr-12 hidden md:block"></div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-white font-bold text-sm shadow relative z-10 my-4 md:my-0 dark:bg-emerald-600">
                  2
                </div>
                <div className="w-full md:w-1/2 md:pl-12 text-center md:text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-brand-orange">STEP 2</span>
                  <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">Decentralized Home Distribution</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md">
                    Home workers from adjacent villages sign out bags (5 kg to 50 kg) of steamed raw nuts. The system locks down weight, assigned date, expected returns, and worker-specific rates.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 md:pr-12 text-center md:text-right space-y-2">
                  <span className="text-xs font-mono font-bold text-brand-orange">STEP 3</span>
                  <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">Hand Cleaning & Return</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md md:ml-auto">
                    Workers peel, deshell, and clean cashew kernels carefully at home. The cleaned kernels are weighed upon return. Waste shells are retained by our team as sub-products.
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-white font-bold text-sm shadow relative z-10 my-4 md:my-0 dark:bg-emerald-600">
                  3
                </div>
                <div className="w-full md:w-1/2 md:pl-12 hidden md:block"></div>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 md:pr-12 hidden md:block"></div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-white font-bold text-sm shadow relative z-10 my-4 md:my-0 dark:bg-emerald-600">
                  4
                </div>
                <div className="w-full md:w-1/2 md:pl-12 text-center md:text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-brand-orange">STEP 4</span>
                  <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">Quality Grade & Instant Pay</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md">
                    Kernels are graded (e.g. W180 Premium down to splits), and the ledger automatically updates. Cash, UPI or direct bank transfers are credited instantly to the worker's bank details.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 5. Statistics Section */}
      <section className="py-16 bg-brand-brown text-white dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-2">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-brand-orange">
                {stats.farmers}+
              </p>
              <p className="text-xs uppercase tracking-wider font-mono text-amber-200/60">Local Farmers Sourced</p>
            </div>

            <div className="space-y-2">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-brand-orange">
                {stats.villages}+
              </p>
              <p className="text-xs uppercase tracking-wider font-mono text-amber-200/60">Villages Empowered</p>
            </div>

            <div className="space-y-2">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-brand-orange">
                {stats.workers}+
              </p>
              <p className="text-xs uppercase tracking-wider font-mono text-amber-200/60">Home Women Artisans</p>
            </div>

            <div className="space-y-2">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-brand-orange">
                {stats.production}T+
              </p>
              <p className="text-xs uppercase tracking-wider font-mono text-amber-200/60">Annual Cashews Processed</p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Why Choose Us Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual Block */}
            <div className="space-y-4">
              <div className="aspect-video w-full rounded-2xl bg-gradient-to-tr from-emerald-800 to-emerald-950 p-8 shadow-lg flex flex-col justify-between text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-brand-orange/30 blur-xl"></div>
                <p className="font-display text-3xl font-extrabold">Sindhudurg Pride</p>
                <p className="text-sm text-emerald-100/80 leading-relaxed">
                  Our raw cashews are certified GI (Geographical Indication) of Vengurla. The unique coastal climate and saline soil profiles of Sindhudurg give our kernels their characteristic rich, sweet, and nutty profile, far superior to bulk imports.
                </p>
                <div className="flex items-center space-x-2 text-xs font-mono text-brand-orange font-bold">
                  <span>✓ 100% ORGANIC LAND USE</span>
                  <span>✓ ZERO CHEMICAL PEELERS</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-brand-cream dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-center">
                  <span className="block font-display text-xl font-bold text-slate-800 dark:text-white">ISO 22000</span>
                  <span className="text-[10px] text-slate-500 uppercase font-mono">Food Safety Standard</span>
                </div>
                <div className="p-4 rounded-xl bg-brand-cream dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-center">
                  <span className="block font-display text-xl font-bold text-slate-800 dark:text-white">FSSAI Certified</span>
                  <span className="text-[10px] text-slate-500 uppercase font-mono">Govt India Licenced</span>
                </div>
              </div>
            </div>

            {/* Why text */}
            <div className="space-y-6">
              <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                Securing Quality, Honoring Traditional Skill
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Industrial machine-shelling often breaks up to 35% of cashew kernels, degrading their grade and value. By retaining skilled home-based manual peeling, we maintain a pristine whole-kernel rate of over 92%—maximizing business profits while funneling cash directly into local village houses.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="rounded-full bg-brand-green/10 p-1 text-brand-green mt-0.5 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                    <strong>Granular trace reports</strong>: See who processed each bag and its moisture grading instantly.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="rounded-full bg-brand-green/10 p-1 text-brand-green mt-0.5 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                    <strong>Empowerment-driven operations</strong>: Supporting village self-help groups (Bachat Gats) with fair rates.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="rounded-full bg-brand-green/10 p-1 text-brand-green mt-0.5 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                    <strong>Absolute business tracking</strong>: Complete ledger histories for raw stocks, finished goods, expenses, and invoices.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Gallery Section */}
      <section className="py-20 bg-brand-cream/30 dark:bg-slate-950/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Our Sindhudurg Facilities</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs">A glimpse of our organic collection depots, peeling centres, and packing lines.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative group shadow-sm border border-white/40">
              <img 
                src="https://images.unsplash.com/photo-1598511757337-fe2cad9358bf?auto=format&fit=crop&q=80&w=400" 
                alt="Raw cashews" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white text-xs font-semibold">
                Raw Cashew Sorting Depots
              </div>
            </div>
            <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative group shadow-sm border border-white/40">
              <img 
                src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400" 
                alt="Decentered Cleaning" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white text-xs font-semibold">
                Skilled Village Peeling
              </div>
            </div>
            <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative group shadow-sm border border-white/40">
              <img 
                src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=400" 
                alt="Quality Inspection" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white text-xs font-semibold">
                Moisture & Moisture Grading
              </div>
            </div>
            <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative group shadow-sm border border-white/40">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400" 
                alt="Finished Pack" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 text-white text-xs font-semibold">
                CO2 Sealed Protective Packs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">What Our Partners Say</h2>
            <div className="h-1 w-12 bg-brand-orange mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-brand-cream/50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 relative">
              <span className="text-4xl text-brand-orange opacity-30 absolute top-4 left-4 font-serif">“</span>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base relative z-10 leading-relaxed mb-6 pl-4">
                Working with Konkan Cashew ERP has changed my life. I can take 20 KG raw nuts home, peel them while taking care of my children, and return them. The staff pays me within 10 minutes of weighing the clean kernels via UPI. Everything is recorded on my worker dashboard.
              </p>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-brand-green/25 text-brand-green flex items-center justify-center font-bold text-xs dark:bg-emerald-500/10 dark:text-emerald-400">
                  SG
                </div>
                <div>
                  <h5 className="font-display font-bold text-slate-900 dark:text-white text-sm">Sunita Gawade</h5>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider font-mono">Home Artisan, Pinguli Village</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-brand-cream/50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 relative">
              <span className="text-4xl text-brand-orange opacity-30 absolute top-4 left-4 font-serif">“</span>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base relative z-10 leading-relaxed mb-6 pl-4">
                We supply premium roasted cashews across five-star resorts in Goa. The high whole-kernel percentage and absolute consistent moisture level of W180 kernels supplied by Abhay Sawant's company is spectacular. The ERP software invoices look completely professional and transparent.
              </p>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-brand-brown/25 text-brand-brown flex items-center justify-center font-bold text-xs dark:text-amber-100/20 dark:text-amber-100">
                  GP
                </div>
                <div>
                  <h5 className="font-display font-bold text-slate-900 dark:text-white text-sm">Goa Premium Foods Co.</h5>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider font-mono">Wholesale Client, Panaji</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Call To Action (CTA) */}
      <section className="py-20 bg-gradient-to-br from-brand-green to-emerald-950 text-white relative overflow-hidden dark:from-slate-900 dark:to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent)]"></div>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Digitize Your Cashew Processing Operations Today
          </h2>
          <p className="text-emerald-100/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Are you a Sindhudurg worker, supplier, or trader looking to integrate with Konkan Cashew ERP? Access your portals, check assignment logs, and experience flawless premium supply trace.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setActiveTab('login')}
              className="w-full sm:w-auto rounded-xl bg-brand-orange px-8 py-4 text-base font-bold text-white hover:bg-brand-orange/90 transition-all duration-300 shadow-lg shadow-brand-orange/20"
            >
              Log in to Portal
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className="w-full sm:w-auto rounded-xl border border-white/30 bg-white/10 px-8 py-4 text-base font-bold text-white hover:bg-white/20 transition-all duration-300"
            >
              Contact Head Office
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
