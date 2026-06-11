import React from 'react';
import { motion } from 'motion/react';
import { Clock, Key, Award, Coffee, BookOpen, Presentation, MapPin, Sparkles } from 'lucide-react';

interface TimelineItemProps {
  key?: React.Key;
  time: string;
  title: string;
  location: string;
  description: string;
  speaker?: string;
  icon: React.ReactNode;
  badge?: string;
  index: number;
  theme: 'deep' | 'light';
}

const scheduleData: Omit<TimelineItemProps, 'index' | 'theme'>[] = [
  {
    time: '08:00 AM - 09:00 AM',
    title: 'Welcome & Official Inauguration of ARD 26',
    location: 'Fida Auditorium',
    description: 'Collect your attendee packages, complete your registration checks, and attend the grand formal opening ceremony launched by SRS GMC.',
    icon: <Key className="w-5 h-5 text-indigo-500" />,
    badge: 'Opening Session',
  },
  {
    time: '09:00 AM - 10:00 AM',
    title: 'First Round Of Abstract Presentation',
    location: 'Fida Auditorium',
    description: 'Witness elite scientific insights from top-tier academic nominees as they present their research proposals to our distinguished panel.',
    speaker: 'GMC Research Presenters & Jury',
    icon: <Presentation className="w-5 h-5 text-amber-500" />,
    badge: 'Round 1',
  },
  {
    time: '10:00 AM - 11:00 AM',
    title: 'Round Table Talk & Guest Speaker Speech',
    location: 'Fida Auditorium',
    description: 'An interactive professional panel debate discussing progressive healthcare models, accompanied by a special address from our keynote speaker.',
    speaker: 'Prof. Dr. Naseem Saba & Academic Patrons',
    icon: <BookOpen className="w-5 h-5 text-purple-500" />,
    badge: 'Guest Speaker',
  },
  {
    time: '11:05 AM - 11:30 AM',
    title: 'High Tea Break & Social Networking',
    location: 'Fida Auditorium Lobby',
    description: 'Take a short break to enjoy delicious hot tea and coffee while connecting with presenting cohorts and faculty delegates.',
    icon: <Coffee className="w-5 h-5 text-emerald-500" />,
    badge: 'Intermission',
  },
  {
    time: '11:30 AM - 01:00 PM',
    title: 'Poster Competition + Second Round of Abstract Presentation',
    location: 'Fida Auditorium',
    description: 'The academic highlight continues in full force. Browse scientific displays and attend the subsequent series of oral defenses.',
    speaker: 'Poster Competitors & Co-Authors',
    icon: <Clock className="w-5 h-5 text-rose-500" />,
    badge: 'Double Track',
  },
  {
    time: '01:00 PM - 02:00 PM',
    title: 'Kahoot Quiz & Interactive Gaming Activities',
    location: 'Fida Auditorium',
    description: 'An engaging, high-tempo medical trivia challenge hosted by the SRS Core Team with instant merchandise prizes for winner list spots.',
    icon: <Sparkles className="w-5 h-5 text-cyan-500" />,
    badge: 'Fun Block',
  },
  {
    time: '02:00 PM - 03:00 PM',
    title: "Dean's Speech, Closing and Award Distribution",
    location: 'Fida Auditorium',
    description: 'Concluding summation by Society President Ihtiram Ullah, chief patron message by Dean Prof. Dr. Naseem Saba, and presentation of certificates and prizes.',
    speaker: 'Prof. Dr. Naseem Saba & Society President Ihtiram Ullah',
    icon: <Award className="w-5 h-5 text-yellow-500" />,
    badge: 'Grand Finale',
  },
];

interface ScheduleProps {
  theme: 'deep' | 'light';
}

