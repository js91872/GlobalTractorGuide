import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'About', alternates: { canonical: '/about' }, description: 'How Global Tractor Guide researches and presents tractor information.' };
export default function About() {
  return <article className="reading"><h1>About</h1><p>Global Tractor Guide is an independent tractor reference for the United States, Canada and United Kingdom.</p><h2>Technical verification</h2><p>We record the market, configuration and publication behind each technical figure. A model badge alone does not identify the transmission, model year or serial range. Missing specifications stay unavailable until evidence identifies the configuration.</p></article>;
}
