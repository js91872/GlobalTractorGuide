type Maker = { name: string; featured?: boolean; logo?: string; url: string };
export const manufacturers: Maker[] = [
  { name: 'John Deere', featured: true, url: 'https://www.deere.com/' },
  { name: 'New Holland', featured: true, logo: 'new-holland.webp', url: 'https://agriculture.newholland.com/' },
  { name: 'Case IH', featured: true, logo: 'case-ih.webp', url: 'https://www.caseih.com/' },
  { name: 'Fendt', featured: true, logo: 'fendt.svg', url: 'https://www.fendt.com/' },
  { name: 'Kubota', featured: true, logo: 'kubota.svg', url: 'https://www.kubotausa.com/' },
  { name: 'Massey Ferguson', featured: true, logo: 'massey-ferguson.webp', url: 'https://www.masseyferguson.com/' },
  { name: 'KIOTI', featured: true, url: 'https://www.kioti.com/' },
  { name: 'Solis', featured: true, logo: 'solis.webp', url: 'https://solisworld.com/' },
  { name: 'Mahindra', featured: true, logo: 'mahindra-tractors.webp', url: 'https://mahindrausa.com/' },
  { name: 'TYM', url: 'https://www.tym.world/' },
];
