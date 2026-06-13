'use client';

import dynamic from "next/dynamic";

const FuturisticHero = dynamic(() => import("@/components/ui/hero-futuristic"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-black overflow-hidden">
      <FuturisticHero />
    </main>
  );
}

