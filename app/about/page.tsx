import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Global Tractor Guide',
  alternates: { canonical: '/about' },
  description: 'Why Jaspal Singh developed Global Tractor Guide and how his tractor service experience informs its specifications, comparisons and maintenance resources.',
};

export default function About() {
  return <article className="reading">
    <h1>About Global Tractor Guide</h1>
    <p>I’m Jaspal Singh. I developed Global Tractor Guide to help buyers compare tractors and help owners find the right service information for the machine they have.</p>
    <p>A model name is often just the starting point. The market, transmission, or serial number can change which specification or manual applies. I built this guide to bring those details together in one place, starting with selected tractors in the United States, Canada, and the United Kingdom.</p>
    <section aria-labelledby="industry-background">
      <h2 id="industry-background">My tractor industry background</h2>
      <p>I’ve worked in the tractor industry for more than 20 years and lead export service at International Tractors Limited. My work includes supporting distributors and technicians, investigating field issues, managing warranty and product improvement, and overseeing technical publications and parts catalogues.</p>
      <p>That work shapes what I look for in a useful tractor reference. A loader rating needs its measurement point. A service interval needs the right manual edition. A filter number needs to match the model, configuration, and serial range.</p>
      <p><a href="https://www.linkedin.com/in/jaspalsingh1983/">Find me on LinkedIn</a></p>
    </section>
    <h2>How we verify specifications</h2>
    <p>We use manufacturer publications, operator manuals and published test reports. Where the source identifies the market, transmission, variant or serial range, we keep those details with the figure. We show the measurement basis when it affects a comparison, such as the point where a loader’s lift capacity was measured.</p>
    <p>When two publications give different figures, we identify the applicable edition or configuration. When we cannot verify a value, we mark it as unavailable. The appropriate operator manual remains the reference for operating and servicing an individual tractor.</p>
    <h2>Independence and corrections</h2>
    <p>Global Tractor Guide is an independent project. I’ve listed my employer to give context for my industry experience. Manufacturer names and marks identify the equipment being discussed. If you spot an error, send us the page, the tractor’s market and configuration, and a public manufacturer reference if you have one.</p>
    <p><Link href="/policy/contact">Contact us about a correction</Link></p>
  </article>;
}
