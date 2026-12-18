// everything on the page. all lowercase by design.

export const degree = "b.sc. computer science · ufpb";

export const role = {
  title: "software engineer @",
  company: "tela.com",
  url: "https://www.tela.com/",
  tagline: "making brazil's biggest companies compound.",
};

// both lists render as a file tree. a node has a label, optional logo, date, url and children.
// dates follow linkedin; moises and upenn come from the earlier version of this site.
export const experience = [
  {
    label: "tela.com", logo: "tela.jpg", when: "sep 2026 — now",
    children: [{ label: "software engineer, ai team" }],
  },
  {
    label: "aria/lotep", logo: "aria.jpg", when: "nov 2025 — now",
    children: [{ label: "researcher", children: [{ label: "built scalable apis processing 3m+ betting events monthly with the civil police of paraíba and lotep" }] }],
  },
  {
    label: "tail", logo: "tail.jpg", fx: "bright", whenClosed: "jul 2025 — now",
    children: [
      { label: "team lead", when: "aug 2026 — now", children: [{ label: "led 10 trainees in the 2026.2 rotation and built the tail website" }] },
      { label: "researcher", when: "mar — aug 2026", url: "https://github.com/TailUFPB/SENTE-AI", children: [{ label: "built a model that turns music into haptics" }] },
      { label: "trainee", when: "jul 2025 — mar 2026", children: [{ label: "led a team of 5 to build produce.it, a pytorch mixing assistant" }] },
    ],
  },
  {
    label: "moises", logo: "moises_c.png", when: "sep — dec 2025",
    children: [{ label: "volunteer swe", children: [{ label: "built a sub-5ms chord-recognition api" }] }],
  },
  {
    label: "aria/upenn", logo: "upenn.png", when: "jul — sep 2025",
    children: [{ label: "volunteer researcher", children: [{ label: "evaluated a medical-imaging model" }] }],
  },
];

export const awards = [
  {
    label: "victor lazarte × pedro franceschi × cognition × trilha", logo: "cognition.png", fx: "invert", when: "dec 2026",
    children: [{ label: "1st place", children: [{ label: "noid, an ai agent that investigates and isolates compromised iot devices" }] }],
  },
  {
    label: "converge challenge, powered by tako", logo: "tako.png", when: "nov 2026",
    children: [{ label: "3rd place", children: [{ label: "daiku, ai agents that take paperwork off site engineers' hands" }] }],
  },
];

export const writing = [
  {
    title: "what does an ai project leave behind for the next one",
    with: "rodrigo bobrow",
    date: "nov 2026",
    url: "/blog/what-does-an-ai-project-leave-behind-for-the-next-one/",
  },
];

export const projects = [
  { name: "poach", desc: "a little mac app that records ui you like and hands it to your coding agent.", url: "https://github.com/guilopeszw/poach" },
  { name: "susflow", desc: "etl pipeline and local data lake for brazil's public-health data.", url: "https://github.com/OncoAtlas/susflow" },
  { name: "produce.it", desc: "an audio assistant that balances mixes, built with a team of five.", url: "https://github.com/guilopeszw/Produce.it" },
  { name: "sente.ai", desc: "a model that turns music into haptics.", url: "https://github.com/TailUFPB/SENTE-AI" },
];

export const links = [
  { label: "email", url: "mailto:guilhermeulopes.work@gmail.com" },
  { label: "github", url: "https://github.com/guilopeszw" },
  { label: "linkedin", url: "https://www.linkedin.com/in/guilherme-u-lopes/" },
  { label: "x", url: "https://x.com/guilopeszw" },
  { label: "book a call", url: "https://cal.com/guilhermeulopes" },
];
