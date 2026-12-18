import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Briefcase, Globe, GraduationCap, Trophy } from 'lucide-react';
import profileCutoutImg from '../../assets/profile_cutout.png';
import { AcmLogo } from './TechLogos';

function OdometerCount({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const stepTime = Math.max(40, Math.floor(600 / Math.max(1, target)));
    const timer = setInterval(() => {
      current++;
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="font-display text-6xl sm:text-7xl font-extrabold leading-none text-foreground">
      <span>{count}</span>
      {suffix && <span className="text-secondary">{suffix}</span>}
    </div>
  );
}

export function Education() {
  const milestones = [
    {
      period: 'May 2026 – June 2026',
      role: 'WEB DEVELOPMENT INTERN',
      organization: 'Codveda Technologies',
      details: 'ISO 9001:2015 & MSME Certified IT Firm — Production Web Engineering',
      icon: Briefcase,
    },
    {
      period: 'Aug 2025 – Present',
      role: 'BCA (AI & MACHINE LEARNING)',
      organization: 'Poornima University, Jaipur',
      details: 'Artificial Intelligence, Machine Learning & Software Systems',
      icon: GraduationCap,
    },
    {
      period: 'Jan 2026 – Present',
      role: 'ACM STUDENT CHAPTER MEMBER',
      organization: 'Association for Computing Machinery',
      details: 'Designing Digital Creatives & Organizing Technical Workshops',
      icon: 'acm' as const,
    },
    {
      period: 'Apr 2026 – Present',
      role: 'IAENG MEMBER (#562225)',
      organization: 'International Association of Engineers',
      details: 'Official International Engineering & Computer Science Member (ID: 562225)',
      icon: Globe,
    },
    {
      period: '2025 – 2026',
      role: 'HACKATHONS & AI PROGRAMS',
      organization: 'Google Cloud · GDG · IIT Delhi · Manipal Univ',
      details: "Google Cloud GenAI Leader, 1st Place Let's Hack It (GDG PU), Devcation Delhi '26, Nexora'26 (Team Code Masters), HackTheRank & Google AI Masterclass",
      icon: Trophy,
    },
  ];

  return (
    <section id="education" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-foreground mb-12">
          MY EXPERIENCE
        </h2>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Experience Ledger List (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
              Combining academic foundations in Artificial Intelligence &amp; Machine Learning with
              real-world internship delivery, hackathon victories, and community leadership.
            </p>

            <div className="divide-y divide-border border-y border-border">
              {milestones.map((item, idx) => {
                const LucideIcon = typeof item.icon === 'string' ? null : item.icon;
                return (
                  <motion.div
                    key={item.role}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="py-5 flex items-start gap-4 group"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center flex-shrink-0 transition-colors depth-shadow-sm ${LucideIcon ? 'group-hover:bg-secondary group-hover:text-white group-hover:border-secondary' : ''}`}>
                      {LucideIcon ? <LucideIcon size={18} /> : <AcmLogo size={24} />}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-foreground">
                        {item.role}
                      </h3>
                      <p className="font-mono text-xs text-secondary font-semibold mt-0.5">
                        {item.organization} ({item.period})
                      </p>
                      <p className="font-body text-xs text-muted-foreground mt-1">
                        {item.details}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Center: Clean Natural Portrait Cutout (No 3D tilt, No tags, No orange paint filter) */}
          <div className="lg:col-span-4 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[340px] aspect-square flex items-end justify-center"
            >
              <img
                src={profileCutoutImg}
                alt="Somil Mittal"
                draggable={false}
                className="w-full h-full object-contain object-bottom"
              />
            </motion.div>
          </div>

          {/* Right: Clean Stat Cards with Accurate Counts (3 cols, no corner handle squares or fake 15+) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-border bg-card p-6 depth-shadow-sm"
            >
              <OdometerCount target={4} />
              <p className="font-display text-2xl font-extrabold uppercase tracking-wider text-foreground mt-2">
                FEATURED PROJECTS
              </p>
              <p className="font-body text-xs text-muted-foreground mt-1">
                Code Connect, AI Finance, Face Vision &amp; Smart Laundry
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="rounded-2xl border border-border bg-card p-6 depth-shadow-sm"
            >
              <OdometerCount target={13} />
              <p className="font-display text-2xl font-extrabold uppercase tracking-wider text-foreground mt-2">
                CREDLY BADGES
              </p>
              <p className="font-body text-xs text-muted-foreground mt-1">
                Plus 14 Verified Certificates &amp; 1st Place GDG Win
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
