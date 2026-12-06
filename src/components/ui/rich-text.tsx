import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface RichTextProps {
  text: string;
  className?: string;
}

export function RichText({ text, className }: RichTextProps) {
  // Updated regex to include markdown links: [text](url)
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`|__.*?__|\[\[[\d,.]+\]\]|\[.*?\]\(.*?\))/g);

  return (
    <p className={cn("whitespace-pre-line leading-relaxed", className)}>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-bold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <em key={index} className="italic text-foreground/90">
              {part.slice(1, -1)}
            </em>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={index}
              className="bg-muted px-1 py-0.5 rounded text-sm font-mono text-primary"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("__") && part.endsWith("__")) {
          return (
            <span key={index} className="underline underline-offset-4 decoration-primary/50">
              {part.slice(2, -2)}
            </span>
          );
        }
        if (part.startsWith("[[") && part.endsWith("]]")) {
          // Número em destaque, estático: só o Impact anima contagem.
          return (
            <strong key={index} className="font-bold text-primary">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("[") && part.includes("](")) {
          const match = part.match(/\[(.*?)\]\((.*?)\)/);
          if (match) {
            const [, linkText, href] = match;
            return (
              <Link 
                key={index} 
                href={href} 
                className="text-primary hover:underline font-medium"
              >
                {linkText}
              </Link>
            );
          }
        }
        return part;
      })}
    </p>
  );
}
