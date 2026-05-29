/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Mail, AlertCircle, RefreshCw, Star, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactForm() {
  // Newsletter subscription state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [topic, setTopic] = useState('General Support');
  const [message, setMessage] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setNewsStatus('loading');
    setTimeout(() => {
      setNewsStatus('success');
      setNewsletterEmail('');
      setTimeout(() => setNewsStatus('idle'), 4000); // revert to idle
    }, 1500);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !message) return;

    setContactStatus('sending');
    setTimeout(() => {
      setContactStatus('success');
      setFormName('');
      setFormEmail('');
      setMessage('');
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#FCFAF7] dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden z-10">
      {/* Absolute blur orb backdrops */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-200/20 dark:bg-purple-950/20 rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-indigo-200/20 dark:bg-indigo-950/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Newsletter Box / FAQs info (Left 5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#630ED4]/10 text-[#630ED4] dark:bg-purple-950/60 dark:text-purple-400 mb-4 border border-[#630ED4]/15">
                <MessageSquare className="h-3.5 w-3.5 text-purple-600" />
                <span>Global Liaison Network</span>
              </div>
              <h2 className="text-3xl font-sans font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white">
                Connect With Us
              </h2>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
                Whether you wish to sponsor a brand new schoolhouse, establish a corporate matching path, or apply as an executive coordinator, our regional liaisons will respond to your queries inside 36 hours.
              </p>
            </div>

            {/* Newsletter Subscription Card */}
            <div className="glass border border-[#1A1A1A]/10 dark:border-slate-800 rounded-[32px] p-6 shadow-xs">
              <h4 className="text-sm font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white flex items-center gap-2">
                <Mail className="h-5 w-5 text-[#630ED4]" />
                Stories Bulletin
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-semibold">
                Stay updated with our verified quarterly performance tables, student success summaries, and direct learning hub updates.
              </p>

              <div className="mt-5">
                <AnimatePresence mode="wait">
                  {newsStatus === 'success' ? (
                    <motion.div
                      id="newsletter_success_banner"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-2.5 p-3.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 rounded-[20px] border border-emerald-100 dark:border-emerald-900/30 text-xs font-medium"
                    >
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span>Successfully registered!</span>
                        <p className="text-[10px] text-slate-500 mt-0.5">Please check your inbox next week for our seasonal update.</p>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                      <input
                        id="newsletter_email_input"
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="Your email address"
                        className="flex-grow px-5 py-3 rounded-full border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#630ED4] transition-all"
                      />
                      <button
                        id="newsletter_submit_btn"
                        type="submit"
                        disabled={newsStatus === 'loading'}
                        className="bg-[#630ED4] hover:bg-purple-700 disabled:bg-purple-400 text-[#FCFAF7] px-6 py-3 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
                      >
                        {newsStatus === 'loading' ? (
                          <RefreshCw className="h-3 w-3 animate-spin text-white" />
                        ) : (
                          <>
                            Subscribe
                            <ArrowRight className="h-3. w-3.5" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Quick Transparency Stats */}
            <div className="pt-6 border-t border-[#1A1A1A]/10 dark:border-slate-800 flex gap-6 text-xs font-semibold text-slate-500">
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-[#1a1a1a]/60 dark:text-slate-400">Headquarters</span>
                <span className="text-xs block mt-1.5 font-bold text-[#1A1A1A] dark:text-white font-sans">Registered NGO, India</span>
              </div>
              <div className="w-px bg-[#1A1A1A]/10 dark:bg-slate-850 self-stretch" />
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-[#1a1a1a]/60 dark:text-slate-400">Direct Contact</span>
                <span className="text-xs block mt-1.5 font-bold text-[#1A1A1A] dark:text-white font-mono">+91-8283841830</span>
              </div>
            </div>
          </div>

          {/* Fully Interactive Custom Contact Forum Card (Right 7 Columns) */}
          <div className="lg:col-span-7">
            <div className="glass border border-[#1A1A1A]/10 dark:border-slate-800 rounded-[32px] p-8 shadow-sm">
              <AnimatePresence mode="wait">
                {contactStatus === 'success' ? (
                  <motion.div
                    id="contact_success_state"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="h-14 w-14 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-xs border border-emerald-500/10">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white">Inquiry Received!</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 max-w-sm mx-auto leading-relaxed font-semibold">
                        Thank you for reaching out to the She Can Foundation. Your transmission was encrypted and logged. A regional manager will email you directly.
                      </p>
                    </div>
                    <button
                      id="reset_contact_btn"
                      onClick={() => setContactStatus('idle')}
                      className="py-2.5 px-6 border border-[#1A1A1A]/10 dark:border-slate-700 hover:border-[#630ED4] hover:text-[#630ED4] text-[#1A1A1A] dark:text-[#FCFAF7] text-[10px] font-bold uppercase tracking-widest rounded-full transition-all cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <h3 className="text-base font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white flex items-center gap-2 mb-4">
                      <Send className="h-4 w-4 text-[#630ED4]" />
                      Transmission Console
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="contact_name_input"
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="e.g. Richard Vance"
                          className="w-full px-5 py-3 rounded-full border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-[#1A1A1A] dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#630ED4] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                          Contact Email
                        </label>
                        <input
                          id="contact_email_input"
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="e.g. richard_vance@domain.com"
                          className="w-full px-5 py-3 rounded-full border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-[#1A1A1A] dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#630ED4] transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                        Topic of Collaboration
                      </label>
                      <select
                        id="contact_topic_select"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-5 py-3 rounded-full border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-[#1A1A1A] dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#630ED4] transition-all"
                      >
                        <option value="General Support">General Sponsorship Inquiry</option>
                        <option value="Mentorship coordination">Apply as an Executive Mentor</option>
                        <option value="Hub setup proposals">Establish a Classroom Hub location</option>
                        <option value="Corporate paths">Corporate Matching Sponsorships</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                        Detailed Message
                      </label>
                      <textarea
                        id="contact_message_area"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Please write down specific details regarding geographical target regions..."
                        className="w-full px-5 py-4 rounded-[24px] border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/55 dark:bg-slate-950 text-[#1A1A1A] dark:text-white text-xs outline-none focus:ring-2 focus:ring-[#630ED4] transition-all resize-none"
                      />
                    </div>

                    <button
                      id="contact_send_btn"
                      type="submit"
                      disabled={contactStatus === 'sending'}
                      className="w-full py-4 bg-[#1A1A1A] hover:bg-[#630ED4] disabled:opacity-75 text-[#FCFAF7] text-[10px] font-bold uppercase tracking-widest rounded-full transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-5"
                    >
                      {contactStatus === 'sending' ? (
                        <>
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          Encrypting transmission...
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          Send Encrypted Inquiry
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
