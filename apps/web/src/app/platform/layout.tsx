import type { Metadata } from "next";
import { PlatformAuthProvider } from "@/components/platform/PlatformAuthProvider";

export const metadata: Metadata = {
  title: "JOHAR Platform Console | Jawhar Trade Expo",
  description: "Secure enterprise console for the JOHAR gold asset platform.",
};

export default function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <PlatformAuthProvider>{children}</PlatformAuthProvider>;
}
