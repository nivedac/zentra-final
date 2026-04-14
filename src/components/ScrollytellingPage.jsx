import { useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CanvasScene from './CanvasScene';
import StorySection from './StorySection';

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: 'hero',
    eyebrow: 'Zentra',
    title: 'Websites and AI systems built to grow your business',
    body:
      'We design and build digital systems that help you attract customers, automate work, and scale without complexity.',
    align: 'center',
    tone: 'hero',
    chips: ['For startups', 'For local businesses', 'For growing brands'],
  },
  {
    id: 'transition',
    eyebrow: 'The Problem',
    title: 'Growth becomes difficult when your systems do not work together',
    body:
      'Leads get missed, customer queries pile up, and your website fails to convert. Instead of scaling, you spend time fixing problems.',
    align: 'left',
    tone: 'transition',
    chips: ['Missed leads', 'Broken workflows', 'Low conversion'],
  },
  {
    id: 'services',
    eyebrow: 'The Solution',
    title: 'We bring everything into one system',
    body:
      'Zentra combines websites, AI tools, and automation into a single system that helps your business run smoothly and grow faster.',
    align: 'right',
    tone: 'services',
    chips: [],
    phases: [
      {
        label: 'Phase 1',
        title: 'Website Development',
        points: [
          'Responsive 3-5 page website',
          'Fast loading performance',
          'SEO-ready structure',
          'Conversion-focused design',
        ],
      },
      {
        label: 'Phase 2',
        title: 'AI Features',
        points: [
          'AI chatbot (website + WhatsApp)',
          'Automated FAQ responses',
          'Lead capture and qualification',
          'Smart AI response system',
        ],
      },
      {
        label: 'Phase 3',
        title: 'Shopify Consulting',
        points: [
          'Store setup and configuration',
          'Product listing and organization',
          'Payment integration',
          'Performance optimization',
        ],
      },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Pricing',
    title: 'Focused on real results, not just design',
    body:
      'Packages built to match your business stage, with clear deliverables and support options for ongoing growth.',
    align: 'left',
    tone: 'pricing',
    chips: [],
  },
  {
    id: 'final',
    eyebrow: 'Get Started',
    title: "Let's build something that actually works",
    body: '',
    align: 'center',
    tone: 'final',
    vision: 'To make advanced technology simple and useful for every business.',
    mission: 'To build systems that help businesses grow without unnecessary complexity.',
    chips: ['Email: adhithyanm424@gmail.com', 'Phone: 9400465321'],
    cta: 'Start Your Project',
  },
];

/*
 * 3D orb initial state — slightly larger/closer for visual weight.
 * cameraZ matches CanvasScene camera prop so there's no lerp jump on load.
 */
const initialSceneState = {
  x: 0,
  y: 0,
  z: 0,
  scale: 1.3,
  rotX: 0.2,
  rotY: 0.35,
  rotZ: -0.1,
  glow: 1.15,
  cameraX: 0,
  cameraY: 0.2,
  cameraZ: 6.5,
};

export default function ScrollytellingPage() {
  const pageRef = useRef(null);
  const sceneState = useRef({ ...initialSceneState });
  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  useLayoutEffect(() => {
    if (!pageRef.current || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      /*
       * Master 3D-orb timeline — scrubs from page top to page bottom.
       *
       * Effective scroll layout (after GSAP pins add spacers):
       *   Hero:       100vh  (normal)
       *   Transition: 100vh  (normal)
       *   Services:   100vh + 200vh pin  = 300vh
       *   Pricing:    100vh + 100vh pin  = 200vh
       *   Final:      100vh  (normal)
       *   ──────────────────────────────────
       *   Total ≈ 800vh
       *
       * Timeline uses duration 8 so 1 unit ≈ 100vh ≈ 1 viewport.
       * Keyframe positions are placed at section boundaries.
       */
      const timeline = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
        scrollTrigger: {
          trigger: pageRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      });

      timeline
        // During Hero → Transition boundary (scroll ~100vh)
        // Orb drifts right, subtle rotation
        .to(
          sceneState.current,
          {
            x: 1.4,
            y: -0.05,
            z: -0.2,
            scale: 1.2,
            rotX: 0.4,
            rotY: 1.1,
            rotZ: 0.18,
            glow: 1.2,
            cameraX: -0.12,
            cameraY: 0.18,
            cameraZ: 6.5,
            duration: 1,
          },
          0,
        )
        // During Transition → Services entry (scroll ~200vh)
        // Orb swings to left for right-aligned content
        .to(
          sceneState.current,
          {
            x: -1.6,
            y: 0.1,
            z: 0.4,
            scale: 1.15,
            rotX: 0.75,
            rotY: 2.4,
            rotZ: -0.3,
            glow: 1.3,
            cameraX: 0.18,
            cameraY: 0.1,
            cameraZ: 6.4,
            duration: 1,
          },
          1,
        )
        // During Services phases (scroll ~200-500vh, pinned)
        // Orb slowly rotates while staying positioned
        .to(
          sceneState.current,
          {
            x: -1.3,
            y: 0.25,
            z: 0.3,
            scale: 1.1,
            rotX: 0.6,
            rotY: 3.6,
            rotZ: -0.2,
            glow: 1.5,
            cameraX: 0.15,
            cameraY: 0.12,
            cameraZ: 6.5,
            duration: 3,
          },
          2,
        )
        // During Pricing section (scroll ~500-700vh, pinned)
        // Orb shifts up and right for left-aligned pricing cards
        .to(
          sceneState.current,
          {
            x: 0.7,
            y: 0.8,
            z: -0.15,
            scale: 0.95,
            rotX: 0.35,
            rotY: 4.4,
            rotZ: 0.12,
            glow: 1.65,
            cameraX: -0.05,
            cameraY: 0.25,
            cameraZ: 6.8,
            duration: 2,
          },
          5,
        )
        // During Final section (scroll ~700-800vh)
        // Orb returns to center, larger, warm glow
        .to(
          sceneState.current,
          {
            x: 0,
            y: 0.15,
            z: 0,
            scale: 1.25,
            rotX: 0.2,
            rotY: 5.2,
            rotZ: -0.05,
            glow: 1.3,
            cameraX: 0,
            cameraY: 0.2,
            cameraZ: 6.5,
            duration: 1,
          },
          7,
        );
    }, pageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <main
      ref={pageRef}
      className="relative overflow-x-hidden bg-[#2E1F26] text-[#F5EDE6]"
    >
      <CanvasScene sceneState={sceneState} reducedMotion={reducedMotion} />

      {/* Top/bottom vignette fades */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-[#2E1F26] via-[#2E1F26]/60 to-transparent" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#2E1F26] via-[#2E1F26]/60 to-transparent" />

      <div className="relative z-10">
        {sections.map((section, index) => (
          <StorySection
            key={section.id}
            section={section}
            index={index + 1}
            total={sections.length}
          />
        ))}
      </div>
    </main>
  );
}
