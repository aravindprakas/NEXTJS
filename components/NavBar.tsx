// components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="text-xl font-semibold text-white">
            Zenlytic
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white/70 hover:text-white transition">
              Home
            </Link>
            <Link href="/about" className="text-white/70 hover:text-white transition">
              About
            </Link>
            <Link
              href="/dashboard/users"
              className="text-white/70 hover:text-white transition"
            >
              Users
            </Link>
            <Link href="/contact" className="text-white/70 hover:text-white transition">
              Contact
            </Link>
          </div>

          {/* CTA */}
          <Link
            href="/contact"
            className="rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white hover:text-black transition"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </nav>
  );
}
