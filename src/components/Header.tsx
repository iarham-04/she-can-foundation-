/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Moon, Sun, Menu, X } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Header({ darkMode, onToggleDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Our Mission', href: '#about' },
    { label: 'Impact', href: '#impact' },
    { label: 'Programs', href: '#programs' },
    { label: 'Mentor Matcher', href: '#mentor-matcher' },
    { label: 'Sponsorship Calculator', href: '#sponsor' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FCFAF7]/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-[#1A1A1A]/10 dark:border-slate-800 transition-colors duration-300 shadow-xs">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a 
          id="nav_logo"
          href="#home" 
          onClick={(e) => handleScroll(e, '#home')}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-[#630ED4] rounded-full flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300">
            <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
              <Sparkles className="h-2.5 w-2.5 text-[#630ED4]" />
            </div>
          </div>
          <div>
            <span className="font-sans font-bold text-lg tracking-tight text-[#1A1A1A] dark:text-white block leading-none">
              She Can
            </span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-[#630ED4] dark:text-purple-400 font-bold block mt-0.5">
              Foundation
            </span>
          </div>
        </a>

        {/* Desktop Navbar */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              id={`nav_link_${item.label.toLowerCase().replace(/ /g, '_')}`}
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="font-sans font-semibold text-xs uppercase tracking-widest text-[#1A1A1A]/80 dark:text-slate-300 hover:text-[#630ED4] dark:hover:text-purple-400 transition-colors relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#630ED4] dark:bg-purple-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Corner Buttons */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            id="header_theme_toggle"
            onClick={onToggleDarkMode}
            className="p-2.5 rounded-full bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#1A1A1A] dark:text-slate-200 transition-colors border border-transparent dark:border-slate-700/50"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[#630ED4]" />}
          </button>

          {/* Core Action CTA */}
          <a
            id="header_cta_sponsor"
            href="#sponsor"
            onClick={(e) => handleScroll(e, '#sponsor')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white bg-[#630ED4] hover:bg-[#630ED4]/90 rounded-full transition-all duration-200 hover:scale-105"
          >
            Sponsor Now
          </a>

          {/* Burger menu trigger (Mobile) */}
          <button
            id="mobile_burger_btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full text-[#1A1A1A] dark:text-slate-300 bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 dark:bg-slate-800 dark:hover:bg-slate-700 transition-all"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#FCFAF7] dark:bg-slate-900 border-b border-[#1A1A1A]/10 dark:border-slate-800/80 shadow-xl transition-all duration-300 max-h-screen overflow-y-auto">
          <nav className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <a
                id={`drawer_link_${item.label.toLowerCase().replace(/ /g, '_')}`}
                key={item.label}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)}
                className="font-sans font-semibold text-xs uppercase tracking-widest text-[#1A1A1A] dark:text-slate-200 hover:text-[#630ED4] dark:hover:text-purple-400 transition-colors py-2 border-b border-sans/5 dark:border-slate-850"
              >
                {item.label}
              </a>
            ))}
            <a
              id="drawer_cta_sponsor"
              href="#sponsor"
              onClick={(e) => handleScroll(e, '#sponsor')}
              className="mt-2 text-center py-3.5 bg-[#630ED4] hover:bg-[#630ED4]/95 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-colors"
            >
              Sponsor Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
