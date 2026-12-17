"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Construction } from "lucide-react";
import { Button } from "@johar/ui";
import { useLanguage } from "@/i18n/LanguageContext";
import { PageHeader, Panel } from "../ui";

/**
 * Honest placeholder for modules that have no backend endpoint in this
 * release (auctions, KYB, UBO, AML, sanctions, contracts, notary, legal,
 * AI modules, equipment). The card explains the module is not wired yet.
 */
export function PlaceholderPage({ pageId }: { pageId: string }) {
  const { tp } = useLanguage();
  const router = useRouter();

  return (
    <div>
      <PageHeader title={tp(pageId, pageId)} description={tp("console.placeholderDesc")} />
      <Panel className="mt-2">
        <div className="flex flex-col items-center justify-center gap-4 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-gold-accent/25 bg-brand-gold-accent/10 text-brand-gold-accent">
            <Construction className="h-7 w-7" />
          </span>
          <h2 className="text-lg font-bold text-white">{tp("console.placeholderTitle")}</h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-300">
            {tp("console.placeholderDesc")}
          </p>
          <Button variant="secondary" size="sm" onClick={() => router.push("/platform/dashboard")}>
            {tp("console.backToDashboard")}
          </Button>
        </div>
      </Panel>
    </div>
  );
}
