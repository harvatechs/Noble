import { gsap } from 'gsap';

export function initMotion(): () => void {
  const mm = gsap.matchMedia();

  mm.add(
    '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    () => {
      const heroStage = document.querySelector<HTMLElement>('[data-hero-stage]');
      const heroFlow = document.querySelector<HTMLElement>('[data-hero-flow]');
      const heroVisual = document.querySelector<HTMLElement>('[data-hero-visual]');
      const lensPlates = document.querySelectorAll<HTMLElement>('[data-lens-plate]');

      // Gentle initial settle on decorative hero art without delaying CTA or hiding text
      if (heroStage) {
        gsap.fromTo(
          heroStage,
          { y: 12, opacity: 0.92 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', clearProps: 'transform,opacity' },
        );
      }

      if (heroFlow) {
        gsap.fromTo(
          heroFlow,
          { y: 10, opacity: 0.88 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out', clearProps: 'opacity' },
        );
      }

      // Shallow outer-stage pointer depth (max ~3.5deg, <= 8px translation)
      let cleanupPointer = () => {};
      if (heroVisual && heroStage) {
        let rect = heroVisual.getBoundingClientRect();
        const updateRect = () => {
          rect = heroVisual.getBoundingClientRect();
        };

        const rotX = gsap.quickTo(heroStage, 'rotationX', { duration: 0.45, ease: 'power2.out' });
        const rotY = gsap.quickTo(heroStage, 'rotationY', { duration: 0.45, ease: 'power2.out' });
        const moveX = gsap.quickTo(heroStage, 'x', { duration: 0.45, ease: 'power2.out' });
        const moveY = gsap.quickTo(heroStage, 'y', { duration: 0.45, ease: 'power2.out' });

        gsap.set(heroStage, { transformPerspective: 1200 });

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse' || rect.width === 0 || rect.height === 0) return;
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          rotY(nx * 3.5);
          rotX(-ny * 3.5);
          moveX(nx * 6);
          moveY(ny * 6);
        };

        const onPointerLeave = () => {
          rotX(0);
          rotY(0);
          moveX(0);
          moveY(0);
        };

        window.addEventListener('resize', updateRect, { passive: true });
        heroVisual.addEventListener('pointermove', onPointerMove);
        heroVisual.addEventListener('pointerleave', onPointerLeave);

        cleanupPointer = () => {
          window.removeEventListener('resize', updateRect);
          heroVisual.removeEventListener('pointermove', onPointerMove);
          heroVisual.removeEventListener('pointerleave', onPointerLeave);
        };
      }

      // One-time subtle Engine Lens plate settle when entering viewport
      let observer: IntersectionObserver | undefined;
      const engineLens = document.querySelector<HTMLElement>('[data-engine-lens]');
      if (engineLens && lensPlates.length > 0 && 'IntersectionObserver' in window) {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              gsap.fromTo(
                lensPlates,
                { y: 10 },
                {
                  y: 0,
                  duration: 0.5,
                  stagger: 0.08,
                  ease: 'power2.out',
                  clearProps: 'transform',
                },
              );
              observer?.disconnect();
            }
          },
          { threshold: 0.25 },
        );
        observer.observe(engineLens);
      }

      return () => {
        cleanupPointer();
        observer?.disconnect();
      };
    },
  );

  return () => {
    mm.revert();
  };
}
