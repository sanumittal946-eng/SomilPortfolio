import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface ThreeDScrollSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export function ThreeDScrollSection({
  children,
  id,
  className = '',
}: ThreeDScrollSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  // Rich 3D scroll-linked spatial depth on desktop, smooth lift on mobile
  const opacity = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [0.25, 1, 1, 0.35]);
  const scaleDesktop = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0.94, 1, 1, 0.96]);
  const yDesktop = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [50, 0, 0, -40]);
  const rotateXDesktop = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [4, 0, 0, -3]);
  const yMobile = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [16, 0, 0, -14]);

  return (
    <motion.div
      ref={sectionRef}
      id={id}
      style={{
        opacity,
        scale: isMobile ? 1 : scaleDesktop,
        y: isMobile ? yMobile : yDesktop,
        rotateX: isMobile ? 0 : rotateXDesktop,
        transformPerspective: isMobile ? undefined : 1400,
      }}
      className={`relative w-full ${className}`}
    >
      {children}
    </motion.div>
  );
}
