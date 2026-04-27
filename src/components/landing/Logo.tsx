import { Link } from "@tanstack/react-router";

interface LogoProps {
  size?: "sm" | "md";
  withText?: boolean;
}

export function Logo({ size = "md", withText = true }: LogoProps) {
  const height = size === "sm" ? 32 : 40;

  return (
    <Link to="/" className="flex items-center gap-2">
      
      {/* SYMBOL */}
     <img
  src="/logos/logo-symbol.png"
  alt="Zaracle logo"
  style={{ height: height * 1.3 }} // increase size
  className="object-contain"
/>

      {/* TEXT LOGO */}
      {withText && (
  <span className="text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
    ZARACLE
  </span>
)}
    </Link>
  );
}