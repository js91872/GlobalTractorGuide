import type { Metadata } from 'next';
import { modelPhotos } from '../../src/data/model-photos';

export const metadata: Metadata = { title: 'Photo and logo credits', description: 'Sources, licenses and credits for photographs and manufacturer marks.', alternates: { canonical: '/credits' } };

const photos = [
  ['Engine oil filter', 'Dvortygirl', 'https://commons.wikimedia.org/wiki/File:Engine_oil_filter.JPG', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'],
  ['Instruction manual', 'Ocarina188', 'https://commons.wikimedia.org/wiki/File:Instruction_manual.jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
  ['John Deere 6155R', 'Bene Riobó', 'https://commons.wikimedia.org/wiki/File:John_Deere_6155R_Lummelunda.jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
  ['John Deere tractor ploughing', 'Scottish Government', 'https://commons.wikimedia.org/wiki/File:John_Deere_tractor_ploughing_(4251027220).jpg', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
  ['Trator Massey Ferguson', 'Eduardo Gerhardt Martins', 'https://commons.wikimedia.org/wiki/File:Trator_Massey_Ferguson.jpg', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'],
];
for (const photo of Object.values(modelPhotos)) {
  if (photo) photos.push([photo.alt, photo.credit, photo.source, photo.license, photo.licenseUrl]);
}

const logos = [
  ['Solis', 'https://solisworld.com/wp-content/uploads/2024/08/solis-blue-logo.png'],
  ['New Holland Agriculture', 'https://commons.wikimedia.org/wiki/File:New_Holland_Logo_2023.png'],
  ['Case IH', 'https://commons.wikimedia.org/wiki/File:Logo_Case_IH.png'],
  ['Kubota', 'https://commons.wikimedia.org/wiki/File:Kubota-Logo.svg'],
  ['Mahindra Tractors', 'https://commons.wikimedia.org/wiki/File:Mahindra_Tractors_logo.png'],
  ['Fendt', 'https://commons.wikimedia.org/wiki/File:Fendt-Logo.svg'],
  ['Massey Ferguson', 'https://commons.wikimedia.org/wiki/File:MF_Logo_2022.png'],
];
export default function Credits() {
  return <article className="reading"><h1>Photo and logo credits</h1><h2>Photography</h2><p>Photographs are resized, converted to WebP and displayed with responsive crops. Share-alike terms apply to adaptations of the corresponding photographs.</p><ul>{photos.map(([title, author, source, license, licenseUrl]) => <li key={source}>{title} by {author} · <a href={source}>Original</a> · <a href={licenseUrl}>{license}</a></li>)}</ul><h2>Manufacturer marks</h2><p>Marks identify manufacturers. Global Tractor Guide is independent of those manufacturers.</p><ul>{logos.map(([maker, url]) => <li key={maker}><a href={url}>{maker}</a></li>)}</ul></article>;
}
