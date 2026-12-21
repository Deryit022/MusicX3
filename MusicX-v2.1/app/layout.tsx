import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'MusicX — Find your next favorite', description: 'Temukan musik baru dari berbagai katalog terbuka dalam satu tempat.' };
export const viewport: Viewport = { themeColor: '#101511', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
