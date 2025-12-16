// components/DashboardNavbar.tsx
"use client";

import { useRouter } from "next/navigation";

export default function DashboardNavbar() {
  const router = useRouter();

  return (
    <header className="h-14 w-full border-b border-white/10 bg-black px-6 flex items-center justify-between">
      
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="flex h-8 w-8 items-center justify-center rounded-md text-white/70 hover:text-white hover:bg-white/10 transition"
          aria-label="Go back"
        >
          ←
        </button>

        <h1 className="text-sm font-semibold text-white">
          Dashboard
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="text-white/70 hover:text-white text-sm">
          Notifications
        </button>

        <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center text-xs text-white">
          AG
        </div>
      </div>
    </header>
  );
}
