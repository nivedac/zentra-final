import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Helpers ───────────────────────────────────────────────────── */

function getChipLink(chip) {
  if (chip.startsWith('Email: ')) {
    const value = chip.replace('Email: ', '').trim().toLowerCase();
    return { href: `mailto:${value}`, label: `Email: ${value}` };
  }
  if (chip.startsWith('Phone: ')) {
    const value = chip.replace('Phone: ', '').trim();
    return { href: `tel:${value.replace(/\s/g, '')}`, label: chip };
  }
  return null;
}

/* ─── Phase Color Palettes ──────────────────────────────────────── */

const PHASE_COLORS = [
  {
    // Phase 1 — Teal / Cyan
    accent: '#5BB8A9',
    accentRgb: '91,184,169',
    labelClass: 'text-[#5BB8A9]/90',
    lineClass: 'bg-[rgba(91,184,169,0.22)]',
    cardBorder: 'border-[rgba(91,184,169,0.2)]',
    cardBg: 'bg-[#2E3D3A]/80',
  },
  {
    // Phase 2 — Warm Amber (default theme)
    accent: '#E09A5A',
    accentRgb: '200,119,64',
    labelClass: 'text-[#E09A5A]/90',
    lineClass: 'bg-[rgba(200,119,64,0.22)]',
    cardBorder: 'border-[rgba(200,119,64,0.2)]',
    cardBg: 'bg-[#4A2E38]/80',
  },
  {
    // Phase 3 — Soft Violet
    accent: '#B07CC5',
    accentRgb: '176,124,197',
    labelClass: 'text-[#B07CC5]/90',
    lineClass: 'bg-[rgba(176,124,197,0.22)]',
    cardBorder: 'border-[rgba(176,124,197,0.2)]',
    cardBg: 'bg-[#3A2E42]/80',
  },
];

