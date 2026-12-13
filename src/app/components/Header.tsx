import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Sun, Moon, X } from 'lucide-react';
import logoImg from '../../assets/logo.png';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const isDarkNow = document.documentElement.classList.contains('dark');
    setTheme(isDarkNow ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('somil-theme-v2', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('somil-theme-v2', 'light');
    }
  };

  const navItems = [
    { label: 'ABOUT ME', id: 'about' },
    { label: 'FEATURED WORK', id: 'projects' },
    { label: 'SOLUTIONS', id: 'skills' },
    { label: 'EXPERIENCE', id: 'education' },
    { label: 'CREDENTIALS', id: 'certificates' },
    { label: 'CONTACT', id: 'contact' },
  ];

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 flex items-center justify-between">
        {/* Left: Official SM Brand Logo Lockup */}
        <button
          onClick={() => scrollTo('home')}
          className="pointer-events-auto flex items-center gap-2.5 px-2.5 py-1.5 pr-4 rounded-full bg-card/90 backdrop-blur-md border border-border depth-shadow-sm cursor-pointer group"
        >
          <img
            src={logoImg}
            alt="Somil Mittal Logo"
            className="w-8 h-8 rounded-lg object-cover group-hover:scale-105 transition-transform"
          />
          <div className="text-left leading-tight">
            <span className="font-headline text-xs sm:text-sm font-bold text-foreground block">
              Somil Mittal
            </span>
            <span className="font-body text-[10px] text-muted-foreground hidden sm:block">
              AI/ML Engineer &amp; Developer
            </span>
          </div>
        </button>

        {/* Right: Theme Switch + Circular Two-Line Hamburger Button */}
        <div className="pointer-events-auto flex items-center gap-2.5 relative">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full bg-card/85 backdrop-blur-md border border-border text-foreground hover:border-secondary hover:text-secondary transition-all flex items-center justify-center depth-shadow-sm cursor-pointer"
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          {/* Signature Circular Two-Line Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors depth-shadow-sm cursor-pointer border ${
              isOpen
                ? 'bg-[#121212] text-white border-[#121212] ring-2 ring-secondary/40'
                : 'bg-card/90 backdrop-blur-md border-border text-foreground hover:bg-[#121212] hover:text-white hover:border-[#121212]'
            }`}
          >
            {isOpen ? (
              <X size={17} />
            ) : (
              <div className="flex flex-col gap-1.5 items-center justify-center w-5">
                <span className="w-4 h-[2px] bg-secondary rounded-full" />
                <span className="w-4 h-[2px] bg-current rounded-full" />
              </div>
            )}
          </motion.button>

          {/* Floating Dark Obsidian Menu Card (matches video 00:05–00:08) */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.94, rotateX: -8 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, y: -10, scale: 0.94 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-14 right-0 w-[290px] sm:w-[320px] rounded-2xl bg-[#141414] text-white border border-white/10 depth-shadow-lg p-3 overflow-hidden"
                style={{ transformOrigin: 'top right' }}
              >
                <nav className="flex flex-col gap-1">
                  {navItems.map((item, idx) => {
                    const isHovered = hoveredIdx === idx;
                    return (
                      <button
                        key={item.id}
                        onClick={() => scrollTo(item.id)}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className={`relative w-full text-left px-3.5 py-2.5 rounded-xl font-display text-lg font-bold tracking-wide uppercase transition-colors flex items-center justify-between cursor-pointer overflow-hidden ${
                          isHovered ? 'text-white' : 'text-white/90'
                        }`}
                      >
                        {/* Sliding Orange Pill Fill */}
                        {isHovered && (
                          <motion.span
                            layoutId="navOrangePill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 bg-[#ff4d00] rounded-xl z-0"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                        <span
                          className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
                            isHovered
                              ? 'bg-white text-[#141414] scale-100 opacity-100'
                              : 'scale-75 opacity-0'
                          }`}
                        >
                          <ArrowUpRight size={13} strokeWidth={2.5} />
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {/* Bottom Email & Socials inside Popover */}
                <div className="mt-3 pt-3 px-3 pb-1 border-t border-white/10">
                  <a
                    href="mailto:somilmittal946@gmail.com"
                    className="text-xs font-mono text-white/70 hover:text-[#ff4d00] transition-colors block mb-2"
                  >
                    somilmittal946@gmail.com
                  </a>
                  <div className="flex items-center gap-4 text-[11px] font-medium text-white/55">
                    <a
                      href="https://github.com/somil566"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/somil-mittal-293a72283"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="#certificates"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('certificates');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      Credly
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
