import { motion, AnimatePresence } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Award,
  ExternalLink,
  BadgeCheck,
  X,
  Eye,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import googleCertPdf from '../../assets/Google Certified.pdf';
import nptelCertPdf from '../../assets/NPTEL Certificet.pdf';
import nptelHappinessCertPdf from '../../assets/NPTEL - Certificete  The Science of Wellebing.pdf';
import unstopCertJpg from '../../assets/UNSTOP DSA in Python.jpg';
import gdgCertJpeg from '../../assets/Google DEV won.jpeg';
import codvedaCertPdf from '../../assets/Codveda Internship Certificate.pdf';
import ozoneSpaceCertJpg from '../../assets/Ozone Space ISRO Certificate.jpg';
import iaengCertPdf from '../../assets/IAENG Membership Certificate.pdf';
import ciscoPythonJpg from '../../assets/Cisco Python Essentials 1.jpg';
import upEducatorsAiPng from '../../assets/upEducators Google AI Masterclass.png';
import devcationDelhiJpg from '../../assets/Devcation Delhi 2026 Certificate.jpg';
import nexoraManipalJpg from '../../assets/Nexora 26 Manipal University Certificate.jpg';
import hackerRankQuizJpg from '../../assets/HackerRank HackTheRank Certificate.jpg';
import googleCloudGenAiJpg from '../../assets/Google Cloud Generative AI Leader.jpg';

interface CertificateItem {
  index: string;
  name: string;
  platform: string;
  detail?: string;
  year: string;
  pdfUrl: string;
}

interface HorizontalCarouselProps {
  title: string;
  countLabel: string;
  icon?: ReactNode;
  children: ReactNode;
}

