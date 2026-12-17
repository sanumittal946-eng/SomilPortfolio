import { motion } from 'motion/react';
import {
  PythonLogo,
  CLogo,
  HtmlLogo,
  CssLogo,
  JsLogo,
  TypeScriptLogo,
  TensorFlowLogo,
  PyTorchLogo,
  OpenCvLogo,
  ReactLogo,
  NextJsLogo,
  TailwindLogo,
  VsCodeLogo,
  GitLogo,
  GitHubLogo,
  FlutterLogo,
  FigmaLogo,
  CanvaLogo,
  PostgresLogo,
  MySqlLogo,
  ViteLogo,
  VercelLogo,
} from './TechLogos';

export function Skills() {
  const pillars = [
    {
      title: 'AI & COMPUTER VISION',
      subtitle: 'Neural pipelines, real-time facial recognition, and applied machine learning.',
      stack: [
        { name: 'Python', icon: PythonLogo },
        { name: 'OpenCV', icon: OpenCvLogo },
        { name: 'PyTorch', icon: PyTorchLogo },
        { name: 'TensorFlow', icon: TensorFlowLogo },
      ],
      tags: ['Computer Vision', 'Biometrics', 'LLM APIs', 'Real-Time Inference'],
    },
    {
      title: 'FULL-STACK ENGINEERING',
      subtitle: 'Fast, responsive SaaS platforms, dashboards, and real-time collaborative apps.',
      stack: [
        { name: 'React', icon: ReactLogo },
        { name: 'Next.js', icon: NextJsLogo },
        { name: 'TypeScript', icon: TypeScriptLogo },
        { name: 'PostgreSQL', icon: PostgresLogo },
      ],
      tags: ['Tailwind CSS', 'Supabase', 'MySQL', 'Stripe'],
    },
    {
      title: 'WEB CORE & SYSTEMS',
      subtitle: 'Clean frontend engineering, foundational algorithms, and cross-platform builds.',
      stack: [
        { name: 'HTML5 & CSS3', icon: HtmlLogo },
        { name: 'JavaScript', icon: JsLogo },
        { name: 'C Language', icon: CLogo },
        { name: 'Flutter', icon: FlutterLogo },
      ],
      tags: ['UI Systems', 'Responsive Design', 'Python & DSA', 'REST APIs'],
    },
  ];

  const tools = [
    { name: 'VS Code', icon: VsCodeLogo },
    { name: 'Git', icon: GitLogo },
    { name: 'GitHub', icon: GitHubLogo },
    { name: 'Vite', icon: ViteLogo },
    { name: 'Tailwind CSS', icon: TailwindLogo },
    { name: 'CSS3', icon: CssLogo },
    { name: 'MySQL', icon: MySqlLogo },
    { name: 'Figma', icon: FigmaLogo },
    { name: 'Canva', icon: CanvaLogo },
    { name: 'Vercel', icon: VercelLogo },
  ];

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Giant Condensed Section Headline */}
        <div className="grid md:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="md:col-span-8">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[5.2rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-foreground">
              AI &amp; WEB DEVELOPMENT
              <br />
              <span className="text-secondary">SOLUTIONS</span>
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm md:ml-auto">
              Whether it&apos;s a computer vision pipeline, an AI assistant, or a full-stack web
              application, every system is engineered to scale cleanly.
            </p>
          </div>
        </div>

        {/* 3-Column Deep Visual Pillars with Real Official Software Icons */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-card border border-border depth-shadow-sm hover:depth-shadow-lg hover:border-secondary/40 transition-all p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="mb-4 pb-3 border-b border-border">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-foreground group-hover:text-secondary transition-colors">
                    {pillar.title}
                  </h3>
                </div>

                <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                  {pillar.subtitle}
                </p>

                {/* Official Software SVG Icons Grid */}
                <div className="grid grid-cols-2 gap-2.5 mb-6">
                  {pillar.stack.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/60 border border-border"
                      >
                        <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center flex-shrink-0">
                          <Icon size={18} />
                        </div>
                        <span className="font-headline text-xs font-semibold text-foreground truncate">
                          {item.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-muted text-foreground/80 font-mono text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools & Software Ecosystem Bar with Real SVG Icons */}
        <div className="rounded-2xl bg-card border border-border depth-shadow-sm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground font-semibold mr-1">
              Software &amp; Tools:
            </span>
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/60 border border-border hover:border-secondary/40 transition-colors"
                >
                  <Icon size={16} />
                  <span className="font-headline text-xs font-semibold text-foreground">
                    {tool.name}
                  </span>
                </div>
              );
            })}
          </div>

          <a
            href="#projects"
            className="px-5 py-2.5 rounded-lg bg-[#121212] hover:bg-secondary text-white font-headline text-xs font-semibold transition-colors self-start lg:self-auto whitespace-nowrap"
          >
            Explore All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
