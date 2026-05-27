"use client";

// This component is no longer needed — GsapSetup.tsx replaces it.
// Kept as a no-op to avoid breaking any remaining imports.
export default function ScrollAnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
