'use client';

import { Zap, Droplet, Hammer, Smartphone, Wind, Trees, ArrowUpRight } from 'lucide-react';

const SERVICES_DATA = [
  {
    icon: Zap,
    title: 'Electrical Engineering & Smart Grid',
    description: 'From panel upgrades to full Lutron smart-home lighting integrations. EV charging and clean safety auditing.',
    color: 'from-amber-400 to-orange-500',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  {
    icon: Droplet,
    title: 'Sewer & Main Line Plumbing',
    description: 'Expert excavation, hydro-jetting, trenchless sewer pipe lining, and high-efficiency gas water heaters.',
    color: 'from-sky-400 to-blue-500',
    bgColor: 'rgba(14, 165, 233, 0.1)',
  },
  {
    icon: Hammer,
    title: 'Custom Construction & Framing',
    description: 'Modern room additions, wall layout re-framing, dry-walling, and high-end modern bathroom tiling.',
    color: 'from-indigo-400 to-violet-500',
    bgColor: 'rgba(99, 102, 241, 0.1)',
  },
  {
    icon: Smartphone,
    title: 'Smart Automation & AV Integration',
    description: 'Whole-house multi-room audio, customized secure camera grids, smart locks and network installations.',
    color: 'from-fuchsia-400 to-pink-500',
    bgColor: 'rgba(217, 70, 239, 0.1)',
  },
  {
    icon: Wind,
    title: 'Advanced HVAC Systems & Ducting',
    description: 'Smart thermostat integrations, high-efficiency heat pumps, duct sealing and customized ventilation mapping.',
    color: 'from-emerald-400 to-teal-500',
    bgColor: 'rgba(16, 185, 129, 0.1)',
  },
  {
    icon: Trees,
    title: 'Cedar Carpentry & Outdoor Decks',
    description: 'Custom pergolas, pressure-treated cedar decks, horizontal fencing systems, and custom patio extensions.',
    color: 'from-lime-400 to-green-500',
    bgColor: 'rgba(132, 204, 22, 0.1)',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-900 text-white relative">
      {/* Dynamic light bubble */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Professional Offerings
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            High-Fidelity Services Managed By Vetted Masters
          </p>
          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            Whether you need emergency residential services or complex home automation overhauls, our platform houses elite contractors equipped for every phase.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div 
                key={idx}
                className="group relative p-8 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-indigo-500/30 transition-all duration-300 hover:translate-y-[-4px] shadow-lg flex flex-col justify-between overflow-hidden"
              >
                {/* Visual hover glow */}
                <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/0 via-indigo-500/10 to-violet-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-6 relative z-10">
                  {/* Icon Badge */}
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center border border-slate-800"
                    style={{ backgroundColor: srv.bgColor }}
                  >
                    <Icon className="w-6 h-6 text-slate-100" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors flex items-center gap-1">
                      {srv.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed font-light">
                      {srv.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 relative z-10 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 group-hover:text-indigo-300 transition-colors mt-6">
                  <span>Explore Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
