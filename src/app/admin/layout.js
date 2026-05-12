import AdminSidebar from '@/components/AdminSidebar';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-stone-50 md:flex">
      <AdminSidebar />
      <div className="flex-1 min-w-0 flex flex-col">{children}</div>
    </div>
  );
}
