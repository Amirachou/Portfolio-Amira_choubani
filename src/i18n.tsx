import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { ui, L } from "./constants/content";

export const langs = ["EN", "FR", "IT"];
const Ctx = createContext<{ i: number; setI: (index: number) => void }>({
  i: 0,
  setI: () => undefined,
});

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [i, setI] = useState(() => Math.max(0, ["en", "fr", "it"].indexOf(navigator.language.slice(0, 2))));
  useEffect(() => { document.documentElement.lang = langs[i].toLowerCase(); }, [i]);
  return <Ctx.Provider value={{ i, setI }}>{children}</Ctx.Provider>;
};

export const useLang = () => {
  const { i, setI } = useContext(Ctx);
  return { i, setI, t: (k: keyof typeof ui) => ui[k][i], tr: (l: L) => l[i] };
};
