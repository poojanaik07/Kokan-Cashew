import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Smartphone, ShieldCheck, Mail, ArrowRight, Sparkles, KeyRound, Check } from 'lucide-react';
import { UserRole, User } from '../types.js';
import { api, setAuthToken } from '../lib/api.js';

interface LoginProps {
  onLoginSuccess: (user: User, token: string) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [role, setRole] = useState<UserRole>(UserRole.ADMIN);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  // OTP simulation states
  const [useOtp, setUseOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);

  // When changing role, set convenient default values so testing is instant and fun!
  const handleRoleChange = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setError(null);
    setUseOtp(false);
    setOtpSent(false);
    setOtpVerified(false);
    
    if (selectedRole === UserRole.ADMIN) {
      setUsername('admin');
      setPassword('admin123');
    } else if (selectedRole === UserRole.STAFF) {
      setUsername('staff');
      setPassword('staff123');
    } else if (selectedRole === UserRole.WORKER) {
      setUsername('9876543210'); // Sunita Gawade phone
      setPassword('worker123');
    }
  };

  const handleSendOtp = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!username) {
      setError('Please provide a valid username or phone number first.');
      return;
    }
    setLoading(true);
    setError(null);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
      setOtpCode('5832'); // pre-seeded code for test
    }, 1200);
  };

  const handleVerifyOtpAndLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode !== '5832' && otpCode !== '1234') {
      setError('Incorrect OTP. Please enter 5832 (or 1234).');
      return;
    }

    setLoading(true);
    setOtpVerified(true);
    
    setTimeout(async () => {
      try {
        const res = await api.login(username, role);
        setAuthToken(res.token);
        onLoginSuccess(res.user, res.token);
      } catch (err: any) {
        setError(err.message || 'OTP authentication failed.');
        setOtpVerified(false);
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await api.login(username, role);
      setAuthToken(res.token);
      onLoginSuccess(res.user, res.token);
    } catch (err: any) {
      setError(err.message || 'Invalid username or role.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex items-stretch">
      
      {/* Split Screen Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        
        {/* Left Side: Animated Brand Intro (5 Cols on large screen) */}
        <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-brand-brown to-amber-950 p-12 flex-col justify-between text-white relative overflow-hidden">
          {/* Ambient overlays */}
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-64 h-64 rounded-full bg-brand-green/25 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-64 h-64 rounded-full bg-brand-orange/20 blur-3xl"></div>

          <div className="space-y-2 relative z-10">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green text-brand-cream shadow-md">
              <span className="text-xl">🌿</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white pt-4">
              Konkan Cashew ERP
            </h2>
            <p className="text-amber-200/60 font-mono text-xs uppercase tracking-widest">
              Secured Enterprise Hub
            </p>
          </div>

          <div className="space-y-6 my-auto relative z-10 max-w-sm">
            <span className="text-4xl">🌟</span>
            <blockquote className="text-base text-amber-100/90 leading-relaxed font-medium">
              "Our software traces raw cashew bags down to individual village artisan homes, validating processing yields and triggering direct bank transfers instantly."
            </blockquote>
            <p className="text-xs text-brand-orange font-semibold tracking-wider">
              — SINDHUDURG CO-OPERATIVE LEAGUE APPROVED
            </p>
          </div>

          <div className="border-t border-white/10 pt-6 relative z-10 flex justify-between text-xs text-amber-200/50 font-mono">
            <span>PORTAL REQ: SSL SECURE</span>
            <span>v2.6.4</span>
          </div>
        </div>

        {/* Right Side: The Login Form Box (7 Cols) */}
        <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12 bg-brand-cream/20 dark:bg-slate-950">
          
          <div className="w-full max-w-md space-y-8">
            
            {/* Header Text */}
            <div className="space-y-2.5 text-center sm:text-left">
              <div className="inline-flex sm:hidden items-center justify-center h-10 w-10 rounded-xl bg-brand-green text-white mb-2">
                <span>🌿</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Welcome to the ERP Hub
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
                Select your designated role below to log in.
              </p>
            </div>

            {/* Role Select Buttons (exactly 3 options requested) */}
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
              <button
                type="button"
                onClick={() => handleRoleChange(UserRole.ADMIN)}
                className={`py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  role === UserRole.ADMIN
                    ? 'bg-brand-green text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Owner / Admin
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange(UserRole.STAFF)}
                className={`py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  role === UserRole.STAFF
                    ? 'bg-brand-green text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Office Staff
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange(UserRole.WORKER)}
                className={`py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  role === UserRole.WORKER
                    ? 'bg-brand-green text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Village Worker
              </button>
            </div>

            {/* Error alerts */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs text-center">
                {error}
              </div>
            )}

            {/* Demo Testing Credentials Banner - Incredibly helpful! */}
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/15 text-amber-800 dark:text-amber-200 text-xs space-y-1">
              <div className="flex items-center space-x-1.5 font-bold">
                <Sparkles className="h-4.5 w-4.5 text-brand-orange animate-spin" />
                <span>Demo Accounts Configured:</span>
              </div>
              {role === UserRole.ADMIN && <p>Username: <strong className="font-mono bg-white/60 dark:bg-slate-800 px-1 py-0.5 rounded">admin</strong> (No password required)</p>}
              {role === UserRole.STAFF && <p>Username: <strong className="font-mono bg-white/60 dark:bg-slate-800 px-1 py-0.5 rounded">staff</strong> (No password required)</p>}
              {role === UserRole.WORKER && (
                <div className="space-y-0.5">
                  <p>Worker Phone: <strong className="font-mono bg-white/60 dark:bg-slate-800 px-1 py-0.5 rounded">9876543210</strong> (Sunita Gawade)</p>
                  <p>Worker Phone: <strong className="font-mono bg-white/60 dark:bg-slate-800 px-1 py-0.5 rounded">9822114455</strong> (Anandi Naik)</p>
                </div>
              )}
            </div>

            {/* Login Modes: Standard Password or OTP */}
            <div className="space-y-4">
              
              {/* Form Option Selector */}
              <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-200/50 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => { setUseOtp(false); setError(null); }}
                  className={`font-bold transition-all ${!useOtp ? 'text-brand-orange underline' : 'text-slate-400'}`}
                >
                  Password Login
                </button>
                <button
                  type="button"
                  onClick={() => { setUseOtp(true); setError(null); }}
                  className={`font-bold transition-all ${useOtp ? 'text-brand-orange underline' : 'text-slate-400'}`}
                >
                  Simulate OTP Verification
                </button>
              </div>

              {/* A. OTP Mode form */}
              {useOtp ? (
                <div className="space-y-4">
                  {!otpSent ? (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-600 dark:text-slate-300 font-bold block">
                          {role === UserRole.WORKER ? 'Registered Phone Number *' : 'Username / Email *'}
                        </label>
                        <div className="relative flex items-center">
                          <Smartphone className="absolute left-3.5 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            placeholder={role === UserRole.WORKER ? 'e.g. 9876543210' : 'e.g. admin'}
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            className="w-full text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-10 pr-4 py-3 outline-none focus:border-brand-green transition-colors text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={loading}
                        className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-brown hover:bg-brand-brown/95 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-300"
                      >
                        {loading ? 'Sending Request...' : 'Send SMS OTP Code'}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleVerifyOtpAndLogin} className="space-y-4">
                      <div className="rounded-xl bg-brand-green/10 text-brand-green dark:bg-emerald-500/10 dark:text-emerald-400 p-3 text-xs text-center">
                        SMS OTP code sent to registered number. Enter code <strong>5832</strong> or <strong>1234</strong> to bypass.
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-600 dark:text-slate-300 font-bold block">
                          Enter 4-Digit Security OTP *
                        </label>
                        <div className="relative flex items-center">
                          <KeyRound className="absolute left-3.5 h-4 w-4 text-slate-400" />
                          <input
                            type="text"
                            maxLength={4}
                            required
                            placeholder="e.g. 5832"
                            value={otpCode}
                            onChange={e => setOtpCode(e.target.value)}
                            className="w-full tracking-widest text-center font-bold text-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 py-2.5 outline-none focus:border-brand-green transition-colors text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2.5">
                        <button
                          type="button"
                          onClick={() => setOtpSent(false)}
                          className="w-1/3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold py-3 hover:bg-slate-50 text-slate-700 dark:text-slate-300"
                        >
                          Change Phone
                        </button>
                        <button
                          type="submit"
                          disabled={loading || otpVerified}
                          className="w-2/3 flex items-center justify-center space-x-2 rounded-xl bg-brand-green hover:bg-brand-green/95 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition-all duration-300 dark:bg-emerald-600"
                        >
                          {loading ? 'Verifying OTP...' : (otpVerified ? 'Redirecting...' : 'Verify & Log In')}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              ) : (
                /* B. Password Mode form */
                <form onSubmit={handlePasswordLogin} className="space-y-4 text-xs sm:text-sm">
                  
                  {/* Username/Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-600 dark:text-slate-300 font-bold block">
                      {role === UserRole.WORKER ? 'Registered Phone Number *' : 'Username or Email *'}
                    </label>
                    <div className="relative flex items-center">
                      {role === UserRole.WORKER ? (
                        <Smartphone className="absolute left-3.5 h-4 w-4 text-slate-400" />
                      ) : (
                        <Mail className="absolute left-3.5 h-4 w-4 text-slate-400" />
                      )}
                      <input
                        type="text"
                        required
                        placeholder={role === UserRole.WORKER ? 'e.g. 9876543210' : 'e.g. admin'}
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-10 pr-4 py-3 outline-none focus:border-brand-green transition-colors text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs text-slate-600 dark:text-slate-300 font-bold">
                        Password PIN *
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setError('To recover your access, please call head office: +91 98765 43210');
                        }}
                        className="text-[11px] text-brand-orange hover:underline font-semibold"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative flex items-center">
                      <Lock className="absolute left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-10 pr-4 py-3 outline-none focus:border-brand-green transition-colors text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Remember me */}
                  <div className="flex items-center justify-between pb-1 text-xs">
                    <label className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={e => setRememberMe(e.target.checked)}
                        className="rounded border-slate-300 text-brand-green focus:ring-brand-green"
                      />
                      <span>Keep me authenticated</span>
                    </label>
                    <span className="flex items-center text-[10px] text-emerald-600 font-semibold uppercase tracking-wider bg-emerald-500/10 px-1.5 py-0.5 rounded">
                      <ShieldCheck className="h-3.5 w-3.5 mr-1" /> SSL Secure
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 rounded-xl bg-brand-brown hover:bg-brand-brown/95 py-3.5 text-xs sm:text-sm font-bold text-white shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
                    <ArrowRight className="h-4.5 w-4.5 text-brand-orange" />
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
