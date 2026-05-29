/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Globe, GraduationCap, School, Users, Landmark, Library, Milestone } from 'lucide-react';

interface RegionalBreakdown {
  region: string;
  girlsEmpowered: number;
  activeUnits: number;
  focusStream: string;
  progressPercent: number;
}

export default function ImpactStats() {
  const [activeTab, setActiveTab] = useState<'global' | 'regional'>('global');
  const [animatedEmpowered, setAnimatedEmpowered] = useState<number>(115000);
  const [animatedSchools, setAnimatedSchools] = useState<number>(1200);

  // Soft increment numbers on load for modern feel
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedEmpowered(120850);
      setAnimatedSchools(1430);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const regions: RegionalBreakdown[] = [
    {
      region: 'Northern India (Punjab, Haryana, Delhi NCR)',
      girlsEmpowered: 58200,
      activeUnits: 640,
      focusStream: 'Free Pads & Awareness Workshops',
      progressPercent: 96
    },
    {
      region: 'Western India (Rajasthan, Gujarat)',
      girlsEmpowered: 34100,
      activeUnits: 410,
      focusStream: 'Dignity Kits & Hygiene Camps',
      progressPercent: 91
    },
    {
      region: 'Central & Eastern India (UP, Bihar, Odisha)',
      girlsEmpowered: 28550,
      activeUnits: 380,
      focusStream: 'School Sanitation Initiatives',
      progressPercent: 87
    }
  ];

  return (
    <section id="impact" className="py-24 px-6 bg-[#FCFAF7] dark:bg-slate-950 transition-colors duration-300 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#630ED4]/10 text-[#630ED4] dark:bg-purple-950/60 dark:text-purple-400 mb-4 border border-[#630ED4]/15">
              <Milestone className="h-3.5 w-3.5" />
              <span>Measurable Transparency</span>
            </div>
            <h2 className="text-3xl font-sans font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white sm:text-4xl">
              Audited Indian Footprint
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-xl">
              We focus on structural transparency and real-world verified metrics. Track our Indian school presence and region-wise distributions below.
            </p>
          </div>

          {/* Toggle buttons */}
          <div className="flex p-1 bg-[#1A1A1A]/5 dark:bg-slate-900 rounded-full border border-[#1A1A1A]/10 dark:border-slate-800 self-start md:self-auto">
            <button
              id="btn_stats_global"
              onClick={() => setActiveTab('global')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full transition-all ${
                activeTab === 'global'
                  ? 'bg-[#630ED4] text-white shadow-md'
                  : 'text-[#1A1A1A]/70 dark:text-slate-300 hover:text-[#1A1A1A]'
              }`}
            >
              Core Statistics
            </button>
            <button
              id="btn_stats_regional"
              onClick={() => setActiveTab('regional')}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-full transition-all ${
                activeTab === 'regional'
                  ? 'bg-[#630ED4] text-white shadow-md'
                  : 'text-[#1A1A1A]/70 dark:text-slate-300 hover:text-[#1A1A1A]'
              }`}
            >
              Regional Allocations
            </button>
          </div>
        </div>

        {activeTab === 'global' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Bento Grid Item 1: Giant Indicator */}
            <div className="md:col-span-2 bg-gradient-to-br from-[#630ED4] to-indigo-900 rounded-[40px] p-8 text-white shadow-xl flex flex-col justify-between h-72">
              <div className="p-3 bg-white/10 rounded-full w-fit">
                <GraduationCap className="h-6 w-6 text-purple-200" />
              </div>
              <div>
                <span className="block text-5xl sm:text-6xl font-sans font-black tracking-tight transition-transform duration-700">
                  {animatedEmpowered.toLocaleString()}+
                </span>
                <h3 className="text-xl font-bold uppercase tracking-tight mt-1">Girls Helped Across India</h3>
                <p className="text-xs text-purple-200/85 mt-2 leading-relaxed">
                  Through free monthly sanitary pad distributions, active menstrual hygiene seminars, dignity kits, and health camps.
                </p>
              </div>
            </div>

            {/* Bento Grid Item 2 */}
            <div className="glass rounded-[40px] p-8 shadow-xs flex flex-col justify-between h-72">
              <div className="p-3 bg-purple-100 dark:bg-purple-950/40 rounded-full w-fit">
                <School className="h-6 w-6 text-[#630ED4] dark:text-purple-400" />
              </div>
              <div>
                <span className="block text-5xl font-mono text-[#1A1A1A] dark:text-white font-black tracking-tight">
                  {animatedSchools}
                </span>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-slate-200 mt-2">Operational School Hubs</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Underprivileged government and municipal schools where we run active workshops and distribute kits.
                </p>
              </div>
            </div>

            {/* Bento Grid Item 3 */}
            <div className="glass rounded-[40px] p-8 shadow-xs flex flex-col justify-between h-72">
              <div className="p-3 bg-purple-100 dark:bg-purple-950/40 rounded-full w-fit">
                <Globe className="h-6 w-6 text-[#630ED4] dark:text-purple-400" />
              </div>
              <div>
                <span className="block text-5xl font-sans text-[#1A1A1A] dark:text-white font-black tracking-tight">
                  8
                </span>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-slate-200 mt-2">Indian States</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Active campaigns spanning Northern, Western, Central, and Eastern regions with field teams delivering direct support.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'regional' && (
          <div className="space-y-6">
            {regions.map((reg, idx) => (
              <div
                id={`regional_card_${idx}`}
                key={reg.region}
                className="glass rounded-[32px] p-8 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                {/* Region title */}
                <div className="md:col-span-3">
                  <h3 className="text-base font-extrabold uppercase text-[#1A1A1A] dark:text-white">{reg.region}</h3>
                  <div className="flex gap-2 items-center mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <span className="font-bold text-[#630ED4] dark:text-purple-400">{reg.activeUnits} Hubs</span>
                    <span>&bull;</span>
                    <span>Active stream</span>
                  </div>
                </div>

                {/* Main focus channel banner */}
                <div className="md:col-span-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#630ED4] bg-[#630ED4]/10 dark:bg-purple-950/40 dark:text-purple-400 px-4 py-1.5 rounded-full inline-block">
                    {reg.focusStream}
                  </span>
                </div>

                {/* Absolute Volume */}
                <div className="md:col-span-2">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">Enrolled Girls:</span>
                  <span className="text-2xl font-black text-[#1A1A1A] dark:text-white">
                    {reg.girlsEmpowered.toLocaleString()}
                  </span>
                </div>

                {/* Progress bar visual */}
                <div className="md:col-span-4">
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-slate-500 font-medium uppercase tracking-wider text-[10px]">Resources Deployed</span>
                    <span className="font-bold text-[#630ED4] dark:text-purple-400">{reg.progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#1A1A1A]/5 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="bg-[#630ED4] h-full rounded-full transition-all duration-1000"
                      style={{ width: `${reg.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
