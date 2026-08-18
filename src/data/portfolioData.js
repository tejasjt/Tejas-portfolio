export const contact = {
  // Replace each placeholder with your own information before publishing.
  email: 'tejujt05@gmail.com', phone: '9019214361', github: 'https://github.com/tejasjt',
  linkedin: 'https://www.linkedin.com/in/tejas-jt05/', resume: 'YOUR_RESUME_FILE',
};

export const skillGroups = [
  { icon: '⌘', title: 'Languages', items: ['Java', 'SQL'] },
  { icon: '☕', title: 'Core Java', items: ['OOP', 'Collections', 'Exception Handling', 'Multithreading', 'String Handling', 'Java 8 concepts'] },
  { icon: '⚙', title: 'Backend', items: ['Spring', 'Spring Boot', 'Spring MVC', 'REST API', 'Hibernate', 'JPA', 'JDBC'] },
  { icon: '◫', title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'Thymeleaf'] },
  { icon: '▣', title: 'Database', items: ['MySQL'] },
  { icon: '⌁', title: 'Tools', items: ['Git', 'GitHub', 'Maven', 'VS Code', 'Eclipse', 'XAMPP', 'phpMyAdmin'] },
];

// Add future projects here; the Projects component will render them automatically.
export const projects = [
  {
    name: 'FoodFrenzy', type: 'Food Delivery Web Application', date: 'May 2026', featured: true,
    description: 'A full-stack food delivery web application built with Java and Spring Boot, focused on a practical, responsive experience and reliable database-backed workflows.',
    technologies: ['Java', 'Spring Boot', 'Spring MVC', 'JPA', 'Hibernate', 'MySQL', 'Thymeleaf'],
    features: ['User authentication', 'Role-based access: admin & staff', 'Food, inventory, customer & order management', 'Food image upload and responsive interface'],
    github: 'YOUR_FOODFRENZY_GITHUB_URL', live: 'YOUR_FOODFRENZY_LIVE_URL',
  },
  {
    name: 'Comparative Study of Skill Development', type: 'Skill Swap Platform', date: 'October 2025',
    description: 'A skill swap platform designed to help users exchange skills through secure profiles and real-time communication.',
    technologies: [],
    features: [
      'User authentication and profile management',
      'Skill matching to support efficient collaboration',
      'WebSocket-based messaging with persistent chat history',
    ],
    github: 'YOUR_COMPARATIVE_STUDY_GITHUB_URL',
  },
  {
    name: 'Bank Management System', type: 'Full-Stack Banking Management Application', date: 'DATE_NOT_PROVIDED',
    description: 'A responsive full-stack banking management application with secure REST APIs for managing core banking data and transactions.',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JPA', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Secure authentication and validated REST APIs',
      'Management of banks, addresses, accounts, and users',
      'Deposit, withdrawal, and fund-transfer workflows',
    ],
    github: 'YOUR_BANK_MANAGEMENT_GITHUB_URL',
  },
];
