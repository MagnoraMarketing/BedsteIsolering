import Link from "next/link";
import { BookOpen, Gauge, Inbox, LogOut, SlidersHorizontal, Star, ExternalLink, Camera } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { requireAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

const nav = [
  { href: "/admin", label: "Overblik", icon: Gauge },
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/priser", label: "Prisparametre", icon: SlidersHorizontal },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/opgaver", label: "Udførte opgaver", icon: Camera },
  { href: "/admin/anmeldelser", label: "Anmeldelser", icon: Star },
];

export default async function Panel({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-forest-900/10 bg-white p-5 lg:border-b-0 lg:border-r">
        <Link href="/admin"><Logo /></Link>
        <nav className="mt-8 flex gap-1 overflow-x-auto lg:flex-col">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-[15px] font-medium text-forest-900 hover:bg-forest-50">
              <n.icon size={18} className="text-forest-500" /> {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 hidden space-y-1 lg:block">
          <Link href="/" target="_blank" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-stone-700 hover:bg-forest-50"><ExternalLink size={16} /> Se hjemmesiden</Link>
          <form action="/api/admin/logout" method="post">
            <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-stone-700 hover:bg-forest-50"><LogOut size={16} /> Log ud</button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 p-5 md:p-10">{children}</main>
    </div>
  );
}
