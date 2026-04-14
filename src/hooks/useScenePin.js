import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScenePin(animationBuilder, deps = []) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (!ref.current) return undefined;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return undefined;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: '+=145%',
          scrub: 1.15,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      animationBuilder(timeline, ref.current);
    }, ref);

    return () => ctx.revert();
  }, deps);

  return ref;
}
