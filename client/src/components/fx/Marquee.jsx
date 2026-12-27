export default function Marquee({ items, reverse = false }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-wrap w-full overflow-hidden">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {loop.map((item, idx) => (
          <span key={`${item}-${idx}`} className="label flex items-center gap-6 px-4 text-xs tracking-[0.12em]">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
