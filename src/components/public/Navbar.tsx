import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-slate-900"
        >
          ServiceHub
        </Link>

        <div className="flex gap-6">
          <Link
            href="/"
            className="text-slate-600 hover:text-slate-900"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-slate-600 hover:text-slate-900"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-slate-600 hover:text-slate-900"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}