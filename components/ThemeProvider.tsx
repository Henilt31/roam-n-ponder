"use client";
import { createContext, useContext, useEffect, useState } from "react";
export const themes = ["light", "dark", "cyberpunk", "groovy", "cosmic"] as const;
export type Theme = (typeof themes)[number];
const Ctx = createContext<{ theme: Theme; set: (t: Theme) => void }>({ theme: "dark", set: () => {} });
export const useTheme = () => useContext(Ctx);
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setT] = useState<Theme>("dark");
  useEffect(() => {
    try { const s = localStorage.getItem("rnp-theme") as Theme | null; if (s && themes.includes(s)) setT(s); } catch {}
  }, []);
  const set = (t: Theme) => {
    setT(t); document.documentElement.dataset.theme = t;
    try { localStorage.setItem("rnp-theme", t); } catch {}
  };
  return <Ctx.Provider value={{ theme, set }}>{children}</Ctx.Provider>;
}
