import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Samudrala Vijayendra Varma | Data Science & Machine Learning Portfolio",
  description:
    "Portfolio of Samudrala Vijayendra Varma, a Computer Science Engineering (Data Science) undergraduate based in Hyderabad, India, building practical solutions through Machine Learning, Data Analytics, and Artificial Intelligence.",
  keywords: [
    "Samudrala Vijayendra Varma",
    "Vijayendra Varma",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "Python",
    "SQL",
    "FastAPI",
    "RAG",
    "ChromaDB",
    "Hyderabad",
  ],
  authors: [{ name: "Samudrala Vijayendra Varma" }],
  creator: "Samudrala Vijayendra Varma",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Samudrala Vijayendra Varma | Data Science & Machine Learning Portfolio",
    description:
      "Building practical solutions through Machine Learning, Data Analytics, and Artificial Intelligence.",
    siteName: "Samudrala Vijayendra Varma Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Samudrala Vijayendra Varma | Data Science & Machine Learning Portfolio",
    description:
      "Building practical solutions through Machine Learning, Data Analytics, and Artificial Intelligence.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Samudrala Vijayendra Varma",
    email: "mailto:vijayendravarma444@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "India",
    },
    jobTitle: "Computer Science Engineering (Data Science) Undergraduate",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Malla Reddy Engineering College",
    },
    sameAs: [
      "https://github.com/vijayendravarma111",
      "https://www.linkedin.com/in/vijayendravarma100/",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
