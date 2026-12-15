import logoImg from '../assets/couples-health-cafe-logo.jpg';

export default function BrandLogo({ tone = 'dark', compact = false }) {
  const mainText = tone === 'light' ? 'text-white' : 'text-[#780247]';
  const scriptText = tone === 'light' ? 'text-[#FDB6E2]' : 'text-[#E90078]';
  const ringClass =
    tone === 'light'
      ? 'ring-white/30 bg-white/95'
      : 'ring-[#FDB6E2]/80 bg-white';

  return (
    <span className="inline-flex items-center gap-2.5 group">
      <span
        className={`relative shrink-0 overflow-hidden rounded-xl ring-1 shadow-sm transition-transform duration-300 group-hover:scale-105 ${ringClass} ${
          compact ? 'h-9 w-9' : 'h-11 w-11'
        }`}
      >
        <img
          src={logoImg}
          alt="Couples Health Cafe logo"
          className="h-full w-full object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-bold tracking-tight ${mainText} ${
            compact ? 'text-sm' : 'text-base sm:text-[17px]'
          }`}
        >
          Couples Health
        </span>
        <span
          className={`font-[var(--font-script)] -mt-0.5 ${scriptText} ${
            compact ? 'text-lg' : 'text-xl sm:text-[22px]'
          }`}
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Cafe
        </span>
      </span>
    </span>
  );
}
