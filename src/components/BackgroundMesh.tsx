import { motion } from 'motion/react';

export default function BackgroundMesh({ theme }: { theme: 'deep' | 'light' }) {
  const isLight = theme === 'light';
  return (
    <div className={`fixed inset-0 -z-50 overflow-hidden transition-colors duration-700 pointer-events-none ${
      isLight ? 'bg-[#f2f5fa]' : 'bg-[#06070d]'
    }`}>
      {/* Background Mesh Gradients */}
      <div className={`absolute inset-0 transition-opacity duration-700 blur-[140px] ${
        isLight ? 'opacity-45 mix-blend-multiply' : 'opacity-70 md:opacity-85 mix-blend-screen'
      }`}>
        {/* Coral Orange Sphere */}
        <motion.div
          animate={{
            x: ['-20%', '30%', '-10%'],
            y: ['-10%', '20%', '10%'],
            scale: [1, 1.25, 0.85, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute -top-[10%] -left-[10%] w-[65vw] h-[65vw] max-w-[700px] max-h-[700px] rounded-full bg-gradient-to-tr transition-all duration-500 ${
            isLight
              ? 'from-orange-400/30 via-amber-300/30 to-rose-400/25'
              : 'from-amber-600/40 via-orange-500/45 to-rose-500/35'
          }`}
        />

        {/* Purple/Indigo Sphere */}
        <motion.div
          animate={{
            x: ['20%', '-20%', '10%'],
            y: ['30%', '-10%', '20%'],
            scale: [1.15, 0.9, 1.2, 1.15],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute top-[15%] right-[-10%] w-[75vw] h-[75vw] max-w-[750px] max-h-[750px] rounded-full bg-gradient-to-br transition-all duration-500 ${
            isLight
              ? 'from-blue-400/30 via-indigo-300/30 to-pink-300/25'
              : 'from-indigo-600/40 via-purple-700/40 to-pink-500/30'
          }`}
        />

        {/* Deep Cyan/Teal Sphere */}
        <motion.div
          animate={{
            x: ['-10%', '20%', '-30%'],
            y: ['40%', '10%', '30%'],
            scale: [0.85, 1.15, 1, 0.85],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute bottom-[-10%] left-[10%] w-[70vw] h-[70vw] max-w-[720px] max-h-[720px] rounded-full bg-gradient-to-br transition-all duration-500 ${
            isLight
              ? 'from-indigo-400/25 via-teal-400/30 to-emerald-400/20'
              : 'from-cyan-500/35 via-teal-500/35 to-emerald-500/25'
          }`}
        />

        {/* Warm Gold Sunset Sphere */}
        <motion.div
          animate={{
            x: ['10%', '-10%', '15%'],
            y: ['-20%', '30%', '-10%'],
            scale: [1, 0.85, 1.15, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute top-[35%] left-[35%] w-[55vw] h-[55vw] max-w-[550px] max-h-[550px] rounded-full bg-gradient-to-tr transition-all duration-500 ${
            isLight
              ? 'from-yellow-300/20 via-orange-300/25 to-rose-300/20'
              : 'from-yellow-500/25 via-orange-400/30 to-rose-500/25'
          }`}
        />
      </div>

      {/* Grid Pattern overlay for added textured design */}
      <div 
        className={`absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] transition-opacity duration-700 ${
          isLight
            ? 'opacity-40 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)]'
            : 'opacity-80'
        }`}
      />
    </div>
  );
}
