import SceneShell from '../scene/SceneShell';
import { useScenePin } from '../../hooks/useScenePin';

export default function VisionScene() {
  const ref = useScenePin((timeline, root) => {
    timeline
      .fromTo(
        root.querySelectorAll('.vision-card'),
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.16, duration: 0.35, ease: 'power2.out' },
      )
      .fromTo(
        root.querySelector('.vision-line'),
        { opacity: 0 },
        { opacity: 1, duration: 0.25 },
        0.15,
      );
  }, []);

  return (
    <SceneShell
      id="vision"
      eyebrow="Vision & Mission"
      title="Make advanced digital systems feel simple, useful, and accessible"
      description="Our vision is a digital presence where strong design and smart automation feel seamless. Our mission is to help modern businesses launch faster, operate cleaner, and grow with confidence."
      align="center"
    >
      <div ref={ref} className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
        <div className="vision-card rounded-[32px] border border-white/10 bg-white/5 p-8 text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-accentSoft">Vision</p>
          <p className="mt-4 text-lg leading-8 text-textSecondary">
            Premium websites and intelligent systems should not be reserved for the biggest companies.
          </p>
        </div>
        <div className="vision-card rounded-[32px] border border-white/10 bg-white/5 p-8 text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-accentSoft">Mission</p>
          <p className="mt-4 text-lg leading-8 text-textSecondary">
            Give every serious business a sharper digital front door and workflows that save time every week.
          </p>
        </div>
        <div className="vision-line col-span-full mx-auto h-px w-40 bg-gradient-to-r from-transparent via-[#E7B18A]/70 to-transparent" />
      </div>
    </SceneShell>
  );
}
