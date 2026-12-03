import { notFound } from 'next/navigation';

const policies: Record<string, { title: string; body: string }> = {
  privacy: { title: 'Privacy', body: 'The calculators process entries in your browser. This preview has no account, newsletter, analytics or advertising integration. The hosting service may retain standard request logs. This policy will be reviewed before the public launch.' },
  terms: { title: 'Terms of use', body: 'You may use this site as an independent reference. Confirm specifications with the manufacturer for the applicable model, market, serial number and equipment. By using the tools, you are responsible for the values entered and decisions made from their results.' },
  disclaimer: { title: 'Disclaimer', body: 'The site provides general technical information and estimates. Consult the applicable operator and implement manuals for operating or maintenance procedures. Financial estimates assume the inputs and terms shown and can differ from lender quotes.' },
  copyright: { title: 'Copyright', body: 'Original Global Tractor Guide material is reserved. Manufacturer names and product marks belong to their respective owners and identify the equipment discussed. Manual links direct readers to third-party publications under their own terms.' },
  affiliate: { title: 'Affiliate disclosure', body: 'This preview does not contain affiliate links or paid product placements. If the site introduces a commercial link, we will disclose it where it appears.' },
  contact: { title: 'Contact', body: 'For preview corrections, please open an issue in the project repository. Include the page, tractor market and any public manufacturer reference. Leave out serial plate photos, personal details and confidential documents.' },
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
  const { title, body, slug } = await policy(props);
  return { title, description: body, alternates: { canonical: '/policy/' + slug } };
}
export default async function Policy(props: Props) {
  const { title, body, slug } = await policy(props);
  return <article className="reading"><h1>{title}</h1><p>{body}</p>{slug === 'contact' && <a href="https://github.com/js91872/GlobalTractorGuide/issues">Project issues</a>}</article>;
}
