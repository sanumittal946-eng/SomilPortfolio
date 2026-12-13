import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export function ThreeDBackground() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Layered multi-speed parallax transforms for physical depth
  const yLayer1 = useTransform(smoothProgress, [0, 1], [0, -180]);
  const yLayer2 = useTransform(smoothProgress, [0, 1], [0, 220]);
  const yLayer3 = useTransform(smoothProgress, [0, 1], [0, -120]);
  const rotateFacet1 = useTransform(smoothProgress, [0, 1], [12, 34]);
  const rotateFacet2 = useTransform(smoothProgress, [0, 1], [-18, 8]);

  return (
    <>
      {/* Signature Top Hairline Orange Scroll Progress Bar (matching video) */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-secondary z-[60] pointer-events-none"
      />

      {/* Deep Architectural Parallax Canvas */}
      <div
        className="fixed inset-0 w-full h-full pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        {/* Subtle Architectural Grid */}
        <div className="absolute inset-0 editorial-grid-bg opacity-80" />

        {/* Parallax Depth Facet 1 (Top Right Diagonal Glass Plane) */}
        <motion.div
          style={{ y: yLayer1, rotate: rotateFacet1 }}
          className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-[48px] bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.04] dark:border-white/[0.04]"
        />

        {/* Parallax Depth Facet 2 (Mid Left Tilted Plane) */}
        <motion.div
          style={{ y: yLayer2, rotate: rotateFacet2 }}
          className="absolute top-[28%] -left-32 w-[420px] h-[420px] rounded-[40px] bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04]"
        />

        {/* Parallax Depth Facet 3 (Bottom Right Accent Glow Plane) */}
        <motion.div
          style={{ y: yLayer3 }}
          className="absolute bottom-[-120px] right-[10%] w-[360px] h-[360px] rounded-full bg-secondary/[0.045] blur-[90px]"
        />
      </div>
    </>
  );
}
