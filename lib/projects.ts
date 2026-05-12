export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: number;
  location: string;
  category: string;
  cover: string;
  images: string[];
  description: string;
  details: string;
};

export const projects: Project[] = [
  {
    slug: 'plan-b',
    title: 'The Plan B Project',
    subtitle: 'Urban Waste, Redrafted for the Season',
    year: 2022,
    location: 'Aarhus',
    category: 'Installation',
    cover:
      'https://images.unsplash.com/photo-1604147495798-57beb5d6af73?q=80&w=2400&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1604147495798-57beb5d6af73?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1561070791-2526d30994b8?q=80&w=2000&auto=format&fit=crop',
    ],
    description:
      'I forbindelse med julen blev vi inviteret til at udvikle en facadeudsmykning for vinbaren Plan B beliggende i Aarhus.',
    details:
      'Med temaet "From Election to Christmas" transformerede og upcyclede vi brugte valgplakater — et ellers midlertidigt element i byrummet — til grafiske kompositioner med referencer til jul. Ordene blev sammensat i forskellige størrelser og visuelle udtryk og suppleret af en lysinstallation.',
  },
  {
    slug: 'via-northside',
    title: 'VIA Design & Business × Northside',
    subtitle: 'Visuel identitet og scenografi',
    year: 2023,
    location: 'Aarhus',
    category: 'Identitet',
    cover:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2400&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=2000&auto=format&fit=crop',
    ],
    description:
      'Et samarbejde mellem VIA Design & Business og Northside Festival om scenografi og visuelt udtryk.',
    details:
      'Projektet udforskede festivalen som rumligt narrativ — fra det grafiske til det skulpturelle. Vi arbejdede med upcyclede materialer og typografi i stor skala.',
  },
  {
    slug: 'kulturmoedet-mors',
    title: 'Project for Kulturmødet Mors',
    subtitle: 'Rumlig installation og kuration',
    year: 2024,
    location: 'Mors',
    category: 'Kuration',
    cover:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2400&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490349368154-73de9c9bc37c?q=80&w=2000&auto=format&fit=crop',
    ],
    description:
      'Til Kulturmødet på Mors udviklede vi en rumlig installation der inviterede til dialog mellem kunst og publikum.',
    details:
      'Installationen kombinerede tekstile elementer, lyd og lys i en sansebaseret oplevelse. Materialerne var lokalt indkøbt og genanvendelige.',
  },
  {
    slug: 'brightline',
    title: 'The Brightline Project',
    subtitle: 'Lysinstallation i byrum',
    year: 2024,
    location: 'København',
    category: 'Installation',
    cover:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2400&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502136969935-8d8eef54d77b?q=80&w=2000&auto=format&fit=crop',
    ],
    description:
      'En permanent lysinstallation der ændrer byrummets karakter efter mørkets frembrud.',
    details:
      'Brightline arbejder med lavenergi-LED og bevægelsessensorer for at skabe et levende, responsivt udtryk uden at belaste den lokale fauna.',
  },
  {
    slug: 'still-life',
    title: 'Still Life No. 04',
    subtitle: 'Editorial photography',
    year: 2025,
    location: 'Studio',
    category: 'Editorial',
    cover:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2400&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1487070183336-b863922373d4?q=80&w=2000&auto=format&fit=crop',
    ],
    description:
      'En serie stilleben hvor det organiske og det skulpturelle mødes — porcelæn, blomst, skygge.',
    details:
      'Inspireret af nordisk lys og japansk ikebana. Alle billeder taget i dagslys uden retouchering af farver.',
  },
  {
    slug: 'vessel-series',
    title: 'Vessel Series',
    subtitle: 'Keramik og objekt',
    year: 2025,
    location: 'Aarhus',
    category: 'Objekt',
    cover:
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=2400&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=2000&auto=format&fit=crop',
    ],
    description:
      'En kollektion håndlavede kar i samarbejde med en lokal keramiker.',
    details:
      'Hver beholder er drejet på drejeskive og brændt to gange. Glasur er fremstillet af lokal jordpigment.',
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
