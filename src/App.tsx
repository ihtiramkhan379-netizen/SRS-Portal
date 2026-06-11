import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Calendar, Award, BookOpen, Clock, ChevronDown, 
  ArrowRight, ShieldCheck, HeartPulse, GraduationCap, ChevronUp, Sun, Moon
} from 'lucide-react';

import BackgroundMesh from './components/BackgroundMesh';
import Countdown from './components/Countdown';
import BentoActionHub from './components/BentoActionHub';
import Schedule from './components/Schedule';
import VenueFloorPlan from './components/VenueFloorPlan';
import JuryGrid from './components/JuryGrid';
import SocietyLogo from './components/SocietyLogo';
import CertificateHub from './components/CertificateHub';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [theme, setTheme] = useState<'deep' | 'light'>('deep');
  const isLight = theme === 'light';

  // Handle scroll trigger style events
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`relative min-h-screen transition-colors duration-500 font-sans selection:bg-indigo-500/35 selection:text-white ${
      isLight ? 'text-slate-800 bg-[#f1f5f9]' : 'text-slate-100 bg-[#06070d]'
    }`}>
      {/* Background gradients and floating meshes */}
      <BackgroundMesh theme={theme} />

      {/* Navigation Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled 
            ? isLight 
              ? 'bg-white/85 border-b border-slate-200/80 shadow-md backdrop-blur-xl py-3'
              : 'glass-panel py-3 shadow-lg border-b border-white/5 backdrop-blur-xl bg-[#080916]/40' 
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo Brand */}
          <div 
            onClick={() => scrollToSection('top')} 
            className="flex items-center cursor-pointer group"
          >
            <SocietyLogo size={45} showText={true} className={isLight ? 'text-slate-900' : 'text-white'} />
          </div>

          {/* Desktop Navigation Link badges */}
          <nav className="hidden md:flex items-center gap-2.5">
            {[
              { label: 'Academic Hub', id: 'dashboard' },
              { label: 'Scientific Schedule', id: 'schedule' },
              { label: 'Certificate Desk', id: 'certificates' },
              { label: 'SRS Team', id: 'jury' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer relative overflow-hidden backdrop-blur-md ${
                  isLight 
                    ? 'text-slate-705 bg-white/45 border border-slate-200/60 hover:bg-white/80 hover:scale-105 hover:shadow-sm' 
                    : 'text-slate-300 bg-white/5 border border-white/5 hover:bg-white/15 hover:scale-105 hover:shadow-lg hover:shadow-white/5 hover:border-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Call / Theme Switcher Cluster */}
          <div className="flex items-center gap-3">
            {/* Theme switcher toggle button */}
            <button
              onClick={() => setTheme(theme === 'deep' ? 'light' : 'deep')}
              type="button"
              className={`p-2.5 rounded-xl border transition-all duration-305 shadow-sm cursor-pointer ${
                isLight 
                  ? 'bg-white border-slate-200 hover:bg-slate-50 text-indigo-650 hover:text-indigo-805' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10 text-amber-400 hover:text-amber-300'
              }`}
              title={isLight ? 'Switch to Deep Space Theme' : 'Switch to Light Crystalline Theme'}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              onClick={() => scrollToSection('dashboard')}
              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-xl text-xs font-bold font-mono uppercase tracking-wide hover:from-orange-600 hover:to-rose-600 hover:shadow-lg hover:shadow-orange-550/20 transition-all duration-300 cursor-pointer"
            >
              Register Pass
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Welcome Intro Section */}
      <main id="top" className="pt-28 pb-16 md:pt-36">
        <section className="px-4 text-center max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Scientific Society Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center gap-2 px-3 py-1 border rounded-full shadow-lg text-xs font-semibold tracking-wider uppercase mb-6 font-mono transition-colors duration-500 ${
              isLight 
                ? 'bg-white/80 border-slate-205 text-slate-700' 
                : 'bg-white/5 border-white/10 text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-spin-slow" />
            <span>Prestige Academic Congress 2026</span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight leading-[1.05] mb-4 text-transparent bg-clip-text transition-colors duration-500 ${
              isLight 
                ? 'bg-gradient-to-b from-slate-900 via-slate-850 to-indigo-950/80' 
                : 'bg-gradient-to-b from-white via-slate-100 to-slate-400'
            }`}
          >
            Annual Research <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-505 via-rose-500 to-indigo-500 animate-pulse">
              Day '26
            </span>
          </motion.h1>

          {/* Academic Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`font-sans max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed mb-8 transition-colors duration-500 ${
              isLight ? 'text-slate-600' : 'text-slate-305'
            }`}
          >
            Welcome to the flagship scientific forum hosted by the <span className={isLight ? 'font-semibold text-slate-850' : 'font-semibold text-white'}>Student Research Society</span> of Gomal Medical College. Championing medical literacy, original telemetry datasets, and futuristic healthcare diagnostics in Khyber Pakhtunkhwa.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-4"
          >
            <button
              onClick={() => scrollToSection('dashboard')}
              className="glow-breathing px-8 py-3.5 bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-600 hover:from-orange-600 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-widest font-mono rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group transform active:scale-95 cursor-pointer"
            >
              Enter Action Hub <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('schedule')}
              className={`px-6 py-3.5 border shadow-glass backdrop-blur-md rounded-2xl text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                isLight 
                  ? 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200' 
                  : 'bg-[#141829]/60 hover:bg-[#1a1f35]/80 border border-white/15 hover:border-white/30 text-slate-205'
              }`}
            >
              Learn Timeline
            </button>
          </motion.div>

          {/* Rolling countdown component */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="w-full mt-2"
          >
            <Countdown />
          </motion.div>

          {/* Floating bounce indicator arrow */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            onClick={() => scrollToSection('dashboard')}
            className={`mt-12 cursor-pointer p-2 rounded-full border transition-colors shrink-0 ${
              isLight 
                ? 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-200' 
                : 'bg-white/10 border-white/20 text-slate-405 hover:text-white hover:bg-white/15'
            }`}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </section>

        {/* Action Hub bento dashboard */}
        <BentoActionHub theme={theme} />

        {/* Interactive Certificate Verification and Download Section */}
        <div className="max-w-6xl mx-auto py-8 px-4" id="certificates">
          <CertificateHub theme={theme} />
        </div>

        {/* Schedule timeline */}
        <Schedule theme={theme} />

        {/* Interactive Venue Floor Plan section */}
        <VenueFloorPlan theme={theme} />

        {/* Scholars Jury profiles list */}
        <JuryGrid theme={theme} />
      </main>

      {/* Footer Branding section */}
      <footer className={`py-16 px-4 overflow-hidden relative border-t transition-all duration-500 ${
        isLight 
          ? 'bg-white border-slate-200 text-slate-655' 
          : 'bg-[#080a11] border-white/5 text-slate-300'
      }`}>
        <div className={`absolute inset-0 opacity-[0.03] pointer-events-none text-[300px] font-black font-display select-none -bottom-24 -right-12 ${
          isLight ? 'text-slate-500' : 'text-slate-800'
        }`}>
          GMC
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start mb-12">
            
            {/* GMC Branding column */}
            <div>
              <div className="mb-4">
                <SocietyLogo size={40} showText={true} className={isLight ? 'text-slate-800' : 'text-white'} />
              </div>
              <p className={`text-xs leading-relaxed max-w-sm font-sans ${
                isLight ? 'text-slate-550' : 'text-slate-400'
              }`}>
                Elevating medicine through structural logic and postgraduate clinical inquiry. Annual Research Day '26 bridges clinical praxis with undergraduate intelligence.
              </p>
            </div>

            {/* Quick Links Column */}
            <div>
              <h5 className="font-mono text-xs text-orange-500 font-bold uppercase tracking-widest mb-4">
                Symposium Areas
              </h5>
              <div className={`space-y-2 text-xs font-sans ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                <p className="hover:text-indigo-650 cursor-pointer transition-colors" onClick={() => scrollToSection('dashboard')}>Registration Desk & Pass</p>
                <p className="hover:text-indigo-650 cursor-pointer transition-colors" onClick={() => scrollToSection('dashboard')}>Abstract draft submission</p>
                <p className="hover:text-indigo-650 cursor-pointer transition-colors" onClick={() => scrollToSection('dashboard')}>Digital Poster Arcade</p>
                <p className="hover:text-indigo-650 cursor-pointer transition-colors" onClick={() => scrollToSection('dashboard')}>Video Pitch submissions</p>
              </div>
            </div>

            {/* Patrons Credit column */}
            <div>
              <h5 className="font-mono text-xs text-orange-500 font-semibold uppercase tracking-widest mb-4">
                Committee & Society
              </h5>
              <div className={`space-y-1 text-xs leading-relaxed font-sans ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                <p className={`font-bold ${isLight ? 'text-slate-800' : 'text-slate-300'}`}>Student Research Society</p>
                <p>Gomal Medical College, D.I. Khan</p>
                <p>Khyber Pakhtunkhwa, Pakistan</p>
                <p className={`mt-3 text-[10px] font-mono ${isLight ? 'text-slate-450' : 'text-slate-500'}`}>Enquiries: srs@gmc.edu.pk</p>
              </div>
            </div>

          </div>

          <div className={`border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 ${
            isLight ? 'border-slate-150' : 'border-white/5'
          }`}>
            <p className={`text-[10px] sm:text-xs font-mono ${isLight ? 'text-slate-450' : 'text-slate-500'}`}>
              &copy; 2026 Student Research Society, GMC. Developed under professional UI/UX standards. All mock entries natively saved to Local Session Workspace.
            </p>
            <div className={`flex items-center gap-4 text-xs font-mono ${isLight ? 'text-slate-450' : 'text-slate-500'}`}>
              <span className="hover:text-indigo-600 cursor-pointer">Security Code</span>
              <span className="hover:text-indigo-600 cursor-pointer">Syllabus PDF</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Back To Top Action Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={() => scrollToSection('top')}
            className={`fixed bottom-6 right-6 p-4 rounded-full border shadow-xl hover:bg-indigo-600 hover:text-white transition-colors duration-300 z-40 cursor-pointer ${
              isLight 
                ? 'bg-white border-slate-200 text-slate-700 hover:border-indigo-600' 
                : 'bg-slate-900 border-slate-800 text-white hover:border-indigo-650'
            }`}
            title="Scroll back to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
