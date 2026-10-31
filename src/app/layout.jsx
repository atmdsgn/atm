import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://atm-self.vercel.app"),
  title: "Taiwo Adeyemo — Product Designer & Frontend Developer",
  description: "I'm Taiwo Adeyemo, a Product Designer combining thoughtful UI/UX design with AI-assisted frontend development to create intuitive digital experiences.",
  openGraph: {
    title: "Taiwo Adeyemo — Product Designer & Frontend Developer",
    description: "Thoughtful product design brought to life through functional, responsive web interfaces.",
    type: "website",
    images: [{ url: "/buylens-ai.png", alt: "BuyLens AI project interface" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taiwo Adeyemo — Product Designer & Frontend Developer",
    description: "Thoughtful product design brought to life through functional, responsive web interfaces.",
    images: ["/buylens-ai.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/atm.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
