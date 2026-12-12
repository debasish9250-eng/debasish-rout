import caloriBuddyImg from '../assets/images/project-caloribuddy.jpg';
import networkRlImg from '../assets/images/project-network.jpg';
import attendanceCvImg from '../assets/images/project-attendance.jpg';

/**
 * Authentic project catalog for Debasish Rout.
 * Replace image imports with real application screenshots and populate URLs/DOIs as available.
 */
export const PROJECTS = [
  {
    id: 'caloribuddy',
    index: '01',
    name: 'CaloriBuddy — AI-Powered Nutrition Assistant',
    category: 'Generative AI / RAG / Full-Stack Development',
    year: '2025',
    description:
      'CaloriBuddy is an AI-powered nutrition assistant designed to support calorie tracking and personalized diet planning through intelligent conversational interaction.',
    contributions: [
      'Engineered an end-to-end AI-powered nutrition assistant.',
      'Developed the backend using Node.js and Express.js.',
      'Used MongoDB for data management.',
      'Integrated Retrieval-Augmented Generation using Gemini API.',
      'Implemented context-aware chatbot responses.',
      'Added image-based food analysis.',
      'Integrated voice-enabled interaction using Speech-to-Text and Text-to-Speech.',
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Gemini API',
      'RAG',
      'Generative AI',
      'STT/TTS',
    ],
    image: caloriBuddyImg,
    imageAlt:
      'Minimalist overhead photograph of a fresh fruit and oat nutrition bowl on a pale stone surface',
    visualTag: 'EDITORIAL REFERENCE — REPLACE WITH APP SCREENSHOT',
    aspectClass: 'aspect-[16/10]',
    layout: 'feature-left',
    shaderEffect: true,
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'autonomous-network-rl',
    index: '02',
    name: 'AI-Driven Autonomous Network Configuration',
    fullTitle:
      'AI-Driven Autonomous Network Configuration: A Reinforcement Learning Framework for Self-Configuration and Fault Recovery.',
    category: 'Reinforcement Learning / AI Research',
    year: '2025',
    description:
      'An adaptive Reinforcement Learning framework focused on autonomous network configuration, automated fault detection, self-healing recovery, and dynamic network efficiency optimization.',
    contributions: [
      'Built an adaptive reinforcement learning framework.',
      'Worked on automated fault detection.',
      'Explored self-healing recovery.',
      'Focused on dynamic network efficiency optimization.',
    ],
    publication: 'Springer Conference Proceedings, 2025',
    presentation: 'IEEE-affiliated conference at IIT (ISM) Dhanbad',
    technologies: [
      'Reinforcement Learning',
      'Machine Learning',
      'AI',
      'Autonomous Network Configuration',
    ],
    image: networkRlImg,
    imageAlt:
      'Minimalist architectural grid structure illustrating modular network architecture and topology',
    visualTag: 'TOPOLOGY REFERENCE — SPRINGER CONFERENCE 2025',
    aspectClass: 'aspect-[4/3]',
    layout: 'split-left',
    shaderEffect: true,
    // Editable publication placeholders
    paperUrl: '',
    doi: '',
  },
  {
    id: 'smart-attendance-system',
    index: '03',
    name: 'Smart Attendance System',
    category: 'Deep Learning / Computer Vision',
    year: '2025',
    description:
      'A facial recognition-based attendance system designed to reduce proxy attendance through real-time identity verification.',
    contributions: [
      'Designed a facial recognition attendance system.',
      'Applied OpenCV-based image processing.',
      'Used TensorFlow and deep learning.',
      'Implemented real-time identity verification.',
    ],
    technologies: [
      'Python',
      'OpenCV',
      'TensorFlow',
      'Deep Learning',
      'Computer Vision',
    ],
    image: attendanceCvImg,
    imageAlt:
      'Minimalist overhead shot of an optical camera lens on an off-white background representing computer vision sensing',
    visualTag: 'VISION REFERENCE — REPLACE WITH SYSTEM SCREENSHOT',
    aspectClass: 'aspect-[3/4]',
    layout: 'split-right-staggered',
    shaderEffect: false,
    liveUrl: '',
    repoUrl: '',
  },
];
