import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import Link from 'next/link';
import { Settings } from 'lucide-react';

export const metadata: Metadata = {
  title: 'LinguaFix',
  description: 'Correct your grammar with the power of AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <div className="absolute top-4 right-4">
          <Link href="/settings">
            <Settings className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          </Link>
        </div>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
