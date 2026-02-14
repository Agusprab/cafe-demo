import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200 py-12">
      <div className="mx-auto max-w-7xl px-6 md:grid md:grid-cols-4 md:gap-8">
        <div className="mb-8 md:mb-0">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-zinc-900">
            NOMADIX<span className="text-amber-600">.</span>
          </Link>
          <p className="mt-4 text-sm text-zinc-500 max-w-xs">
            Cozy Cafe & Intimate Wedding Venue. Experience the perfect blend of comfort and elegance.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            <li><Link href="/about" className="text-sm text-zinc-500 hover:text-amber-600 transition-colors">About Us</Link></li>
            <li><Link href="/menu" className="text-sm text-zinc-500 hover:text-amber-600 transition-colors">Our Menu</Link></li>
            <li><Link href="/wedding" className="text-sm text-zinc-500 hover:text-amber-600 transition-colors">Wedding Packages</Link></li>
            <li><Link href="/gallery" className="text-sm text-zinc-500 hover:text-amber-600 transition-colors">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider">Support</h3>
          <ul className="mt-4 space-y-2">
            <li><Link href="/contact" className="text-sm text-zinc-500 hover:text-amber-600 transition-colors">Contact</Link></li>
            <li><Link href="/faq" className="text-sm text-zinc-500 hover:text-amber-600 transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider">Contact Us</h3>
          <p className="mt-4 text-sm text-zinc-500">
            Jl. Aesthetic No. 123, Jakarta<br />
            Phone: +62 812-3456-7890<br />
            Email: hello@nomadix.com
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 mt-12 pt-8 border-t border-zinc-200 text-center">
        <p className="text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} Nomadix Cafe & Venue. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
