import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Global Tractor Guide',
  alternates: { canonical: '/about' },
  description: 'Meet Jaspal Singh and see how his tractor service experience informs Global Tractor Guide’s specifications, comparisons and maintenance resources.',
};

export default function About() {
  return <article className="reading">
    <h1>About Global Tractor Guide</h1>
    <p>Global Tractor Guide is an independent reference for tractor buyers and owners. We cover selected tractors in the United States, Canada and United Kingdom, with model profiles, side-by-side comparisons, maintenance guides and calculators.</p>
    <section aria-labelledby="technical-perspective">
      <h2 id="technical-perspective">Technical perspective</h2>
      <h3>Jaspal Singh</h3>
      <p>Jaspal has more than 20 years of experience in the tractor industry and leads export service at International Tractors Limited. His work spans distributor technical support, field issue investigation, warranty and product improvement, technician training, technical publications, and spare parts catalogues.</p>
      <p>That experience shapes the questions we ask before publishing a specification. Which market and transmission does it apply to? Does the service guide cover the tractor’s serial number? Is the lift figure measured at the link ends or farther behind them? Those details help buyers compare the right configurations and help owners find the right service information.</p>
      <p><a href="https://www.linkedin.com/in/jaspalsingh1983/">View Jaspal Singh’s LinkedIn profile</a></p>
    </section>
    <h2>How we verify specifications</h2>
    <p>We use manufacturer publications, operator manuals and published test reports. Where the source identifies the market, transmission, variant or serial range, we keep those details with the figure. We show the measurement basis when it affects a comparison, such as the point where a loader’s lift capacity was measured.</p>
    <p>When two publications give different figures, we identify the applicable edition or configuration. When we cannot verify a value, we mark it as unavailable. The appropriate operator manual remains the reference for operating and servicing an individual tractor.</p>
    <h2>Independence and corrections</h2>
    <p>Global Tractor Guide operates independently of tractor manufacturers. Jaspal’s employer affiliation is disclosed here so readers have context for his industry experience. Manufacturer names and marks identify the equipment being discussed. If you spot an error, send us the page, the tractor’s market and configuration, and a public manufacturer reference if you have one.</p>
    <p><Link href="/policy/contact">Contact us about a correction</Link></p>
    <h2>Mailing address</h2>
    <address>Peter Kindt<br />913 Fallview Trail<br />Nashville, TN 37211<br />United States</address>
  </article>;
}
