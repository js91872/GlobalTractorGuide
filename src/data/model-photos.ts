type ModelPhoto = {
  alt: string;
  width: number;
  height: number;
  source: string;
  credit: string;
  license: string;
  licenseUrl: string;
};

export const modelPhotos: Partial<Record<string, ModelPhoto>> = {
  'kubota-l2502': {
    alt: 'Kubota L2502 tractor with an LA526 loader at Sonoma Raceway',
    width: 1000,
    height: 794,
    source: 'https://commons.wikimedia.org/wiki/File:Kubota_L2502_Sonoma_2026.jpg',
    credit: 'TaurusEmerald',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'john-deere-1025r': {
    alt: 'John Deere 1025R tractor driving in Petrolia, Ontario',
    width: 1200,
    height: 800,
    source: 'https://commons.wikimedia.org/wiki/File:Man_driving_John_Deere_1025R_on_street,_Petrolia,_Ontario,_2026-05-17.jpg',
    credit: 'Chris Woodrich',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  'massey-ferguson-135': {
    alt: 'Massey Ferguson 135 tractor',
    width: 1200,
    height: 882,
    source: 'https://commons.wikimedia.org/wiki/File:Massey_Ferguson_MF_135_tractor.jpg',
    credit: 'joost j. bakker',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  'solis-26-hst': {
    alt: 'Solis 26 HST tractor on display at Sommet de l’Élevage',
    width: 1200,
    height: 898,
    source: 'https://commons.wikimedia.org/wiki/File:Sommet_de_l%27%C3%89levage_2019_-_Tracteur_Solis_26_HST.jpg',
    credit: 'Sebleouf',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
};
