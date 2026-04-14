import SceneShell from '../scene/SceneShell';
import { useScenePin } from '../../hooks/useScenePin';

export default function FinalCtaScene() {
  const ref = useScenePin((timeline, root) => {
    timeline
      .fromTo(
        root.querySelector('.cta-copy'),
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' },
      )
      .fromTo(
        root.querySelector('.cta-panel'),
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' },
        0.1,
      );
  }, []);

  return (
    <SceneShell
      id="contact"
      eyebrow="Start your project"
      title="Turn your next scroll into your next customer"
      description="Reach out directly and let's shape a sharper digital presence with more clarity, better systems, and stronger conversion."
    >
      <div ref={ref} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="cta-copy relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-glow">
          <div className="absolute right-[-3rem] top-[-3rem] h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
          <p className="relative text-4xl font-bold leading-tight text-textPrimary sm:text-5xl">
            Start Your Project
          </p>
          <p className="relative mt-5 max-w-md text-lg leading-8 text-textSecondary">
            Whether you need a sharper website, AI features, Shopify guidance, or a cleaner operating system, Zentra can help you move quickly.
          </p>
          <div className="relative mt-8 grid gap-3 text-sm text-textSecondary sm:grid-cols-2">
            <p className="rounded-2xl bg-black/15 px-4 py-3">Response-focused website strategy</p>
            <p className="rounded-2xl bg-black/15 px-4 py-3">AI and automation implementation</p>
            <p className="rounded-2xl bg-black/15 px-4 py-3">Shopify growth support</p>
            <p className="rounded-2xl bg-black/15 px-4 py-3">Monthly optimization retainers</p>
          </div>
        </div>

        <div className="cta-panel glass-border rounded-[36px] bg-surface/85 p-6 shadow-glow backdrop-blur-xl sm:p-8">
          <div className="grid gap-4">
            <div className="rounded-[28px] bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accentSoft">Contact details</p>
              <div className="mt-5 grid gap-4">
                <div className="rounded-2xl border border-white/10 bg-black/10 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-textSecondary">Email</p>
                  <p className="mt-2 text-xl font-semibold text-textPrimary">hello@zentra.studio</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/10 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-textSecondary">Phone</p>
                  <p className="mt-2 text-xl font-semibold text-textPrimary">+91 98765 43210</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/10 px-4 py-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-textSecondary">Location</p>
                  <p className="mt-2 text-xl font-semibold text-textPrimary">India, remote-first</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:hello@zentra.studio"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-4 text-sm font-semibold text-white shadow-glow transition-transform duration-300 hover:scale-[1.01]"
              >
                Email Zentra
              </a>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-textPrimary transition-transform duration-300 hover:scale-[1.01]"
              >
                Call Us
              </a>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-gradient-to-r from-accent/12 via-white/5 to-transparent px-5 py-4">
              <p className="text-sm leading-7 text-textSecondary">
                Best for founders and growing teams who want a premium website, practical AI, and a setup that feels sharper from day one.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
