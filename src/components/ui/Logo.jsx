import { Link } from 'react-router-dom';

const logos = {
  light: '/brand/mascott-logo.svg',
  dark: '/brand/mascott-logo-dark.svg',
  icon: '/brand/mascott-icon.svg',
};

export default function Logo({ dark = false, compact = false }) {
  return (
    <Link to="/" className="inline-flex items-center" aria-label="MASCOTT Store home">
      <img
        src={compact ? logos.icon : dark ? logos.dark : logos.light}
        alt="MASCOTT Store"
        className={compact ? 'h-9 w-9 rounded-xl object-contain' : 'h-9 w-auto object-contain sm:h-10'}
      />
    </Link>
  );
}
