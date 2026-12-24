import { Link } from "react-router-dom";

export default function Logo({ className = "" }) {
  return (
    <Link
      to="/"
      className={`group flex items-center ${className}`}
      aria-label="Zenvix Solution — Home"
    >
      <img
        src="/images/zenvix-logo.png"
        alt="Zenvix Solution"
        className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </Link>
  );
}