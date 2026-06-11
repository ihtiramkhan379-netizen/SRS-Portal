import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, GraduationCap, Sparkles, BookOpen, User } from 'lucide-react';

interface JuryMember {
  id: number;
  name: string;
  role: string;
  inst: string;
  initials: string;
  colorGrad: string;
  credentials: string[];
  bio: string;
  researchFocus: string;
}

const juryMembers: JuryMember[] = [
  {
    id: 1,
    name: 'Ihtiram Ullah',
    role: 'President of Student Research Society',
    inst: 'Gomal Medical College',
    initials: 'IU',
    colorGrad: 'from-orange-500 via-amber-500 to-rose-500',
    credentials: ['MRDP Project Director', 'Founder, Student Research Society', 'Lead Coordinator - GMC Symposia'],
    bio: 'Ihtiram leads the SRS Core Team with a vision of embedding clinical research culture early in undergraduate medical careers.',
    researchFocus: 'Clinical Research Infrastructure, Medical Pedagogy'
  },
  {
    id: 2,
    name: 'Noor Fatima',
    role: 'Vice President of Student Research Society',
    inst: 'Gomal Medical College',
    initials: 'NF',
    colorGrad: 'from-violet-500 via-fuchsia-500 to-indigo-600',
    credentials: ['Scientific Editor', 'Lead Strategic Coordinator, SRS', 'Co-Founder of Research forums'],
    bio: 'Noor oversees the strategic division, planning national-level medical symposiums and managing training protocols for SRS candidates.',
    researchFocus: 'Oncology Therapeutics, Peer Research Frameworks'
  },
  {
    id: 3,
    name: 'Aitezaz Hassan',
    role: 'Vice President of SRS',
    inst: 'Gomal Medical College',
    initials: 'AH',
    colorGrad: 'from-cyan-400 via-teal-500 to-emerald-500',
    credentials: ['Executive Panel Coordinator', 'Senior Editorial Board Chair', 'Research Consultant'],
    bio: 'Aitezaz steers clinical studies workshops, co-organizing academic day events and helping guide original article reviews.',
    researchFocus: 'Cardiology Diagnostics, Research Guidelines'
  },
  {
    id: 4,
    name: 'Rahim Ullah',
    role: 'General Secretary',
    inst: 'Gomal Medical College',
    initials: 'RU',
    colorGrad: 'from-pink-400 via-rose-500 to-amber-500',
    credentials: ['Chief Administrative Liaison', 'Budgetary Affairs Overseer', 'Operational Director'],
    bio: 'Rahim is the operational anchor of SRS, managing institutional collaboration channels and general communication frameworks.',
    researchFocus: 'Public Health, Medical Ethics & Governance'
  },
  {
    id: 5,
    name: 'Muhammad Saif Ur Rehman',
    role: 'Head Decor and Design',
    inst: 'Gomal Medical College',
    initials: 'MS',
    colorGrad: 'from-emerald-400 via-teal-500 to-indigo-500',
    credentials: ['Visual Branding Director', 'Space Design Specialist', 'Exhibition Coordinator'],
    bio: 'Muhammad Saif designs immersive, modern visual panels and decorative themes that transform research forums into masterpieces.',
    researchFocus: 'Visual Medical Communication, Architectural Design'
  },
  {
    id: 6,
    name: 'Asma Basharat',
    role: 'Head Decor and Design',
    inst: 'Gomal Medical College',
    initials: 'AB',
    colorGrad: 'from-purple-500 via-pink-500 to-rose-400',
    credentials: ['Co-Director, Creative Space', 'Graphics Consultant', 'Exposition Design Board'],
    bio: 'Asma curates beautiful, minimalistic digital presentation frames and event graphics that enhance the Research Day aesthetic.',
    researchFocus: 'Graphic User Interfaces in Medicine, Color Theory'
  },
  {
    id: 7,
    name: 'Meshaim Ehsan',
    role: 'Head Workshop and Journal Club',
    inst: 'Gomal Medical College',
    initials: 'ME',
    colorGrad: 'from-amber-400 via-orange-500 to-rose-600',
    credentials: ['Medical Seminar Facilitator', 'Journal Archives Curator', 'Academic Speaker Trainer'],
    bio: 'Meshaim organizes rigorous journal clubs and hands-on workshops instructing peers on research methodology & literature analysis.',
    researchFocus: 'Evidence-Based Medicine, Systematic Reviews'
  },
  {
    id: 8,
    name: 'Muhammad Younas',
    role: 'Head Outreach and Collaboration',
    inst: 'Gomal Medical College',
    initials: 'MY',
    colorGrad: 'from-blue-400 via-teal-500 to-emerald-500',
    credentials: ['Inter-Institutional Representative', 'Public Relations Specialist', 'Corporate Liaison'],
    bio: 'Younas expands SRS scientific collaborations by building networks with regional hospitals and healthcare academies.',
    researchFocus: 'Epidemiological Outreach, Collaborative Health'
  },
  {
    id: 9,
    name: 'Danyal Khan',
    role: 'Head Clinical Studies',
    inst: 'Gomal Medical College',
    initials: 'DK',
    colorGrad: 'from-indigo-400 via-violet-500 to-purple-600',
    credentials: ['Clinical Research Investigator', 'Institutional Review Board Liaison', 'Hospital Audit Facilitator'],
    bio: 'Danyal directs medical cohorts in hospital research, conducting data audits, and coordinating with senior medical registrars.',
    researchFocus: 'Internal Medicine, Observational Studies'
  },
  {
    id: 10,
    name: 'Muhammad Sharjeel',
    role: 'Head SRMA',
    inst: 'Gomal Medical College',
    initials: 'MS',
    colorGrad: 'from-cyan-500 via-blue-500 to-indigo-600',
    credentials: ['Systematic Review Specialist', 'Statistics & Meta-Analysis Advisor', 'Peer Tutor'],
    bio: 'Muhammad Sharjeel leads training workshops in Systematic Reviews and Meta-Analyses (SRMA), guiding data calculations.',
    researchFocus: 'Meta-Analysis, Medical Biostatistics'
  },
  {
    id: 11,
    name: 'Sheikh Abdurehman',
    role: 'Head of Media',
    inst: 'Gomal Medical College',
    initials: 'SA',
    colorGrad: 'from-rose-500 via-red-500 to-orange-500',
    credentials: ['Director of Media, SRS', 'Audio-Visual Tech Strategist', 'Social Communications Lead'],
    bio: 'Sheikh Abdurehman oversees visual capturing, live photography streams, and medical video logs for the research society.',
    researchFocus: 'Telecommunication, Digital Medical Media'
  }
];

