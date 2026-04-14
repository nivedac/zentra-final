export default function SceneShell({
  id,
  className = '',
  eyebrow,
  title,
  description,
  align = 'left',
  children,
}) {
  const alignment =
    align === 'center'
      ? 'mx-auto max-w-3xl text-center'
      : 'max-w-3xl';

  return (
    <section
      id={id}
      className={`scene relative flex min-h-screen items-center overflow-hidden px-5 py-16 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="noise absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-radial opacity-80" />
      <div className="absolute left-[-10%] top-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute bottom-10 right-[-8%] h-72 w-72 rounded-full bg-[#E7B18A]/10 blur-3xl" />
      <div className="absolute inset-x-0 top-[18%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="absolute left-1/2 top-0 h-40 w-[40rem] -translate-x-1/2 bg-gradient-to-b from-white/6 to-transparent blur-2xl" />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {(eyebrow || title || description) && (
          <div className={`${alignment} mb-10 lg:mb-14`}>
            {eyebrow && (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-accentSoft">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-bold leading-tight text-textPrimary sm:text-4xl lg:text-6xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-7 text-textSecondary sm:text-lg">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
