import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserCheck, FileText, Clipboard, Video, ArrowUpRight, 
  Sparkles, History, HardDrive, Trash2, Calendar, ShieldCheck, CheckCircle, Ticket, X, Printer 
} from 'lucide-react';
import { SubmissionType, SubmissionItem, RegistrationData, AbstractData, PosterData, VideoData } from '../types';
import FormModal from './FormModal';
import BoardingPass from './BoardingPass';

interface BentoActionHubProps {
  theme: 'deep' | 'light';
}

export default function BentoActionHub({ theme }: BentoActionHubProps) {
  const isLight = theme === 'light';
  const [activeModal, setActiveModal] = useState<SubmissionType | null>(null);
  const [history, setHistory] = useState<SubmissionItem[]>([]);
  const [successAnimationTrigger, setSuccessAnimationTrigger] = useState(false);
  const [selectedPass, setSelectedPass] = useState<SubmissionItem | null>(null);

  // Sync with localStorage
  const loadHistory = () => {
    const list = localStorage.getItem('gmc_submissions');
    if (list) {
      setHistory(JSON.parse(list));
    } else {
      setHistory([]);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleSuccess = () => {
    loadHistory();
    setSuccessAnimationTrigger(true);
    setTimeout(() => setSuccessAnimationTrigger(false), 3000);
  };

  const handleClearItem = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    localStorage.setItem('gmc_submissions', JSON.stringify(updated));
    setHistory(updated);
  };

  const bentoGridCards = [
    {
      id: 'registration' as SubmissionType,
      title: 'Seat Registration',
      subtitle: 'Attendee Pass Desk',
      description: 'Secure your academic seat for the lectures. Custom student years and faculty ranks options, with physical receipt evidence verification.',
      gradient: 'from-amber-400 via-orange-500 to-rose-400 shadow-orange-500/10',
      textGrad: 'from-orange-600 to-amber-600',
      badge: 'Receipt Validation',
      icon: <UserCheck className="w-8 h-8 text-white" />,
      bentoClass: 'lg:col-span-3 sm:col-span-2'
    },
    {
      id: 'abstract' as SubmissionType,
      title: 'Abstract Draft',
      subtitle: 'Powerpoint Slides',
      description: 'Upload your medical project abstract. Form strictly formatted to require .ppt / .pptx file attachment for live Gomal oral board slots.',
      gradient: 'from-purple-400 via-indigo-500 to-violet-500 shadow-purple-500/10',
      textGrad: 'from-purple-600 to-indigo-600',
      badge: 'PPT Format Required',
      icon: <FileText className="w-8 h-8 text-white" />,
      bentoClass: 'lg:col-span-2 sm:col-span-1'
    },
    {
      id: 'poster' as SubmissionType,
      title: 'Digital Poster Board',
      subtitle: 'Scientific Galleries',
      description: 'Upload your high fidelity clinical posters (PDF/Image formats) for presentation on standard digital HD displays.',
      gradient: 'from-teal-400 via-cyan-500 to-emerald-500 shadow-teal-500/10',
      textGrad: 'from-teal-600 to-emerald-600',
      badge: 'HD Digital Boards',
      icon: <Clipboard className="w-8 h-8 text-white" />,
      bentoClass: 'lg:col-span-2 sm:col-span-1'
    },
    {
      id: 'video' as SubmissionType,
      title: 'Video Presentation',
      subtitle: '3-Min Research Pitch',
      description: 'Attach or specify a link to a raw, concise 3-minute video presentation covering original medical inquiry summaries.',
      gradient: 'from-rose-400 via-pink-500 to-amber-400 shadow-rose-500/10',
      textGrad: 'from-rose-600 to-pink-600',
      badge: 'Audience Choice Awards',
      icon: <Video className="w-8 h-8 text-white" />,
      bentoClass: 'lg:col-span-3 sm:col-span-2'
    }
  ];

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto" id="dashboard">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs font-semibold tracking-wider uppercase mb-3 font-mono"
        >
          <Sparkles className="w-3.5 h-3.5 text-orange-400" /> Academic Action Hub
        </motion.div>
        <h2 className={`text-3xl md:text-5xl font-extrabold font-display tracking-tight transition-colors duration-500 ${
          isLight ? 'text-slate-900' : 'text-white'
        }`}>
          The All-in-One Dashboard
        </h2>
        <p className={`max-w-xl mx-auto mt-3 text-sm md:text-base transition-colors duration-500 ${
          isLight ? 'text-slate-600' : 'text-slate-300'
        }`}>
          Submit materials or register seats. Your submissions generate physical styled boarding passes saved locally on your device browser.
        </p>
      </div>

      {/* Success alert notice */}
      <AnimatePresence>
        {successAnimationTrigger && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl max-w-lg mx-auto flex items-center justify-between text-emerald-400 shadow-sm"
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>Registration & details saved successfully!</span>
            </div>
            <span className="text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded uppercase">
              Live Sync
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Asymmetric Bento Box Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {bentoGridCards.map((card) => (
          <motion.div
            key={card.id}
            onClick={() => setActiveModal(card.id)}
            className={`cursor-pointer overflow-hidden rounded-3xl p-[1px] transition-all duration-300 relative group flex flex-col justify-between h-[300px] shadow-glass hover:shadow-glass-intense ${
              isLight 
                ? 'bg-white/80 border border-slate-200/60 hover:border-slate-300 hover:bg-white hover:shadow-slate-200/50' 
                : 'glass-panel hover:glass-panel-glow border border-white/5 hover:border-white/25'
            } ${card.bentoClass}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            transition={{ duration: 0.5 }}
          >
            {/* Card inner padding */}
            <div className="p-6 md:p-8 flex flex-col justify-between h-full relative z-10">
              {/* Upper Section */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-4 rounded-2xl bg-gradient-to-tr ${card.gradient} shadow-lg shadow-black/5 flex items-center justify-center transition-transform group-hover:scale-110 duration-500`}>
                    {card.icon}
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider uppercase rounded-md border ${
                    isLight 
                      ? 'bg-slate-100/80 border-slate-200/80 text-slate-650' 
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}>
                    {card.badge}
                  </span>
                </div>

                <div className={`text-[10px] font-bold tracking-widest uppercase font-mono mb-1 ${
                  isLight ? 'text-slate-500' : 'text-slate-400'
                }`}>
                  {card.subtitle}
                </div>

                <h3 className={`text-xl md:text-2xl font-black font-display transition-colors ${
                  isLight ? 'text-slate-850' : 'text-white'
                }`}>
                  {card.title}
                </h3>
              </div>

              {/* Lower Section */}
              <div className="mt-4 flex items-end justify-between">
                <p className={`text-xs leading-relaxed max-w-[80%] ${
                  isLight ? 'text-slate-600' : 'text-slate-400'
                }`}>
                  {card.description}
                </p>
                <div className={`p-2.5 rounded-full border transition-all duration-300 shrink-0 shadow-inner group-hover:rotate-45 ${
                  isLight 
                    ? 'bg-slate-100 border-slate-250 hover:bg-slate-200' 
                    : 'bg-white/5 border-white/10 group-hover:bg-white/15 group-hover:border-white/30 text-slate-300'
                }`}>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500" />
                </div>
              </div>
            </div>

            {/* Glowing background hint on card hover */}
            <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300`} />
          </motion.div>
        ))}
      </div>


      {/* Form modal backdrop drawer */}
      <AnimatePresence>
        {activeModal && (
          <FormModal
            type={activeModal}
            onClose={() => setActiveModal(null)}
            onSuccess={handleSuccess}
            theme={theme}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
