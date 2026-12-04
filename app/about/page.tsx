import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Global Tractor Guide',
  alternates: { canonical: '/about' },
  description: 'Learn how Global Tractor Guide sources tractor specifications, compares configurations and handles corrections.',
};

export default function About() {
  return <article className="reading">
    <h1>About Global Tractor Guide</h1>
    <p>Global Tractor Guide is an independent reference for tractor buyers and owners. We cover selected tractors in the United States, Canada and United Kingdom, with model profiles, side-by-side comparisons, maintenance guides and calculators.</p>
    <h2>How we verify specifications</h2>
    <p>We use manufacturer publications, operator manuals and published test reports. Where the source identifies the market, transmission, variant or serial range, we keep those details with the figure. We show the measurement basis when it affects a comparison, such as the point where a loader’s lift capacity was measured.</p>
    <p>When two publications give different figures, we identify the applicable edition or configuration. When we cannot verify a value, we mark it as unavailable. The appropriate operator manual remains the reference for operating and servicing an individual tractor.</p>
    <h2>Independence and corrections</h2>
    <p>Manufacturer names and marks identify the equipment being discussed. If you spot an error, send us the page, the tractor’s market and configuration, and a public manufacturer reference if you have one.</p>
    <p><Link href="/policy/contact">Contact us about a correction</Link></p>
    <h2>Mailing address</h2>
    <address>Peter Kindt<br />913 Fallview Trail<br />Nashville, TN 37211<br />United States</address>
  </article>;
}
