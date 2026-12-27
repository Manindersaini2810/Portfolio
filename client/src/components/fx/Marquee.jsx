const SKILL_LOGOS = {
  React: '/images/skills/react.svg',
  'Node.js': '/images/skills/nodejs.svg',
  Express: '/images/skills/express.svg',
  MongoDB: '/images/skills/mongodb.svg',
  PostgreSQL: '/images/skills/postgresql.svg',
  Prisma: '/images/skills/prisma.svg',
  FastAPI: '/images/skills/fastapi.svg',
  Python: '/images/skills/python.svg',
  PyTorch: '/images/skills/pytorch.svg',
  ResNet50: '/images/skills/resnet50.svg',
  XGBoost: '/images/skills/xgboost.svg',
  Azure: '/images/skills/azure.svg',
  'Microsoft Sentinel': '/images/skills/sentinel.svg',
  KQL: '/images/skills/kql.svg',
  'Tailwind CSS': '/images/skills/tailwindcss.svg',
  Mapbox: '/images/skills/mapbox.svg',
};

export default function Marquee({ items, reverse = false }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee-wrap w-full overflow-hidden">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {loop.map((item, idx) => {
          const logo = SKILL_LOGOS[item];
          return (
            <span
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 px-5 text-xs font-semibold uppercase tracking-[0.07em] text-ink"
            >
              {logo ? (
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  width="22"
                  height="22"
                  loading="eager"
                  className="h-[22px] w-[22px] shrink-0 object-contain"
                />
              ) : null}
              <span>{item}</span>
              <span className="ml-4 h-1.5 w-1.5 rounded-full bg-blue-300" aria-hidden="true" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
