import profile from './profile.jpg'
import profiletwo from './profiletwo.jpg'
import hand_icon from './hand-icon.png';
import verify_badge from './verifybadge.png'
import header_bg_color from './header-bg-color.png';
import header_bg_color_two from './header-bg-color-two.png';
import web from './web.png';
import app from './app.png';
import backend from './backend.png';
import frontend from './frontend.png';
import circularText from "./circular-text.png";
import html from "./html.png";
import css from "./css.png";
import javascript from "./javascript.png";
import tailwind from "./tailwind.png";
import bootstrap from "./bootstrap.png";
import jquery from "./jquery.png";
import react from "./react.png";
import nodejs from "./nodejs.png";
import mongodb from "./mongodb.png";
import typescript from "./typescript.png";
import reactnative from "./reactnative.png";
import nextjs from "./nextjs.png";
import expressjs from "./expressjs.png";
import mysql from "./mysql.png"
import npm from "./npm.png";
import git from "./git.png";
import github from "./github.png";
import vscode from "./vscode.png";
import postman from "./postman.png";
import githubCopilot from "./github-copilot.png";
import cursor from "./cursor.png";
import antigravity from "./antigravity.png"
import chatgpt from "./chatgpt.png";
import gemini from "./gemini.png";
import claude from "./claude.png";
import resultone from "./result-checker-1.png";
import resulttwo from "./result-checker-2.png";
import resultthree from "./result-checker-3.png";
import resultfour from "./result-checker-4.png";
import resultfive from "./result-checker-5.png";
import musicone from "./music.png";
import musictwo from "./musictwo.png";
import musicthree from "./musicthree.png";
import musicfour from "./musicfour.png";
import musicfive from "./musicfive.png";
import sniplyone from "./sniplyone.png";
import sniplytwo from "./sniplytwo.png";
import sniplythree from "./sniplythree.png";
import sniplyfour from "./sniplyfour.png";
import sniplyfive from "./sniplyfive.png";
import chieftailor from "./chief-tailors-register.png";
import nodejsCertificate from './nodejs-udemy-certificate-azan.jpg';
import agenticAiCertificate from './udemy-agenticai-certificate-azan.jpg';
import dockerCertificate from './udemy-docker-certificate-azan.jpg';
import dsaCertificate from './udemy-dsa-certificate-azan.jpg';
import sqlCertificate from './udemy-sql-certificate-azan.jpg';
import fullstackCertificate from './udemy-web-angela-certificate-azan.jpg';
import webCertificate from './udemy-web-certificate-azan.jpg';
import googleAiEssentialsCertificate from './google_coursera.png';
import introductionToAiCertificate from './intro_to_ai.png';
import maximizeProductivityCertificate from './max_productivity.png';
import discoverArtOfPromptingCertificate from './art_of_prompting.png';
import useAiResponsiblyCertificate from './use_ai_responsibly.png';
import stayAheadOfAiCertificate from './stay_ahead_of_ai.png';
import moon_icon from "./moon_icon.png";

export const assets = {
    html,
    css,
    javascript,
    typescript,
    tailwind,
    bootstrap,
    jquery,
    react,
    nodejs,
    expressjs,
    mongodb,
    mysql,
    nextjs,
    reactnative,
    npm,
    git,
    github,
    vscode,
    postman,
    githubCopilot,
    cursor,
    antigravity,
    chatgpt,
    gemini,
    claude,
    profile,
    profiletwo,
    hand_icon,
    header_bg_color,
    header_bg_color_two,
    verify_badge,
    web,
    app,
    backend,
    frontend,
    circularText,
    moon_icon
};

