/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Heart, Users, Calendar, Award, CheckCircle } from 'lucide-react';
import Header from './components/Header';
import ImpactStats from './components/ImpactStats';
import SuccessStories from './components/SuccessStories';
import ProgramsSection from './components/ProgramsSection';
import MentorMatcher from './components/MentorMatcher';
import SponsorshipCalculator from './components/SponsorshipCalculator';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Synchronize darkMode class on document root
  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const handleToggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const topOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#FCFAF7] text-[#1A1A1A] dark:bg-slate-950 dark:text-slate-100 min-h-screen transition-colors duration-300 antialiased font-sans relative overflow-hidden">
      
      {/* Decorative Blur Blobs mirroring the Artistic Flair design HTML */}
      <div className="blob w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-purple-400/15 dark:bg-purple-950/10 -top-20 -left-20 rounded-full absolute filter blur-[100px] pointer-events-none z-0"></div>
      <div className="blob w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] bg-amber-200/15 dark:bg-amber-950/10 bottom-20 right-0 rounded-full absolute filter blur-[100px] pointer-events-none z-0"></div>

      {/* Universal Modular Header with state synchronization */}
      <Header darkMode={darkMode} onToggleDarkMode={handleToggleDarkMode} />

      {/* Hero Section */}
      <section 
        id="home" 
        className="relative min-h-[95vh] flex items-center overflow-hidden pt-12 md:pt-24 z-10"
      >
        {/* Background Image & Filter Stack */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPwVZU5VMiN5M2-VHE5022ddQkZpENb3hJAym5UK44WzjarTGUUbr5bmH4r6iJZJFYufcnBy-f9Xw0Ivyi2YxQfQRghXo_-wXcPKo0AQ5nHxzbtCCFGnyRKtFJG8lU7UDvwA3OT2nl5t4Shn_gOIIhLuYyWm8NrgCiyrLxa4pqeHis_4pCRhHhSmQsYSEnP2hGl_YDSILMdiTckwSLpYUhYsXHdjlbrZZXwT_zAzsUGwZYqDV6WvZgK5rfc2ptX1TiOK4iodIs2pY" 
            alt="She Can Foundation Girls studying together" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.9] dark:opacity-20 transition-opacity duration-300" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FCFAF7] via-[#FCFAF7]/90 to-transparent dark:from-slate-950 dark:via-slate-950/90" />
        </div>

        {/* Hero Content Display */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Area (Col spans 7) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex self-start items-center gap-1.5 px-4 py-1.5 bg-[#630ED4]/10 dark:bg-purple-950/50 rounded-full text-xs font-bold text-[#630ED4] dark:text-purple-400 border border-[#630ED4]/15 dark:border-purple-900/30 mb-6"
              >
                <Sparkles className="h-3 w-3" />
                <span className="uppercase tracking-wider">International Non-profit Initiative</span>
              </motion.div>

              <div className="relative">
                <div className="absolute -top-5 left-1 text-xs font-mono opacity-50 tracking-[0.25em] text-[#1A1A1A] dark:text-slate-400">
                  EST. 2012 / GLOBAL IMPACT
                </div>
                <motion.h1 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tight text-[#1A1A1A] dark:text-white leading-[0.9] uppercase mt-4"
                >
                  Empowering Girls,<br />
                  <span className="text-[#630ED4] dark:text-purple-400">Changing the World.</span>
                </motion.h1>
              </div>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-6 max-w-lg text-lg leading-relaxed text-[#1A1A1A]/80 dark:text-slate-300 font-medium italic"
              >
                We provide comprehensive foundational literacy, digital STEM gear, and expert virtual mentoring to underprivileged girls globally, breaking the cycle of poverty and establishing sustainable structures of leadership.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-10 flex flex-col sm:flex-row gap-4"
              >
                <button
                  id="hero_btn_sponsor"
                  onClick={(e) => handleScrollTo(e, '#sponsor')}
                  className="px-10 py-5 bg-[#630ED4] hover:bg-[#630ED4]/90 text-white rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-purple-500/15"
                >
                  <span>Start a Donation</span>
                  <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  id="hero_btn_programs"
                  onClick={(e) => handleScrollTo(e, '#programs')}
                  className="px-10 py-5 border-2 border-[#1A1A1A] dark:border-white/80 rounded-full font-bold text-lg text-[#1A1A1A] dark:text-white hover:bg-[#1A1A1A]/5 dark:hover:bg-white/5 transition-transform cursor-pointer"
                >
                  Read Stories
                </button>
              </motion.div>
            </div>

            {/* Right Graphic Area (Col spans 5) - Featuring the mock dynamic bento frame */}
            <div className="lg:col-span-5 hidden lg:flex flex-col justify-center items-end relative py-6">
              <div className="w-full aspect-[3/4] bg-neutral-200 dark:bg-slate-900 rounded-[50px] overflow-hidden relative shadow-2xl border border-white/20">
                <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
                  alt="Focus Group Literacy Study"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply dark:mix-blend-normal dark:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#630ED4]/60 via-purple-900/20 to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                  <p className="text-xs uppercase tracking-[0.3em] font-bold mb-2 text-purple-200">Global Initiatives</p>
                  <h3 className="text-2.5xl font-extrabold tracking-tight">Digital Literacy Hubs 2026</h3>
                </div>
                
                <div className="absolute top-0 right-0 p-12 vertical-text font-bold text-white/50 tracking-widest text-xs uppercase">
                  Empowering Tomorrow
                </div>
              </div>

              <div className="absolute -right-8 top-1/4 vertical-text font-mono text-[9px] uppercase tracking-[0.55em] text-slate-400 dark:text-slate-500">
                Movement for Change 01 // 09
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section: Our Vision and Core Mission */}
      <section id="about" className="py-24 px-6 bg-[#FCFAF7] dark:bg-slate-950 transition-colors duration-300 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Classroom Snapshot (Col spans 5) */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-purple-100 dark:bg-purple-950/20 rounded-full blur-3xl -z-10 animate-pulse" />
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4QgbzYvNSkQzZgGtqpnbDKL8Z5HMUIsl_bUaw76_7OYBo9NG6Z2zxRchjD-GG3EA75E2Ka87WbjMLABPTWacl-w2FN-P0agyHbhLyO3xw3KDCd8Grc0qc0YETOhX1C9fBNBVkKwfp43DtqaGozMiu0BKi-8uVswjfQFOIrltewSdh5ZFYY4ZpuIQwVEtFBEsUnJW3_f8KP6_7m9aYe_sQdW8EYte8FkWC5pc_bTS33Z4fiZ0cPCHYFHEyncOAy8ijh092zhThYVY" 
                alt="Young schoolgirls learning together in a bright, modern classroom environment" 
                referrerPolicy="no-referrer"
                className="rounded-[40px] shadow-xl w-full aspect-[4/3] object-cover border border-[#1A1A1A]/5 dark:border-slate-800 relative z-10"
              />
            </div>

            {/* Content block: Our Purpose (Col spans 7) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-[#630ED4] dark:bg-purple-400 rounded-full" />
                <span className="text-[11px] font-bold text-[#630ED4] dark:text-purple-400 uppercase tracking-widest">
                  Our Core Purpose
                </span>
              </div>
              <h2 className="text-3xl font-sans font-bold tracking-tight text-[#1A1A1A] dark:text-white sm:text-4xl">
                Dismantling Poverty Cycles Through Equal Education
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                By investing heavily in local infrastructure and expert coordinators, the She Can Foundation creates safe, high-tech classroom hubs where girls learn fundamental literacy, digital programming, and enter sustainable lines of employment.
              </p>

              {/* Founder Quote Spotlight */}
              <div className="p-5 bg-purple-50/50 dark:bg-slate-900 border border-purple-100/65 dark:border-slate-800 rounded-[28px] my-5">
                <p className="text-xs italic text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                  &ldquo;Together, we can break down barriers and empower women. At She Can Foundation, we believe that if we all do our part, there is no challenge too great to overcome. Join us in our mission to create a world where every woman has the opportunity to thrive and succeed.&rdquo;
                </p>
                <div className="mt-3.5 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-[#630ED4] flex items-center justify-center text-white font-sans font-black text-xs">
                    RM
                  </div>
                  <div>
                    <span className="block text-xs font-black text-[#1A1A1A] dark:text-white uppercase leading-none">Reeta Mishra</span>
                    <span className="block text-[9px] font-mono font-bold text-[#630ED4] dark:text-purple-400 uppercase mt-1 tracking-widest">Founder &amp; President</span>
                  </div>
                </div>
              </div>

              {/* Sub-cards */}
              <div className="space-y-4 pt-4 border-t border-[#1A1A1A]/10 dark:border-slate-800">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-purple-100 dark:bg-purple-950/50 text-[#630ED4] dark:text-purple-400 rounded-full shrink-0">
                    <Heart className="h-5 w-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#1A1A1A] dark:text-white">Community Uplift</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      Sustaining localized support vectors to let girls gather, share code assemblies, and mentor younger cohorts.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-purple-100 dark:bg-purple-950/50 text-[#630ED4] dark:text-purple-400 rounded-full shrink-0">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[#1A1A1A] dark:text-white">Professional Preparedness</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      Providing future-ready STEM courses, micro-finance accounting guides, software tools, and direct internships.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Global Audited Impact Statistics (Bento Grid toggles) */}
      <ImpactStats />

      {/* Testimonial Success Stories Carousel */}
      <SuccessStories />

      {/* Active Syllabus Explorer Program Cards Section */}
      <ProgramsSection />

      {/* Mentor Matcher Database search and connection sandbox */}
      <MentorMatcher />

      {/* Sponsorship Calculator and Secure Proposal simulator */}
      <SponsorshipCalculator />

      {/* Inquiry Submission & newsletter subscription forms */}
      <ContactForm />

      {/* Compliant Regulatory Footer with quick scrollTo actions */}
      <Footer />

    </div>
  );
}
