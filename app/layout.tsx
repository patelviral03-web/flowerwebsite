import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Aura | Floral Art',
  description: 'A premium gallery and blog for floral photography.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#0B0D0B] text-[#E0E2DF] antialiased selection:bg-white/20 selection:text-white font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
