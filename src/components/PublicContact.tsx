import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle, ExternalLink, HelpCircle } from 'lucide-react';

export default function PublicContact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API request
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', subject: 'General Inquiry', message: '' });
    }, 4000);
  };

  const faqs = [
    { q: 'How does the home-based cashew shelling model work?', a: 'We distribute steamed, hard-shelled cashews in sealed bags to registered village workers. They shell and peel them at home using clean, food-grade protocols, and return raw kernels. They are paid based on clean kernel weights.' },
    { q: 'How can a village worker register with Konkan Cashew?', a: 'Any worker in Kudal, Vengurla, or Sawantwadi talukas can visit our MIDC Kudal head office with an Aadhar Card, Phone number, and Bank Account details for instant registration and onboarding.' },
    { q: 'What quality grades do you supply?', a: 'We grade according to the international CEPCI standards: W180 (King), W240 (Premium), W320 (Regular Standard), Splits (JH), and pieces (LWP).' },
    { q: 'What is the minimum wholesale order weight?', a: 'For raw or processed bulk cashews, our minimum order quantity is 50 KG, which we pack in airtight, CO2-injected tins.' }
  ];

  return (
    <div className="w-full">
      
      {/* Contact Intro */}
      <section className="bg-gradient-to-b from-brand-cream to-white dark:from-slate-950 dark:to-slate-900 py-16 text-center space-y-4">
        <div className="mx-auto max-w-4xl px-4">
          <span className="text-xs uppercase font-mono tracking-wider text-brand-orange font-bold">WE ARE HERE FOR YOU</span>
          <h1 className="font-display text-4xl font-extrabold text-slate-900 dark:text-white mt-1">Get in Touch with Head Office</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Have questions about cashew supply rates, worker registration schedules, or wholesale bulk shipments? Send our executive desk a direct message.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Quick Contacts Info (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="bg-brand-cream dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-6">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-700 pb-3">
                  Sindhudurg Headquarter
                </h3>

                <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex items-start space-x-3.5">
                    <MapPin className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 dark:text-white">Registered Factory:</strong>
                      <span>Plot B-12, MIDC Industrial Area, Kudal, Sindhudurg, Maharashtra, 416520</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Phone className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 dark:text-white">Call Desk:</strong>
                      <a href="tel:+919876543210" className="hover:underline">+91 98765 43210</a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Mail className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 dark:text-white">Email Address:</strong>
                      <a href="mailto:info@konkancashew.com" className="hover:underline">info@konkancashew.com</a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Clock className="h-5 w-5 text-brand-orange shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 dark:text-white">Office Hours:</strong>
                      <span>Monday to Saturday: 09:00 AM – 06:00 PM (IST)</span>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Chat Button */}
                <div className="pt-2 border-t border-slate-200/50 dark:border-slate-700">
                  <a
                    href="https://wa.me/919876543210?text=Hello%20Konkan%20Cashew%20ERP"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center space-x-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-500 transition-all duration-300"
                  >
                    <MessageSquare className="h-4.5 w-4.5" />
                    <span>Quick WhatsApp Desk Chat</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Simulated map graphic */}
              <div className="bg-slate-100 dark:bg-slate-800 h-[240px] rounded-2xl border border-slate-200/60 dark:border-slate-700 relative overflow-hidden flex flex-col justify-between p-6">
                <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
                  {/* Styled Grid Lines for Map aesthetics */}
                  <div className="h-full w-full bg-[radial-gradient(#5c3d2e_1px,transparent_1px)] [background-size:16px_16px]"></div>
                </div>

                <span className="rounded-lg bg-white/85 dark:bg-slate-900/80 px-2 py-1 text-[10px] font-mono tracking-wider font-semibold uppercase text-brand-orange shadow-sm self-start relative z-10">
                  Sindhudurg GPS Coordination
                </span>

                <div className="space-y-1 relative z-10">
                  <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <MapPin className="h-4 w-4 text-brand-orange" />
                    <span>16.0125° N, 73.6872° E</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Direct access via NH-66 Mumbai-Goa Highway (Exit Kudal MIDC).
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Contact form (7 cols) */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-8 space-y-6">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Submit an Inquiry Form
              </h3>

              {submitted ? (
                <div className="p-6 rounded-xl bg-brand-green/10 text-brand-green dark:bg-emerald-500/10 dark:text-emerald-400 border border-brand-green/20 flex flex-col items-center justify-center text-center space-y-3">
                  <CheckCircle className="h-10 w-10 text-brand-orange animate-bounce" />
                  <h4 className="font-display font-bold">Message Submitted Successfully</h4>
                  <p className="text-xs max-w-sm">
                    Thank you. Priya Parab or our regional office executive will review your form and contact you back on your provided details within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-slate-700 dark:text-slate-300 font-semibold">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh Parab"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white outline-none focus:border-brand-green transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-slate-700 dark:text-slate-300 font-semibold">Contact Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white outline-none focus:border-brand-green transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-slate-700 dark:text-slate-300 font-semibold">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. ramesh@gmail.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white outline-none focus:border-brand-green transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-slate-700 dark:text-slate-300 font-semibold">Subject Matter</label>
                    <select
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white outline-none focus:border-brand-green transition-colors"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Wholesale Raw Supply">Wholesale Bulk Nut Supply</option>
                      <option value="Home Worker Application">Home Worker Application</option>
                      <option value="Billing & Payouts Ledger">Billing & Payouts Ledger</option>
                      <option value="Export & Quality Certification">Export & Quality Certification</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-slate-700 dark:text-slate-300 font-semibold">Message Body *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Enter your detailed inquiry here..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white outline-none focus:border-brand-green transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-brown px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-brown/95 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    <Send className="h-4 w-4 text-brand-orange" />
                    <span>Submit Form</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* FAQs section */}
      <section className="py-20 bg-brand-cream/30 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Frequently Answered Questions</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Quick answers to common inquiries from clients and worker teams.</p>
          </div>

          <div className="space-y-6 text-xs sm:text-sm">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                <h4 className="font-display font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                  <HelpCircle className="h-4.5 w-4.5 text-brand-orange shrink-0" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed pl-6">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
