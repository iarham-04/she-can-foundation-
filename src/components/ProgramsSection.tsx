/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Cpu, BookOpen, Award, TrendingUp, X, Sparkles, CheckCircle2, ArrowRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS } from '../data/mockData';
import { Program } from '../types';

export default function ProgramsSection() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [subscribedProgramId, setSubscribedProgramId] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Icon mapping helper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Cpu':
        return <Cpu className="h-5 w-5 text-white" />;
      case 'BookOpen':
        return <BookOpen className="h-5 w-5 text-white" />;
      case 'Award':
        return <Award className="h-5 w-5 text-white" />;
      case 'TrendingUp':
        return <TrendingUp className="h-5 w-5 text-white" />;
      case 'Heart':
        return <Heart className="h-5 w-5 text-white" />;
      default:
        return <Cpu className="h-5 w-5 text-white" />;
    }
  };

  const handleProgramEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribedProgramId(selectedProgram?.id || 'general');
      setEmailInput('');
      setTimeout(() => {
        setSubscribedProgramId(null);
      }, 3500);
    }, 1200);
  };

  // Mock static curricular outlines for expansion
  const getCurriculum = (id: string) => {
    switch (id) {
      case 'prog_menstrual':
        return [
          { phase: 'Phase 1 - Outreach', focus: 'Identify community schools in remote rural and semi-urban villages' },
          { phase: 'Phase 2 - Distribution', focus: 'Distribute free monthly sanitary pad kits & hygiene dignity packs' },
          { phase: 'Phase 3 - Seminars', focus: 'Organize high-impact health workshops & debunk periodic myths' }
        ];
      case 'prog_advocacy':
        return [
          { phase: 'Step A - Campaigning', focus: 'Organize village rallies, street plays, and dynamic health drives' },
          { phase: 'Step B - Coalition', focus: 'Partner with local self-help groups (SHGs) and school trustees' },
          { phase: 'Step C - Guidance', focus: 'Draft baseline sanitation recommendations for school boards' }
        ];
      case 'prog_workshops':
        return [
          { phase: 'Module 1 - Health', focus: 'Menstrual-hygiene tracking sessions and mental health advisory hubs' },
          { phase: 'Module 2 - Literacy', focus: 'Foundational digital training tools and confidence workshops' },
          { phase: 'Module 3 - Skills', focus: 'Basic financial management and professional CV preparations' }
        ];
      case 'prog_volunteers':
        return [
          { phase: 'Onboarding', focus: 'Submit profile, coordinate focus state selection, and link with local chapters' },
          { phase: 'Training', focus: 'Access standard sanitational outreach manuals and workshop guidelines' },
          { phase: 'Deployment', focus: 'Support pad delivery, speak at local schools, or manage event setups' }
        ];
      default:
        return [];
    }
  };

  return (
    <section id="programs" className="py-24 px-6 bg-[#FCFAF7] dark:bg-slate-950 transition-colors duration-300 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#630ED4]/10 text-[#630ED4] dark:bg-purple-950/65 dark:text-purple-400 mb-4 border border-[#630ED4]/15">
            <Sparkles className="h-3 w-3 text-[#630ED4]" />
            <span>Our Active Learning Hubs</span>
          </div>
          <h2 className="text-3xl font-sans font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white sm:text-4xl">
            Sustaining Structural Programs
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Click into our custom streams to review comprehensive curricular phases, direct action outlines, and current metric milestones.
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((prog) => (
            <div
              id={`program_card_${prog.id}`}
              key={prog.id}
              onClick={() => setSelectedProgram(prog)}
              className="group glass rounded-[32px] p-6 border border-[#1A1A1A]/5 dark:border-slate-800 hover:border-[#630ED4] dark:hover:border-purple-900/50 hover:shadow-2xl hover:shadow-purple-100/30 dark:hover:shadow-none transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-full bg-[#630ED4] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-xs">
                  {getIcon(prog.iconName)}
                </div>
                <span className="text-[9px] font-bold text-[#630ED4] dark:text-purple-400 tracking-widest uppercase bg-[#630ED4]/10 dark:bg-purple-950/30 px-3 py-1 rounded-full">
                  {prog.category}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#1A1A1A] dark:text-white leading-snug">
                  {prog.title}
                </h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {prog.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1A1A1A]/10 dark:border-slate-800/80 flex items-center justify-between text-[#630ED4] dark:text-purple-400 font-bold text-xs uppercase tracking-wider">
                <span>Explore Curriculum</span>
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Expandable Dialog Details Modal */}
        <AnimatePresence>
          {selectedProgram && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
              <motion.div
                id="program_details_modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="glass rounded-[40px] p-8 max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl relative border border-[#1A1A1A]/15 text-[#1A1A1A] dark:text-white"
              >
                {/* Close Button */}
                <button
                  id="close_program_modal"
                  onClick={() => {
                    setSelectedProgram(null);
                    setSubscribedProgramId(null);
                  }}
                  className="absolute top-4 right-4 p-2.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Content Header */}
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-[#630ED4] flex items-center justify-center shadow-sm">
                    {getIcon(selectedProgram.iconName)}
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-[#630ED4] dark:text-purple-400 uppercase tracking-widest block">
                      {selectedProgram.category}
                    </span>
                    <h3 className="text-xl font-black uppercase tracking-tight mt-1">{selectedProgram.title}</h3>
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  {/* Detailed Description */}
                  <div>
                    <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-2 font-mono">
                      Program Overview
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                      {selectedProgram.longDescription}
                    </p>
                  </div>

                  {/* Impact Metric Progress Bar */}
                  <div className="p-5 bg-purple-100/40 dark:bg-purple-950/20 rounded-[24px] border border-[#630ED4]/10">
                    <span className="text-[9px] font-bold text-[#630ED4] dark:text-purple-400 uppercase tracking-widest block mb-1">
                      Target Milestone Impact
                    </span>
                    <p className="text-xs font-semibold leading-relaxed mb-3">
                      {selectedProgram.impactMetric}
                    </p>
                    {/* Visual Progress Meter */}
                    <div className="w-full bg-[#1A1A1A]/5 dark:bg-slate-850 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-[#630ED4] h-full w-[84%] rounded-full animate-pulse" />
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-400 mt-1.5 font-mono">
                      <span>Completed: 84%</span>
                      <span>Target Goal: 100%</span>
                    </div>
                  </div>

                  {/* Syllabus / Phases List */}
                  <div>
                    <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-3 font-mono">
                      Curriculum Timeline Phases
                    </h4>
                    <div className="space-y-3">
                      {getCurriculum(selectedProgram.id).map((step, idx) => (
                        <div key={idx} className="flex gap-3 items-start text-xs border-l-2 border-[#630ED4] dark:border-purple-950 pl-3">
                          <span className="font-bold text-[#630ED4] dark:text-purple-400 shrink-0 uppercase tracking-wider font-mono">
                            {step.phase}:
                          </span>
                          <span className="text-slate-600 dark:text-slate-300">{step.focus}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Updates Subscription */}
                  <div className="border-t border-[#1A1A1A]/10 dark:border-slate-800 pt-6">
                    <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-widest mb-2 font-mono">
                      Request Direct Hub Reports
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                      Sponsor notifications or update briefs sent directly from this active program.
                    </p>
                    
                    <AnimatePresence mode="wait">
                      {subscribedProgramId === selectedProgram.id ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/30 p-3.5 rounded-2xl border border-emerald-200/50"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span>Registered! You will receive dynamic updates for this stream.</span>
                        </motion.div>
                      ) : (
                        <form onSubmit={handleProgramEmailSubmit} className="flex gap-2">
                          <input
                            id="program_sub_email_input"
                            type="email"
                            required
                            placeholder="Your email address"
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            className="flex-grow px-4 py-3 text-xs rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-[#1A1A1A] dark:text-white outline-none focus:ring-2 focus:ring-[#630ED4] transition-all"
                          />
                          <button
                            id="program_sub_submit_btn"
                            type="submit"
                            disabled={loading}
                            className="bg-[#630ED4] hover:bg-purple-700 disabled:bg-purple-400 text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shrink-0"
                          >
                            {loading ? 'Submitting...' : 'Register'}
                          </button>
                        </form>
                      )}
                    </AnimatePresence>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
