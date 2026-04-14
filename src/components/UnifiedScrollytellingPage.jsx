import { useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CanvasScene from './CanvasScene';
import StoryPhase from './StoryPhase';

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
      'Packages built to match your business stage, with clear deliverables, stronger conversion focus, and support options for ongoing growth.',
    align: 'left',
    tone: 'pricing',
    phases: [
      {
        label: 'Phase 1',
        plans: [
          {
            name: 'Starter',
            price: '\u20B915,000',
            description: 'Perfect for businesses starting their online presence.',
            features: [
              '3-5 page responsive website',
              'Basic AI chatbot for customer queries',
              'SEO-ready setup',
              'Mobile optimization',
            ],
          },
          {
            name: 'Growth',
            price: '\u20B945,000',
            description: 'Designed for businesses ready to scale and automate.',
            featured: true,
            features: [
              'Full e-commerce website',
              'AI chatbot with automation features',
              'Shopify store setup',
              'Payment gateway integration',
              'Conversion-focused UI',
            ],
          },
        ],
      },
      {
        label: 'Phase 2',
        plans: [
          {
            name: 'Growth',
            price: '\u20B945,000',
            description: 'Designed for businesses ready to scale and automate.',
            subdued: true,
            features: ['Scale-ready setup', 'Automation-led growth'],
          },
          {
            name: 'Premium',
            price: '\u20B990,000+',
            description: 'For businesses that want advanced systems and high-end experiences.',
            featured: true,
            features: [
              'Advanced or 3D interactive website',
              'AI automation systems (chatbot + workflows)',
              'Shopify full management',
              'Performance optimization',
              'Custom UI/UX experience',
            ],
          },
        ],
      },
      {
        label: 'Phase 3',
        maintenance: true,
        plans: [
          {
            name: 'Basic',
            price: '\u20B92,000/month',
            description: 'Ongoing support for steady upkeep.',
            features: ['Website maintenance', 'Minor updates and fixes'],
          },
          {
            name: 'Standard',
            price: '\u20B95,000/month',
            description: 'Support with monitoring and content care.',
            features: [
              'Maintenance + performance monitoring',
              'Content updates',
              'Basic analytics tracking',
            ],
          },
          {
            name: 'Premium',
            price: '\u20B910,000/month',
            description: 'Full support for active optimization.',
            features: [
              'Full support and optimization',
              'AI system monitoring',
              'Regular improvements and updates',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'final',
    eyebrow: 'Vision, Mission, Contact',
    title: "Let's build something that actually works",
    body:
      'Vision: To make advanced technology simple and useful for every business. Mission: To build systems that help businesses grow without unnecessary complexity.',
    align: 'center',
    tone: 'final',
    chips: ['Email: adhithyanm424@gmail.com', 'Phone: 9400465321', 'No unnecessary complexity'],
    cta: 'Start Your Project',
  },
];

const initialSceneState = {
  x: 0,
  y: 0,
  z: 0,
  scale: 1,
  rotX: 0.2,
  rotY: 0.35,
  rotZ: -0.1,
  glow: 1.15,
  cameraX: 0,
  cameraY: 0.2,
  cameraZ: 7.2,
};

function buildPhases() {
  const phases = [];

  sections.forEach((section) => {
    if (section.phases?.length) {
      section.phases.forEach((sectionPhase, phaseIndex) => {
        phases.push({
          ...section,
          chips: [],
          phaseId: `${section.id}-${phaseIndex + 1}`,
          sectionPhase,
        });
      });
      return;
    }

    phases.push({
      ...section,
      phaseId: section.id,
    });
  });

  return phases;
}

export default function UnifiedScrollytellingPage() {
  const pageRef = useRef(null);
  const stageRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const sceneState = useRef({ ...initialSceneState });
  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const phases = useMemo(() => buildPhases(), []);

  useLayoutEffect(() => {
    if (!pageRef.current || !stageRef.current || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const phaseElements = gsap.utils.toArray('.story-phase', stageRef.current);
      const phaseCards = gsap.utils.toArray('.phase-card', stageRef.current);
      const scrollDistance = window.innerHeight * phases.length;

      gsap.set(phaseElements, { autoAlpha: 0, y: 80 });
      gsap.set(phaseElements[0], { autoAlpha: 1, y: 0 });

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: pageRef.current,
          pin: stageRef.current,
          scrub: true,
          start: 'top top',
          end: `+=${scrollDistance}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      for (let i = 0; i < phaseElements.length - 1; i += 1) {
        timeline
          .to(
            phaseElements[i],
            {
              autoAlpha: 0,
              y: -40,
              duration: 0.42,
            },
            i + 0.58,
          )
          .fromTo(
            phaseElements[i + 1],
            { autoAlpha: 0, y: 80 },
            {
              autoAlpha: 1,
              y: 20,
              duration: 0.42,
            },
            i + 0.58,
          );
      }

      timeline
        .to(
          sceneState.current,
          {
            x: 1.2,
            y: -0.1,
            z: -0.35,
            scale: 0.92,
            rotX: 0.45,
            rotY: 1.2,
            rotZ: 0.25,
            cameraX: -0.15,
            cameraY: 0.15,
            duration: 1,
          },
          1,
        )
        .to(
          sceneState.current,
          {
            x: -1.75,
            y: 0.15,
            z: 0.75,
            scale: 0.84,
            rotX: 0.95,
            rotY: 2.8,
            rotZ: -0.45,
            cameraX: 0.25,
            cameraY: 0.05,
            cameraZ: 7,
            duration: 1.1,
          },
          2,
        )
        .to(
          sceneState.current,
          {
            x: 0.55,
            y: 1.45,
            z: -0.3,
            scale: 0.68,
            rotX: 0.4,
            rotY: 4,
            rotZ: 0.18,
            glow: 1.85,
            cameraX: -0.05,
            cameraY: 0.3,
            cameraZ: 7.45,
            duration: 1,
          },
          5,
        )
        .to(
          sceneState.current,
          {
            x: 0.08,
            y: 0.2,
            z: 0.05,
            scale: 0.96,
            rotX: 0.2,
            rotY: 5.1,
            rotZ: -0.08,
            glow: 1.3,
            cameraX: 0,
            cameraY: 0.2,
            cameraZ: 7.2,
            duration: 1,
          },
          8,
        );

      const syncEnhancements = () => {
        const normalizedGlow = gsap.utils.clamp(0, 1, (sceneState.current.glow - 1.15) / 0.7);
        const progress = timeline.scrollTrigger ? timeline.scrollTrigger.progress : 0;

        if (ambientGlowRef.current) {
          ambientGlowRef.current.style.opacity = (0.18 + normalizedGlow * 0.08).toFixed(3);
        }

        gsap.set(phaseCards, {
          y: -30 * progress,
          force3D: true,
        });
      };

      gsap.ticker.add(syncEnhancements);
      syncEnhancements();

      ctx.add(() => {
        gsap.ticker.remove(syncEnhancements);
      });
    }, pageRef);

    return () => ctx.revert();
  }, [phases, reducedMotion]);

  return (
    <main
      ref={pageRef}
      className="relative overflow-x-hidden bg-[#2E1F26] text-[#F5EDE6]"
    >
      <CanvasScene sceneState={sceneState} reducedMotion={reducedMotion} />
      <div
        ref={ambientGlowRef}
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_60%_40%,rgba(200,119,64,0.15),transparent_60%)]"
        style={{ opacity: 0.18 }}
      />

      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#2E1F26] via-[#2E1F26]/72 to-transparent" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#2E1F26] via-[#2E1F26]/70 to-transparent" />

      <div ref={stageRef} className="relative z-10 h-screen overflow-visible">
        {phases.map((phase, index) => (
          <StoryPhase key={phase.phaseId} phase={phase} index={index} total={phases.length} />
        ))}
      </div>
    </main>
  );
}
