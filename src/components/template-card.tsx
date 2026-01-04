"use client";

import { useState } from "react";

interface Template {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface TemplateCardProps {
  template: Template;
}

export function TemplateCard({ template }: TemplateCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={() =>
        (window.location.href = `https://black-letter-blush.vercel.app/`)
      }
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 text-left transition-all duration-300 hover:border-foreground/40 hover:shadow-lg active:scale-95"
    >
      <div className="relative z-10">
        <div className="mb-4 text-4xl">{template.icon}</div>
        <h3 className="text-xl font-semibold text-foreground">
          {template.title}
        </h3>
        <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
          {template.description}
        </p>
        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
          View Template
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-foreground/0 opacity-0 transition-opacity duration-300"
        style={{ opacity: isHovered ? 1 : 0 }}
      />
    </button>
  );
}
