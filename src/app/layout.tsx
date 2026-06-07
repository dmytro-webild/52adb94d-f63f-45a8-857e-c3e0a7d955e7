import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'ZK Sports & Fashion | Premium Athletic Wear & Streetwear',
  description: 'Elevate your motion with ZK Sports & Fashion. Discover cutting-edge athletic wear and premium streetwear designed for peak performance and style. Shop our exclusive collections today.',
  keywords: ["ZK Sports, ZK Fashion, athletic wear, streetwear, premium clothing, activewear, sportswear, urban fashion, performance gear, gym wear, hoodies, tees, joggers"],
  openGraph: {
    "title": "ZK Sports & Fashion | Premium Athletic Wear & Streetwear",
    "description": "Elevate your motion with ZK Sports & Fashion. Discover cutting-edge athletic wear and premium streetwear designed for peak performance and style. Shop our exclusive collections today.",
    "url": "https://zksportsfashion.com",
    "siteName": "ZK Sports & Fashion",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/people-playing-basketball_23-2149231778.jpg",
        "alt": "Dynamic athletic model in ZK Sports and Fashion apparel"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ZK Sports & Fashion | Premium Athletic Wear & Streetwear",
    "description": "Elevate your motion with ZK Sports & Fashion. Discover cutting-edge athletic wear and premium streetwear designed for peak performance and style. Shop our exclusive collections today.",
    "images": [
      "http://img.b2bpic.net/free-photo/people-playing-basketball_23-2149231778.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
