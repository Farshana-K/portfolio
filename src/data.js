// Edit this file to update the whole site.
export const profile = {
  name: 'Farshana K',
  roles: [
  'Full Stack Developer',
  'MERN Stack Developer',
  'TypeScript Developer',
  'AI-Integrated Application Developer',
],
 tagline:
    'I build end-to-end web apps with React, TypeScript, Node.js and MongoDB: clean architecture on the back end, smooth interfaces on the front.',
  phone: '+91 9605934731',
 
  email: 'farshana.shameem@gmail.com',
  github: 'https://github.com/Farshana-K',
  linkedin: 'https://www.linkedin.com/in/farshana-k-5905a1122/',
  leetcode: 'https://leetcode.com/u/farshanaminu/',
  resume: '/Resume-Farshana_K.pdf',
}

export const about = [
  'I’m a Full Stack Developer specializing in the MERN stack, with hands-on experience building and deploying end-to-end web applications, including feature-rich platforms and real-world client projects.',
  'I believe in writing clean, maintainable, and scalable code. Clean Architecture, the Repository Pattern, Dependency Injection, and SOLID principles guide the way I design and build applications.',
  'I’m currently looking for junior full stack opportunities where I can apply my skills, contribute to meaningful projects, and continue growing as a software engineer.',
]

export const stats = [
  { value: '5', label: 'Projects shipped' },
  { value: '100+', label: 'LeetCode problems' },
  { value: '1', label: 'Production client site' },
  { value: 'MERN', label: 'Core stack' },
]

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'C'] },
  { group: 'Frontend', items: ['React.js', 'Redux Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS', 'EJS'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Middleware', 'JWT'] },
  { group: 'Database', items: ['MongoDB', 'Mongoose', 'SQL', 'GridFS'] },
  { group: 'Architecture', items: ['Clean Architecture', 'MVC', 'Repository Pattern', 'Dependency Injection', 'SOLID', 'OOP'] },
  { group: 'Auth & Security', items: ['Access & Refresh Tokens', 'HTTP-only Cookies', 'Session Management', 'OTP'] },
  { group: 'AI & LLM', items: ['LangChain', 'Generative AI', 'AI Agents', 'LLM Integration'] },
  { group: 'Cloud & Tools', items: ['Azure', 'AWS EC2', 'Nginx', 'PM2', 'Git & GitHub', 'Postman'] },
]

export const projects = [
  {
    title: 'CodeCrush',
    kind: 'Educational Gaming Platform',
    hue: 217,
    description:
      'Interactive learning games with child management, progress tracking, reports, contests and premium subscriptions. LangChain AI agents generate Quiz, Typing, Memory, Sorting and Catch games from a user’s prompt.',
    highlights: ['AI-generated games via LangChain agents', 'JWT auth, parent & child accounts', 'Razorpay payments', 'Deployed on Azure with Nginx + PM2'],
    tech: ['React', 'Redux Toolkit', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'LangChain'],
    live: 'https://code-crush-app.vercel.app/', github: 'https://github.com/Farshana-K/CodeCrushApp', image: '/screenshots/codecrush.png',
  },
  {
    title: 'ShopCart',
    kind: 'Fashion E-Commerce',
    hue: 280,
    description:
      'Server-rendered store with product browsing, category filtering, sorting, pagination, cart and order management, plus a full admin dashboard.',
    highlights: ['Session auth + OTP password reset', 'Multiple payment methods, wallet, referral rewards', 'Product, variant, user & order management'],
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS'],
    live: 'https://shopcart-7epq.onrender.com', github: 'https://github.com/Farshana-K/ShopCart', image:'/screenshots/shopcart.png',
  },
  {
    title: 'PDF Extractor',
    kind: 'PDF Utility',
    hue: 12,
    description:
      'Upload a PDF, store it in MongoDB GridFS, then pick pages and extract them into a new file, with validation and page-count verification.',
    highlights: ['GridFS file storage & retrieval', 'JWT with access/refresh tokens', 'OTP email verification & password recovery', 'BaseRepository pattern'],
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'GridFS'],
    live: 'https://pdf-extractor-zeta-three.vercel.app/', github: 'https://github.com/Farshana-K/PdfExtractor', image: '/screenshots/pdfextractor.png',
  },
  {
    title: 'ArticleFeed',
    kind: 'Article Management Platform',
    hue: 160,
    description:
      'Create and manage articles, build a profile and get a feed tailored to the categories you choose. Like, dislike and block articles with per-user data handling.',
    highlights: ['JWT in HTTP-only cookies', 'Refresh-token rotation', 'Category-based preferences'],
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
    live: 'https://article-feed-frontend-xi.vercel.app/', github: 'https://github.com/Farshana-K/ArticleFeedApp', image: '/screenshots/articlefeed.png',
  },
  {
    title: 'Nahar Al Rayan',
    kind: 'Client Business Website',
    hue: 195,
    description:
      'Responsive production website for a Saudi Arabia-based water company, built, deployed and made production-ready for a real client.',
    highlights: ['Real client project', 'Responsive on every device', 'Deployed to production'],
    tech: ['React', 'Responsive Design', 'Deployment'],
    live: 'https://naharalrayan.com/', github: 'https://github.com/Farshana-K/alrayan-static-website', image: '/screenshots/alrayan.png',
  },
]

export const education = [
  { title: 'Full Stack Web Development (MERN)', place: 'Brototype', period: '2025 – 2026', note: 'Completed. Built multiple end-to-end web applications.' },
  { title: 'BTech, Computer Science and Engineering', place: 'Government Engineering College Wayanad', period: '2013 – 2017', note: '' },
]