export const workData = [
    {
        slug: 'music-streaming-app',
        title: 'Music Streaming App',
        category: 'Full-Stack App',
        status: 'Live',
        cardTags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
        description: 'Music Streaming App.',
        longDescription: 'A modern music streaming platform with a sleek interface, personalized playlists, and seamless audio playback across devices.',
        techStack: ['React', 'Node.js', 'Tailwind CSS', 'Express.js', 'MongoDB'],
        features: ['Personalized playlists', 'Smart music discovery', 'Responsive streaming UI', 'Accessible interaction patterns'],
        projectUrl: 'https://stream-music-beta.vercel.app/',
        bgImage: musicone,
        screenshots: [musicone, musictwo, musicthree, musicfour, musicfive],
    },
    {
        slug: 'sniply-site',
        title: 'Sniply',
        category: 'Full-Stack & Auth',
        status: 'Live',
        cardTags: ['React', 'Node.js', 'MongoDB', 'JWT Auth'],
        description: 'URL Shortener.',
        longDescription: 'A URL shortening service that allows users to create short, shareable links with customizable call-to-action overlays for enhanced engagement.',
        techStack: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT Authentication'],
        features: ['URL Shortening', 'Responsive Design', 'Optimized media loading'],
        projectUrl: 'https://sniplyy.vercel.app/',
        bgImage: sniplyone,
        screenshots: [sniplyone, sniplytwo, sniplythree, sniplyfour, sniplyfive],
    },
    {
        slug: 'tailor-management',
        title: 'Tailor Management System',
        category: 'Desktop Application',
        status: 'Desktop App',
        cardTags: ['Electron', 'React', 'TypeScript', 'SQLite'],
        description: 'Offline-first tailoring register.',
        longDescription: 'An offline-first bilingual (English/Urdu) Windows desktop register built for a tailoring business to manage customer measurements, order slips, stitching notes, and A5 printing without relying on an internet connection.',
        techStack: ['Electron', 'React', 'TypeScript', 'SQLite (better-sqlite3)', 'SQLite FTS5', 'Tailwind CSS', 'Electron Vite'],
        features: [
            'Bilingual English & Urdu UI with quick-add stitching note tags',
            'Instant full-text search by slip number, phone, or customer name (SQLite FTS5)',
            'Customer measurements, order slips, and billing balance tracking',
            'Print Preview, A5 Save & Print, and PDF export',
            'Keyboard shortcuts (Ctrl+K, Ctrl+N, Ctrl+S, Ctrl+P)',
            'Custom shop header settings with register backup & restore',
        ],
        projectUrl: '',
        bgImage: chieftailor,
        screenshots: [chieftailor],
    },
    {
        slug: 'result-checker',
        title: 'Result Checker',
        category: 'Web Application',
        status: 'Live',
        cardTags: ['Next.js', 'Result UI', 'Transcripts', 'Analytics'],
        description: 'Result Checker.',
        longDescription: 'A simple and efficient web application for students to view their academic results in real-time.',
        techStack: ['Next.js'],
        features: ['Resut UI', 'Transcript of Result', 'Positon Holder', 'Analytics of result', 'Mobile-first UI', 'Fast data retrieval'],
        projectUrl: 'https://check-your-result.vercel.app/',
        bgImage: resultthree,
        screenshots: [resultone, resulttwo, resultthree, resultfour, resultfive],
    },
    
  
]

export const certificateData = [
    {
        title: 'Google AI Essentials',
        issuer: 'Google via Coursera',
        date: 'August 19, 2026',
        image: googleAiEssentialsCertificate,
    },
    {
        title: 'Introduction to AI',
        issuer: 'Google via Coursera',
        date: 'August 19, 2026',
        image: introductionToAiCertificate,
    },
    {
        title: 'Maximize Productivity With AI Tools',
        issuer: 'Google via Coursera',
        date: 'August 19, 2026',
        image: maximizeProductivityCertificate,
    },
    {
        title: 'Discover the Art of Prompting',
        issuer: 'Google via Coursera',
        date: 'August 19, 2026',
        image: discoverArtOfPromptingCertificate,
    },
    {
        title: 'Use AI Responsibly',
        issuer: 'Google via Coursera',
        date: 'August 19, 2026',
        image: useAiResponsiblyCertificate,
    },
    {
        title: 'Stay Ahead of the AI Curve',
        issuer: 'Google via Coursera',
        date: 'August 19, 2026',
        image: stayAheadOfAiCertificate,
    },
    {
        title: 'Ultimate Web Development Course 2026 - Build Modern Websites',
        issuer: 'Udemy',
        date: 'June 11, 2026',
        image: webCertificate,
    },
    {
        title: 'The Complete Full-Stack Web Development Bootcamp',
        issuer: 'Udemy',
        date: 'June 14, 2026',
        image: fullstackCertificate,
    },
    {
        title: 'Node.js - Beginner to Advanced course with projects',
        issuer: 'Udemy',
        date: 'June 10, 2026',
        image: nodejsCertificate,
    },
    {
        title: '10 Day MySQL Bootcamp | MySQL Database Design for Beginners',
        issuer: 'Udemy',
        date: 'June 14, 2026',
        image: sqlCertificate,
    },
    {
        title: 'Docker and Kubernetes for beginners | DevOps journey',
        issuer: 'Udemy',
        date: 'June 11, 2026',
        image: dockerCertificate,
    },
    {
        title: 'Data Structures and Algorithms with Java',
        issuer: 'Udemy',
        date: 'June 11, 2026',
        image: dsaCertificate,
    },
    // {
    //     title: 'Full stack generative and Agentic AI with Python',
    //     issuer: 'Udemy',
    //     date: 'June 11, 2026',
    //     image: agenticAiCertificate,
    // },
]

