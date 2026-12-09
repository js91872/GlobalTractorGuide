import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageSharing } from '../src/ui/page-sharing';
import { Icon } from '../src/ui/icon';
import './style.css';
import { indexingEnabled, siteUrl } from '../src/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Global Tractor Guide | Tractor research and calculators', template: '%s | Global Tractor Guide' },
  description: 'Independent tractor research and calculators for buyers and owners.',
  robots: { index: indexingEnabled, follow: indexingEnabled },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><div className="home-wrap header-inner">
      <Link className="brand" href="/">
        <Image src="/icon.svg" alt="" width={64} height={64} unoptimized />
        <span><strong>Global Tractor Guide</strong><small>Compare. Operate. Maintain.</small></span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/models">Tractor Models</Link><Link href="/comparisons">Comparisons</Link><Link href="/guides">Guides</Link><Link href="/tools">Tools</Link><Link href="/manuals">Manuals</Link><Link href="/about">About</Link>
      </nav>
      <Link className="action header-search" href="/models"><Icon name="search" /> Search</Link>
    </div></header>
    <main id="main">{children}</main>
    <footer><div className="wrap"><PageSharing /><div className="bar"><nav aria-label="Footer"><Link href="/about">About</Link><Link href="/policy/contact">Contact us</Link><Link href="/policy/privacy">Privacy</Link><Link href="/policy/terms">Terms</Link><Link href="/policy/disclaimer">Disclaimer</Link><Link href="/policy/copyright">Copyright</Link><Link href="/credits">Image credits</Link><Link href="/policy/affiliate">Affiliate disclosure</Link></nav></div><p className="footer-copyright">© {new Date().getUTCFullYear()} Global Tractor Guide. All rights reserved.</p></div></footer>
  </body></html>;
}
