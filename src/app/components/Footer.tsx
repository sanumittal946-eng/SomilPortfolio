import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import resumePdf from '../../assets/Resume.pdf';
import logoImg from '../../assets/logo.png';

interface FooterProps {
  onOpenPrivacy?: () => void;
}

const NAV_LINKS = [
  { label: 'Featured Work', href: '#projects' },
  { label: 'Solutions', href: '#skills' },
  { label: 'Experience', href: '#education' },
  { label: 'Credentials', href: '#certificates' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const FOCUS_LINKS = [
  'AI & Computer Vision',
  'Full-Stack Web Apps',
  'Python & OpenCV',
  'React & Next.js',
];

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/somil566',
    icon: <Github size={16} />,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/somil-mittal-293a72283',
    icon: <Linkedin size={16} />,
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:somilmittal946@gmail.com',
    icon: <Mail size={16} />,
    external: false,
  },
];

export function Footer({ onOpenPrivacy }: FooterProps) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onOpenPrivacy) {
      onOpenPrivacy();
    } else {
      window.location.hash = '#privacy';
    }
  };

  return (
    <footer className="bg-card border-t border-border pt-14 sm:pt-16 pb-8 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Structured Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-border">
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logoImg}
                alt="Somil Mittal Logo"
                className="w-11 h-11 rounded-xl object-cover depth-shadow-sm"
              />
              <div>
                <span className="font-headline text-lg font-extrabold tracking-tight text-foreground block leading-tight">
                  Somil Mittal
                </span>
                <span className="font-body text-xs text-muted-foreground">
                  AI/ML Engineer &amp; Developer
                </span>
              </div>
            </div>

            <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm mb-6">
              BCA (AI &amp; ML) student at Poornima University crafting real-time computer vision
              models, intelligent systems, and modern full-stack web applications.
            </p>

            {/* Social Buttons */}
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  className="w-10 h-10 rounded-xl bg-muted/70 border border-border hover:bg-secondary hover:text-white hover:border-secondary text-foreground flex items-center justify-center transition-colors"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground font-semibold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-foreground/80 hover:text-secondary transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-0 h-[1.5px] bg-secondary group-hover:w-3 transition-all duration-200" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Focus (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground font-semibold mb-4">
              Core Focus
            </h4>
            <ul className="space-y-2.5">
              {FOCUS_LINKS.map((item) => (
                <li key={item} className="font-body text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Availability & Quick Actions (3 cols) */}
          <div className="lg:col-span-3">
            <div className="p-5 rounded-2xl bg-background border border-border depth-shadow-sm">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-mono text-[11px] font-semibold text-foreground uppercase tracking-wider">
                  Open for Opportunities
                </span>
              </div>

              <p className="font-body text-xs text-muted-foreground leading-relaxed mb-4">
                Available for AI/ML internships, web development roles, and freelance projects.
              </p>

              <div className="flex flex-wrap gap-2">
                <a
                  href="#contact"
                  className="flex-1 px-4 py-2.5 rounded-lg bg-[#121212] hover:bg-secondary text-white font-headline text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={resumePdf}
                  download="Somil_Mittal_Resume.pdf"
                  className="px-3.5 py-2.5 rounded-lg bg-card border border-border hover:border-foreground/40 text-foreground font-headline text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
                  title="Download Resume"
                >
                  <Download size={13} />
                  <span>CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-muted-foreground text-center sm:text-left">
            © {year} Somil Mittal. Built in Jaipur, India.
          </p>

          <div className="flex items-center gap-5">
            <button
              onClick={handlePrivacyClick}
              className="text-xs font-mono text-muted-foreground hover:text-secondary transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 text-xs font-mono text-foreground hover:text-secondary transition-colors cursor-pointer group"
            >
              <span>Back to top</span>
              <span className="w-8 h-8 rounded-full border border-border bg-background flex items-center justify-center group-hover:border-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                <ArrowUp size={13} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
