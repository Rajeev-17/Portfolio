/* ============================================================
   EVERYTHING YOU NEED TO CHANGE IS IN THIS FILE.
   Lines marked TODO still hold default values.

   Photo:    "photo" is used in About, "heroPhoto" in the particle hero.
             Best: head and shoulders with the background removed.
   Colours:  the three accents are at the top of css/style.css.
   Link previews (Google, LinkedIn): edit <title> and the
             description in index.html as well.
   ============================================================ */
window.PORTFOLIO = {
  name: "Rajeev Singh",
  role: "AI engineer",
  location: "India",
  photo: "assets/portrait.png",
  heroPhoto: "assets/x-hero.png",     // x.jpg with the background removed, for the particles
  heroStill: "assets/x-hero.png",      // shown when a browser cannot run the particles
  email: "rajeevsingh6994@gmail.com",
  resume: "assets/Rajeev_Singh_Resume.pdf",   // "" hides the link

  hero: {
    // Reads as: "Rajeev Singh builds software that ships."
    line: "builds software that",
    // Exactly three words, in colour order: coral, blue, yellow.
    // p = the bar length, from 0 to 1 (decoration only).
    words: [
      { word: "ships",  p: 0.46, note: "Web and frontend" },
      { word: "speaks", p: 0.33, note: "AI and language models" },
      { word: "acts",   p: 0.21, note: "Agents and backend" }
    ],
    intro: "Full-stack developer and B.Tech student building products with the MERN stack and AI."
  },

  // field:  "see" = coral, "speak" = blue, "act" = yellow
  // visual: "codemon" | "monsters" | "gateway" | "components" | "generator" | "terminal"
  //         also: "tracking" | "retrieval" | "agents" | "attention"
  // image:  "assets/my-project.jpg" shows your screenshot instead of the drawing
  // Leave year or any link as "" to hide it.
  projects: [
    {
      title: "Codemon", field: "speak", visual: "codemon", image: "", year: "",
      summary: "One API and interface for free local LLMs and free Modal models, so every model plugs into the same workflow.",
      result: "Any LLM", resultLabel: "local or free hosted",
      stack: ["LLM integration", "API layer"],
      live: "", code: "https://github.com/Rajeev-17"          // TODO: link to the exact repo
    },
    {
      title: "Versatile", field: "see", visual: "generator", image: "", year: "",
      summary: "An AI website generator that turns a simple prompt into a complete site. A free alternative to Lovable.",
      result: "One prompt", resultLabel: "to a complete website",
      stack: ["Generative AI", "Website generation"],
      live: "", code: "https://github.com/Rajeev-17"          // TODO
    },
    {
      title: "Term", field: "act", visual: "terminal", image: "", year: "",
      summary: "A Linux-style terminal for Windows with an AI agent built in. Ask in plain language and the agent runs the task.",
      result: "Just ask", resultLabel: "and the agent runs it",
      stack: ["AI agent", "Linux-style terminal", "Windows"],
      live: "", code: "https://github.com/Rajeev-17"          // TODO
    },
    {
      title: "Tosa", field: "see", visual: "components", image: "", year: "",
      summary: "A full-stack component library with reusable parts that help developers assemble complete apps faster.",
      result: "4 kinds", resultLabel: "frontend, backend, AI and security",
      stack: ["Component library", "Full stack"],
      live: "", code: "https://github.com/Rajeev-17"          // TODO
    }
  ],

  // Grouped by colour: see = coral, speak = blue, act = yellow
  skills: {
    see:   ["React.js", "JavaScript", "Vite", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3", "Responsive UI"],
    speak: ["LLM integration", "Hugging Face API", "AI APIs", "Generative AI", "Computer vision"],
    act:   ["Node.js", "Express.js", "MongoDB", "REST API design", "MongoDB Atlas", "Cloudinary", "Git", "GitHub", "Postman", "Java", "C++"]
  },
  // Lines on the skills map join skills that share one of these sets.
  skillSets: {
    "the MERN stack": ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript"],
    "frontend work":  ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3", "Responsive UI"],
    "API work":       ["REST API design", "Express.js", "Node.js", "Postman", "AI APIs"],
    "storage":        ["MongoDB Atlas", "MongoDB", "Cloudinary"],
    "AI work":        ["LLM integration", "Hugging Face API", "AI APIs", "Generative AI", "Computer vision"],
    "version control": ["Git", "GitHub"]
  },

  experience: [
    { when: "2023 to 2027", role: "Vice President, Technovate Coding Club", place: "Sunder Deep Engineering College",
      what: "Student leadership role in the college coding club." },
    { when: "Hackathon", role: "3rd place, Hack With Uttar Pradesh", place: "Chandigarh University, Lucknow",
      what: "National-level hackathon." },
    { when: "2023 to 2027", role: "Bachelor of Technology", place: "Sunder Deep Engineering College",
      what: "Web development, software engineering, database management, data structures and algorithms." }
  ],

  about: {
    heading: "The model is the easy part.",
    text: [
      "I build the product around it: React interfaces, Node.js services, clean REST APIs, and the AI that ties them together.",
      "Right now I'm working on Codemon, Tosa, Versatile and Term, tools that make AI and full-stack development easier for other developers to pick up."
    ],
    facts: [
      ["Based in", "India"],
      ["Focus", "MERN stack and AI"],
      ["Open to", "Full-time roles and select contracts"]     // TODO: default, check this is right
    ]
  },

  contact: {
    heading: "Have an idea that needs building?",
    text: "Tell me what it should do and where it gets stuck."
  },

  socials: [
    { label: "GitHub",   url: "https://github.com/Rajeev-17" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/rajeev17" },
    { label: "Hugging Face", url: "https://huggingface.co/rajeev17" },  
    { label: "X", url: "https://x.com/_rajeev_17" }                     
  ]
};
