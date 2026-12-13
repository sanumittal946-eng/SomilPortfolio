import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { ArrowUpRight, Send } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import logoImg from '../../assets/logo.png';

export function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  // Google Apps Script Web App URL
  const GOOGLE_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbyABzKntZeAmtPAmPdXgBNkaseLEYLteJI9TXXbptfFyEevH9pbioDbub8q_Zyfmd83/exec';

  const onSubmit = async (data: any) => {
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });
      confetti({
        particleCount: 60,
        spread: 65,
        origin: { y: 0.75 },
      });
      toast.success("Message sent! I'll get back to you soon.");
      reset();
    } catch {
      toast.error('Something went wrong. Please try again or email me directly.');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Giant LET'S TALK + Magnetic Circular Arrow CTA (matching video 00:29–00:31) */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-5 sm:gap-7 mb-5">
              <h2 className="font-display text-6xl sm:text-8xl lg:text-[6.5rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.86] text-foreground">
                LET&apos;S TALK
              </h2>
              <motion.a
                href="mailto:somilmittal946@gmail.com"
                whileHover={{ scale: 1.12, rotate: 8 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Email Somil Mittal"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-card border border-border hover:bg-secondary hover:border-secondary text-foreground hover:text-white flex items-center justify-center depth-shadow-lg transition-colors cursor-pointer"
              >
                <ArrowUpRight size={28} strokeWidth={2.25} />
              </motion.a>
            </div>

            <a
              href="mailto:somilmittal946@gmail.com"
              className="font-headline text-lg sm:text-2xl font-medium text-foreground/85 hover:text-secondary transition-colors inline-block mb-6"
            >
              somilmittal946@gmail.com
            </a>

            <p className="font-body text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-md mb-8">
              Currently open for AI/ML engineering roles, internships, and creative full-stack web
              collaborations. Fill out the form or email me directly.
            </p>

            {/* Quick Brand Logo Badge */}
            <div className="inline-flex items-center gap-3 p-3 rounded-2xl bg-card border border-border depth-shadow-sm">
              <img
                src={logoImg}
                alt="Somil Mittal Logo"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div className="pr-2">
                <p className="font-headline text-xs font-bold text-foreground">
                  Available for Work
                </p>
                <p className="font-mono text-[10px] text-secondary font-semibold">
                  Jaipur, India — Remote Ready
                </p>
              </div>
            </div>
          </div>

          {/* Right: Clean Paper-White Inquiry Form (6 cols) */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-card border border-border depth-shadow-lg space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-mono text-[11px] uppercase tracking-wider text-foreground font-semibold">
                    Your Name
                  </label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    type="text"
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 bg-muted/45 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary text-foreground transition-all placeholder:text-muted-foreground/60 text-sm"
                  />
                  {errors.name && (
                    <p className="text-destructive text-xs font-mono mt-1.5">
                      {String(errors.name.message)}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-mono text-[11px] uppercase tracking-wider text-foreground font-semibold">
                    Email Address
                  </label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    type="email"
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 bg-muted/45 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary text-foreground transition-all placeholder:text-muted-foreground/60 text-sm"
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs font-mono mt-1.5">
                      {String(errors.email.message)}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block mb-2 font-mono text-[11px] uppercase tracking-wider text-foreground font-semibold">
                  Message
                </label>
                <textarea
                  {...register('message', { required: 'Message is required' })}
                  rows={4}
                  placeholder="Tell me about your project, role, or idea..."
                  className="w-full px-4 py-3 bg-muted/45 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary text-foreground transition-all placeholder:text-muted-foreground/60 text-sm resize-none"
                />
                {errors.message && (
                  <p className="text-destructive text-xs font-mono mt-1.5">
                    {String(errors.message.message)}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#121212] hover:bg-secondary text-white rounded-lg transition-colors flex items-center justify-center gap-2 font-headline text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed depth-shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
