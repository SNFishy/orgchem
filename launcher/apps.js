// The revision apps the launcher opens. The desktop launcher reads the same list (launcher-desktop/main.cjs keeps its own
// copy of the install details, so a page can only ask it to open one of these by id).
export const APPS = [
  {
    id: "orgchem", name: "OrgChem", subject: "Organic chemistry", accent: "#34d399",
    url: "https://snfishy.github.io/orgchem/",
    blurb: "Chapters, mechanisms, flashcards, question banks, exam papers and 3D models.",
    links: [["Daily 10", "#/08 Study Tools/Daily 10"], ["Chapters", "#/Chapters"], ["Search", "#/08 Study Tools/Search"]],
    icon: '<polygon points="32,10 51,21 51,43 32,54 13,43 13,21" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/><circle cx="32" cy="32" r="9" fill="none" stroke="currentColor" stroke-width="3.5"/>',
  },
  {
    id: "physics", name: "Physics", subject: "UCL year 2 physics", accent: "#60a5fa",
    url: "https://snfishy.github.io/orgchem/physics/",
    blurb: "Notes, trainers, past papers and 3D models for every module.",
    links: [["Daily 10", "#/03 Trainers/Daily 10"], ["Modules", "#/Modules"], ["Sync", "#!settings"]],
    icon: '<g fill="none" stroke="currentColor" stroke-width="3.2"><ellipse cx="32" cy="32" rx="24" ry="9"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(-60 32 32)"/></g><circle cx="32" cy="32" r="4.5" fill="currentColor"/>',
  },
  {
    id: "astrophys", name: "AstroPhys", subject: "Astrophysics", accent: "#a78bfa",
    url: "https://snfishy.github.io/astrophys/",
    blurb: "Chapters, derivations, flashcards, question banks, exam papers and 3D models.",
    links: [["Daily 10", "#/08 Study Tools/Daily 10"], ["Chapters", "#/Chapters"], ["Search", "#/08 Study Tools/Search"]],
    icon: '<circle cx="32" cy="32" r="11" fill="none" stroke="currentColor" stroke-width="4"/><ellipse cx="32" cy="32" rx="22" ry="7" fill="none" stroke="currentColor" stroke-width="3.5" transform="rotate(-20 32 32)"/>',
  },
  {
    id: "maths", name: "Maths", subject: "A-level to year 3 maths", accent: "#f472b6",
    url: "https://snfishy.github.io/maths/",
    blurb: "Notes, auto-marked questions, practice papers and trainers.",
    links: [["Daily 10", "#/08 Study Tools/Daily 10"], ["Chapters", "#/Chapters"], ["Search", "#/08 Study Tools/Search"]],
    icon: '<path d="M44 17H21l12.5 15L21 47h23" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  {
    id: "engrev", name: "EngRev", subject: "Engineering and CAD", accent: "#fb923c",
    url: "https://snfishy.github.io/engineering-revision/",
    blurb: "Mechanical, civil, electrical, robotics and CAD, with trainers and exam papers.",
    links: [["Daily 10", "#/08 Study Tools/Daily 10"], ["Chapters", "#/Chapters"], ["Search", "#/08 Study Tools/Search"]],
    icon: '<circle cx="32" cy="32" r="8" fill="none" stroke="currentColor" stroke-width="4"/><g stroke="currentColor" stroke-width="4.5" stroke-linecap="round"><path d="M32 10v7M32 47v7M10 32h7M47 32h7M16.4 16.4l5 5M42.6 42.6l5 5M16.4 47.6l5-5M42.6 21.4l5-5"/></g>',
  },
  {
    id: "materials", name: "Materials", subject: "A-level to year 3 materials", accent: "#facc15",
    url: "https://snfishy.github.io/materials/",
    download: "https://github.com/SNFishy/materials/releases/tag/materials-desktop",
    blurb: "Notes, trainers and papers, with phase diagram, tensile test and unit cell labs.",
    links: [["Daily 10", "#/08 Study Tools/Daily 10"], ["Chapters", "#/Chapters"], ["Search", "#/08 Study Tools/Search"]],
    icon: '<path d="M32 14 47 22.5v17L32 48 17 39.5v-17z M32 31v17 M32 31 47 22.5 M32 31 17 22.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  {
    id: "compsci", name: "CompSci", subject: "A-level to year 3 computer science", accent: "#2dd4bf",
    url: "https://snfishy.github.io/compsci/",
    download: "https://github.com/SNFishy/compsci/releases/tag/compsci-desktop",
    blurb: "Notes, auto-marked questions and papers, with sorting, logic gate and CPU labs.",
    links: [["Daily 10", "#/08 Study Tools/Daily 10"], ["Chapters", "#/Chapters"], ["Search", "#/08 Study Tools/Search"]],
    icon: '<path d="M17 20l12 12-12 12M35 45h13" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  },
];
