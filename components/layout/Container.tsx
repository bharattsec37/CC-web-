import type { ReactNode } from "react";

// Shared wrapper for every section: full width up to 1920px, centred,
// side padding 16px on phone, 32px on tablet, 48px on laptop.
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1920px] px-4 md:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
