import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, GraduationCap, MapPin } from 'lucide-react';
import { AcmLogo, PyTorchLogo } from './TechLogos';

const SOCIAL_BANNERS = [
  {
    label: 'GITHUB',
    href: 'https://github.com/somil566',
    external: true,
  },
  {
    label: 'LINKEDIN',
    href: 'https://www.linkedin.com/in/somil-mittal-293a72283',
    external: true,
  },
  {
    label: 'CREDENTIALS',
    href: '#certificates',
    external: false,
  },
  {
    label: 'EMAIL ME',
    href: 'mailto:somilmittal946@gmail.com',
    external: false,
  },
];

export function About() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Top Split: About Narrative & Bento Specs */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-20 sm:mb-28">
          <div className="lg:col-span-5">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[5.2rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-foreground mb-5">
              ABOUT <span className="text-secondary">SOMIL</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed">
              I&apos;m a BCA (Artificial Intelligence &amp; Machine Learning) student at{' '}
              <strong className="text-foreground font-semibold">Poornima University</strong> based
              in Jaipur. I excel at turning mathematical and ML concepts into crisp, dependable
              web software and real-time computer vision tools.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-card border border-border depth-shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-secondary mb-3">
                <GraduationCap size={20} />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block">
                Education
              </span>
              <h3 className="font-headline text-base font-bold text-foreground mt-1">
                BCA (AI &amp; Machine Learning)
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">Poornima University (2025 – 2028)</p>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border depth-shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-secondary mb-3">
                <MapPin size={20} />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block">
                Location
              </span>
              <h3 className="font-headline text-base font-bold text-foreground mt-1">
                Jaipur, Rajasthan
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">India, Open to Remote &amp; On-site</p>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border depth-shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center mb-3">
                <AcmLogo size={20} />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block">
                Memberships
              </span>
              <h3 className="font-headline text-base font-bold text-foreground mt-1">
                ACM &amp; IAENG Member (#562225)
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">ACM Student Chapter &amp; International Association of Engineers</p>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border depth-shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center mb-3">
                <PyTorchLogo size={20} />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block">
                Specialization
              </span>
              <h3 className="font-headline text-base font-bold text-foreground mt-1">
                Neural Models &amp; Vision
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">PyTorch, OpenCV &amp; Real-Time Inference</p>
            </div>
          </div>
        </div>

        {/* Signature Full-Width Orange Hover Sweep Section (matching video 00:24–00:28) */}
        <div className="text-center max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl sm:text-7xl lg:text-[5.2rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.9] text-foreground mb-4"
          >
            I&apos;M OPEN TO
            <br />
            AI &amp; FREELANCE WORK
          </motion.h3>
          <p className="font-body text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-10">
            Always building with modern AI pipelines, computer vision, and scalable web tooling.
            Connect across any platform below.
          </p>

          <div className="space-y-1">
            {SOCIAL_BANNERS.map((item, idx) => {
              const isHovered = hoveredRow === idx;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onMouseEnter={() => setHoveredRow(idx)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className="relative block py-3.5 sm:py-4 px-6 rounded-xl overflow-hidden group transition-colors"
                >
                  {/* Full-width sliding International Orange Banner */}
                  {isHovered && (
                    <motion.span
                      layoutId="socialOrangeBanner"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-secondary rounded-xl z-0"
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-center gap-4">
                    <span
                      className={`font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight transition-colors ${
                        isHovered ? 'text-white' : 'text-foreground'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full bg-white text-[#121212] flex items-center justify-center transition-all duration-200 shadow-sm ${
                        isHovered ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-75 -translate-x-2'
                      }`}
                    >
                      <ArrowRight size={16} strokeWidth={2.25} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
