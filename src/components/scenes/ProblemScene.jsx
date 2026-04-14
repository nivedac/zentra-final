import SceneShell from '../scene/SceneShell';
import { useScenePin } from '../../hooks/useScenePin';

const chips = [
  'Missed leads',
  'Manual follow-up',
  'Slow website',
  'Scattered tools',
  'Inconsistent brand',
  'No automation',
];

export default function ProblemScene() {
  const ref = useScenePin((timeline, root) => {
    timeline
      .fromTo(
        root.querySelector('.problem-copy'),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
      )
      .fromTo(
        root.querySelectorAll('.chaos-card'),
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, stagger: 0.06, duration: 0.25 },
        0.05,
      )
      .to(
        root.querySelectorAll('.chaos-card'),
        {
          x: (_, el) => el.dataset.x,
          y: (_, el) => el.dataset.y,
          rotate: (_, el) => el.dataset.rotate,
          duration: 0.65,
          stagger: 0.04,
        },
        0.25,
      )
      .to(root.querySelector('.problem-overlay'), { opacity: 0.9, duration: 0.4 }, 0.3)
      .to(root.querySelector('.problem-copy'), { y: -20, opacity: 0.7, duration: 0.4 }, 0.55);
  }, []);

  return (
    <SceneShell
      id="problem"
      className="bg-gradient-to-b from-bg to-[#261a20]"
      eyebrow="The friction"
      title="Too many tools. Too much manual work. Too little clarity."
      description="When your website, lead flow, and follow-up all feel disconnected, growth starts to feel heavier than it should."
    >
      <div ref={ref} className="relative min-h-[70vh]">
        <div className="problem-overlay absolute inset-0 rounded-[40px] bg-[radial-gradient(circle_at_center,rgba(200,119,64,0.18),transparent_60%)] opacity-20" />
        <div className="problem-copy relative max-w-xl">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-accentSoft">Business chaos</p>
            <p className="mt-4 text-2xl font-semibold text-textPrimary sm:text-3xl">
              Messages pile up, customer journeys break, and your site stops carrying its weight.
            </p>
          </div>
        </div>

        <div className="relative mt-10 grid min-h-[360px] place-items-center">
          {chips.map((label, index) => (
            <div
              key={label}
              className="chaos-card absolute rounded-full border border-white/10 bg-card/80 px-5 py-3 text-sm font-medium text-textPrimary shadow-2xl backdrop-blur-md"
              data-x={[-220, 180, -140, 210, -100, 130][index]}
              data-y={[-100, -110, 120, 90, -10, 160][index]}
              data-rotate={[-18, 14, -10, 12, -8, 15][index]}
            >
              {label}
            </div>
          ))}
          <div className="rounded-[32px] border border-white/10 bg-surface/80 p-8 shadow-glow backdrop-blur-xl">
            <div className="space-y-4">
              <div className="rounded-2xl bg-white/5 p-4 text-sm text-textSecondary">14 unread inquiries waiting for follow-up</div>
              <div className="rounded-2xl bg-white/5 p-4 text-sm text-textSecondary">Website loads slowly and buries the CTA</div>
              <div className="rounded-2xl bg-white/5 p-4 text-sm text-textSecondary">Five tools, three spreadsheets, no single system</div>
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
