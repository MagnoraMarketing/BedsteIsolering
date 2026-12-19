"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X, Calculator } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { mainNav, phoneHref, site } from "@/config/site";
import { track } from "@/lib/track";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const tel = phoneHref();

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-sand-50/90 shadow-[0_1px_0_rgb(16_33_25/0.06)] backdrop-blur-xl" : "bg-sand-50"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} – forside`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Hovedmenu" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition hover:bg-forest-50 hover:text-forest-900 ${pathname === item.href ? "text-forest-900" : "text-stone-700"}`}
                >
                  {item.label}
                  {item.children && <ChevronDown size={15} className="opacity-60 transition group-hover:rotate-180" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full z-10 w-[360px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="card p-2">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-2xl px-4 py-3 transition hover:bg-forest-50">
                            <span className="block text-[15px] font-semibold text-forest-900">{c.label}</span>
                            <span className="block text-sm text-stone-700/80">{c.desc}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {tel && (
            <a href={tel} onClick={() => track("phone_click", { location: "header" })} className="hidden items-center gap-2 rounded-full px-3 py-2 text-[15px] font-semibold text-forest-900 hover:bg-forest-50 xl:inline-flex">
              <Phone size={16} /> {site.phone}
            </a>
          )}
          <Link href="/prisberegner" className="btn-primary hidden !py-2.5 !px-5 sm:inline-flex">
            <Calculator size={17} /> Beregn din pris
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-forest-900/10 bg-white text-forest-900 lg:hidden"
            aria-expanded={open}
            aria-controls="mobilmenu"
            aria-label={open ? "Luk menu" : "Åbn menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobilmenu */}
      <div id="mobilmenu" className={`fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-sand-50 transition-all duration-300 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <nav aria-label="Mobilmenu" className="container-x pb-32 pt-4">
          <ul className="divide-y divide-forest-900/10">
            {mainNav.map((item) => (
              <li key={item.label} className="py-3">
                <Link href={item.href} className="block py-2 font-display text-2xl text-forest-900">{item.label}</Link>
                {item.children && (
                  <ul className="mt-1 grid gap-1 pb-2">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl py-2 pl-3 text-[16px] text-stone-700 hover:bg-forest-50">{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/prisberegner" className="btn-primary w-full"><Calculator size={18} /> Beregn din pris</Link>
            {tel && <a href={tel} onClick={() => track("phone_click", { location: "mobile_menu" })} className="btn-ghost w-full"><Phone size={18} /> Ring {site.phone}</a>}
          </div>
        </nav>
      </div>
    </header>
  );
}
