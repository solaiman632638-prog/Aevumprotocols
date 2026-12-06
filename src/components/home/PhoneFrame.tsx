/** Soft product phone chrome for marketing panels. */
export function PhoneFrame({
  children,
  label,
}: {
  children: React.ReactNode;
  label?: string;
}) {
  return (
    <figure className="mx-auto w-full max-w-[240px] sm:max-w-[280px]">
      <div className="rounded-[1.75rem] border border-rule bg-ink p-2 shadow-[0_40px_80px_-36px_rgba(20,32,27,0.45)] sm:rounded-[2rem] sm:p-2.5">
        <div className="overflow-hidden rounded-[1.35rem] bg-sheet sm:rounded-[1.45rem]">
          <div className="flex items-center justify-center bg-panel py-2">
            <span className="h-1.5 w-16 rounded-full bg-rule" />
          </div>
          <div className="min-h-[280px] p-3.5 text-left sm:min-h-[320px] sm:p-4">{children}</div>
        </div>
      </div>
      {label ? (
        <figcaption className="mt-4 text-center text-sm text-mute">{label}</figcaption>
      ) : null}
    </figure>
  );
}
