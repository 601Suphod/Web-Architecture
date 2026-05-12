'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/portfolio', label: 'ผลงาน' },
  { href: '/about', label: 'เกี่ยวกับ' },
  { href: '/contact', label: 'ติดต่อ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled ? 'bg-white border-b border-stone-200 shadow-sm' : 'bg-white/95 backdrop-blur'
      }`}
    >
      <div className="container-x h-16 flex items-center justify-between">
        <Link href="/" className="text-base font-semibold tracking-tight">
          Studio Atelier
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => {
            const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`py-2 transition-colors ${active ? 'text-ink font-medium' : 'text-stone-600 hover:text-ink'}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link href="/contact" className="btn-primary !py-2 !px-4 text-sm">
            ติดต่อสอบถาม
          </Link>
        </div>

        <button
          aria-label={open ? 'close menu' : 'open menu'}
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`block w-6 h-0.5 bg-ink transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
          <span className={`block w-6 h-0.5 bg-ink my-1 transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 top-16 z-30 md:hidden bg-white transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-5 py-8">
          <ul className="space-y-1">
            {links.map((l) => {
              const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-lg border-b border-stone-100 ${active ? 'font-semibold' : ''}`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full mt-8">
            ติดต่อสอบถาม
          </Link>
        </div>
      </div>
    </header>
  );
}
