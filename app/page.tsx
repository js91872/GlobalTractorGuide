import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon, type IconName } from '../src/ui/icon';
import { manufacturers } from '../src/data/manufacturers';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const sections: { title: string; body: string; href: string; action: string; icon: IconName; image?: string }[] = [
  { title: 'Tractor Model Guides', body: 'Find specifications by model, market and configuration.', href: '/models', action: 'Browse Models', icon: 'file', image: 'field' },
  { title: 'Tractor Comparisons', body: 'Compare power, PTO and other published ratings side by side.', href: '/comparisons', action: 'Compare Tractors', icon: 'scale', image: 'massey-tractor' },
  { title: 'Maintenance Guides', body: 'Understand service intervals, fluids and filter references.', href: '/guides', action: 'Read Guides', icon: 'wrench', image: 'filter' },
  { title: 'Operator Manuals', body: 'Find official manuals and manufacturer literature portals.', href: '/manuals', action: 'Find Manuals', icon: 'book', image: 'manual' },
];
const tools: { label: string; text: string; icon: IconName; slug: string }[] = [
  { label: 'Tractor Size & HP', text: 'Estimate power', icon: 'tractor', slug: 'tractor-horsepower' },
  { label: 'Implement Matcher', text: 'Check PTO specifications', icon: 'gear', slug: 'pto-compatibility' },
  { label: 'Loan Calculator', text: 'Estimate payments', icon: 'calculator', slug: 'tractor-loan' },
  { label: 'Operating Cost', text: 'Calculate hourly cost', icon: 'fuel', slug: 'operating-cost' },
  { label: 'Service Lookup', text: 'Find intervals and capacities', icon: 'wrench', slug: 'service-lookup' },
];

export default function Home() {
  return <div className="home">
    <section className="home-hero" aria-labelledby="hero-heading">
      <div className="hero-picture"><Image src="/media/hero.webp" alt="John Deere 6155R tractor" fill sizes="(max-width: 700px) 100vw, 54vw" preload /></div>
      <div className="home-hero-copy">
        <h1 id="hero-heading">Tractor Specifications,<br className="desktop-break" /> Comparisons &amp; Maintenance</h1>
        <p>Independent information for buying, operating and maintaining tractors.</p>
        <form action="/models" className="hero-search" role="search" aria-label="Find a tractor model">
          <label htmlFor="tractor-search"><Icon name="search" /><span className="sr-only">Tractor make or model</span></label>
          <input id="tractor-search" type="search" name="q" placeholder="Search for a model (e.g. Kubota BX2380)" maxLength={100} />
          <button>Search</button>
        </form>
        <ul className="hero-points">{['Detailed Specs', 'Model Comparisons', 'Maintenance Guides', 'Operator Manuals'].map((point) => <li key={point}>{point}</li>)}</ul>
      </div>
    </section>
    <section className="brands" aria-label="Explore tractor manufacturers">
      <div className="home-wrap brand-strip">
        <strong>Explore<br /> Top Brands</strong>
        {manufacturers.filter((brand) => brand.featured).map((brand) => <Link key={brand.name} href={'/models?brand=' + encodeURIComponent(brand.name)} className="brand-link">
          {brand.logo ? <Image src={'/media/' + brand.logo} alt={brand.name} width={105} height={42} /> : <span>{brand.name}</span>}
        </Link>)}
      </div>
    </section>
    <div className="home-wrap">
      <section aria-label="Tractor resources" className="section-grid">
        {sections.map((section) => <article className="resource" key={section.href}>
          <div className={'resource-media resource-' + section.icon}>
            {section.image ? <Image alt="" src={'/media/' + section.image + '.webp'} sizes="(max-width: 570px) 100vw, (max-width: 1000px) 50vw, 25vw" fill /> : <Icon name={section.icon} />}
          </div>
          <div className="resource-body"><Icon name={section.icon} /><div><h2>{section.title}</h2><p>{section.body}</p><Link className="action" href={section.href}>{section.action} <span aria-hidden="true">→</span></Link></div></div>
        </article>)}
      </section>
      <section className="tools-panel" aria-labelledby="home-tools">
        <div className="tools-panel-title"><Icon name="wrench" /><h2 id="home-tools">Useful<br /> Tractor Tools</h2></div>
        {tools.map((tool) => <Link className="tool-tile" key={tool.slug} href={'/tools/' + tool.slug}><Icon name={tool.icon} /><strong>{tool.label}</strong><span>{tool.text}</span></Link>)}
        <Link className="action all-tools" href="/tools">Explore All Tools <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  </div>;
}
