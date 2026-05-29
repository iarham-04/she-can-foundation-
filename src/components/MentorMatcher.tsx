/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Users, Filter, Check, Star, RefreshCw, Sparkles, Send, CheckCircle2, MapPin, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MENTORS } from '../data/mockData';

export default function MentorMatcher() {
  const [selectedExpertise, setSelectedExpertise] = useState<string>('All');
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [applyingMentorId, setApplyingMentorId] = useState<string | null>(null);
  
  // Application form states
  const [studentName, setStudentName] = useState<string>('');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [studentAge, setStudentAge] = useState<number>(16);
  const [interestsMsg, setInterestsMsg] = useState<string>('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'matching' | 'matched'>('idle');
  const [customAIResponse, setCustomAIResponse] = useState<string>('');

  const specialties = ['All', 'STEM Education', 'Software Engineering', 'Economic Resilience', 'Financial Literacy', 'Career Pathways'];
  const countries = ['All', 'Kenya', 'Estonia', 'Colombia'];

  // Filter mentors
  const filteredMentors = MENTORS.filter(mentor => {
    const matchesExpertise = selectedExpertise === 'All' || mentor.expertise.includes(selectedExpertise);
    const matchesCountry = selectedCountry === 'All' || mentor.country === selectedCountry;
    const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          mentor.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          mentor.bio.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesExpertise && matchesCountry && matchesSearch;
  });

  const handleApplySubmit = (e: React.FormEvent, mentorName: string) => {
    e.preventDefault();
    if (!studentName || !studentEmail || !interestsMsg) return;

    setSubmitStatus('matching');

    // Generate responsive personalized advice from the mentor
    setTimeout(() => {
      const answers = [
        `Dear ${studentName}, I would be absolutely honored to assist you. To prepare, I advise you to write down your two largest STEM challenges, install Python on your machine, and review basic logical circuits. Let's make an incredible impact together!`,
        `Hi ${studentName}! Thank you for applying for mentorship. Let's start by establishing clear goals. My first piece of advice is to construct a short list of 3 social problems in your town you wish to address. We'll outline your business blueprint around it!`,
        `Hello ${studentName}, I look forward to working with you. To start on the right foot, I suggest putting together a simple outline of your weekly schedule. Consistent growth starts with robust time management. See you soon!`
      ];
      const randomAdvice = answers[Math.floor(Math.random() * answers.length)];
      setCustomAIResponse(randomAdvice);
      setSubmitStatus('matched');
    }, 2200);
  };

  const handleReset = () => {
    setSubmitStatus('idle');
    setApplyingMentorId(null);
    setStudentName('');
    setStudentEmail('');
    setInterestsMsg('');
    setCustomAIResponse('');
  };

  return (
    <section id="mentor-matcher" className="py-24 px-6 bg-[#FCFAF7] dark:bg-slate-950 transition-colors duration-300 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#630ED4]/10 text-[#630ED4] dark:bg-purple-950/60 dark:text-purple-400 mb-4 border border-[#630ED4]/15">
            <Users className="h-3.5 w-3.5" />
            <span>Interactive Mentor Matcher</span>
          </div>
          <h2 className="text-3xl font-sans font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white sm:text-4xl">
            Match with Global Leaders
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 font-medium">
            Select a world-class female leader in STEM, Enterprise, or Academic tracks. Submit a mentorship registration form to receive an immediate connection response.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="glass rounded-[28px] p-6 mb-10 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between border border-[#1A1A1A]/5">
          
          {/* Keyword Search input */}
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              id="mentor_search_input"
              type="text"
              placeholder="Search mentors by expertise, role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-slate-200 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs text-[#1A1A1A] dark:text-white outline-none focus:ring-2 focus:ring-[#630ED4] transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-4 w-full md:w-auto items-center justify-end">
            {/* Specialty Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                id="mentor_filter_specialty"
                value={selectedExpertise}
                onChange={(e) => setSelectedExpertise(e.target.value)}
                className="bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 outline-none focus:ring-2 focus:ring-[#630ED4] font-bold uppercase tracking-wider"
              >
                {specialties.map(spec => (
                  <option key={spec} value={spec}>{spec === 'All' ? 'All Specialities' : spec}</option>
                ))}
              </select>
            </div>

            {/* Country Filter */}
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              <select
                id="mentor_filter_country"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs text-slate-700 dark:text-slate-200 px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 outline-none focus:ring-2 focus:ring-[#630ED4] font-bold uppercase tracking-wider"
              >
                {countries.map(c => (
                  <option key={c} value={c}>{c === 'All' ? 'All Countries' : c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Mentors Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredMentors.length > 0 ? (
            filteredMentors.map((mentor) => (
              <div
                id={`mentor_card_${mentor.id}`}
                key={mentor.id}
                className="glass rounded-[32px] p-6 shadow-sm flex flex-col justify-between transition-transform hover:scale-[1.02] hover:shadow-lg duration-300 border border-[#1A1A1A]/5"
              >
                <div>
                  <div className="relative mb-5">
                    <img
                      src={mentor.imageUrl}
                      alt={mentor.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-48 object-cover rounded-[20px]"
                    />
                    <span className="absolute bottom-3 right-3 text-[9px] font-bold tracking-wider uppercase text-white bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-purple-300" />
                      {mentor.country}
                    </span>
                  </div>

                  <h3 className="text-xl font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white leading-none">{mentor.name}</h3>
                  <p className="text-xs text-[#630ED4] dark:text-purple-400 font-bold uppercase tracking-wider mt-1.5">{mentor.role}</p>
                  <p className="text-[10px] font-mono text-slate-450 dark:text-slate-400 mt-1 uppercase tracking-widest">{mentor.company}</p>

                  <p className="text-xs text-slate-650 dark:text-slate-300 mt-3 line-clamp-3 leading-relaxed">
                    {mentor.bio}
                  </p>

                  {/* Expertise tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {mentor.expertise.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[9px] font-bold uppercase tracking-wider text-slate-500 bg-[#1A1A1A]/5 dark:bg-slate-800/85 dark:text-slate-400 px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1A1A1A]/10 dark:border-slate-800/80">
                  <button
                    id={`apply_mentor_btn_${mentor.id}`}
                    onClick={() => setApplyingMentorId(mentor.id)}
                    className="w-full py-3 text-xs text-center font-bold uppercase tracking-widest bg-[#630ED4] hover:bg-purple-700 text-white rounded-full transition-all"
                  >
                    Apply for Mentorship
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
              <Users className="h-10 w-10 text-slate-350 dark:text-slate-600 mx-auto mb-3" />
              <span className="block text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                No mentors found matching criteria
              </span>
              <p className="text-xs text-slate-400 mt-1">
                Try broadening your filters or search keywords.
              </p>
            </div>
          )}
        </div>

        {/* Mentorship Application Dialog Form */}
        <AnimatePresence>
          {applyingMentorId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
              <motion.div
                id="mentorship_application_modal"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="glass rounded-[40px] p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-slate-900 dark:text-white border border-[#1A1A1A]/15"
              >
                {/* Close Button */}
                <button
                  id="close_apply_modal"
                  onClick={handleReset}
                  className="absolute top-4 right-4 p-2.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                {submitStatus === 'idle' && (
                  <>
                    <div className="mb-6 flex gap-3 items-center">
                      <div className="w-12 h-12 bg-[#630ED4] text-white rounded-full flex items-center justify-center shadow-xs">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold text-[#630ED4] dark:text-purple-400 tracking-widest block font-mono">
                          Mentorship Matching Sandbox
                        </span>
                        <h4 className="text-xl font-black uppercase tracking-tight">Apply for Guidance</h4>
                      </div>
                    </div>

                    <form
                      onSubmit={(e) => {
                        const m = MENTORS.find(mentor => mentor.id === applyingMentorId);
                        handleApplySubmit(e, m?.name || 'Mentor');
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                          Mentee Name
                        </label>
                        <input
                          id="mentee_name_input"
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Your real or preferred name"
                          className="w-full px-5 py-3 rounded-full border border-slate-205 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs focus:ring-2 focus:ring-[#630ED4] outline-none transition-all text-[#1A1A1A] dark:text-white"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-2">
                          <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                            Contact Email
                          </label>
                          <input
                            id="mentee_email_input"
                            type="email"
                            required
                            value={studentEmail}
                            onChange={(e) => setStudentEmail(e.target.value)}
                            placeholder="e.g. mentee@domain.com"
                            className="w-full px-5 py-3 rounded-full border border-slate-250 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs focus:ring-2 focus:ring-[#630ED4] outline-none transition-all text-[#1A1A1A] dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                            Age
                          </label>
                          <input
                            id="mentee_age_input"
                            type="number"
                            min="10"
                            max="30"
                            required
                            value={studentAge}
                            onChange={(e) => setStudentAge(Number(e.target.value))}
                            className="w-full px-5 py-3 rounded-full border border-slate-250 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs focus:ring-2 focus:ring-[#630ED4] outline-none transition-all text-[#1A1A1A] dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-widest mb-1.5">
                          Describe your learning goals &amp; why you wish to pair
                        </label>
                        <textarea
                          id="mentee_goals_input"
                          required
                          rows={4}
                          value={interestsMsg}
                          onChange={(e) => setInterestsMsg(e.target.value)}
                          placeholder="What inspires you? What projects do you want to build?"
                          className="w-full px-5 py-4 rounded-[20px] border border-slate-250 dark:border-slate-800 bg-[#FCFAF7]/50 dark:bg-slate-950 text-xs focus:ring-2 focus:ring-[#630ED4] outline-none transition-all resize-none text-[#1A1A1A] dark:text-white"
                        />
                      </div>

                      <div className="p-4 bg-[#630ED4]/10 dark:bg-purple-950/20 rounded-2xl border border-[#630ED4]/15">
                        <p className="text-[10px] text-slate-500 leading-relaxed font-mono uppercase tracking-wider">
                          Selected Mentor: <span className="font-bold text-slate-800 dark:text-slate-200 font-sans normal-case block mt-0.5">
                            {MENTORS.find(m => m.id === applyingMentorId)?.name} &bull; {MENTORS.find(m => m.id === applyingMentorId)?.role}
                          </span>
                        </p>
                      </div>

                      <button
                        id="submit_application_btn"
                        type="submit"
                        className="w-full py-3.5 bg-[#630ED4] hover:bg-purple-700 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Submit Secure Request
                      </button>
                    </form>
                  </>
                )}

                {submitStatus === 'matching' && (
                  <div className="text-center py-12 space-y-6">
                    <RefreshCw className="h-10 w-10 text-[#630ED4] animate-spin mx-auto" />
                    <div>
                      <h4 className="text-lg font-black uppercase tracking-tight">Initiating Realtime Matching...</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
                        Analyzing expertise alignments, calculating timezone intersections, and coordinating calendar slot allocations...
                      </p>
                    </div>
                  </div>
                )}

                {submitStatus === 'matched' && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200/20">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h4 className="text-2xl font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white">Pairing Confirmed!</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                        Your connection request has been logged and accepted successfully.
                      </p>
                    </div>

                    {/* AI Advisor Response */}
                    <div className="bg-purple-50 dark:bg-purple-950/20 rounded-[24px] p-5 border border-[#630ED4]/15">
                      <div className="flex gap-2 items-center text-[9px] font-bold text-[#630ED4] dark:text-purple-400 uppercase tracking-widest mb-2 font-mono">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Interactive Guidance Response</span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed font-semibold">
                        &ldquo;{customAIResponse}&rdquo;
                      </p>
                    </div>

                    <div className="border-t border-[#1A1A1A]/10 dark:border-slate-800 pt-5 space-y-3">
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/50 dark:text-slate-400 font-mono">Next Milestones:</h5>
                      <div className="flex items-start gap-3 text-xs">
                        <span className="inline-flex h-5 w-5 rounded-full bg-[#630ED4] text-[10px] items-center justify-center text-white font-bold shrink-0">1</span>
                        <span className="text-slate-600 dark:text-slate-300 font-medium">Receive formal calendar link inside 24 hours.</span>
                      </div>
                      <div className="flex items-start gap-3 text-xs">
                        <span className="inline-flex h-5 w-5 rounded-full bg-[#630ED4] text-[10px] items-center justify-center text-[#FCFAF7] font-bold shrink-0">2</span>
                        <span className="text-slate-600 dark:text-slate-300 font-medium">Obtain visual digital handbook guide.</span>
                      </div>
                    </div>

                    <button
                      id="reset_apply_btn"
                      onClick={handleReset}
                      className="w-full py-3.5 bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#1A1A1A] dark:text-slate-200 text-xs font-bold uppercase tracking-widest rounded-full transition-all text-center"
                    >
                      Return to Finder
                    </button>
                  </div>
                )}

              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
