import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return <><section className="hero"><h1>Compare. Operate. Maintain.</h1><p>Independent tractor information for buyers, owners, farmers and service technicians.</p><Link href="/tools">Explore tractor tools</Link></section><section><h2>Plan the work before you buy</h2><p>Estimate power, check the specifications an implement needs, and work through the cost of owning and operating a tractor.</p><Link href="/guides">Read the tractor guides</Link></section></>;
}
