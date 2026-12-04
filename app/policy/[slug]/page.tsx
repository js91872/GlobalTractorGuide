import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactForm from '../../../src/ui/contact-form';

const email = 'info@globaltractorguide.com';
const policies: Record<string, { title: string; description: string; sections: [string, string][] }> = {
  privacy: {
    title: 'Privacy policy',
    description: 'How Global Tractor Guide handles calculator inputs, website requests and contact messages.',
    sections: [
      ['Calculators and contact form', 'Calculator inputs are processed in your browser. The contact form prepares an email draft on your device. The website does not receive the form entries when you prepare the draft. If you send it, your email provider and ours process the message and your email address.'],
      ['Website access and correspondence', 'Hosting and network providers may log request details such as an IP address, requested page and timestamp for service operations and troubleshooting. We use correspondence to respond to enquiries, investigate corrections and handle requests about the website.'],
      ['External websites', 'Manufacturer manuals, publications and other linked resources are hosted by third parties. Their privacy practices apply when you visit those sites.'],
    ],
  },
  terms: {
    title: 'Terms of use',
    description: 'Terms for using Global Tractor Guide specifications, source references, guides and calculators.',
    sections: [
      ['Using the guide', 'You may use the site for general tractor research and planning. Verify relevant figures against the official documents for the actual model, market, configuration and serial number before buying parts, attaching equipment or servicing a machine.'],
      ['Tools and third-party resources', 'Tool results depend on the inputs and assumptions shown. Confirm compatibility with the equipment manufacturer and verify financial terms with the lender. Linked publications may be revised, relocated or withdrawn by their publishers.'],
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    description: 'Scope and limitations of tractor specifications, maintenance information and calculator estimates.',
    sections: [
      ['Equipment information', 'Specifications refer to the cited publication and configuration. A published lift figure may depend on the measurement point and equipment installed. Consult the correct tractor and implement manuals and the manufacturer or dealer before making a safety-critical decision.'],
      ['Financial estimates', 'The financing and operating cost tools provide estimates based on the values entered. Obtain current terms and fees from the lender or seller before making a purchase decision.'],
    ],
  },
  copyright: {
    title: 'Copyright and image credits',
    description: 'How Global Tractor Guide credits original material, third-party photographs and manufacturer marks.',
    sections: [
      ['Site content and photographs', 'Global Tractor Guide reserves rights in its original material. Third-party images remain subject to their individual licences. The image credits identify the source and licence where applicable.'],
      ['Manufacturer materials', 'Manufacturer names, marks and publication titles identify the equipment and sources. Manuals are linked to their publishers. If you have a rights enquiry, include the page URL, the material in question and the basis for your request.'],
    ],
  },
  affiliate: {
    title: 'Affiliate disclosure',
    description: 'How Global Tractor Guide handles affiliate links and paid placements.',
    sections: [['Commercial relationships', 'Global Tractor Guide currently uses no affiliate links or paid placements. If this changes, we will identify those links or placements on the pages where they appear.']],
  },
  contact: {
    title: 'Contact us',
    description: 'Contact Global Tractor Guide about a specification correction, manual reference, calculator issue or general enquiry.',
    sections: [['Report a specification or manual issue', 'Include the page URL, full model name, market, and a public source if available. Describe where the figure or link appears so we can locate it. Avoid including serial plate photographs, confidential documents or payment details.']],
  },
};

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(policies).map((slug) => ({ slug })); }

type Props = { params: Promise<{ slug: string }> };
async function policy({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(policies, slug)) notFound();
  return { ...policies[slug], slug };
}

export async function generateMetadata(props: Props) {
  const { title, description, slug } = await policy(props);
  return { title, description, alternates: { canonical: '/policy/' + slug } };
}

export default async function Policy(props: Props) {
  const { title, description, sections, slug } = await policy(props);
  return <article className="reading">
    <h1>{title}</h1>
    <p>{description}</p>
    {sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
    {slug === 'contact' ? <>
      <h2>Email us</h2>
      <p><a href={'mailto:' + email}>{email}</a></p>
      <h2>Contact form</h2>
      <p>Prepare a message here, then open the draft in your email app to send it.</p>
      <ContactForm email={email} />
      <p>See our <Link href="/policy/privacy">privacy policy</Link> for how contact messages are handled.</p>
    </> : <p><Link href="/policy/contact">Contact Global Tractor Guide</Link>{slug === 'copyright' && <> · <Link href="/credits">View image credits</Link></>}</p>}
  </article>;
}
