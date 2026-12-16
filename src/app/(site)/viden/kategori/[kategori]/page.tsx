import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogGrid, CategoryNav } from "@/components/BlogList";
import { CATEGORIES, categoryBySlug, getPublishedPosts } from "@/lib/blog";
import { site } from "@/config/site";

export const revalidate = 300;
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ kategori: string }> }): Promise<Metadata> {
  const c = categoryBySlug((await params).kategori);
  if (!c) return {};
  return { title: `${c.name} – artikler om isolering`, description: `Artikler om ${c.name.toLowerCase()} fra ${site.name}s videnscenter.`, alternates: { canonical: `/viden/kategori/${c.slug}` } };
}

export default async function Page({ params }: { params: Promise<{ kategori: string }> }) {
  const c = categoryBySlug((await params).kategori);
  if (!c) notFound();
  const posts = await getPublishedPosts(c.name);
  return (
    <>
      <section className="bg-cream">
        <div className="container-x py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Viden", href: "/viden" }, { name: c.name, href: `/viden/kategori/${c.slug}` }]} />
          <h1 className="mt-5 text-4xl text-forest-900 md:text-5xl">{c.name}</h1>
          <div className="mt-8"><CategoryNav active={c.slug} /></div>
        </div>
      </section>
      <section className="container-x py-12 md:py-16"><BlogGrid posts={posts} /></section>
    </>
  );
}
