// everything on the page. all lowercase by design.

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
    children: [{ label: "researcher", children: [{ label: "lottery data ingestion, preprocessing and monitoring for the government of paraíba" }] }],
  },
  {
    label: "tail", logo: "tail.jpg", when: "jul 2025 — now",
    children: [
      { label: "team lead", when: "aug 2026 — now", children: [{ label: "led 10 trainees in the 2026.2 rotation and built the tail website" }] },
      { label: "music and accessibility researcher", when: "mar — aug 2026", url: "https://github.com/TailUFPB/SENTE-AI", children: [{ label: "sente.ai, a model that turns songs into haptic vibrations" }] },
      { label: "trainee", when: "jul 2025 — mar 2026", children: [{ label: "led a team of 5 to build produce.it, a pytorch mixing assistant" }] },
    ],
  },
  {
    label: "moises", logo: "moises.png", invert: true, when: "sep — dec 2025",
    children: [{ label: "volunteer swe", children: [{ label: "built a sub-5ms chord-recognition api" }] }],
  },
  {
    label: "aria/upenn", logo: "upenn.png", when: "jul — sep 2025",
    children: [{ label: "volunteer researcher", children: [{ label: "evaluated a medical-imaging model" }] }],
  },
  {
    label: "ufpb", logo: "ufpb.png", when: "jul 2024 — jul 2028",
    children: [{ label: "b.sc. computer science" }],
  },
];

export const awards = [
  {
    label: "victor lazarte × pedro franceschi × cognition × trilha", logo: "hackia.png", when: "dec 2026",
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
  { name: "susflow", desc: "high-performance etl pipeline and local data lake for datasus public-health data.", url: "https://github.com/OncoAtlas/susflow" },
  { name: "produce.it", desc: "crnn/pytorch audio analysis assistant for audio engineers.", url: "https://github.com/guilopeszw/Produce.it" },
  { name: "sente.ai", desc: "a model that converts music into haptic mappings.", url: "https://github.com/TailUFPB/SENTE-AI" },
];

export const links = [
  { label: "email", url: "mailto:guilhermeulopes.work@gmail.com" },
  { label: "github", url: "https://github.com/guilopeszw" },
  { label: "linkedin", url: "https://www.linkedin.com/in/guilherme-u-lopes/" },
  { label: "x", url: "https://x.com/guilopeszw" },
  { label: "book a call", url: "https://cal.com/guilhermeulopes" },
];
