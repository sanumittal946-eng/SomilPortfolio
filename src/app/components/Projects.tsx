import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, X, ArrowUpRight } from 'lucide-react';
import codeConnectImg from '../../assets/code_connect.png';
import faceRecImg from '../../assets/face_recognition.png';
import laundryImg from '../../assets/laundry_system.png';
import financeTrackerImg from '../../assets/finance_tracker.png';

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl: string;
  githubUrl: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'code-connect',
    title: 'Code Connect',
    subtitle: 'GDG Hackathon 1st Place',
    description:
      'Real-time collaborative coding & pod space platform featuring an AI Research Assistant, live pair-programming rooms, and coding challenges. Winner of 1st Place at GDG Hackathon.',
    tags: ['React', 'Full-Stack', 'AI Assistant', 'Real-Time'],
    image: codeConnectImg,
    demoUrl: 'https://dev-pod-deploy.vercel.app/',
    githubUrl: 'https://github.com/somil566/dev-pod-deploy-.git',
  },
  {
    id: 'ai-finance',
    title: 'AI Finance Advisor',
    subtitle: 'Full-Stack SaaS Platform',
    description:
      'AI-powered personal finance SaaS tracking income, budgets, and wealth projections through interactive Chart.js dashboards, Supabase auth, PostgreSQL via Prisma ORM, and Stripe tiers.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Prisma', 'Stripe'],
    image: financeTrackerImg,
    demoUrl: 'https://finance-tracker-seven-iota.vercel.app/',
    githubUrl: 'https://github.com/somil566/finance-tracker',
  },
  {
    id: 'face-recognition',
    title: 'Face Recognition Attendance',
    subtitle: 'Computer Vision with OpenCV',
    description:
      'Automated biometric verification platform built with Python and OpenCV to identify individuals in real time and log timestamped attendance cleanly.',
    tags: ['Python', 'OpenCV', 'Computer Vision', 'Biometrics'],
    image: faceRecImg,
    demoUrl: 'https://github.com/somil566/Face-recoztion-and-attend.git',
    githubUrl: 'https://github.com/somil566/Face-recoztion-and-attend.git',
  },
  {
    id: 'laundry-system',
    title: 'Smart Laundry System',
    subtitle: 'Database & Billing Software',
    description:
      'Relational SQL database management application engineered for commercial laundry tracking, customer order histories, and automated invoice billing.',
    tags: ['Python', 'SQL', 'Database Design', 'Billing'],
    image: laundryImg,
    demoUrl: 'https://smart-laundry-system.somilmittal946.workers.dev/',
    githubUrl: 'https://github.com/somil566/smart-laundry-system.git',
  },
];

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const prevIndex = (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
  const nextIndex = (activeIndex + 1) % PROJECTS.length;

  const activeProject = PROJECTS[activeIndex];
  const leftProject = PROJECTS[prevIndex];
  const rightProject = PROJECTS[nextIndex];

  const handlePrev = () => setActiveIndex(prevIndex);
  const handleNext = () => setActiveIndex(nextIndex);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Giant Condensed Heading + Top Editorial Note */}
        <div className="grid md:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="md:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-foreground"
            >
              FEATURED WORK
            </motion.h2>
          </div>
          <div className="md:col-span-5">
            <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm md:ml-auto">
              I specialize in turning complex AI models and software concepts into fast,
              user-friendly products that deliver real-world impact.
            </p>
          </div>
        </div>

        {/* 3-Card Asymmetric Depth Showcase Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Side Column: Recessed Small Card + Prev Arrow */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-start gap-5">
            <motion.div
              key={leftProject.id}
              initial={{ opacity: 0, x: -24, scale: 0.94 }}
              animate={{ opacity: 0.85, x: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={handlePrev}
              className="w-full aspect-square rounded-2xl overflow-hidden bg-card border border-border depth-shadow-sm cursor-pointer group hover:opacity-100 transition-opacity"
            >
              <img
                src={leftProject.image}
                alt={leftProject.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            <div className="flex items-center justify-between w-full">
              <span className="font-mono text-xs text-muted-foreground font-medium">
                Project {activeIndex + 1} of {PROJECTS.length}
              </span>

              <motion.button
                onClick={handlePrev}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Previous project"
                className="w-11 h-11 rounded-full bg-card border border-border hover:bg-secondary hover:text-white hover:border-secondary text-foreground flex items-center justify-center depth-shadow-sm transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} />
              </motion.button>
            </div>
          </div>

          {/* Center Stage: Active Deep Elevated Featured Frame */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-card border border-border depth-shadow-lg overflow-hidden group"
              >
                {/* Framed Screenshot */}
                <div
                  onClick={() => setSelectedProject(activeProject)}
                  className="relative aspect-[16/10.5] w-full overflow-hidden bg-muted cursor-pointer"
                >
                  <motion.img
                    initial={{ clipPath: 'inset(0 0 18% 0)' }}
                    animate={{ clipPath: 'inset(0 0 0% 0)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />

                  <div className="absolute bottom-4 right-4">
                    <span className="w-9 h-9 rounded-full bg-secondary text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>

                {/* Card Footer Details */}
                <div className="p-6 sm:p-7">
                  <div className="mb-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary mb-1">
                      {activeProject.subtitle}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-foreground">
                      {activeProject.title}
                    </h3>
                  </div>

                  <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                    {activeProject.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-muted text-foreground/80 font-mono text-[10px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-[#121212] hover:bg-secondary text-white text-xs font-headline font-semibold transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={12} />
                      </a>
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-card border border-border hover:border-foreground/40 text-foreground transition-colors"
                        aria-label="Source code"
                      >
                        <Github size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side Column: Recessed Small Card + Next Arrow */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-end gap-5">
            <motion.div
              key={rightProject.id}
              initial={{ opacity: 0, x: 24, scale: 0.94 }}
              animate={{ opacity: 0.85, x: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleNext}
              className="w-full aspect-square rounded-2xl overflow-hidden bg-card border border-border depth-shadow-sm cursor-pointer group hover:opacity-100 transition-opacity"
            >
              <img
                src={rightProject.image}
                alt={rightProject.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            <div className="flex items-center justify-between w-full">
              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Next project"
                className="w-11 h-11 rounded-full bg-[#121212] hover:bg-secondary text-white flex items-center justify-center depth-shadow-sm transition-colors cursor-pointer"
              >
                <ArrowRight size={16} />
              </motion.button>

              <span className="font-mono text-[11px] text-muted-foreground">
                Next: {rightProject.title}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Controls */}
        <div className="flex lg:hidden items-center justify-between mt-6">
          <span className="font-mono text-xs text-muted-foreground font-medium">
            {activeIndex + 1} of {PROJECTS.length}
          </span>

          <div className="flex items-center gap-2">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActiveIndex(i)}
                aria-label={`Select ${p.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === activeIndex ? 'w-7 bg-secondary' : 'w-2 bg-border'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full bg-card border border-border hover:bg-secondary hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next project"
              className="w-10 h-10 rounded-full bg-[#121212] hover:bg-secondary text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Lightbox Frame Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-3xl max-w-4xl w-full overflow-hidden depth-shadow-lg"
            >
              <div className="px-5 py-3.5 border-b border-border bg-muted/50 flex items-center justify-between">
                <div>
                  <span className="font-display text-lg font-extrabold uppercase tracking-wide text-foreground">
                    {selectedProject.title}
                  </span>
                  <span className="ml-3 text-xs font-mono text-secondary font-semibold">
                    {selectedProject.subtitle}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-full bg-card border border-border text-muted-foreground hover:text-foreground cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 sm:p-7 bg-muted/40">
                <div className="rounded-2xl overflow-hidden border border-border bg-white dark:bg-zinc-900 shadow-lg">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full max-h-[55vh] object-contain mx-auto"
                  />
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-card border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="flex items-center gap-2.5 flex-shrink-0">
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-[#121212] hover:bg-secondary text-white text-xs font-headline font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-card border border-border text-foreground text-xs font-headline font-semibold flex items-center gap-1.5 hover:border-foreground/40"
                  >
                    <Github size={13} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
