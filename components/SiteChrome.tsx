"use client";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import CookiePreferences from "@/components/cookies/CookiePreferences";
import ChatWidget from "@/components/chat/ChatWidget";
import { Analytics } from "@vercel/analytics/next";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/proposals/")) return <>{children}</>;
  return (
    <>
      <Navbar />
      {children}
      <CookiePreferences />
      <ChatWidget />
      <Analytics />
    </>
  );
}
