import type { Metadata } from 'next';
import Link from 'next/link';
import './style.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://globaltractorguide.com'),
  title: { default: 'Global Tractor Guide | Tractor research and calculators', template: '%s | Global Tractor Guide' },
  description: 'Independent tractor research and calculators for buyers and owners.',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap bar"><Link className="brand" href="/"><svg aria-hidden="true" width="36" height="36" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#173c2c"/><path d="M14 42h38M18 37V20h15l6 12h10l4 6" fill="none" stroke="#fff" strokeWidth="4"/><circle cx="21" cy="43" r="9" fill="#173c2c" stroke="#d7ac57" strokeWidth="4"/><circle cx="46" cy="44" r="6" fill="#173c2c" stroke="#d7ac57" strokeWidth="4"/></svg> Global Tractor Guide</Link><nav aria-label="Main navigation"><Link href="/tools">Tools</Link><Link href="/guides">Guides</Link></nav></div></header>
    <main id="main" className="wrap">{children}</main>
    <footer><div className="wrap bar"><span>Global Tractor Guide</span><nav aria-label="Footer"><Link href="/about">About</Link><Link href="/policy/contact">Contact</Link><Link href="/policy/privacy">Privacy</Link><Link href="/policy/terms">Terms</Link><Link href="/policy/disclaimer">Disclaimer</Link><Link href="/policy/copyright">Copyright</Link><Link href="/policy/affiliate">Affiliate disclosure</Link></nav></div></footer>
  </body></html>;
}
