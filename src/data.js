// everything on the page. all lowercase by design.

export const role = {
  title: "software engineer @",
  company: "tela.com",
  url: "https://www.tela.com/",
  tagline: "making brazil's biggest companies compound.",
};

// shown as a file tree: one folder per place, the work inside it
export const experience = [
  { org: "tela.com", when: "2026 — now", items: ["software engineer"] },
  { org: "aria/lotep", when: "2025 — now", items: ["researching betting fraud with the civil police of paraíba"] },
  { org: "moises", when: "2025", items: ["built a chord-recognition api"] },
  { org: "aria/upenn", when: "2025", items: ["evaluated a medical-imaging model"] },
  {
    org: "tail", when: "2024 — now",
    items: [
      "trainee",
      { text: "researcher on sente.ai", url: "https://github.com/TailUFPB/SENTE-AI" },
      "led tail's trainees",
    ],
  },
  { org: "ufpb", when: "2024 — 2027", items: ["computer science"] },
];

export const awards = [
  { text: "1st place · cognition hackathon", url: "https://www.hackiabrasil.com/" },
  { text: "3rd place · converge hackathon by tako", url: "https://luma.com/gfou18h1" },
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
