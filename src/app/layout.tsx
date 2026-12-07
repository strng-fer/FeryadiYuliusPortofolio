import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeSync } from "@/components/theme-sync";

export const metadata: Metadata = {
  title: 'Feryadi Yulius | Data Scientist & AI Engineer',
  description: 'Portfolio of Feryadi Yulius, Data Scientist and AI Engineer building computer vision, deep learning, NLP, and business intelligence systems.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');if(s==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){document.documentElement.classList.add('dark')}})()`,
          }}
        />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpolygon points='32,3 61,32 32,61 3,32' fill='%230b1020' stroke='%23d4ad63' stroke-width='4'/%3E%3Ctext x='32' y='38' text-anchor='middle' font-family='Georgia,serif' font-weight='700' font-size='22' fill='%23d4ad63'%3EFY%3C/text%3E%3C/svg%3E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeSync />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
