"use client";
import Link from "next/link";
import * as DM from "@radix-ui/react-dropdown-menu";
import { Sun, Moon, Zap, Film, Sparkles, Github } from "lucide-react";
import { useTheme, themes, type Theme } from "./ThemeProvider";
const meta: Record<Theme, { label: string; Icon: typeof Sun; col?: string }> = {
  light: { label: "Light", Icon: Sun }, dark: { label: "Dark", Icon: Moon }, cyberpunk: { label: "Cyberpunk", Icon: Zap, col: "#06b6d4" },
  groovy: { label: "Groovy", Icon: Film, col: "#b45309" }, cosmic: { label: "Cosmic", Icon: Sparkles, col: "#3b82f6" },
};
export default function Header() {
  const { theme, set } = useTheme(); const Cur = meta[theme].Icon;
  return (
    <header className="hd sticky top-0 z-40 flex h-[57px] items-center justify-between border-b px-8 backdrop-blur-xl">
      <Link href="/" className="text-xl font-bold tracking-tight">Roam-n-Ponder</Link>
      <nav className="flex items-center gap-6">
        <Link href="/about" className="text-[15px] opacity-70 transition hover:opacity-100">About</Link>
        <a href="https://github.com/Henilt31" target="_blank" rel="noreferrer" aria-label="GitHub" className="opacity-70 transition hover:opacity-100"><Github size={20} /></a>
        <DM.Root>
          <DM.Trigger aria-label="Change theme" className="grid h-10 w-10 place-items-center rounded-full border outline-none transition hover:scale-105" style={{ borderColor: "var(--bd)", background: "var(--pill)" }}><Cur size={18} /></DM.Trigger>
          <DM.Portal>
            <DM.Content align="end" sideOffset={8} className="menu z-50 w-[150px] rounded-xl border p-1.5 backdrop-blur-2xl">
              {themes.map((t) => { const { Icon, label, col } = meta[t]; return (
                <DM.Item key={t} onSelect={() => set(t)} data-active={t === theme} className="menu-item flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[15px] outline-none"><Icon size={17} style={{ color: col }} />{label}</DM.Item>
              ); })}
            </DM.Content>
          </DM.Portal>
        </DM.Root>
      </nav>
    </header>
  );
}
