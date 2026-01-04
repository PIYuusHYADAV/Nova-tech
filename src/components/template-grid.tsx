"use client";

import { TemplateCard } from "./template-card";

const templates = [
  {
    id: 1,
    title: "Non-Disclosure Agreement",
    description:
      "Protect confidential information with a comprehensive NDA. Covers mutual and unilateral agreements for business relationships.",
    icon: "🔐",
  },
  {
    id: 2,
    title: "Assignment of Copyright",
    description:
      "Transfer intellectual property rights with a legally sound copyright assignment agreement. Perfect for creative work transfers.",
    icon: "©️",
  },
  {
    id: 3,
    title: "Service Agreement",
    description:
      "Establish clear terms of service between provider and client. Includes payment terms, scope of work, and liability clauses.",
    icon: "📋",
  },
  {
    id: 4,
    title: "Employment Contract",
    description:
      "Comprehensive employment agreement covering compensation, benefits, duties, and termination conditions.",
    icon: "👔",
  },
  {
    id: 5,
    title: "Partnership Agreement",
    description:
      "Define partnership terms including capital contributions, profit sharing, roles, and dispute resolution mechanisms.",
    icon: "🤝",
  },
  {
    id: 6,
    title: "Terms & Conditions",
    description:
      "Essential T&C template for businesses. Covers liability limitations, intellectual property, and user responsibilities.",
    icon: "⚖️",
  },
];

export function TemplateGrid() {
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Professional Legal Templates
          </h2>
          <p className="mt-2 text-foreground/60">
            Carefully curated templates used by law firms and businesses
            worldwide
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </div>
    </section>
  );
}
