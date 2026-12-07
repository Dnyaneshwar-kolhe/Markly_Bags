import { ASSETS } from '../data/marklyData';

export function MarklyLogo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={ASSETS.marklyLogo}
        alt="Markly logo"
        className={`h-5 w-5 object-contain transition-all duration-300 ${
          isLight ? '' : 'brightness-0'
        }`}
      />
      <span
        className={`font-display text-[17px] font-bold tracking-[-0.03em] transition-colors duration-300 ${
          isLight ? 'text-white' : 'text-[#111111]'
        }`}
      >
        Markly
      </span>
    </span>
  );
}

