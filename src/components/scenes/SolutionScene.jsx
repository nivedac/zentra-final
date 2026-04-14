import SceneShell from '../scene/SceneShell';
import { useScenePin } from '../../hooks/useScenePin';

export default function SolutionScene() {
  const ref = useScenePin((timeline, root) => {
    timeline
      .fromTo(
        root.querySelector('.solution-shell'),
        { opacity: 0, scale: 0.94, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power2.out' },
      )
      .to(root.querySelector('.old-state'), { opacity: 0, x: -120, duration: 0.35 }, 0.2)
      .fromTo(
        root.querySelector('.new-state'),
        { opacity: 0, x: 120 },
        { opacity: 1, x: 0, duration: 0.45 },
        0.35,
      )
      .fromTo(
        root.querySelectorAll('.solution-pill'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, stagger: 0.06, duration: 0.2 },
        0.55,
      );
  }, []);

  return (
    <SceneShell
      id="solution"
      eyebrow="The shift"
      title="We simplify websites, AI, and automation"
      description="Zentra turns scattered digital work into one focused system that looks better, responds faster, and converts more consistently."
    >
      <div ref={ref} className="solution-shell grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="old-state rounded-[32px] border border-[#C87740]/15 bg-white/5 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-accentSoft">Before</p>
          <ul className="mt-6 space-y-4 text-textSecondary">
            <li className="rounded-2xl bg-black/20 p-4">Disconnected website and lead form</li>
            <li className="rounded-2xl bg-black/20 p-4">Manual replies and slow internal handoff</li>
            <li className="rounded-2xl bg-black/20 p-4">Brand presentation that feels dated</li>
          </ul>
        </div>

        <div className="new-state glass-border rounded-[36px] bg-surface/85 p-6 shadow-glow backdrop-blur-xl sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">Website</p>
              <p className="mt-3 text-2xl font-semibold">Clear, modern, conversion-first</p>
            </div>
            <div className="rounded-[28px] bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">Automation</p>
              <p className="mt-3 text-2xl font-semibold">Follow-up flows that keep momentum</p>
            </div>
            <div className="rounded-[28px] bg-white/5 p-5 sm:col-span-2">
              <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">AI Layer</p>
              <p className="mt-3 text-2xl font-semibold">Practical AI features that save time without adding clutter</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {['Faster launches', 'Cleaner messaging', 'Smarter operations'].map((item) => (
              <span
                key={item}
                className="solution-pill rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-textPrimary"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
