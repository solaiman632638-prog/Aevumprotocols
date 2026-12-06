
const benefits = [
  {
    icon: "M10 3h4M11 3v5l-5 9.5A2 2 0 0 0 7.8 20h8.4a2 2 0 0 0 1.8-2.5L13 8V3",
    title: "Peptides picked for your goals",
    body: "Starting amounts from published protocols, screened against your health profile.",
  },
  {
    icon: "M4 13h4l2-5 4 10 2-5h4",
    title: "A thirty-second daily check-in",
    body: "Recovery, sleep and readiness, tracked day over day with clear trends.",
  },
  {
    icon: "M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7ZM9 20h6M12 16v4",
    title: "Saved on every device",
    body: "One login on your phone and computer. Export or delete your data any time.",
  },
];

/** Fade-up entrance in CSS, so the page shows even before scripts load. */
const rise = "motion-safe:animate-[join-rise_0.6s_cubic-bezier(0.16,1,0.3,1)_both]";

/**
 * The signed-out account page: why to join on one side, the form on the
 * other. On phones the form comes straight after the headline so nobody
 * has to scroll to start.
 */
export function JoinPage({ mode, children }: { mode: "signup" | "login"; children: React.ReactNode }) {
  const signup = mode === "signup";
  return (
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_85%_10%,rgb(31_107_87/0.14),transparent_60%),radial-gradient(ellipse_50%_40%_at_0%_100%,rgb(74_111_165/0.08),transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-4 pb-16 pt-8 sm:px-6 sm:pt-14 lg:min-h-[80vh] lg:grid-cols-2 lg:items-center lg:pb-24">
          <div className={`${rise} lg:col-start-1 lg:row-start-1 lg:self-end`}>
            <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-sheet px-3 py-1.5 text-xs text-mute sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-pine" />
              {signup ? "Free account · takes 30 seconds" : "Good to see you again"}
            </p>
            <h1 className="mt-5 font-display text-[2.4rem] font-medium leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl">
              {signup ? (
                <>
                  Your protocol,
                  <br />
                  <span className="text-pine">remembered.</span>
                </>
              ) : (
                <>
                  Pick up
                  <br />
                  <span className="text-pine">where you left off.</span>
                </>
              )}
            </h1>
            <p className="mt-4 max-w-md text-base text-mute sm:mt-5 sm:text-lg">
              {signup
                ? "Save your goals, daily check-ins and peptide picks in one place, and open them on any phone or computer."
                : "Your goals, check-ins and peptide picks are waiting in your account."}
            </p>
          </div>

          <div
            className={`${rise} flex justify-center [animation-delay:100ms] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-end`}
          >
            <div className="w-full max-w-[25rem]">{children}</div>
          </div>

          <ul className="grid gap-5 lg:col-start-1 lg:row-start-2 lg:self-start">
            {benefits.map((item, index) => (
              <li key={item.title} className={`${rise} flex gap-4`} style={{ animationDelay: `${250 + index * 80}ms` }}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-rule bg-sheet text-pine">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.icon} />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-ink">{item.title}</span>
                  <span className="mt-0.5 block text-sm text-mute">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
  );
}
