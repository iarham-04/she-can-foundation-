/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Sparkles, Award } from 'lucide-react';
import { SUCCESS_STORIES } from '../data/mockData';

export default function SuccessStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextStory = () => {
    setActiveIndex((prev) => (prev + 1) % SUCCESS_STORIES.length);
  };

  const prevStory = () => {
    setActiveIndex((prev) => (prev - 1 + SUCCESS_STORIES.length) % SUCCESS_STORIES.length);
  };

  const current = SUCCESS_STORIES[activeIndex];

  return (
    <section id="stories" className="py-24 px-6 bg-[#FCFAF7] dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden z-10">
      {/* Decorative gradient blur blobs */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-400/10 dark:bg-purple-950/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto">
        
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#630ED4]/10 text-[#630ED4] dark:bg-purple-950/60 dark:text-purple-400 mb-4 border border-[#630ED4]/15">
            <Quote className="h-3.5 w-3.5" />
            <span>Success Showcases</span>
          </div>
          <h2 className="text-3xl font-sans font-black uppercase tracking-tight text-[#1A1A1A] dark:text-white sm:text-4xl">
            Inspirational Journeys &amp; Stories
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Read directly about the young women rewriting statistical expectations using skills acquired through our collaborative platforms.
          </p>
        </div>

        {/* Carousel block */}
        <div className="relative glass rounded-[40px] p-8 sm:p-12 shadow-xl transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Student photo */}
            <div className="md:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#630ED4]/20 to-transparent rounded-[24px]" />
              <img
                src={current.imageUrl}
                alt={current.name}
                referrerPolicy="no-referrer"
                className="w-full aspect-square md:aspect-[4/5] object-cover rounded-[24px] border-4 border-white dark:border-slate-800 shadow-md"
              />
              <span className="absolute top-4 left-4 bg-[#630ED4] text-white font-sans font-black text-[10px] uppercase tracking-wider px-4 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                <Award className="h-3.5 w-3.5" />
                {current.program}
              </span>
            </div>

            {/* Student text/testimonial quote */}
            <div className="md:col-span-7 flex flex-col justify-between h-full space-y-6">
              <div>
                <Quote className="h-10 w-10 text-purple-200 dark:text-purple-900 fill-current mb-4" />
                <blockquote className="text-lg text-slate-700 dark:text-slate-200 font-medium leading-relaxed italic">
                  &ldquo;{current.story}&rdquo;
                </blockquote>
              </div>

              <div>
                <span className="block text-2xl font-black text-[#1A1A1A] dark:text-white">
                  {current.name}
                </span>
                <span className="block text-[10px] font-bold text-[#630ED4] dark:text-purple-400 mt-1 uppercase tracking-widest font-mono">
                  {current.currentStatus}
                </span>
                <span className="block text-xs text-slate-400 mt-0.5 font-mono">
                  Age: {current.age} &bull; Country: {current.country}
                </span>
              </div>
            </div>

          </div>

          {/* Controls indicators buttons */}
          <div className="absolute right-8 bottom-8 flex gap-2">
            <button
              id="carousel_prev_btn"
              onClick={prevStory}
              className="p-3 rounded-full bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 dark:bg-slate-800 text-[#1A1A1A] dark:text-slate-200 border border-transparent dark:border-slate-700 transition-colors cursor-pointer"
              title="Previous testimony"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              id="carousel_next_btn"
              onClick={nextStory}
              className="p-3 rounded-full bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 dark:bg-slate-800 text-[#1A1A1A] dark:text-slate-200 border border-transparent dark:border-slate-700 transition-colors cursor-pointer"
              title="Next testimony"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Small Dot Markers */}
        <div className="flex justify-center gap-2 mt-6">
          {SUCCESS_STORIES.map((_, idx) => (
            <button
              id={`story_dot_${idx}`}
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-350 ${
                activeIndex === idx ? 'w-8 bg-[#630ED4]' : 'w-2 bg-slate-200 dark:bg-slate-800'
              }`}
              title={`Go to story ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
