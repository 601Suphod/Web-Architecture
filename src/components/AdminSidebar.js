'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const items = [
  { href: '/admin', label: 'ภาพรวม', icon: '◇', match: (p) => p === '/admin' },
  { href: '/admin/projects/new', label: 'เพิ่มผลงาน', icon: '+' },
  { href: '/admin/categories', label: 'หมวดหมู่', icon: '☰' },
  { href: '/admin/profile', label: 'โปรไฟล์ / About', icon: '◉' },
  { href: '/admin/messages', label: 'ข้อความ', icon: '✉' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Hide on login page — page handles its own layout
  if (pathname === '/admin/login') return null;

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  function isActive(item) {
    if (item.match) return item.match(pathname);
    return pathname.startsWith(item.href);
  }

  return (
    <>
      {/* Mobile top bar */}
      <header className="md:hidden sticky top-0 z-30 bg-white border-b border-stone-200 px-4 py-3 flex items-center justify-between">
        <Link href="/admin" className="font-semibold">Studio · Admin</Link>
        <button onClick={() => setOpen(!open)} className="p-2 -mr-2" aria-label="menu">
          <span className={`block w-5 h-0.5 bg-ink transition-transform ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
          <span className={`block w-5 h-0.5 bg-ink my-1 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-ink transition-transform ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-20 w-64 h-screen md:h-screen bg-stone-900 text-stone-200 flex flex-col transform transition-transform md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="px-6 py-6 border-b border-stone-800">
          <Link href="/admin" className="block">
            <div className="text-lg font-semibold text-white">Studio Atelier</div>
            <div className="text-xs text-stone-400 mt-0.5">Admin Panel</div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {items.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? 'bg-white text-ink font-medium'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <span className={`w-5 text-center ${active ? 'text-ink' : 'text-stone-500'}`}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-stone-800 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2 text-sm text-stone-400 hover:text-white"
          >
            <span className="w-5 text-center">↗</span>
            <span>ดูเว็บไซต์</span>
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2 text-sm text-stone-400 hover:text-white w-full text-left"
          >
            <span className="w-5 text-center">⏻</span>
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-10 bg-black/40 md:hidden"
        />
      )}
    </>
  );
}
