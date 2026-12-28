/* Written content: about, experience, awards, skills, process, contact.
   Edit here — index.html renders from these objects. */
window.PROFILE = {
  about: [
    "I'm a graphic designer from Indonesia working independently for four to five years, almost all of it in social media design. Most of what I make lives at feed size: Instagram posts, 4:5 portrait posts, stories and carousels, where a layout has about one second to land.",
    "A large part of my practice is contributing social media templates to VistaCreate. Designing something another person will edit changes how you build it — the grid has to hold when the headline gets longer, the hierarchy has to survive a different photo, and the offer still has to read. That constraint taught me more about typography and composition than any single client post.",
    "Alongside freelance work I'm Visual Leader at ATAMA Creative Agency, where I set visual direction, develop creative concepts, plan content and keep quality consistent across a team's deliverables. My poster work has won first place in two national competitions and second place in a third."
  ],
  philosophy: "A design is finished when nothing is fighting anything else.",
  experience: [
    { role: "Freelance Graphic Designer", org: "Independent", place: "Indonesia", dates: "Ongoing",
      kind: "Freelance",
      body: "Social media graphics and digital content for clients across a range of industries, from brief to final deliverables. Instagram feed posts, portrait posts, stories and carousels, plus posters and promotional layouts, held to each client's existing colour palette and type system.",
      tags: ["Social media graphics", "Carousels", "Posters", "Brand-aligned visuals", "Creative layouts"] },
    { role: "Template Contributor", org: "VistaCreate", place: "Remote", dates: "Ongoing",
      kind: "Template contribution",
      body: "Reusable social media templates for square posts, 1080\u00d71350 portrait posts and 1080\u00d71920 stories. Built to be edited by someone else, which puts the weight on adaptable layouts, typographic systems and visual hierarchy that survives a content change.",
      tags: ["Adaptable layouts", "Typography systems", "Visual hierarchy", "Commercial design", "Visual versatility"] },
    { role: "Visual Leader", org: "ATAMA Creative Agency", place: "Indonesia", dates: "December 2025 \u2014 Present",
      kind: "Creative leadership",
      body: "Visual direction and creative concept development across the agency's deliverables. Content planning, client coordination, script development and production scheduling, with a final pass on visual consistency and creative quality.",
      tags: ["Visual direction", "Creative concept", "Content planning", "Client coordination", "Quality control"] }
  ],
  awards: [
    { place: "1st", title: "National Poster Design Competition", sub: "\u201cBangga Produk Lokal\u201d \u00b7 Desprokreatif 16",
      org: "Institut Teknologi Adhi Tama Surabaya (ITATS)", year: "January 2022", primary: true },
    { place: "1st", title: "Men's Poster Competition", sub: "LGTP3 V Nationwide Virtual Competition",
      org: "UIN Sunan Ampel Surabaya", year: "October 2021", primary: true },
    { place: "2nd", title: "Poster Design Competition", sub: "\u201cDigitalization of Cooperative System\u201d",
      org: "IT Club, IKOPIN University", year: "2024", primary: true },
    { place: "1st", title: "National Short Movie Competition", sub: "",
      org: "Universitas Muhammadiyah Purwokerto", year: "March 2024", primary: false },
    { place: "2nd", title: "Consumer Rights Protection Education Festival", sub: "",
      org: "Universitas Hayam Wuruk Perbanas Surabaya & BPKN RI", year: "August 2021", primary: false }
  ],
  skills: ["Social Media Design", "Visual Communication", "Typography & Layout", "Color Theory & Composition",
           "Digital Template Design", "Visual Identity & Brand Consistency", "Creative Direction",
           "Content Strategy", "Creative Project Coordination"],
  tools: [
    { name: "Figma", icon: "figma" }, { name: "Canva", icon: "canva" },
    { name: "Adobe Photoshop", icon: "ps" }, { name: "CorelDRAW", icon: "corel" },
    { name: "VistaCreate", icon: "vista" }, { name: "Adobe Illustrator", icon: "ai" }
  ],
  process: [
    { step: "Research", note: "Brief, audience, what the post has to do." },
    { step: "Concept", note: "Direction, references, the one idea." },
    { step: "Design", note: "Grid, type, colour, composition." },
    { step: "Refine", note: "Hierarchy, spacing, contrast at feed size." },
    { step: "Deliver", note: "Correct sizes, clean exports, ready to post." }
  ],
  contact: {
    email: "nicojuan216@gmail.com",
    availability: "Available for international remote and freelance work",
    links: [
      { label: "Video Editor portfolio", href: "../", note: "jecejuan.github.io" },
      { label: "Email", href: "mailto:nicojuan216@gmail.com", note: "nicojuan216@gmail.com" }
    ]
  }
};
