function getChipLink(chip) {
  if (chip.startsWith('Email: ')) {
    const value = chip.replace('Email: ', '').trim();
    return { href: `mailto:${value}`, label: chip };
  }

  if (chip.startsWith('Phone: ')) {
    const value = chip.replace('Phone: ', '').trim();
    return { href: `tel:${value}`, label: chip };
  }

  return null;
}

function renderPhaseBody(phase) {
  if (phase.points) {
    return (
      <div className="mt-8 grid gap-3">
        {phase.points.map((point) => (
          <div
            key={point}
            className="rounded-2xl border border-[rgba(200,119,64,0.2)] bg-[#4A2E38] px-4 py-3 text-sm font-medium text-[#F5EDE6] shadow-[0_0_20px_rgba(200,119,64,0.08)]"
          >
            {point}
          </div>
        ))}
      </div>
    );
  }

  if (phase.plans) {
    return (
      <div className="mt-8">
        <div className="mb-6 flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#E09A5A]/85">
          <span>{phase.maintenance ? 'Maintenance' : phase.label}</span>
          <span className="h-px flex-1 bg-[rgba(200,119,64,0.22)]" />
        </div>
        <div className={`grid gap-4 ${phase.plans.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
          {phase.plans.map((plan) => (
            <article
              key={`${phase.label}-${plan.name}`}
              className={`rounded-[1.5rem] border p-5 ${
                plan.featured
                  ? 'border-[rgba(200,119,64,0.34)] bg-[#C87740]/12 shadow-[0_0_20px_rgba(200,119,64,0.08)]'
                  : plan.subdued
                    ? 'border-[rgba(200,119,64,0.14)] bg-[#4A2E38]/70 opacity-75 shadow-[0_0_20px_rgba(200,119,64,0.06)]'
                    : 'border-[rgba(200,119,64,0.2)] bg-[#4A2E38] shadow-[0_0_20px_rgba(200,119,64,0.08)]'
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E09A5A]/88">
                {plan.name}
              </p>
              <p className="mt-3 text-3xl font-semibold text-[#F5EDE6]">{plan.price}</p>
              <p className="mt-3 text-sm leading-7 text-[#D6C2B8]">{plan.description}</p>
              <div className="mt-5 grid gap-2">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-xl border border-[rgba(200,119,64,0.12)] bg-black/10 px-3 py-2 text-sm text-[#F5EDE6]"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export default function StoryPhase({ phase, index, total }) {
  const alignment = {
    left: 'justify-start text-left',
    right: 'justify-end text-left',
    center: 'justify-center text-center',
  }[phase.align];

  const contentWidth = phase.id === 'pricing' ? 'max-w-[720px]' : 'max-w-[clamp(600px,46vw,720px)]';

  const cardTone = {
    hero: 'from-[#C87740]/20 via-[#4A2E38]/96 to-[#E09A5A]/10',
    transition: 'from-[#C87740]/16 via-[#4A2E38]/96 to-[#E09A5A]/10',
    services: 'from-[#C87740]/18 via-[#4A2E38]/96 to-[#E09A5A]/10',
    pricing: 'from-[#C87740]/18 via-[#4A2E38]/96 to-[#E09A5A]/10',
    final: 'from-[#C87740]/16 via-[#4A2E38]/96 to-[#E09A5A]/8',
  }[phase.tone];

  return (
    <section
      id={phase.phaseId}
      className="story-phase absolute inset-0 flex items-center px-5 pt-[clamp(40px,8vh,100px)] pb-[clamp(40px,8vh,100px)] sm:px-8 lg:px-12"
      style={{ zIndex: total - index }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,119,64,0.15),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(224,154,90,0.08),transparent_22%),linear-gradient(180deg,transparent,rgba(46,31,38,0.28)_20%,rgba(46,31,38,0.62)_100%)]" />

      <div className={`relative z-10 mx-auto flex w-full max-w-7xl ${alignment}`}>
        <div
          className={`phase-card w-full ${contentWidth} rounded-[2rem] border border-[rgba(200,119,64,0.2)] bg-gradient-to-br ${cardTone} p-7 shadow-[0_0_20px_rgba(200,119,64,0.08),0_40px_120px_rgba(46,31,38,0.42)] backdrop-blur-xl sm:p-10`}
        >
          <div className="mb-8 flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#E09A5A]/85">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px flex-1 bg-[rgba(200,119,64,0.22)]" />
            <span>{String(total).padStart(2, '0')}</span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#E09A5A]/88">
            {phase.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(32px,4vw,64px)] font-semibold leading-[1.12] tracking-[0.5px] text-[#F5EDE6]">
            {phase.title}
          </h2>
          <p className="mt-6 max-w-[min(100%,680px)] text-[clamp(15px,1.2vw,18px)] leading-[1.72] text-[#D6C2B8]">
            {phase.body}
          </p>

          {phase.sectionPhase ? (
            <>
              <div className="mt-8 flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#E09A5A]/85">
                <span>{phase.sectionPhase.label}</span>
                <span className="h-px flex-1 bg-[rgba(200,119,64,0.22)]" />
              </div>
              {phase.sectionPhase.title ? (
                <h3 className="mt-6 text-[clamp(28px,3vw,40px)] font-semibold leading-[1.16] tracking-[0.5px] text-[#F5EDE6]">
                  {phase.sectionPhase.title}
                </h3>
              ) : null}
              {renderPhaseBody(phase.sectionPhase)}
            </>
          ) : (
            <div className="mt-8 flex flex-wrap gap-3">
              {phase.chips.map((chip) => (
                getChipLink(chip) ? (
                  <a
                    key={chip}
                    href={getChipLink(chip).href}
                    className="rounded-full border border-[rgba(200,119,64,0.2)] bg-[#4A2E38] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#F5EDE6] transition hover:bg-[#53343f]"
                  >
                    {getChipLink(chip).label}
                  </a>
                ) : (
                  <span
                    key={chip}
                    className="rounded-full border border-[rgba(200,119,64,0.2)] bg-[#4A2E38] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#F5EDE6]"
                  >
                    {chip}
                  </span>
                )
              ))}
            </div>
          )}

          {phase.cta ? (
            <div className="mt-10">
              <button className="rounded-full border border-[rgba(200,119,64,0.2)] bg-[#C87740] px-6 py-3 text-sm font-semibold text-[#2E1F26] transition hover:bg-[#E09A5A]">
                {phase.cta}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
