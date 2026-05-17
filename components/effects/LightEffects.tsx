export function LightEffects() {
  return (
    <>
      <div className="light-leak pointer-events-none fixed inset-0 z-[2]" aria-hidden />
      <div className="light-leak-warm pointer-events-none fixed inset-0 z-[2]" aria-hidden />
    </>
  );
}
