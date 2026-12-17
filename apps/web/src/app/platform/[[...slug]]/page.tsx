import { PlatformConsole } from "@/components/platform/PlatformConsole";

/**
 * The platform console is gated by JWT session state and renders per request
 * (auth, tenant). Opt out of instant-navigation validation; there is no
 * meaningful static shell for this route.
 */
export const instant = false;

export default async function PlatformPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const pageId = slug?.[0] ?? "dashboard";
  return <PlatformConsole pageId={pageId} />;
}
