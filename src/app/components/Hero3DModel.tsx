import { useId } from 'react';
import { motion } from 'motion/react';
import profileCutoutImg from '../../assets/profile_cutout.png';

export function Hero3DModel() {
  const uid = useId().replace(/:/g, '');
  const filterId = `vermilion-duotone-${uid}`;

  return (
    <div className="relative w-full max-w-[440px] mx-auto pt-4 pb-4 select-none">
      {/* SVG Filter for Video-Style Vermilion Editorial Duotone */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                0.2126 0.7152 0.0722 0 0
                0.2126 0.7152 0.0722 0 0
                0.2126 0.7152 0.0722 0 0
                0      0      0      1 0"
              result="gray"
            />
            <feComponentTransfer in="gray" result="duotone">
              <feFuncR type="table" tableValues="0.92 1.00 1.00 1.00 1.00" />
              <feFuncG type="table" tableValues="0.22 0.35 0.63 0.87 1.00" />
              <feFuncB type="table" tableValues="0.02 0.04 0.45 0.78 1.00" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      {/* Flat Clean Stage: Floating Cutout over Tilted Translucent Squares (No 3D tilt, No tags) */}
      <div className="relative w-full aspect-square flex items-end justify-center">
        {/* Background Tilted Pale Square 1 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.72, rotate: -26 }}
          animate={{ opacity: 1, scale: 1, rotate: -14 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-[10%] left-[6%] w-[68%] h-[68%] rounded-xl bg-black/[0.045] dark:bg-white/[0.05] pointer-events-none"
        />

        {/* Background Tilted Pale Square 2 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.78, rotate: 22 }}
          animate={{ opacity: 1, scale: 1, rotate: 11 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-[6%] right-[4%] w-[64%] h-[64%] rounded-xl bg-black/[0.035] dark:bg-white/[0.04] pointer-events-none"
        />

        {/* Transparent Cutout Portrait with Video Paint-Wipe Reveal & Vermilion Effect */}
        <motion.div
          initial={{
            clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
            opacity: 0.25,
          }}
          animate={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            opacity: 1,
          }}
          transition={{ duration: 1.0, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[92%] h-[92%] flex items-end justify-center pointer-events-none"
        >
          {/* Rising Vermilion Paint Edge Flash during initial reveal */}
          <motion.div
            initial={{ bottom: '-10%', opacity: 0.95 }}
            animate={{ bottom: '105%', opacity: 0 }}
            transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 h-16 bg-gradient-to-t from-[#ff4d00]/70 via-[#ff6a2b]/40 to-transparent blur-md z-20 pointer-events-none"
          />

          <img
            src={profileCutoutImg}
            alt="Somil Mittal"
            draggable={false}
            style={{ filter: `url(#${filterId})` }}
            className="w-full h-full object-contain object-bottom"
          />
        </motion.div>
      </div>
    </div>
  );
}
