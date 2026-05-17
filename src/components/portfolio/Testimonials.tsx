'use client';

import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    quote: "BuildLink completely changed how I hire for home upgrades. The escrow system took away all the anxiety. I paid our electrical contractor exactly when each milestone was met and checked off. Outstanding experience!",
    author: "Elena Rostova",
    role: "Homeowner in West Lake",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120",
    rating: 5
  },
  {
    quote: "As a contractor, cashflow is everything. With BuildLink, I know the client has already funded the milestone in escrow before I start work. No more chasing down invoices or waiting 30 days for payment checks.",
    author: "Dave Miller",
    role: "Founder, Apex Electrics",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120",
    rating: 5
  },
  {
    quote: "The interactive project timeline kept us perfectly aligned. I could see photos of the bathroom tile progression while traveling. The interface feels premium and is incredibly easy to navigate.",
    author: "Jonathan Pierce",
    role: "Property Investor",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-violet-400">
            Success Stories
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Backed By Thousands of Verified Reviews
          </p>
          <p className="text-slate-400 font-light leading-relaxed">
            Hear from homeowners, real estate investors, and elite contractors who have simplified their workflow on BuildLink.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, idx) => (
            <div 
              key={idx}
              className="p-8 rounded-2xl bg-slate-950/40 border border-slate-800 flex flex-col justify-between relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-800/80 pointer-events-none" />

              <div className="space-y-6">
                {/* Rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed font-light italic">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-800/60 mt-8">
                <img 
                  className="w-10 h-10 rounded-full object-cover border border-indigo-500/20"
                  src={rev.avatar} 
                  alt={rev.author} 
                />
                <div>
                  <div className="text-sm font-semibold text-white">
                    {rev.author}
                  </div>
                  <div className="text-xs text-slate-400">
                    {rev.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