function getPhaseData(section) {
  if (section.phases) return section.phases;

  if (section.id === 'pricing') {
    return [
      {
        label: 'One-Time Packages',
        plans: [
          {
            name: 'Starter',
            price: '₹15,000',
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
            price: '₹45,000',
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
          {
            name: 'Premium',
            price: '₹90,000+',
            description: 'Advanced systems and high-end experiences.',
            features: [
              'Advanced or 3D interactive website',
              'AI automation systems',
              'Shopify full management',
              'Performance optimization',
              'Custom UI/UX experience',
            ],
          },
        ],
      },
      {
        label: 'Monthly Support',
        maintenance: true,
        plans: [
          {
            name: 'Basic',
            price: '₹2,000/mo',
            description: 'Ongoing support for steady upkeep.',
            features: ['Website maintenance', 'Minor updates and fixes'],
          },
          {
            name: 'Standard',
            price: '₹5,000/mo',
            description: 'Support with monitoring and content care.',
            featured: true,
            features: [
              'Maintenance + performance monitoring',
              'Content updates',
              'Basic analytics tracking',
            ],
          },
          {
            name: 'Premium',
            price: '₹10,000/mo',
            description: 'Full support for active optimization.',
            features: [
              'Full support and optimization',
              'AI system monitoring',
              'Regular improvements',
            ],
          },
        ],
      },
    ];
  }

  return null;
}

/* ─── Phase Renderers ───────────────────────────────────────────── */

function renderServicePhases(phases) {
  return phases.map((phase, i) => {
    const colors = PHASE_COLORS[i] || PHASE_COLORS[1];
    return (
      <div
        key={phase.title}
        className={`phase-panel col-start-1 row-start-1 w-full ${i === 0 ? '' : 'pointer-events-none'}`}
        style={i === 0 ? undefined : { opacity: 0 }}
      >
        <div className={`mb-4 flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] ${colors.labelClass}`}>
          <span>{phase.label}</span>
          <span className={`h-px flex-1 ${colors.lineClass}`} />
        </div>
        <h3 className="text-xl font-semibold leading-tight text-[#F5EDE6] sm:text-2xl">
          {phase.title}
        </h3>
        <div className="mt-4 grid gap-2">
          {phase.points.map((point) => (
            <div
              key={point}
              className={`rounded-xl ${colors.cardBorder} ${colors.cardBg} px-4 py-2.5 text-[0.8rem] font-medium leading-snug text-[#F5EDE6]`}
              style={{ boxShadow: `0 0 12px rgba(${colors.accentRgb}, 0.06)` }}
            >
              {point}
            </div>
          ))}
        </div>
      </div>
    );
  });
}

function renderPricingPhases(phases) {
  return phases.map((phase, i) => (
    <div
      key={phase.label}
      className={`phase-panel col-start-1 row-start-1 w-full ${i === 0 ? '' : 'pointer-events-none'}`}
      style={i === 0 ? undefined : { opacity: 0 }}
    >
      <div className="mb-4 flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#E09A5A]/80">
        <span>{phase.maintenance ? 'Monthly Support' : phase.label}</span>
        <span className="h-px flex-1 bg-[rgba(200,119,64,0.18)]" />
      </div>
      <div className={`grid gap-3 ${phase.plans.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
        {phase.plans.map((plan, planIdx) => {
          // First card: transparent/matches page bg. Subsequent cards: progressively warmer highlights.
          const isFirst = planIdx === 0;
          const isLast = planIdx === phase.plans.length - 1;
          let cardStyle;
          if (isFirst) {
            cardStyle = 'border-[rgba(200,119,64,0.12)] bg-[#2E1F26]/60';
          } else if (isLast) {
            cardStyle = 'border-[rgba(200,119,64,0.35)] bg-[#C87740]/14';
          } else {
            cardStyle = 'border-[rgba(200,119,64,0.24)] bg-[#4A2E38]/90';
          }
          return (
            <article
              key={`${phase.label}-${plan.name}`}
              className={`rounded-xl border p-4 transition-colors ${cardStyle}`}
              style={{
                boxShadow: isLast
                  ? '0 0 20px rgba(200,119,64,0.12), 0 4px 24px rgba(46,31,38,0.3)'
                  : '0 4px 16px rgba(46,31,38,0.2)',
              }}
            >
              <p className={`text-[0.65rem] font-semibold uppercase tracking-[0.25em] ${
                isLast ? 'text-[#E09A5A]' : 'text-[#E09A5A]/75'
              }`}>
                {plan.name}
              </p>
              <p className="mt-1.5 text-xl font-semibold text-[#F5EDE6]">{plan.price}</p>
              <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[#D6C2B8]">{plan.description}</p>
              <div className="mt-3 grid gap-1">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className={`rounded-lg border px-2.5 py-1.5 text-[0.75rem] text-[#F5EDE6]/90 ${
                      isLast
                        ? 'border-[rgba(200,119,64,0.16)] bg-[#C87740]/8'
                        : 'border-[rgba(200,119,64,0.1)] bg-black/8'
                    }`}
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  ));
}

/* ─── Final CTA — everything inside one card ────────────────────── */

function renderFinalContent(section) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="grid gap-3 sm:grid-cols-2 w-full mb-6">
        <div className="rounded-xl border border-[rgba(200,119,64,0.15)] bg-[#4A2E38]/40 px-4 py-4">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#E09A5A]/85 mb-1.5">
            Vision
          </p>
          <p className="text-[0.82rem] leading-relaxed text-[#D6C2B8]">
            {section.vision}
          </p>
        </div>
        <div className="rounded-xl border border-[rgba(200,119,64,0.15)] bg-[#4A2E38]/40 px-4 py-4">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#E09A5A]/85 mb-1.5">
            Mission
          </p>
          <p className="text-[0.82rem] leading-relaxed text-[#D6C2B8]">
            {section.mission}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2.5 mb-6">
        {section.chips.map((chip) => {
          const link = getChipLink(chip);
          return link ? (
            <a
              key={chip}
              href={link.href}
              className="rounded-full border border-[rgba(200,119,64,0.18)] bg-[#4A2E38]/70 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#F5EDE6] transition-colors hover:bg-[#53343f] hover:border-[rgba(200,119,64,0.35)]"
            >
              {link.label}
            </a>
          ) : (
            <span
              key={chip}
              className="rounded-full border border-[rgba(200,119,64,0.18)] bg-[#4A2E38]/70 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#F5EDE6]"
            >
              {chip}
            </span>
          );
        })}
      </div>


    </div>
  );
}

/* ─── Main Section Component ────────────────────────────────────── */

export default function StorySection({ section, index, total }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  const phases = getPhaseData(section);
  const isPhased = Boolean(phases?.length);
  const isFinal = section.id === 'final';
  const isHero = section.id === 'hero';

  const alignment = {
    left: 'justify-start text-left',
    right: 'justify-end text-left',
    center: 'justify-center text-center',
  }[section.align];

  const contentWidth =
    section.id === 'pricing'
      ? 'max-w-[54rem]'
      : section.align === 'center'
        ? 'max-w-2xl'
        : 'max-w-xl';

  const cardTone = {
    hero: 'from-[#C87740]/18 via-[#4A2E38]/65 to-[#E09A5A]/8',
    transition: 'from-[#C87740]/14 via-[#4A2E38]/65 to-[#E09A5A]/8',
    services: 'from-[#C87740]/16 via-[#4A2E38]/65 to-[#E09A5A]/8',
    pricing: 'from-[#C87740]/16 via-[#4A2E38]/65 to-[#E09A5A]/8',
    final: 'from-[#C87740]/18 via-[#4A2E38]/70 to-[#E09A5A]/10',
  }[section.tone];

  /* ── GSAP animations ─────────────────────────────────────────── */

  useLayoutEffect(() => {
    if (!sectionRef.current) return undefined;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return undefined;

    const ctx = gsap.context(() => {
      /*
       * Card entrance animation.
       * CRITICAL FIX: use cardRef.current (scoped to THIS section's card)
       * instead of '.story-card' which selected ALL cards globally and
       * caused 5 competing animations.
       */
      if (isHero) {
        // Hero card: animate in on page load, not scroll
        gsap.from(cardRef.current, {
          opacity: 0,
          y: 36,
          duration: 1,
          ease: 'power3.out',
          delay: 0.2,
        });
      } else {
        // All other cards: fade in as section enters viewport
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 40%',
              scrub: 0.8,
            },
          },
        );
      }

      /*
       * Phase pinning for services & pricing.
       * CRITICAL FIX: pin the SECTION (not the card) so the entire
       * section stays in place during phase transitions. This prevents
       * the card from being ripped out of document flow.
       */
      if (isPhased && cardRef.current) {
        const panels = Array.from(
          cardRef.current.querySelectorAll('.phase-panel'),
        );

        if (panels.length > 1) {
          // Set non-first panels to hidden
          gsap.set(panels.slice(1), { opacity: 0, x: 18 });

          // Pin distance = 1 viewport per phase transition
          const pinDistance = window.innerHeight * (panels.length - 1);

          const phaseTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: `+=${pinDistance}`,
              scrub: 0.9,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          panels.forEach((panel, pi) => {
            if (pi === panels.length - 1) return;

            // Each phase gets 1 unit of timeline duration
            // Transition happens in the second half of each unit
            const transitionPoint = pi + 0.55;

            phaseTimeline
              .to(
                panel,
                {
                  opacity: 0,
                  x: -18,
                  duration: 0.35,
                  ease: 'power2.inOut',
                },
                transitionPoint,
              )
              .fromTo(
                panels[pi + 1],
                { opacity: 0, x: 18 },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.35,
                  ease: 'power2.inOut',
                },
                transitionPoint,
              );
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isPhased, isHero]);

  /* ── Render ───────────────────────────────────────────────────── */

  return (
    <section
      ref={sectionRef}
      id={section.id}
      className="relative flex items-center justify-center px-5 sm:px-8 lg:px-12"
      style={{ minHeight: '100vh' }}
    >
      {/* Section-level radial background — each section is opaque so no bleed-through */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(200,119,64,0.1),transparent_50%),radial-gradient(ellipse_at_70%_80%,rgba(224,154,90,0.06),transparent_40%)]" />

      <div className={`relative z-10 mx-auto flex w-full max-w-7xl py-12 sm:py-16 ${alignment}`}>
        <div
          ref={cardRef}
          className={`w-full ${contentWidth} rounded-[1.5rem] border border-[rgba(200,119,64,0.18)] bg-[#4A2E38]/65 bg-gradient-to-br ${cardTone} backdrop-blur-md`}
          style={{ boxShadow: '0 8px 40px rgba(46,31,38,0.35), 0 0 20px rgba(200,119,64,0.08)' }}
        >
          {/* Inner card padding */}
          <div className="p-6 sm:p-8">
            {/* Section counter */}
            <div className="mb-5 flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[#E09A5A]/75">
              <span>{String(index).padStart(2, '0')}</span>
              <span className="h-px flex-1 bg-[rgba(200,119,64,0.18)]" />
              <span>{String(total).padStart(2, '0')}</span>
            </div>

            {/* Eyebrow */}
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#E09A5A]/85">
              {section.eyebrow}
            </p>

            {/* Heading — hero gets larger size */}
            <h2
              className={`mt-3 font-semibold leading-[1.08] text-[#F5EDE6] ${
                isHero
                  ? 'text-3xl sm:text-4xl lg:text-[2.75rem]'
                  : 'text-2xl sm:text-3xl lg:text-[2.15rem]'
              }`}
            >
              {section.title}
            </h2>

            {/* Body text */}
            {section.body && (
              <p
                className={`mt-4 text-[0.9rem] leading-[1.7] text-[#D6C2B8] ${
                  section.align === 'center' ? 'mx-auto max-w-md' : 'max-w-sm'
                }`}
              >
                {section.body}
              </p>
            )}

            {/* ─ Content area ─ */}
            {isFinal ? (
              <div className="mt-6">
                {renderFinalContent(section)}
              </div>
            ) : isPhased ? (
              <div className="relative mt-6 grid w-full items-start">
                {section.id === 'services'
                  ? renderServicePhases(phases)
                  : renderPricingPhases(phases)}
              </div>
            ) : section.chips?.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {section.chips.map((chip) => {
                  const link = getChipLink(chip);
                  return link ? (
                    <a
                      key={chip}
                      href={link.href}
                      className="rounded-full border border-[rgba(200,119,64,0.16)] bg-[#4A2E38]/70 px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#F5EDE6] transition-colors hover:bg-[#53343f]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span
                      key={chip}
                      className="rounded-full border border-[rgba(200,119,64,0.16)] bg-[#4A2E38]/70 px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#F5EDE6]"
                    >
                      {chip}
                    </span>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
