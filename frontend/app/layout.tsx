import './globals.css';
import type { ReactNode } from 'react';
import Providers from './providers';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-grid">
        <Providers>
          <main className="min-h-screen flex flex-col items-center justify-center">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
