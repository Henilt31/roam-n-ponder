import technology from "./posts/technology.json";
import campus from "./posts/campus.json";
import personalNotes from "./posts/personal-notes.json";
import fieldNotes from "./posts/field-notes.json";
export const cats = [
  { name: "Code Lab", c: "#3b82f6", tx: "#3b82f6" }, { name: "Data Structure Den", c: "#10b981" },
  { name: "Mind Spills", c: "#f97316" }, { name: "Rambles", c: "#f59e0b" },
  { name: "Campus Chronicles", c: "#a855f7" }, { name: "Meme Vault", c: "#facc15" },
  { name: "Setup Guides", c: "#06b6d4", tx: "#06b6d4" }, { name: "Tiny Truths", c: "#ec4899" },
  { name: "Spicy Opinions", c: "#ef4444" }, { name: "Unsent Notes", c: "#64748b", tx: "#94a3b8" },
] as { name: string; c: string; tx?: string }[];
export const color = (n: string) => cats.find((x) => x.name === n)?.c ?? "#888";
export const tint = (n: string) => cats.find((x) => x.name === n)?.tx;
export type Post = { slug: string; title: string; cat: string; date: string; min: number; excerpt: string; sections: { heading: string; body: string }[] };
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
type OrderedPost = Omit<Post, "slug"> & { _order: number };
const records = [...technology, ...campus, ...personalNotes, ...fieldNotes] as OrderedPost[];
export const posts: Post[] = records.sort((a, b) => a._order - b._order).map(({ _order, ...post }) => ({
  ...post, slug: slugify(post.title),
}));
