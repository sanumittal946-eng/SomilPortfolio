import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Download, ArrowUpRight } from 'lucide-react';
import resumePdf from '../../assets/Resume.pdf';
import logoImg from '../../assets/logo.png';
import { Hero3DModel } from './Hero3DModel';

const CODE_LINES = [
  'while (alive) {',
  '  think();',
  '  build();',
  '  ship();',
  '  repeat();',
  '}',
];

function TypewriterBoundingBox() {
  const fullText = CODE_LINES.join('\n');
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    let idx = 0;
    let direction: 'forward' | 'pause' | 'reset' = 'forward';
    let pauseTicks = 0;

    const timer = setInterval(() => {
      if (direction === 'forward') {
        idx++;
        setCharCount(idx);
        if (idx >= fullText.length) {
          direction = 'pause';
          pauseTicks = 0;
        }
      } else if (direction === 'pause') {
        pauseTicks++;
        if (pauseTicks > 24) {
          direction = 'reset';
        }
      } else {
        idx = 0;
        setCharCount(0);
        direction = 'forward';
      }
    }, 65);

    return () => clearInterval(timer);
  }, [fullText]);

  const visibleText = fullText.slice(0, charCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.55 }}
      className="mt-8 sm:mt-10 w-full max-w-[280px] rounded-2xl border border-border bg-card depth-shadow-sm p-5"
    >
      <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-foreground/85 whitespace-pre min-h-[118px]">
        {visibleText}
        <span className="inline-block w-2 h-4 bg-secondary align-middle ml-0.5 animate-pulse" />
      </pre>
    </motion.div>
  );
}

function MaskedDisplayWord({
  word,
  delayStart = 0,
}: {
  word: string;
  delayStart?: number;
}) {
  return (
    <span className="inline-flex overflow-hidden py-1">
      {word.split('').map((char, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ y: '115%', rotateZ: 7, opacity: 0 }}
          animate={{ y: '0%', rotateZ: 0, opacity: 1 }}
          transition={{
            duration: 0.55,
            delay: delayStart + idx * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Giant Condensed Editorial Name Lockup matching video */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <h1 className="font-display text-[4.5rem] sm:text-[6.8rem] md:text-[8.2rem] lg:text-[9.5rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.86] text-foreground">
              <MaskedDisplayWord word="SOMIL" delayStart={0.05} />
            </h1>

            {/* Floating Tilted Brand Logo Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: -6 }}
              whileHover={{ rotate: 6, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.28 }}
              className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl overflow-hidden depth-shadow-lg select-none"
            >
              <img
                src={logoImg}
                alt="Somil Mittal Brand Logo"
                draggable={false}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div className="sm:pl-[22%] md:pl-[30%] mt-1 sm:-mt-2">
            <div className="font-display text-[4.5rem] sm:text-[6.8rem] md:text-[8.2rem] lg:text-[9.5rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.86] text-foreground">
              <MaskedDisplayWord word="MITTAL" delayStart={0.22} />
            </div>
          </div>
        </div>

        {/* Lower Split: Layered Portrait Frame (Left) + Bio & Typewriter Bounding Box (Right) */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Layered Depth Portrait */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Hero3DModel />
          </div>

          {/* Right: Editorial Bio + CTAs + Wireframe Typewriter Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start lg:pt-4"
          >
            <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md mb-6">
              I&apos;m a passionate AI &amp; Machine Learning developer and BCA student at{' '}
              <strong className="font-semibold text-foreground">Poornima University</strong> who
              loves turning complex algorithms into fast, scalable, and visually crisp digital
              products.
            </p>

            {/* Primary Obsidian & Minimal Pill Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 rounded-lg bg-[#121212] hover:bg-secondary text-white font-headline text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 depth-shadow-sm cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={15} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('projects')}
                className="px-5 py-3 rounded-lg bg-card border border-border hover:border-foreground/40 text-foreground font-headline text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Featured Work
              </motion.button>

              <a
                href={resumePdf}
                download="Somil_Mittal_Resume.pdf"
                className="px-4 py-3 rounded-lg bg-transparent text-muted-foreground hover:text-foreground font-mono text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <Download size={14} />
                <span>Resume.pdf</span>
              </a>
            </div>

            {/* Live Typewriter Bounding Box */}
            <TypewriterBoundingBox />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
