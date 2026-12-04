/** Parchment panel with an icon heading, used on the game tabs over scene art. */
export function GamePanel({ title, Icon, testId, id, action, className = "", children }) {
  return (
    <section id={id} className={`card-game px-3 pb-3 pt-2.5 sm:p-5 ${className}`} data-testid={testId}>
      <div className="mb-2 flex items-center gap-2 border-b-2 border-[#C9A45C]/60 pb-1.5 sm:mb-3 sm:pb-2">
        <h2 className="flex min-w-0 flex-1 items-center gap-2 font-display text-xl font-extrabold text-[#2A1E14] sm:text-2xl">
          <Icon className="h-5 w-5 shrink-0 text-[#B8692A]" strokeWidth={2.5} />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
