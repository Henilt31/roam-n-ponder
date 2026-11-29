"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Share2, Filter, Check, Link2, X } from "lucide-react";
import { cats, posts, color, tint } from "@/lib/data";
export default function Feed() {
  const [f, setF] = useState("All"); const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const list = f === "All" ? posts : posts.filter((p) => p.cat === f);
  const share = async (slug: string) => {
    const url = new URL(`/posts/${slug}`, window.location.origin).toString();
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(url);
      setToast("success");
    } catch {
      setToast("error");
    }
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 4500);
  };
  return (
    <main className="px-4 pb-24 pt-8">
      <div className="mx-auto mb-[72px] flex max-w-4xl flex-wrap items-center gap-2.5">
        <Filter size={20} className="mr-3 opacity-60" />
        {["All", ...cats.map((c) => c.name)].map((n) => (
          <button key={n} onClick={() => setF(n)} data-active={f === n} className="pill">{n}</button>
        ))}
      </div>
      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article key={p.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease: "easeOut" }}
              className="card hv flex min-h-[233px] flex-col p-4" style={{ "--c": color(p.cat) } as never}>
              <span className="tag w-fit rounded-full px-2.5 py-1 text-[13px] font-medium" style={{ color: tint(p.cat) }}>{p.cat}</span>
              <h2 className="t mt-3 text-[22px] font-bold leading-[28px]">{p.title}</h2>
              <p className="card-excerpt mt-3 text-sm leading-6 opacity-75">{p.excerpt}</p>
              <div className="ft mt-auto flex items-center justify-between pt-4">
                <button onClick={() => share(p.slug)} aria-label="Copy link" className="shb ml-1 opacity-70 transition hover:scale-110 hover:opacity-100"><Share2 size={18} /></button>
                <Link href={`/posts/${p.slug}`} className="read flex h-9 items-center gap-2 rounded-xl px-4 text-[15px] font-semibold text-white"><BookOpen size={18} />Read</Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {list.length === 0 && <p className="mt-20 text-center opacity-60">Nothing here yet. Check back soon.</p>}
      <AnimatePresence>{toast && (
        <motion.div role="status" aria-live="polite" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="card share-toast fixed bottom-6 right-6 z-50 flex w-[min(92vw,370px)] items-start gap-3 p-4 text-[15px]">
          <span className="mt-0.5 rounded-full bg-white/10 p-2">{toast === "success" ? <Check size={18} /> : <X size={18} />}</span>
          <span><strong className="flex items-center gap-2 text-base">{toast === "success" ? "Link Copied!" : "Couldn’t copy link"}{toast === "success" && <Link2 size={16} />}</strong><span className="mt-1 block text-sm leading-5 opacity-75">{toast === "success" ? "The URL has been copied to your clipboard." : "Your browser blocked clipboard access. Open the card to copy its address."}</span></span>
        </motion.div>
      )}</AnimatePresence>
    </main>
  );
}
