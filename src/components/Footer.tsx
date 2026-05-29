/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Mail, Group, MessageSquare, Anchor, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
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
    <footer className="bg-[#FCFAF7] dark:bg-slate-950 border-t border-[#1A1A1A]/10 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Headline (Col spans 4) */}
          <div className="md:col-span-4 space-y-4">
            <a 
              id="footer_logo"
              href="#home" 
              onClick={(e) => handleScroll(e, '#home')}
              className="flex items-center gap-2 group cursor-pointer inline-flex"
            >
              <div className="p-2.5 bg-[#630ED4] rounded-full text-white group-hover:scale-105 transition-transform">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <span className="font-sans font-black text-lg tracking-tight text-slate-900 dark:text-white leading-none">
                  She Can
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#630ED4] dark:text-purple-400 font-bold block mt-1">
                  Foundation
                </span>
              </div>
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm font-medium">
              We provide monthly sanitary pads, hygiene kits, awareness workshops, advocacy, and guidance seminars to underprivileged girls across Indian communities.
            </p>
            <div className="flex flex-col gap-1 text-slate-400 dark:text-slate-500 font-mono text-[9px] uppercase tracking-wider font-semibold">
              <span>Email: president@shecanfoundation.org</span>
              <span>Contact: +91- 8283841830</span>
            </div>
          </div>

          {/* Quick links: Explore (Col spans 2) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">Explore</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  id="footer_link_home"
                  href="#home"
                  onClick={(e) => handleScroll(e, '#home')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#630ED4] dark:hover:text-[#630ED4] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  id="footer_link_mission"
                  href="#about"
                  onClick={(e) => handleScroll(e, '#about')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#630ED4] dark:hover:text-[#630ED4] transition-colors"
                >
                  Our Mission
                </a>
              </li>
              <li>
                <a
                  id="footer_link_impact"
                  href="#impact"
                  onClick={(e) => handleScroll(e, '#impact')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#630ED4] dark:hover:text-[#630ED4] transition-colors"
                >
                  Milestones
                </a>
              </li>
              <li>
                <a
                  id="footer_link_programs"
                  href="#programs"
                  onClick={(e) => handleScroll(e, '#programs')}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-[#630ED4] dark:hover:text-[#630ED4] transition-colors"
                >
                  Campaigns
                </a>
              </li>
            </ul>
          </div>

          {/* Core Tracks (Col spans 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">Campaigns</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#630ED4]" />
                <span>Menstrual Pad Distribution</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#630ED4]" />
                <span>NGO Advocacy &amp; Sanitation</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#630ED4]" />
                <span>Confidence &amp; Skills Workshops</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#630ED4]" />
                <span>Volunteering Chapters</span>
              </li>
            </ul>
          </div>

          {/* Legal Compliance & Audit (Col spans 3) */}
          <div className="md:col-span-3 glass border border-[#1A1A1A]/10 dark:border-slate-800 rounded-[24px] p-5 space-y-3 shadow-xs">
            <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-600 dark:text-teal-400 font-extrabold flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              Govt. Reg. NGO
            </span>
            <p className="text-[10px] text-slate-500 leading-normal font-semibold">
              Registered NGO under the Indian Society Act, 1860. Committing to community upliftment, educational equality, and transparent reporting.
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-450 font-bold">
              <Heart className="h-3 w-3 text-[#630ED4] fill-[#630ED4]" />
              <span>Sustain equality today.</span>
            </div>
          </div>

        </div>

        {/* Separator block */}
        <div className="mt-12 pt-8 border-t border-[#1A1A1A]/10 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 gap-4">
          <span>&copy; {new Date().getFullYear()} She Can Foundation. All rights reserved.</span>
          <div className="flex gap-6 font-semibold">
            <a href="#" className="hover:text-[#630ED4] transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-[#630ED4] transition-colors">Quarterly Audits</a>
            <a href="#" className="hover:text-[#630ED4] transition-colors">Field Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
