/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, CheckCircle2, ShieldCheck, Sparkles, X, Share2, Award, Gift, Laptop, GraduationCap, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SPONSORSHIP_TIERS } from '../data/mockData';

export default function SponsorshipCalculator() {
  const [customAmount, setCustomAmount] = useState<number>(1500);
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'one-time'>('monthly');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showInvoice, setShowInvoice] = useState<boolean>(false);
  const [sponsorName, setSponsorName] = useState<string>('');
  const [sponsorEmail, setSponsorEmail] = useState<string>('');
  const [receiptNumber, setReceiptNumber] = useState<string>('');
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  // Find matching tier based on customAmount
  const currentTier = [...SPONSORSHIP_TIERS]
    .reverse()
    .find(t => customAmount >= t.amount) || SPONSORSHIP_TIERS[0];

  const handleSponsorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sponsorName || !sponsorEmail) return;

    setIsProcessing(true);
    // Simulate payment processor
    setTimeout(() => {
      setReceiptNumber('SCF-' + Math.floor(100000 + Math.random() * 900000));
      setIsProcessing(false);
      setShowInvoice(true);
    }, 1800);
  };

  const resetCalculator = () => {
    setShowInvoice(false);
    setSponsorName('');
    setSponsorEmail('');
    setShareCopied(false);
  };

  // Fun helper to show exactly what this supporting amount supplies
  const calculateEquivalentImpact = (amount: number) => {
    const packsForOnemonth = Math.floor(amount / 100);

    if (amount < 200) {
      return "Sponsors 1 girl with sanitary pad kits for over a month!";
    }
    
    return `At ₹${amount.toLocaleString()}, you keep approximately ${packsForOnemonth} girls free from period school dropouts for a full month!`;
  };

  return (
    <section id="sponsor" className="py-24 px-6 bg-[#FCFAF7] dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden z-10">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-purple-200/30 dark:bg-purple-950/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-indigo-200/30 dark:bg-indigo-950/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#630ED4]/10 text-[#630ED4] dark:bg-purple-950/60 dark:text-purple-400 mb-4 border border-[#630ED4]/15">
            <Heart className="h-3 w-3 fill-current text-purple-600" />
            <span>Interactive Impact Calculator</span>
          </div>
          <h2 className="text-3xl font-sans font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white sm:text-4xl">
            Sponsorship &amp; Support Impact
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 font-medium">
            Slide the controller to set your dynamic contribution. See the breakdown itemizing how every rupee converts directly into sanitary pad kits, workshops, and educational dignity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Slider and Input Controls (Left Column) */}
          <div className="lg:col-span-7 glass rounded-[32px] p-8 border border-[#1A1A1A]/5 shadow-sm">
            <h3 className="text-xl font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white flex items-center gap-2 mb-6">
              <Gift className="h-5 w-5 text-[#630ED4]" />
              Customize Support
            </h3>

            {/* Donation Frequency Selector */}
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-full mb-8">
              <button
                id="frequency_monthly"
                type="button"
                onClick={() => setSelectedPeriod('monthly')}
                className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${
                  selectedPeriod === 'monthly'
                    ? 'bg-[#1A1A1A] text-[#FCFAF7] dark:bg-[#630ED4] shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#1A1A1A] dark:hover:text-white'
                }`}
              >
                Sponsor Monthly
              </button>
              <button
                id="frequency_onetime"
                type="button"
                onClick={() => setSelectedPeriod('one-time')}
                className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${
                  selectedPeriod === 'one-time'
                    ? 'bg-[#1A1A1A] text-[#FCFAF7] dark:bg-[#630ED4] shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#1A1A1A] dark:hover:text-white'
                }`}
              >
                One-Time Gift
              </button>
            </div>

            {/* Interactive Amount Blocks */}
            <div className="grid grid-cols-4 gap-3 mb-8">
              {[500, 1500, 5000, 10000].map((val) => (
                <button
                  id={`preset_amt_${val}`}
                  key={val}
                  type="button"
                  onClick={() => setCustomAmount(val)}
                  className={`py-4 px-2 rounded-[20px] border text-center transition-all ${
                    customAmount === val
                      ? 'border-[#630ED4] bg-[#630ED4]/5 text-[#630ED4] font-black shadow-xs'
                      : 'border-[#1A1A1A]/5 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-800/30 text-[#1A1A1A] dark:text-slate-300 hover:border-[#630ED4]'
                  }`}
                >
                  <span className="block text-lg font-black">₹{val}</span>
                  <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-[#1A1A1A]/60 dark:text-slate-400 block mt-1">
                    {val === 500 ? '5 Girls' : val === 1500 ? '15 Girls' : val === 5000 ? '25 Girls' : 'Classroom'}
                  </span>
                </button>
              ))}
            </div>

            {/* Slider Range Control */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Drag to Adjust Contribution</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#630ED4] dark:text-purple-400 font-bold">Min ₹100 / Max ₹25,000</span>
              </div>
              <input
                id="sponsor_amount_range"
                type="range"
                min="100"
                max="25000"
                step="100"
                value={customAmount}
                onChange={(e) => setCustomAmount(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#630ED4] focus:outline-none"
              />
              <div className="mt-6 flex justify-between items-center p-5 bg-[#FCFAF7]/60 dark:bg-slate-800/50 rounded-[24px] border border-[#1A1A1A]/10 dark:border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Contribution Summary</span>
                <div className="flex items-center gap-1">
                  <span className="text-3xl font-sans font-black text-[#1A1A1A] dark:text-white">₹{customAmount.toLocaleString()}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 self-end mb-1">
                    /{selectedPeriod === 'monthly' ? 'mo' : 'once'}
                  </span>
                </div>
              </div>
            </div>

            {/* Realtime Action Form */}
            <form onSubmit={handleSponsorSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                  Your Full Name
                </label>
                <input
                  id="sponsor_name_input"
                  type="text"
                  required
                  value={sponsorName}
                  onChange={(e) => setSponsorName(e.target.value)}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full px-5 py-3 rounded-full border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-[#1A1A1A] dark:text-white text-xs focus:ring-2 focus:ring-[#630ED4] outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                  Your Email Address
                </label>
                <input
                  id="sponsor_email_input"
                  type="email"
                  required
                  value={sponsorEmail}
                  onChange={(e) => setSponsorEmail(e.target.value)}
                  placeholder="e.g. eleanor@example.com"
                  className="w-full px-5 py-3 rounded-full border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-[#1A1A1A] dark:text-white text-xs focus:ring-2 focus:ring-[#630ED4] outline-none transition-all"
                />
              </div>

              <button
                id="sponsor_submit_btn"
                type="submit"
                disabled={isProcessing}
                className="w-full mt-4 py-3.5 bg-[#630ED4] hover:bg-purple-700 text-white rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {isProcessing ? (
                  <>
                    <span className="animate-spin inline-block h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full" />
                    Connecting secure sandbox...
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4 fill-current text-purple-200" />
                    Sponsor This Path Now
                  </>
                )}
              </button>

              <div className="flex items-center my-4">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                <span className="px-3 text-[10px] font-mono uppercase tracking-wider text-slate-400">or</span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
              </div>

              <a
                id="razorpay_direct_btn"
                href="https://rzp.io/rzp/shecanfoundation"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center block py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Heart className="h-4 w-4 fill-current text-emerald-200" />
                <span>Donate via Official Razorpay</span>
              </a>
            </form>
          </div>

          {/* Realtime Impact Visualizer Receipt Summary (Right Column) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass rounded-[32px] p-8 shadow-sm relative overflow-hidden border border-[#1A1A1A]/5 text-[#1A1A1A] dark:text-white">
              {/* Absorbent decorative circles */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#630ED4]/5 rounded-full" />
              <div className="absolute -left-10 -top-10 w-40 h-40 bg-[#630ED4]/5 rounded-full" />

              <div className="relative z-10">
                <span className="text-[9px] tracking-widest uppercase text-white bg-[#1A1A1A] dark:bg-[#630ED4] px-3.5 py-1.5 rounded-full font-bold font-mono">
                  Sponsorship Output
                </span>

                <div className="mt-8 flex items-start gap-4">
                  <div className="p-3 bg-[#630ED4]/15 dark:bg-purple-950/40 rounded-2xl shrink-0 text-[#630ED4]">
                    {currentTier.id === 'tier_1' && <GraduationCap className="h-8 w-8" />}
                    {currentTier.id === 'tier_2' && <Laptop className="h-8 w-8" />}
                    {currentTier.id === 'tier_3' && <TrendingUp className="h-8 w-8 text-teal-600 dark:text-teal-400" />}
                    {currentTier.id === 'tier_4' && <Award className="h-8 w-8 text-amber-600 dark:text-amber-400" />}
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white leading-none">{currentTier.title}</h4>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#1a1a1a]/60 dark:text-slate-400 mt-1.5">Starting index: ₹{currentTier.amount.toLocaleString()}</p>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#630ED4]/5 dark:bg-slate-800/60 rounded-[20px] border border-[#630ED4]/10 dark:border-slate-800">
                  <p className="text-xs italic leading-relaxed text-slate-700 dark:text-slate-300 font-medium">
                    &ldquo;{currentTier.impactText}&rdquo;
                  </p>
                </div>

                {/* Checklist Breakdown */}
                <div className="mt-6 space-y-3">
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-[#1A1A1A]/60 dark:text-slate-400">
                    Sustained Resources:
                  </span>
                  {currentTier.breakdown.map((item, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-800 dark:text-slate-205">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 fill-emerald-600/10" />
                      <span className="font-medium leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Comparative Scale Impact */}
                <div className="mt-8 border-t border-[#1A1A1A]/10 dark:border-slate-800 pt-6">
                  <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    Comparative Scale Value
                  </span>
                  <p className="text-xs text-[#1A1A1A]/80 dark:text-slate-300 mt-2 uppercase font-mono font-bold tracking-wider leading-relaxed">
                    {calculateEquivalentImpact(customAmount)}
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications and transparency info */}
            <div className="glass border border-[#1A1A1A]/15 rounded-[24px] p-6 flex gap-4 items-center">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h5 className="text-xs font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white leading-none">
                  Sustained Accountability
                </h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-semibold">
                  94% of funds go directly into free sanitary kits distributions and hygiene awareness campaigns across underprivileged hubs in India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Receipt Modal Dialog */}
      <AnimatePresence>
        {showInvoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              id="invoice_modal_container"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#FCFAF7] dark:bg-slate-900 rounded-[32px] p-8 max-w-md w-full shadow-2xl relative border border-[#1A1A1A]/10 text-[#1A1A1A] dark:text-white"
            >
              <button
                id="close_invoice_btn"
                onClick={resetCalculator}
                className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-[#1A1A1A]/5 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="text-center mt-4">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/50 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto mb-4 border border-emerald-500/10">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="text-xl font-black uppercase tracking-tight">Sponsorship Activated!</h4>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-2">
                  Thank you for being part of real structural change.
                </p>
              </div>

              {/* Invoice details */}
              <div className="mt-6 border-y border-[#1A1A1A]/10 dark:border-slate-800 py-6 space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Sponsor Name</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{sponsorName}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Contact Email</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 break-all text-right max-w-[200px]">{sponsorEmail}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Receipt Voucher</span>
                  <span className="font-mono text-[#630ED4] dark:text-purple-400 font-bold tracking-wider">{receiptNumber}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Interval Cycle</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">{selectedPeriod}</span>
                </div>
                <div className="flex justify-between items-center text-sm pt-4 border-t border-[#1A1A1A]/10 dark:border-slate-800">
                  <span className="text-xs font-black uppercase tracking-widest text-[#1A1A1A] dark:text-white">Amount Sponsored</span>
                  <span className="text-lg font-black text-[#630ED4] dark:text-purple-400">
                    ₹{customAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Dynamic generated badge preview */}
              <div className="mt-6 bg-[#630ED4]/5 dark:bg-purple-950/20 rounded-[24px] p-4 border border-[#630ED4]/15 text-center">
                <div className="flex justify-center mb-1">
                  <Sparkles className="h-5 w-5 text-[#630ED4] dark:text-purple-400 animate-pulse" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest font-black text-[#630ED4] dark:text-purple-400">
                  Digital Badge Ready
                </span>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-semibold">
                  You will receive an onboarding email containing school coordination materials and details for direct contact with learning hubs within 48 hours.
                </p>
              </div>

              {/* Buttons */}
              <div className="mt-8 grid grid-cols-2 gap-3">
                <button
                  id="share_badge_btn"
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(`Proud Sponsor of She Can Foundation! Receipt ID: ${receiptNumber}`);
                    }
                    setShareCopied(true);
                  }}
                  className="py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-755 text-slate-800 dark:text-slate-200 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all flex items-center justify-center gap-1.5 border border-[#1A1A1A]/5"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>{shareCopied ? 'Copied!' : 'Share Badge'}</span>
                </button>
                <button
                  id="confirm_invoice_close"
                  type="button"
                  onClick={resetCalculator}
                  className="py-3 px-4 bg-[#1A1A1A] hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-widest rounded-full transition-all text-center cursor-pointer shadow-md"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
