import SceneShell from '../scene/SceneShell';
import { monthlyPlans, projectPlans } from '../../data/content';
import { useScenePin } from '../../hooks/useScenePin';

export default function PricingScene() {
  const ref = useScenePin((timeline, root) => {
    timeline
      .fromTo(
        root.querySelectorAll('.pricing-card'),
        { opacity: 0, y: 60, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.18, duration: 0.35, ease: 'power2.out' },
      )
      .fromTo(
        root.querySelector('.monthly-strip'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.25 },
        0.4,
      );
  }, []);

  return (
    <SceneShell
      id="pricing"
      eyebrow="Pricing"
      title="Simple packages that grow with the scope"
      description="Start lean, expand when you need more sophistication, and keep support available with monthly plans."
      align="center"
    >
      <div ref={ref}>
        <div className="grid gap-6 lg:grid-cols-3">
          {projectPlans.map((plan) => (
            <article
              key={plan.name}
              className={`pricing-card rounded-[32px] border p-8 ${
                plan.featured
                  ? 'border-[#E7B18A]/45 bg-gradient-to-b from-[#C87740]/14 to-[#8F5838]/16 shadow-glow'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-textSecondary">{plan.name}</p>
              <p className="mt-6 text-5xl font-bold text-textPrimary">{plan.price}</p>
              <p className="mt-5 text-base leading-7 text-textSecondary">{plan.description}</p>
              <div className="mt-8 rounded-2xl bg-black/20 p-4 text-sm text-textSecondary">
                {plan.featured ? 'Most popular for growing companies' : 'Ideal for focused, high-value execution'}
              </div>
            </article>
          ))}
        </div>

        <div className="monthly-strip mt-10 rounded-[30px] border border-white/10 bg-surface/75 p-6 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-accentSoft">Monthly Plans</p>
              <p className="mt-3 text-2xl font-semibold text-textPrimary">Ongoing support without agency bloat</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {monthlyPlans.map((plan) => (
                <div key={plan.name} className="rounded-2xl bg-white/5 px-5 py-4 text-left">
                  <p className="text-sm text-textSecondary">{plan.name}</p>
                  <p className="mt-2 text-lg font-semibold text-textPrimary">{plan.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