export default function Schedule({ theme }: ScheduleProps) {
  const isLight = theme === 'light';
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto" id="schedule">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-550 text-xs font-semibold tracking-wider uppercase mb-3 font-mono"
        >
          <Clock className="w-3.5 h-3.5" /> Event Program flow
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
          The Interactive Schedule
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`max-w-xl mx-auto mt-4 text-sm md:text-base font-sans transition-colors duration-500 ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}
        >
          Details of the official streamlined agenda for GMC Annual Research Day 2026. All program stages are hosted in the prestigious Fida Auditorium for the absolute convenience of delegates.
        </motion.p>
      </div>

      <div className={`relative border-l ml-4 md:ml-32 pl-6 md:pl-10 space-y-12 pb-8 transition-colors duration-500 ${
        isLight ? 'border-slate-250' : 'border-white/5'
      }`}>
        {scheduleData.map((item, index) => (
          <TimelineItem 
            key={index}
            index={index}
            time={item.time}
            title={item.title}
            location={item.location}
            description={item.description}
            speaker={item.speaker}
            icon={item.icon}
            badge={item.badge}
            theme={theme}
          />
        ))}
      </div>
    </section>
  );
}

function TimelineItem({ time, title, location, description, speaker, icon, badge, index, theme }: TimelineItemProps) {
  const isLight = theme === 'light';
  return (
    <motion.div
      initial={{ opacity: 0, y: 55, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ 
         delay: index % 2 * 0.1, // brief staggering
        duration: 0.75, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className="relative group timeline-card"
    >
      {/* Outer Circle marker on timeline */}
      <span className={`absolute -left-[35px] md:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-md transition-colors duration-300 z-10 ${
        isLight 
          ? 'bg-slate-50 border-indigo-400 group-hover:border-indigo-550' 
          : 'bg-slate-950 border-indigo-500/80 group-hover:border-indigo-400'
      }`}>
        {icon}
      </span>

      {/* Responsive Left-Side Time Block (Only on Desktop) */}
      <div className={`hidden md:block absolute -left-[170px] top-2 w-[130px] text-right font-bold text-xs font-mono uppercase tracking-wider transition-colors duration-500 ${
        isLight ? 'text-indigo-650' : 'text-indigo-400'
      }`}>
        {time.split(' - ')[0]}
      </div>

      {/* Main Glassmorphism Card */}
      <div className={`p-5 md:p-6 rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1 shadow-glass hover:shadow-glass-intense border ${
        isLight 
          ? 'bg-white/80 border-slate-200/60 hover:border-slate-350 hover:bg-white' 
          : 'glass-panel hover:glass-panel-glow border-white/5 hover:border-white/25'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          {/* Time & Badge Container */}
          <div className="flex flex-wrap items-center gap-2">
            <span className={`md:hidden font-mono font-bold text-xs tracking-wide border px-2 py-0.5 rounded-md ${
              isLight 
                ? 'bg-indigo-50 border-indigo-150 text-indigo-700' 
                : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
            }`}>
              {time}
            </span>
            <span className={`hidden md:inline-block font-mono text-[10px] font-semibold uppercase ${
              isLight ? 'text-slate-500' : 'text-slate-400'
            }`}>
              {time.split(' - ')[1]} Ending
            </span>
            {badge && (
              <span className={`inline-block border text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                isLight 
                  ? 'bg-amber-100 border-amber-250 text-amber-800' 
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/20'
              }`}>
                {badge}
              </span>
            )}
          </div>
          
          {/* Location details */}
          <div className={`flex items-center text-xs font-mono ${
            isLight ? 'text-slate-500' : 'text-slate-400'
          }`}>
            <MapPin className={`w-3.5 h-3.5 mr-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`} />
            {location}
          </div>
        </div>

        <h3 className={`text-lg md:text-xl font-bold font-display transition-colors duration-300 ${
          isLight 
            ? 'text-slate-800 group-hover:text-indigo-650' 
            : 'text-white group-hover:text-indigo-200'
        }`}>
          {title}
        </h3>

        <p className={`mt-2 text-sm leading-relaxed ${
          isLight ? 'text-slate-705' : 'text-slate-300'
        }`}>
          {description}
        </p>

        {speaker && (
          <div className={`mt-4 pt-3 border-t flex items-center gap-2 ${
            isLight ? 'border-slate-150' : 'border-white/5'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className={`text-xs font-semibold font-sans ${
              isLight ? 'text-slate-700' : 'text-slate-200'
            }`}>
              {speaker}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
