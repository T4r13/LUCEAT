interface Partner {
  id: string;
  name: string;
  logo: string;
  /** Company-owned destination only; null until an official URL is verified. */
  officialUrl: string | null;
}

// Shared by the partners page and footer. Checked December 2026.
// Do not substitute business directories or similarly named companies.
export const partners: Partner[] = [
  {
    id: 'medigros',
    name: 'Medigros',
    logo: '/images/nos%20partenaires/p1.png',
    // Linked from the company's public profile; address and phone match.
    officialUrl: 'https://melloulimahmoud.wixsite.com/medigrospara',
  },
  {
    id: 'cotupha',
    name: 'Cotupha',
    logo: '/images/nos%20partenaires/p2.png',
    officialUrl: 'https://www.cotupha.com/',
  },
  {
    id: 'distrimed',
    name: 'Distrimed',
    logo: '/images/nos%20partenaires/p3.png',
    officialUrl: 'https://www.distrimed.tn/',
  },
  {
    id: 'medika',
    name: 'Medika',
    logo: '/images/nos%20partenaires/p4.png',
    officialUrl: 'https://www.medika.com.tn/',
  },
  {
    id: 'sopropha',
    name: 'Sopropha',
    logo: '/images/nos%20partenaires/p5.png',
    officialUrl: 'https://www.sopropha.com/',
  },
  {
    id: 'paraconnect',
    name: 'Paraconnect',
    logo: '/images/nos%20partenaires/p9.png',
    officialUrl: 'https://www.my-paraconnect.com/',
  },
  {
    id: 'paragros',
    name: 'Paragros',
    logo: '/images/nos%20partenaires/p6.png',
    officialUrl: null,
  },
  {
    id: 'best-para',
    name: 'Best Para',
    logo: '/images/nos%20partenaires/p7.png',
    // bestpara.tn is a different business in Beni Khalled, not this Sfax wholesaler.
    officialUrl: null,
  },
  {
    id: 'medicaments-okba',
    name: 'Médicaments Okba',
    logo: '/images/nos%20partenaires/p8.png',
    // The company's site currently serves HTTP only; HTTPS resets the connection.
    officialUrl: 'http://okba-medicaments.tn/fr/accueil',
  },
  {
    id: 'salma-parapharm',
    name: 'Salma Parapharm',
    logo: '/images/nos%20partenaires/p10.png',
    officialUrl: 'https://www.salmapara.tn/',
  },
  {
    id: 'cogepa',
    name: 'Cogepa',
    logo: '/images/nos%20partenaires/p11.png',
    officialUrl: 'https://cogepa.tn/',
  },
];