interface JuryGridProps {
  theme: 'deep' | 'light';
}

export default function JuryGrid({ theme }: JuryGridProps) {
  const isLight = theme === 'light';
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-20 px-4" id="jury">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-xs font-semibold tracking-wider uppercase mb-3 font-mono"
          >
            <Award className="w-3.5 h-3.5" /> Organized By
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-3xl md:text-5xl font-extrabold font-display tracking-tight transition-colors duration-500 ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
          >
            SRS Core Team
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`max-w-xl mx-auto mt-4 text-sm md:text-base transition-colors duration-500 ${
              isLight ? 'text-slate-600' : 'text-slate-300'
            }`}
          >
            The dedicated organizing core of Gomal Medical College Student Research Society steering the Annual Research Day 26. Hover each team member card to reveal their roles.
          </motion.p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {juryMembers.map((member) => (
            <motion.div
              key={member.id}
              className={`relative h-[480px] w-full cursor-pointer rounded-2xl overflow-hidden shadow-glass flex flex-col justify-between border transition-colors duration-500 ${
                isLight 
                  ? 'bg-white/80 border-slate-200/60 hover:bg-white hover:border-slate-350 shadow-slate-200/30' 
                  : 'glass-panel border-white/5 hover:border-white/25'
              }`}
              onMouseEnter={() => setHoveredId(member.id)}
              onMouseLeave={() => setHoveredId(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: member.id * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                rotate: 1.5,
                transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              {/* Outer standard card design */}
              <div className="p-6 flex-1 flex flex-col justify-between z-10">
                {/* Upper Avatar & Initials and Inst */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className={`text-[10px] font-mono font-bold uppercase py-1 px-2.5 rounded-md border ${
                      isLight 
                        ? 'bg-slate-100 border-slate-200 text-slate-600' 
                        : 'bg-white/5 border-white/5 text-slate-300'
                    }`}>
                      {member.inst}
                    </span>
                    <Sparkles className={`w-4 h-4 ${isLight ? 'text-slate-400' : 'text-slate-550'}`} />
                  </div>

                  {/* Gradient Avatar circle */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${member.colorGrad} p-[3px] shadow-lg mb-4`}>
                    <div className="w-full h-full bg-[#05060c] rounded-xl flex items-center justify-center text-white relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-tr opacity-25" />
                      <span className="text-2xl font-extrabold font-display tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-indigo-100">
                        {member.initials}
                      </span>
                    </div>
                  </div>

                  <h3 className={`text-xl font-bold font-display leading-tight transition-colors duration-350 ${
                    isLight ? 'text-slate-850' : 'text-white'
                  }`}>
                    {member.name}
                  </h3>
                  <p className={`text-xs font-mono font-bold mt-1 uppercase tracking-wider ${
                    isLight ? 'text-indigo-650' : 'text-indigo-400'
                  }`}>
                    {member.role}
                  </p>
                </div>

                {/* Quick Info Box at card bottom */}
                <div className={`mt-6 pt-4 border-t ${
                  isLight ? 'border-slate-150' : 'border-white/5'
                }`}>
                  <div className={`flex items-center gap-1.5 text-[10px] font-mono font-bold ${
                    isLight ? 'text-indigo-650' : 'text-indigo-400'
                  }`}>
                    Hover to Reveal Bio <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </div>

              {/* Colorful Liquid Overlay panel that slides & expansions on hover */}
              <AnimatePresence>
                {hoveredId === member.id && (
                  <motion.div
                    initial={{ clipPath: 'circle(0% at 50% 10%)', opacity: 0 }}
                    animate={{ 
                      clipPath: 'circle(150% at 50% 10%)', 
                      opacity: 1,
                      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } 
                    }}
                    exit={{ 
                      clipPath: 'circle(0% at 50% 10%)', 
                      opacity: 0,
                      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } 
                    }}
                    className={`absolute inset-0 bg-gradient-to-br ${member.colorGrad} text-white p-6 flex flex-col justify-between z-20 shadow-inner`}
                  >
                    {/* Upper Liquid Header */}
                    <div>
                      <div className="flex items-center justify-between mb-4 border-b border-white/20 pb-3">
                        <span className="text-xs font-mono font-semibold tracking-wider text-white/90">
                          Panel Credentials
                        </span>
                        <GraduationCap className="w-5 h-5 text-white/90" />
                      </div>

                      <h4 className="text-lg font-bold font-display leading-tight">{member.name}</h4>
                      <p className="text-xs text-amber-100 font-mono font-medium mb-4">{member.role}</p>

                      {/* Credentials list */}
                      <div className="space-y-2 mt-4">
                        {member.credentials.map((cred, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-white/95 leading-snug">
                            <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-200" />
                            <span>{cred}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Bio Section */}
                    <div className="mt-6 pt-4 border-t border-white/20">
                      <p className="text-xs text-white/90 leading-relaxed italic line-clamp-5">
                       "{member.bio}"
                      </p>
                      <div className="mt-3 flex items-center gap-1 text-[10px] font-mono text-amber-200 uppercase font-semibold">
                        <Sparkles className="w-3 h-3" /> Evaluating Day Active
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
