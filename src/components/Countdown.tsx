import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const EVENT_DATE = new Date('2026-09-07T08:00:00').getTime();

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = EVENT_DATE - now;

      if (difference <= 0) {
        setIsLive(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-6 glass-panel rounded-2xl max-w-2xl w-full mx-auto mt-8">
      <div className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-4 font-mono">
        Countdown to the Prestige
      </div>

      <div className="grid grid-cols-4 gap-3 sm:gap-6 w-full text-center">
        <CountdownUnit value={timeLeft.days} label="Days" />
        <CountdownUnit value={timeLeft.hours} label="Hours" />
        <CountdownUnit value={timeLeft.minutes} label="Minutes" />
        <CountdownUnit value={timeLeft.seconds} label="Seconds" />
      </div>

      <div className="mt-4 text-xs font-mono text-slate-400">
        Event Kickoff: September 07, 2026 @ 08:00 AM PKT &nbsp;|&nbsp; Fida Auditorium GMC
      </div>
    </div>
  );
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  // Pad single digits
  const paddedValue = value.toString().padStart(2, '0');

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-16 sm:h-20 w-14 sm:w-20 overflow-hidden bg-slate-900/90 text-white rounded-xl shadow-lg border border-white/10 flex items-center justify-center">
        {/* Subtle grid line in the center */}
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-white/10 z-10" />
        
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -25, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            className="absolute text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-orange-300 to-amber-50"
          >
            {paddedValue}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-slate-300 mt-2 uppercase font-mono">
        {label}
      </span>
    </div>
  );
}