// export const servicesData = [
//     { icon: assets.web_icon, title: 'Web Development', description: 'Web development is the process of building, programming...', link: '' },
//     { icon: assets.ui_icon, title: 'UI/UX design', description: 'UI/UX design focuses on creating a seamless user experience...', link: '' },
//     { icon: assets.graphics_icon, title: 'Graphics design', description: 'Creative design solutions to enhance visual communication...', link: '' },
// ]
export const serviceData = [
    {
        icon: assets.web,
        title: 'Full Stack Web Development',
        description: 'End-to-end web applications built with modern architectures using React, Node.js, and clean code principles.',
        link: '#contact'
    },
    {
        icon: assets.app,
        title: 'Cross-Platform Mobile Apps',
        description: 'Developing smooth, native-like iOS and Android mobile applications using React Native.',
        link: '#contact'
    },
    {
        icon: assets.backend,
        title: 'API & Backend Engineering',
        description: 'Designing scalable RESTful & GraphQL APIs with Express.js, Node.js, secure authentication, and microservices.',
        link: '#contact'
    },
    {
        icon: assets.frontend,
        title: 'Frontend & UI Engineering',
        description: 'Building responsive, high-performance, and accessible user interfaces with React, Next.js, and modern CSS frameworks.',
        link: '#contact'
    },
];

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'React.js, Node.js, Express.js, MongoDB, Next.js' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'BS Computer Science (2023-2027)' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 3 projects' }
];

export const toolsData = [
    {
        title: 'NPM',
        image: assets.npm
    },
    {
        title: "VS Code",
        image: assets.vscode,
    },
    {
        title: "Git",
        image: assets.git,
    },
    {
        title: "GitHub",
        image: assets.github,
    },
    {
        title: "Postman",
        image: assets.postman,
    },
    {
        title: "GitHub Copilot",
        image: assets.githubCopilot,
    },
    {
        title: "Cursor",
        image: assets.cursor,
    },
    {
        title: "Antigravity",
        image: assets.antigravity,
    },
    {
        title: "ChatGPT",
        image: assets.chatgpt,
    },
    {
        title: "Gemini",
        image: assets.gemini,
    },
    {
        title: "Claude",
        image: assets.claude,
    },

];

export const techstackData = [
    {
        title: "HTML",
        image: assets.html
    },
    {
        title: "CSS",
        image: assets.css
    },
    {
        title: "JavaScript",
        image: assets.javascript
    },
    {
        title: "TypeScript",
        image: assets.typescript
    },
    {
        title: "Tailwind CSS",
        image: assets.tailwind
    },
    {
        title: "Bootstrap",
        image: assets.bootstrap
    },
    {
        title: "jQuery",
        image: assets.jquery
    },
    {
        title: "React",
        image: assets.react
    },
    {
        title: "Node.js",
        image: assets.nodejs
    },
    {
        title: "Express.js",
        image: assets.expressjs
    },
    {
        title: "MongoDB",
        image: assets.mongodb
    },
    {
        title: "MySQL",
        image: assets.mysql
    },
    {
        title: "Next.js",
        image: assets.nextjs
    },
    {
        title: "React Native",
        image: assets.reactnative
    },
];