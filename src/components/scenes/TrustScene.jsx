import SceneShell from '../scene/SceneShell';
import { strengths } from '../../data/content';
import { useScenePin } from '../../hooks/useScenePin';

export default function TrustScene() {
  const ref = useScenePin((timeline, root) => {
    timeline
      .fromTo(
        root.querySelector('.trust-copy'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
      )
      .fromTo(
        root.querySelectorAll('.strength-card'),
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.35 },
        0.15,
      );
  }, []);

  return (
    <SceneShell
      id="trust"
      eyebrow="Why Zentra"
      title="Built for businesses that need momentum, not complexity"
      description="We combine strategy, design, and engineering so your site works harder, your workflows stay lighter, and your team gets results faster."
    >
      <div ref={ref} className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="trust-copy rounded-[32px] border border-white/10 bg-white/5 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-accentSoft">Who we are</p>
          <p className="mt-5 text-lg leading-8 text-textSecondary">
            Zentra is a digital services studio focused on modern websites, AI-enhanced experiences, and
            sensible automation for teams that want premium output without enterprise overhead.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((item) => (
            <div key={item} className="strength-card glass-border rounded-[28px] bg-card/70 p-6 shadow-glow">
              <p className="text-xl font-semibold text-textPrimary">{item}</p>
              <p className="mt-3 text-sm leading-7 text-textSecondary">
                {item === 'Fast delivery' && 'Lean process and focused scope keep projects moving.'}
                {item === 'AI expertise' && 'Practical AI woven into business workflows and customer journeys.'}
                {item === 'Modern tech' && 'Current tooling, responsive UX, and performance-conscious builds.'}
                {item === 'Cost efficiency' && 'High-leverage output designed to avoid wasted overhead.'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SceneShell>
  );
}
