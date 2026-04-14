import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SceneShell from '../scene/SceneShell';
import StatPill from '../scene/StatPill';

export default function HeroScene() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-copy > *',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.14,
          ease: 'power3.out',
        },
      );

      gsap.to('.orb-a', {
        x: 40,
        y: 25,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.orb-b', {
        x: -25,
        y: 30,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <SceneShell id="hero" className="pt-24 sm:pt-28" align="left">
      <div ref={sectionRef} className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-copy max-w-3xl">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-accentSoft backdrop-blur">
            Zentra for startups, local businesses, and growing brands
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-textPrimary sm:text-5xl lg:text-7xl">
            AI-powered websites and automation for{' '}
            <span className="text-gradient">modern businesses</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-textSecondary sm:text-xl">
            We design high-conversion websites, integrate practical AI, and streamline the busy work
            holding your business back so you can move faster with a cleaner digital presence.
          </p>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-textSecondary">
            Clear strategy. Fast launch. Systems that scale.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-4 text-sm font-semibold text-white shadow-glow transition-transform duration-300 hover:scale-[1.02]"
            >
              Get a Quote
            </a>
            <div className="rounded-full border border-white/10 px-6 py-4 text-sm text-textSecondary">
              Websites, AI features, Shopify support, and monthly retainers
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <StatPill label="Launch speed" value="Days, not months" />
            <StatPill label="Automation" value="Less manual work" />
            <StatPill label="Positioning" value="Built to convert" />
          </div>
        </div>

        <div className="relative min-h-[420px]">
          <div className="orb-a absolute left-6 top-10 h-32 w-32 rounded-full bg-[#C87740]/30 blur-3xl" />
          <div className="orb-b absolute bottom-12 right-8 h-40 w-40 rounded-full bg-[#E7B18A]/20 blur-3xl" />
          <div className="glass-border absolute inset-x-0 top-8 mx-auto w-full max-w-xl rounded-[32px] bg-surface/80 p-5 shadow-glow backdrop-blur-xl">
            <div className="rounded-[28px] border border-white/10 bg-bg/80 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-textPrimary">Zentra Growth Stack</p>
                  <p className="mt-1 text-sm text-textSecondary">Modern websites + AI workflows</p>
                </div>
                <span className="rounded-full bg-[#C87740]/15 px-3 py-1 text-xs text-[#F1C29F]">
                  Live
                </span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-textSecondary">Lead flow</p>
                  <p className="mt-3 text-3xl font-bold">+38%</p>
                  <p className="mt-2 text-sm text-textSecondary">Sharper funnel, stronger CTA hierarchy</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-textSecondary">Saved time</p>
                  <p className="mt-3 text-3xl font-bold">12 hrs</p>
                  <p className="mt-2 text-sm text-textSecondary">Weekly automation across inquiries and follow-up</p>
                </div>
              </div>
              <div className="mt-4 rounded-3xl bg-white/5 p-4">
                <div className="flex items-end gap-2">
                  {[44, 62, 58, 75, 90, 84].map((height, index) => (
                    <div key={index} className="flex-1 rounded-t-2xl bg-accent" style={{ height }} />
                  ))}
                </div>
                <p className="mt-3 text-sm text-textSecondary">Performance, trust, and conversion signals layered into one system.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
