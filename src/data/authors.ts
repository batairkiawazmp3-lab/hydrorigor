export interface AuthorProfile {
  name: string;
  role: string;
  credential: string;
  bio: string;
  profilePath: string;
  /** Public profiles that confirm who the author is (LinkedIn, organisation site). Add only real URLs the owner provides. */
  sameAs?: readonly string[];
  /** Owner-supplied portrait in public/images/authors/: square, `src` 600 px, `thumb` 192 px. */
  photo?: { src: string; thumb: string; alt: string };
}

const najeebDegree = 'MSc in Environmental Sciences';

export const authors: readonly AuthorProfile[] = [
  {
    name: 'Najeeb',
    role: 'Founder and editor',
    credential: najeebDegree,
    bio: `Najeeb holds an ${najeebDegree} and works as a conservation scientist with hands-on field survey experience. He founded HydroRigor to make home hydroponics advice traceable to university and extension research, and he checks every guide that carries his name against the sources listed at the end of it.`,
    profilePath: '/about/najeeb/',
    // Supplied by Najeeb on 2026-12-06 in conversation.
    photo: {
      src: '/images/authors/najeeb.jpg',
      thumb: '/images/authors/najeeb-192.jpg',
      alt: 'Najeeb, smiling, beside a window and a leafy green plant',
    },
  },
];

export function findAuthor(name: string): AuthorProfile | undefined {
  return authors.find((author) => author.name === name);
}
