import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="inline-flex items-center" aria-label="MASCOTT Store home">
      <img
        src="/brand/mascott-logo.svg"
        alt="MASCOTT Store"
        className="h-9 w-auto object-contain sm:h-10"
      />
    </Link>
  );
}
