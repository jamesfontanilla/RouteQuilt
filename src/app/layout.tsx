import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RouteQuilt — plan trips that feel like yours",
  description: "A collaborative travel planning workspace for people who care about the shape of a trip.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0d1d20",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
