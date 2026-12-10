import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeSync } from "@/components/theme-sync";
import { AdaptiveCursor } from "@/components/adaptive-cursor";
import { CursorRevealField } from "@/components/cursor-reveal-field";
import { MotionProvider } from "@/components/motion";
import { LanguageProvider } from "@/lib/i18n";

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
            __html: `(function(){try{var s=localStorage.getItem('theme');if(s==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}var l=localStorage.getItem('lang');if(l==='id'||l==='en'){document.documentElement.lang=l}}catch(e){}})()`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@1,9..144,400;1,9..144,500;1,9..144,600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeSync />
        <LanguageProvider>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
        <Toaster />
        <CursorRevealField />
        <AdaptiveCursor />
      </body>
    </html>
  );
}
