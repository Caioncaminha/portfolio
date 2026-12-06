"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import rawContent from "../../content.json";
import { getDict, type Dictionary } from "@/lib/content";
import type { RawContent } from "@/types/content";

export type Language = "en" | "pt";

interface LanguageContextType {
  language: Language;
  dict: Dictionary;
  raw: RawContent;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const content = rawContent as RawContent;

// O idioma salvo vive no localStorage. No servidor (e na hidratação) vale "en";
// depois o cliente lê o valor salvo, sem setState dentro de effect.
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readLanguage(): Language {
  return localStorage.getItem("language") === "pt" ? "pt" : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribe, readLanguage, () => "en" as Language);

  const setLanguage = (lang: Language) => {
    localStorage.setItem("language", lang);
    listeners.forEach((notify) => notify());
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        dict: getDict(content, language),
        raw: content,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
