import Link from 'next/link';
import './globals.css';
import { fontVariables } from './fonts';

// Outside /fr and /en there is no locale layout (the root layout only passes
// children through), so this page carries its own html and body, in both languages.
export default function RootNotFound() {
  return (
    <html lang="fr" className={fontVariables}>
      <body className="min-h-screen">
        <main className="mx-auto max-w-3xl space-y-4 px-4 py-16 text-center">
          <h1 className="h-page">Page introuvable</h1>
          <p className="text-muted">Cette page n&apos;existe pas ou a été déplacée.</p>
          <p lang="en" className="text-muted">
            This page does not exist or has moved.
          </p>
          <p className="flex justify-center gap-6">
            <Link href="/fr" className="text-accent underline">
              Accueil
            </Link>
            <Link href="/en" lang="en" className="text-accent underline">
              Home
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
