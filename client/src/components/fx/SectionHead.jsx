import Reveal from './Reveal.jsx';

export default function SectionHead({ index, label, title, invert = false, children }) {
  const words = title.split(' ');
  return (
    <Reveal className="grid grid-cols-1 gap-x-6 gap-y-4 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className={`label flex items-center gap-2.5 ${invert ? 'text-blue-200' : 'text-accent'}`}>
          <span>{index}</span>
          <span aria-hidden="true">·</span>
          <span>{label}</span>
        </p>
        <h2
          aria-label={title}
          className={`split display mt-3 text-[clamp(2.2rem,5.2vw,4.4rem)] ${invert ? 'text-white' : 'text-ink'}`}
        >
          {words.map((word, i) => (
            <span key={`${word}-${i}`} className="w mr-[0.22em] last:mr-0" aria-hidden="true">
              <span style={{ '--i': i }}>{word}</span>
            </span>
          ))}
        </h2>
      </div>
      {children ? (
        <p className={`max-w-md text-sm leading-relaxed md:text-base lg:col-span-4 lg:justify-self-end ${invert ? 'text-blue-100/85' : 'text-mute'}`}>
          {children}
        </p>
      ) : null}
    </Reveal>
  );
}
