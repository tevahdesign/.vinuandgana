import { motion } from 'motion/react';
import imgHeroBg from '@/assets/images/hero_bg.png';
import svgPaths from '@/imports/Vinuandgana/svg-v42sehx9os';

interface HeroSectionProps {
  onViewEvents: () => void;
  onRSVP: () => void;
}

// Floating petal SVG
function PetalSvg() {
  return (
    <svg fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path d={svgPaths.pf6545c0} fill="#C4A57B" opacity="0.5" />
      <path d={svgPaths.p1db01200} fill="#C4A57B" opacity="0.5" />
      <path d={svgPaths.p3d21f700} fill="#C4A57B" opacity="0.5" />
      <path d={svgPaths.pd9380} fill="#C4A57B" opacity="0.5" />
      <path d={svgPaths.p1610fbc0} fill="#D4B58C" opacity="0.7" />
    </svg>
  );
}

const petalPositions = [
  { left: '49.5%', top: '89.7%', rotate: -170, opacity: 0.43 },
  { left: '84.2%', top: '72.3%', rotate: 22.5, opacity: 0.6 },
  { left: '15.7%', top: '71.4%', rotate: 13.5, opacity: 0.6 },
  { left: '48.4%', top: '58.1%', rotate: -114.7, opacity: 0.6 },
  { left: '58.0%', top: '55.1%', rotate: -143.7, opacity: 0.54 },
  { left: '-0.7%', top: '48.0%', rotate: 147.5, opacity: 0.37 },
  { left: '89.5%', top: '43.9%', rotate: 39.5, opacity: 0.09 },
];

export function HeroSection({ onViewEvents, onRSVP }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#faf8f5]">

      {/* Background — couple photo with dark overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={imgHeroBg}
          alt="Vinu & Gana"
          className="absolute inset-0 size-full object-cover object-center pointer-events-none"
        />
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-black/65" />
        {/* Subtle vignette — edges darker than centre */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.4) 100%)'
          }}
        />
      </div>

      {/* Scattered petals */}
      {petalPositions.map((p, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none z-0"
          style={{ left: p.left, top: p.top, opacity: p.opacity, rotate: p.rotate }}
          animate={{ y: [0, -8, 0], rotate: [p.rotate, p.rotate + 10, p.rotate] }}
          transition={{ duration: 5 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        >
          <PetalSvg />
        </motion.div>
      ))}

      {/* Decorative sparkle top-right */}
      <motion.div
        className="absolute top-[13%] right-[41%] pointer-events-none z-0"
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg fill="none" height="16" viewBox="0 0 16 16" width="16">
          <path d={svgPaths.p333aa200} stroke="#C4A57B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" opacity="0.86" />
        </svg>
      </motion.div>

      {/* Decorative sparkle mid-right */}
      <motion.div
        className="absolute top-[50%] right-[19%] pointer-events-none z-0"
        animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.9, 1.2, 0.9] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <svg fill="none" height="14" viewBox="0 0 14 14" width="14">
          <path d={svgPaths.p1b19af00} stroke="#C4A57B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" opacity="0.58" />
        </svg>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-32">

        {/* Wedding Invitation label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[14px] tracking-[4.2px] uppercase font-sans text-white/60 mb-8"
        >
          Wedding Invitation
        </motion.p>

        {/* Names — writing animation */}
        <h1
          style={{ fontFamily: "'Sacramento', cursive", lineHeight: 1 }}
          className="text-[70px] md:text-[128px] text-[#C4A57B] tracking-[-1.5px] md:tracking-[-3.2px] mb-0 whitespace-nowrap"
        >
          {"Vinu".split("").map((char, i) => (
            <motion.span
              key={`v-${i}`}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.25, delay: 0.5 + i * 0.1, ease: "easeOut" }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 1.0, type: "spring", stiffness: 260 }}
            className="inline-block text-white mx-2"
          >
            &
          </motion.span>
          {"Gana".split("").map((char, i) => (
            <motion.span
              key={`g-${i}`}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.25, delay: 1.15 + i * 0.1, ease: "easeOut" }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </h1>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex items-center justify-center gap-4 py-6 mt-2"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="h-px bg-[#C4A57B]"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 2.1, type: "spring" }}
            className="w-2 h-2 rounded-full bg-[#C4A57B]"
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="h-px bg-[#C4A57B]"
          />
        </motion.div>

        {/* Reception info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="flex flex-col items-center gap-1"
        >
          <p className="text-[12px] tracking-[3px] uppercase font-sans text-white/50">
            Reception
          </p>
          <p
            className="text-[30px] tracking-[0.75px] text-[#ffdede]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Monday, Oct 26th
          </p>
          <p className="text-[14px] tracking-[0.7px] font-sans text-white/60">
            Reem Convention Centre, Perumbavoor
          </p>
        </motion.div>

        {/* View Events button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onViewEvents}
            className="bg-black border border-black text-white text-[14px] tracking-[0.7px] uppercase font-sans font-medium px-8 py-3 overflow-hidden relative"
          >
            <span className="relative z-10">View Events</span>
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              whileHover={{ x: '200%', opacity: [0, 0.2, 0] }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <p className="text-[12px] tracking-[1.2px] uppercase text-black/40 font-sans">Scroll</p>
          <div className="w-px h-12 bg-gradient-to-b from-black/40 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
