import SceneShell from '../scene/SceneShell';
import { services } from '../../data/content';
import { useScenePin } from '../../hooks/useScenePin';

export default function ServicesScene() {
  const ref = useScenePin((timeline, root) => {
    timeline
      .fromTo(
        root.querySelector('.services-track'),
        { opacity: 0, xPercent: 8 },
        { opacity: 1, xPercent: 0, duration: 0.25, ease: 'power2.out' },
      )
      .to(root.querySelector('.services-track'), { xPercent: -52, duration: 0.75 }, 0.2)
      .fromTo(
        root.querySelectorAll('.service-card'),
        { opacity: 0.35, scale: 0.95 },
        { opacity: 1, scale: 1, stagger: 0.18, duration: 0.25 },
        0.15,
      );
  }, []);

  return (
    <SceneShell
      id="services"
      eyebrow="What we do"
      title="One flow, three high-impact services"
      description="Scroll through the layers of the Zentra offer: a stronger website foundation, an AI-enabled customer journey, and smart commerce support."
    >
      <div ref={ref} className="overflow-hidden">
        <div className="services-track flex w-[300%] gap-6 pr-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="service-card glass-border min-h-[420px] w-full rounded-[36px] bg-card/75 p-8 shadow-glow backdrop-blur-xl"
            >
              <div className="absolute right-6 top-6 text-xs font-semibold uppercase tracking-[0.32em] text-accentSoft/70">
                0{index + 1}
              </div>
              <div className="absolute inset-x-10 bottom-0 h-24 rounded-t-full bg-gradient-to-t from-accent/12 to-transparent blur-2xl" />
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-accent text-lg font-bold tracking-[0.2em] text-white shadow-glow">
                    {service.icon}
                  </div>
                  <h3 className="mt-8 text-3xl font-semibold text-textPrimary sm:text-4xl">{service.title}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-textSecondary">{service.description}</p>
                </div>
                <div className="mt-8 grid gap-3 text-sm text-textSecondary sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-4">Premium visual polish with responsive UX</div>
                  <div className="rounded-2xl bg-white/5 p-4">Built for clarity, lead quality, and speed</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SceneShell>
  );
}
