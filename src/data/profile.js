import portraitImg from '../assets/images/image.png';

/**
 * Centralized personal profile & contact configuration for Debasish Rout.
 * Update placeholder fields (cvUrl, githubUrl, portraitImage, availability) as needed.
 */
export const PROFILE = {
  name: 'Debasish Rout',
  brandMark: 'DEBASISH ROUT®',
  monogram: 'DR',
  title: 'AI & ML Developer | Full-Stack Developer | Published Researcher',
  eyebrow: 'AI & ML Developer · Full-Stack Developer · Published Researcher',
  location: 'Jagatsinghapur, Odisha, India',
  timezone: 'Asia/Kolkata',
  email: 'routd9250@gmail.com',
  phone: '+91 8260975397',
  linkedinUrl: 'https://linkedin.com/in/debasish-rout',
  // Editable placeholder until actual GitHub profile URL is provided
  githubUrl: '',
  githubPlaceholderLabel: 'GitHub (Add URL in src/data/profile.js)',
  // Set cvUrl (e.g. '/Debasish-Rout-CV.pdf') when PDF is placed in /public
  cvUrl: '',
  // Only displays availability badge when confirmed is true
  availability: {
    confirmed: false,
    label: 'Available for select opportunities',
  },
  hero: {
    headlineLines: [
      { text: 'Building intelligent', italicWord: 'intelligent' },
      { text: 'systems. Engineering', italicWord: null },
      { text: 'meaningful digital', italicWord: 'meaningful' },
      { text: 'experiences.', italicWord: null },
    ],
    intro:
      "I'm Debasish Rout, an AI & ML Developer and Full-Stack Developer focused on building intelligent applications, exploring machine learning systems, and turning technical ideas into practical digital products.",
    categories: [
      'Artificial Intelligence & Machine Learning',
      'Generative AI',
      'Full-Stack Engineering',
      'Research & Innovation',
    ],
    figureCaption: 'FIG. 00 — COMPUTATIONAL FORM, GLSL & PROCEDURAL GEOMETRY',
    fallbackCaption: 'FIG. 00 — COMPUTATIONAL TOPOLOGY STUDY',
  },
  about: {
    headline: 'Curiosity drives the systems I build.',
    paragraphs: [
      "I'm interested in how intelligent technologies can solve practical problems. My work spans machine learning, Generative AI, computer vision, and full-stack software development.",
      'I enjoy exploring technical concepts, building end-to-end applications, and understanding how intelligent systems can be made useful in real-world environments.',
      'Alongside development, my research experience in Reinforcement Learning has strengthened my interest in adaptive and autonomous systems.',
    ],
    selectedCapabilities: [
      'Applied Machine Learning & Deep Learning',
      'Generative AI & Retrieval-Augmented Generation',
      'Full-Stack Backend & API Architecture',
      'Reinforcement Learning Research',
    ],
    portraitImage: portraitImg,
    portraitCaption: 'DEBASISH ROUT — ODISHA, INDIA',
  },
  contact: {
    headlinePrefix: 'Have an',
    headlineItalic: 'interesting',
    headlineSuffix: 'problem to solve?',
    description:
      "I'm interested in meaningful opportunities involving AI, machine learning, software development, and intelligent applications.",
  },
  copyrightYear: 2026,
};
