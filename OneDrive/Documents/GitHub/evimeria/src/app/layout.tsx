import type { Metadata } from "next";
import RootLayoutWrapper from "@components/providers/RootLayoutWrapper";
import ClientProviders from "@components/providers/ClientProviders";
import FloatingWhatsApp from "@components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "evimeria branding E-commerce",
  description: "evimeria E-commerce",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootLayoutWrapper>
      <ClientProviders>{children} <FloatingWhatsApp /></ClientProviders>
    </RootLayoutWrapper>
  );
}
