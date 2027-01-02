export type BoardMember = {
  name: string;
  role: string;
  group: "Executive Board" | "Advisory Board";
  image?: string;
  imagePosition?: string;
  href?: string;
};

export const boardMembers: BoardMember[] = [
  {
    name: "Matt Kuo",
    role: "Founder & President",
    group: "Executive Board",
    image: "/images/board-2026/matt_kuo_021.jpg",
    href: "https://www.linkedin.com/in/mattmkuo/",
  },
  {
    name: "Catherine Samaan",
    role: "SVP, Operations",
    group: "Executive Board",
    image: "/images/board-2026/catherine_samaan.jpg",
    href: "https://www.linkedin.com/in/catherine-samaan-07264b221/",
  },
  {
    name: "Sofia Alvazzi",
    role: "VP, Client Relations",
    group: "Executive Board",
    image: "/images/board-2026/sofia_alvazzi.jpg",
    href: "https://www.linkedin.com/in/sofia-alvazzi/",
  },
  {
    name: "Cayden/Minchan Kim",
    role: "VP, Client Relations",
    group: "Executive Board",
    image: "/images/board-2026/cayden_minchen.jpg",
    href: "https://www.linkedin.com/in/minchancaydenkim/",
  },
  {
    name: "Christine Won",
    role: "VP, Marketing",
    group: "Executive Board",
    image: "/images/board-2026/christine_won.jpg",
    href: "https://www.linkedin.com/in/christine-w-386345263/",
  },
  {
    name: "Michael Williamson",
    role: "VP, Finance",
    group: "Executive Board",
    image: "/images/board-2026/michael_williamson.jpg",
    href: "https://www.linkedin.com/in/michael-williamson-473267321/",
  },
  {
    name: "Hayden Jones",
    role: "VP, Investment Strategy",
    group: "Executive Board",
    image: "/images/board-2026/hayden_jones_v2.jpg",
  },
  {
    name: "Elchin Alishov",
    role: "VP, Investment Strategy",
    group: "Executive Board",
    image: "/images/board-2026/elchin_alishov_v2.jpg",
  },
  {
    name: "Cooper Kolehmainen",
    role: "Senior Advisor",
    group: "Executive Board",
    image: "/images/board-2026/cooper_kolehmainen.jpg",
    href: "https://www.linkedin.com/in/cooper-kolehmainen/",
  },
  {
    name: "Alex Robbins",
    role: "Senior Advisor",
    group: "Executive Board",
    image: "/images/board-2026/alex_robbins.jpg",
    href: "https://www.linkedin.com/in/alexander-h-robbins/",
  },
  {
    name: "Ross Leav",
    role: "Senior Vice President, Presidio Ventures",
    group: "Advisory Board",
    image: "/images/ross_leav.jpg",
    imagePosition: "50% 50%",
  },
  {
    name: "Jennifer Davis",
    role: "Executive Director, BOOST (Suffolk Technologies)",
    group: "Advisory Board",
    image: "/images/jennifer_davis.jpg",
    imagePosition: "50% 50%",
  },
  {
    name: "Andy Feinberg",
    role: "Co-Founder & Managing Partner, Argon Ventures",
    group: "Advisory Board",
    image: "/images/andy_feinberg.jpg",
    imagePosition: "50% 50%",
  },
  {
    name: "Jenna Abelli",
    role: "Principal, Anzu Partners",
    group: "Advisory Board",
    image: "/images/jenna_abelli.jpg",
    imagePosition: "50% 50%",
  },
  {
    name: "Shun Hagiwara",
    role: "Senior Associate, M12",
    group: "Advisory Board",
    image: "/images/shun_hagiwara.webp",
    imagePosition: "50% 50%",
  },
  {
    name: "Max Neve",
    role: "Partner, Head of Growth & Strategy, 1441 Collective",
    group: "Advisory Board",
    image: "/images/max_neve.jpg",
    imagePosition: "50% 50%",
  },
  {
    name: "Troy Simpson",
    role: "Principal, Boston Seed Capital",
    group: "Advisory Board",
    image: "/images/troy_simpson.jpg",
    imagePosition: "50% 50%",
  },
  {
    name: "Danny Goodman",
    role: "Investor, Superior Studios",
    group: "Advisory Board",
    image: "/images/danny_goodman.jpg",
    imagePosition: "50% 50%",
  },
  {
    name: "Jerry Huang",
    role: "Associate, Bain & Company",
    group: "Advisory Board",
    image: "/images/jerry_huang.jpg",
    imagePosition: "50% 50%",
  },
];

export const boardGroups: BoardMember["group"][] = [
  "Executive Board",
  "Advisory Board",
];
