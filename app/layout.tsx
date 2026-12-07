import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/ui/ChatWidget";
import { SidebarProvider } from "@/components/layout/SidebarContext";
import { COMPANY, SITE_URL } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  applicationName: "SADE INVESTMENT",
  title: { default: "SADE INVESTMENT | Investment Holding Company, Abu Dhabi", template: "%s | SADE INVESTMENT" },
  description: "SADE INVESTMENTS HOLDING LIMITED is an investment holding company registered in the Abu Dhabi Global Market (ADGM), focused on disciplined research, trusted partnerships and long-term value.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    siteName: "SADE INVESTMENT",
    locale: "en_AE",
    title: "SADE INVESTMENT | Investment Holding Company, Abu Dhabi",
    description: "SADE INVESTMENTS HOLDING LIMITED is an investment holding company registered in the Abu Dhabi Global Market (ADGM), focused on disciplined research, trusted partnerships and long-term value.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SADE INVESTMENT | Investment Holding Company, Abu Dhabi",
    description: "SADE INVESTMENTS HOLDING LIMITED is an investment holding company registered in the Abu Dhabi Global Market (ADGM), focused on disciplined research, trusted partnerships and long-term value.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.webp`,
  slogan: COMPANY.tagline,
  description: COMPANY.description,
  identifier: {
    "@type": "PropertyValue",
    propertyID: COMPANY.registrationAuthority,
    value: COMPANY.registrationNumber,
  },
  address: { "@type": "PostalAddress", ...COMPANY.address },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="bg-white">
        <SidebarProvider>
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-[#0d1740] focus:text-white focus:text-sm focus:font-semibold focus:rounded-full focus:shadow-lg">
            Skip to content
          </a>
          <Header />
          <main id="main-content">
            {children}
          </main>
          <Footer />
          <ChatWidget />
        </SidebarProvider>
      </body>
    </html>
  );
}

