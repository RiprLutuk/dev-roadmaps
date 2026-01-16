import './globals.css';
import { Providers } from '@/components/Providers';

export const metadata = {
  title: 'DevRoadmap & Skill-Tree Tracker',
  description: 'Gamified interactive learning paths for developers',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <main className="min-h-screen">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
