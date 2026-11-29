import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3 } from "lucide-react";
import { posts, color, tint } from "@/lib/data";
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return post ? { title: `${post.title} | Roam-n-Ponder`, description: post.excerpt } : { title: "Post not found | Roam-n-Ponder" };
}
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <article className="card !rounded-3xl" style={{ "--c": color(p.cat) } as never}>
        <div className="ft !border-0 border-b px-8 py-5" style={{ borderBottom: "1px solid var(--bd)" }}><Link href="/" className="inline-flex items-center gap-2 font-semibold"><ArrowLeft size={20} />Back to Home</Link></div>
        <div className="post-scroll max-h-[calc(100vh-190px)] overflow-y-auto px-8 py-12 sm:px-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] opacity-60">{p.date} • {p.min} min read</p>
          <h1 className="serif mt-6 text-5xl font-semibold leading-[1.1] sm:text-6xl">{p.title}</h1>
          <span className="tag mt-6 inline-block rounded-full px-3 py-1 text-sm font-medium" style={{ color: tint(p.cat) ?? color(p.cat), background: "color-mix(in srgb," + color(p.cat) + " 15%,transparent)" }}>{p.cat}</span>
          <p className="post-lede mt-8 text-xl leading-8">{p.excerpt}</p>
          <nav aria-label="In this post" className="post-toc mt-8 rounded-2xl p-5"><p className="font-semibold">In this post</p><ol className="mt-3 list-inside list-decimal space-y-2 text-sm opacity-80">{p.sections.map((section, i) => <li key={section.heading}><a className="hover:underline" href={`#section-${i + 1}`}>{section.heading}</a></li>)}</ol></nav>
          <div className="mt-10 space-y-9 text-[17px] leading-8 opacity-90">{p.sections.map((section, i) => <section id={`section-${i + 1}`} key={section.heading} className="scroll-mt-8"><h2 className="mb-3 text-2xl font-semibold tracking-tight">{section.heading}</h2><p>{section.body}</p></section>)}</div>
          <div className="mt-10 flex items-center gap-2 border-t pt-5 text-sm opacity-65" style={{ borderColor: "var(--bd)" }}><Clock3 size={16} />A quick {p.min}-minute read in {p.cat}</div>
        </div>
      </article>
    </main>
  );
}