function HorizontalCarousel({ title, countLabel, icon, children }: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [progress, setProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(maxScroll - el.scrollLeft > 4);
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    const ro = new ResizeObserver(() => updateScrollState());
    ro.observe(el);
    window.addEventListener('resize', updateScrollState);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollTrack = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.floor(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, iframe')) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    const el = trackRef.current;
    if (!state.isDown || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - state.startX;
    if (Math.abs(walk) > 6) state.moved = true;
    el.scrollLeft = state.scrollLeft - walk * 1.15;
  };

  const handleMouseUpOrLeave = () => {
    dragStateRef.current.isDown = false;
  };

  return (
    <div>
      {/* Carousel Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          {icon}
          <h3 className="font-mono text-xs uppercase tracking-widest text-foreground font-semibold truncate">
            {title}
          </h3>
          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-muted border border-border text-muted-foreground whitespace-nowrap">
            {countLabel}
          </span>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Drag or scroll &rarr;
          </span>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={() => scrollTrack('left')}
              disabled={!canLeft}
              whileHover={canLeft ? { scale: 1.07 } : undefined}
              whileTap={canLeft ? { scale: 0.92 } : undefined}
              aria-label={`Scroll ${title} left`}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                canLeft
                  ? 'bg-card border-border text-foreground hover:bg-secondary hover:text-white hover:border-secondary cursor-pointer depth-shadow-sm'
                  : 'bg-muted/40 border-border/60 text-muted-foreground/40 cursor-not-allowed'
              }`}
            >
              <ArrowLeft size={15} />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => scrollTrack('right')}
              disabled={!canRight}
              whileHover={canRight ? { scale: 1.07 } : undefined}
              whileTap={canRight ? { scale: 0.92 } : undefined}
              aria-label={`Scroll ${title} right`}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                canRight
                  ? 'bg-[#121212] hover:bg-secondary text-white cursor-pointer depth-shadow-sm'
                  : 'bg-muted/40 border border-border/60 text-muted-foreground/40 cursor-not-allowed'
              }`}
            >
              <ArrowRight size={15} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Live Hairline Progress Track */}
      <div className="w-full h-[2px] bg-border rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-secondary transition-[width] duration-150 ease-out"
          style={{ width: `${Math.max(12, Math.round(progress * 100))}%` }}
        />
      </div>

      {/* Horizontal Scroll Container with Subtle Edge Fade Masks */}
      <div className="relative">
        <div
          className={`pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-background to-transparent z-10 transition-opacity duration-300 ${
            canLeft ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-10 transition-opacity duration-300 ${
            canRight ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="flex gap-5 overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-smooth py-2 px-1 select-none cursor-grab active:cursor-grabbing"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function Certificates() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="//cdn.credly.com/assets/utilities/embed.js"]'
    );
    if (existingScript) {
      existingScript.remove();
    }
    const script = document.createElement('script');
    script.src = '//cdn.credly.com/assets/utilities/embed.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const certificates: CertificateItem[] = [
    {
      index: '01',
      name: 'Gemini Certified Student',
      platform: 'Google',
      detail: 'Certified in AI Fundamentals & Applied Generative AI',
      year: '2026',
      pdfUrl: googleCertPdf as string,
    },
    {
      index: '02',
      name: 'Google Cloud Career Launchpad — Generative AI Leader',
      platform: 'Google Cloud Learning Services',
      detail: 'Completed Courses & Labs · ID: MyhdomQX (16 Nov 2025)',
      year: '2025',
      pdfUrl: googleCloudGenAiJpg as string,
    },
    {
      index: '03',
      name: 'Google for Education AI Implementation Program',
      platform: 'upEducators · Google for Education Partner',
      detail: '2-Hour Student AI Masterclass · 18 Apr 2026',
      year: '2026',
      pdfUrl: upEducatorsAiPng as string,
    },
    {
      index: '04',
      name: "1st Place — Let's Hack It Hackathon",
      platform: 'GDG On Campus, Poornima University',
      detail: 'Winner — Built Code Connect Collaborative Platform',
      year: '2025',
      pdfUrl: gdgCertJpeg as string,
    },
    {
      index: '05',
      name: 'Devcation Delhi 2026',
      platform: 'GDG On Campus (IGDTUW × IIT Delhi)',
      detail: 'Certificate of Participation · Poornima University, Jaipur',
      year: '2026',
      pdfUrl: devcationDelhiJpg as string,
    },
    {
      index: '06',
      name: "Nexora'26 Hackathon (Team Code Masters)",
      platform: 'Manipal University Jaipur · Cyber Space Club × Rabbitt AI',
      detail: 'Participated representing Team Code Masters',
      year: '2026',
      pdfUrl: nexoraManipalJpg as string,
    },
    {
      index: '07',
      name: 'Web Development Intern',
      platform: 'Codveda Technologies',
      detail: 'Production Web Engineering Internship',
      year: '2026',
      pdfUrl: codvedaCertPdf as string,
    },
    {
      index: '08',
      name: 'IAENG Official Membership (Member #562225)',
      platform: 'International Association of Engineers (IAENG)',
      detail: 'Official Member Since 10 April 2026',
      year: '2026',
      pdfUrl: iaengCertPdf as string,
    },
    {
      index: '09',
      name: 'Moonlight Meets Saturn — Stargazing Event',
      platform: 'Ozone Space (in association with ISRO)',
      detail: 'Rajasthan International Centre · 26 Sept 2026',
      year: '2026',
      pdfUrl: ozoneSpaceCertJpg as string,
    },
    {
      index: '10',
      name: 'Python Essentials 1',
      platform: 'Cisco Networking Academy & Python Institute',
      detail: 'Completed 19 Feb 2026',
      year: '2026',
      pdfUrl: ciscoPythonJpg as string,
    },
    {
      index: '11',
      name: 'Python DSA Completion',
      platform: 'Unstop',
      detail: 'Data Structures & Algorithms in Python',
      year: '2026',
      pdfUrl: unstopCertJpg as string,
    },
    {
      index: '12',
      name: 'HackTheRank Online Quiz Event',
      platform: 'HackerRank',
      detail: 'Certificate of Participation',
      year: 'Verified',
      pdfUrl: hackerRankQuizJpg as string,
    },
    {
      index: '13',
      name: 'Enhancing Soft Skills and Personality',
      platform: 'NPTEL — IIT Roorkee',
      detail: 'National Certification Course',
      year: '2026',
      pdfUrl: nptelCertPdf as string,
    },
    {
      index: '14',
      name: 'The Science of Happiness and Well-being',
      platform: 'NPTEL — IIT Kharagpur',
      detail: 'National Certification Course',
      year: '2025',
      pdfUrl: nptelHappinessCertPdf as string,
    },
  ];

  const credlyBadges = [
    { id: '5169f298-fbaa-4cde-8f5a-42c2d31be69e', width: 150, height: 270 },
    { id: 'fd395690-6b0a-4448-8333-10482677e9ee', width: 150, height: 270 },
    { id: '5e8c7d71-6eb1-48c2-b5c3-dc643b4e75b0', width: 150, height: 270 },
    { id: '47107ccd-b042-4a99-8fe7-b45d2016fdbe', width: 150, height: 270 },
    { id: '19155775-0b69-4a17-84e5-18fe5aaeb01c', width: 150, height: 270 },
    { id: '82976cba-ca1b-4a3a-ba56-a25bd799c546', width: 150, height: 270 },
    { id: 'a06cf9ce-1308-485d-b9c9-da81528988a1', width: 150, height: 270 },
    { id: '1764e4aa-3fef-4a9d-bc4e-f1fe0dde3e87', width: 150, height: 270 },
    { id: '0191cd86-8141-41f3-b643-5f9be42e21b6', width: 150, height: 270 },
    { id: 'c2f5fde0-bd28-454a-ab7c-b22e9e67699b', width: 150, height: 270 },
    { id: 'da191e22-d7f8-411d-9c95-2dbc12e0d30f', width: 150, height: 270 },
    { id: '0ce6b37a-61df-4e97-a420-b57290c457ee', width: 150, height: 270 },
    { id: '1468b322-c1d8-4a51-be13-a0e00753ca0b', width: 150, height: 270 },
  ];

  return (
    <section id="certificates" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Giant Condensed Heading */}
        <div className="grid md:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="md:col-span-8">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[5.2rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-foreground">
              CREDENTIALS &amp;{' '}
              <span className="text-secondary">ACHIEVEMENTS</span>
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm md:ml-auto">
              Verified certificates, national hackathons, AI masterclasses, IAENG membership, ISRO-associated
              events, and Credly digital badges.
            </p>
          </div>
        </div>

        {/* Horizontal Certificates Carousel */}
        <div className="mb-16">
          <HorizontalCarousel
            title="Verified Certificates"
            countLabel={`${certificates.length} Documents`}
            icon={<Award size={18} className="text-secondary flex-shrink-0" />}
          >
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
                whileHover={{ y: -6 }}
                className="relative overflow-hidden flex-shrink-0 w-[84vw] sm:w-[350px] lg:w-[375px] snap-start p-6 rounded-2xl bg-card border border-border hover:border-secondary/60 transition-all depth-shadow-sm hover:depth-shadow-lg flex flex-col justify-between group"
              >
                {/* Top International Orange Accent Wipe on Hover */}
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-secondary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-muted border border-border group-hover:bg-secondary group-hover:text-white group-hover:border-secondary flex items-center justify-center text-secondary transition-colors">
                        <Award size={19} strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                        #{cert.index}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground bg-muted px-2.5 py-1 rounded-full border border-border">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="font-headline text-base sm:text-lg font-bold text-foreground mb-1.5 leading-snug group-hover:text-secondary transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {cert.platform}
                  </p>
                  {cert.detail && (
                    <p className="text-[11px] font-mono text-foreground/70 mt-2 mb-5">
                      {cert.detail}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 pt-4 border-t border-border mt-4">
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-[#121212] hover:bg-secondary text-white text-xs font-headline font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Eye size={13} />
                    <span>Preview</span>
                  </button>
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-card border border-border hover:border-foreground/40 text-foreground transition-colors flex items-center justify-center"
                    title="Open in new tab"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </HorizontalCarousel>
        </div>

        {/* Horizontal Credly Digital Badges Carousel */}
        <div>
          <HorizontalCarousel
            title="Verified Credly Badges"
            countLabel={`${credlyBadges.length} Badges`}
            icon={<BadgeCheck size={18} className="text-secondary flex-shrink-0" />}
          >
            {credlyBadges.map((badge, idx) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, x: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
                whileHover={{ y: -6 }}
                className="relative overflow-hidden flex-shrink-0 w-[235px] sm:w-[250px] snap-start rounded-2xl border border-border bg-white dark:bg-card p-5 depth-shadow-sm hover:depth-shadow-lg hover:border-secondary/60 transition-all flex flex-col items-center justify-between gap-3 group"
              >
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-secondary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                <div
                  data-iframe-width={badge.width}
                  data-iframe-height={badge.height}
                  data-share-badge-id={badge.id}
                  data-share-badge-host="https://www.credly.com"
                />

                <a
                  href={`https://www.credly.com/badges/${badge.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground hover:text-secondary transition-colors"
                >
                  <ExternalLink size={12} />
                  <span>Verify on Credly</span>
                </a>
              </motion.div>
            ))}
          </HorizontalCarousel>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-card rounded-3xl border border-border p-4 sm:p-6 max-w-4xl w-full h-[90vh] sm:h-[85vh] flex flex-col depth-shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-border pb-3.5 mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-headline text-foreground">
                    {activeCert.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body mt-0.5">
                    {activeCert.platform} ({activeCert.year})
                    {activeCert.detail ? ` — ${activeCert.detail}` : ''}
                  </p>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  className="p-2 rounded-full bg-muted border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 bg-muted/50 rounded-2xl border border-border overflow-hidden flex items-center justify-center">
                {activeCert.pdfUrl.toLowerCase().includes('.pdf') ? (
                  <iframe
                    src={activeCert.pdfUrl}
                    title={activeCert.name}
                    className="w-full h-full border-none bg-white"
                  />
                ) : (
                  <img
                    src={activeCert.pdfUrl}
                    alt={activeCert.name}
                    className="max-w-full max-h-full object-contain p-3"
                  />
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-4 mt-4">
                <span className="text-xs font-mono text-muted-foreground">
                  Official Credential Document
                </span>
                <div className="flex gap-2.5 w-full sm:w-auto">
                  <a
                    href={activeCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-5 py-2.5 bg-[#121212] hover:bg-secondary text-white transition-colors rounded-lg flex items-center justify-center gap-1.5 font-headline font-semibold text-xs"
                  >
                    <ExternalLink size={13} />
                    <span>Open in New Tab</span>
                  </a>
                  <button
                    onClick={() => setActiveCert(null)}
                    className="flex-1 sm:flex-none px-5 py-2.5 bg-card border border-border text-foreground hover:bg-muted transition-colors rounded-lg font-headline font-semibold text-xs cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
