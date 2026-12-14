export const experience = [
  {
    company: 'Advanced Infinit Technology Solutions Inc.', role: 'Full-Stack Software Developer Intern',
    period: 'July 21 – August 19, 2026', location: 'Davao City, Philippines', hours: 162,
    stack: ['Laravel', 'React', 'TypeScript', 'PHP', 'MySQL', 'Git', 'GitHub', 'Composer', 'Laragon'],
    groups: [
      { title: 'Central Mindanao Colleges Website', items: ['Developed and enhanced the multi-step Alumni Survey module, integrated its forms with the database, and implemented validation and error handling.', 'Built the Alumni Survey Management dashboard with search, filters, response views, analytics, and CSV and PDF exports.', 'Conducted deployment-related testing.'] },
      { title: 'InfinitLMS', items: ['Configured development environments and dependencies and troubleshot database connectivity.', 'Enhanced role-based access and sidebar permissions. Enabled Student Services and SAP Services for authorized SA accounts while restricting sensitive administrative actions.'] },
      { title: 'Sports Management Modules', items: ['Contributed to Athlete Profile and Performance, Digital Sports Clearance, and Event Registration and Management.', 'Implemented UI enhancements and database migrations, tested changes, and updated ERDs, use-case diagrams, and data flow diagrams.'] },
      { title: 'LMS/SIMS Integration', items: ['Configured multiple database connections, imported large SQL files, and resolved connectivity and missing-table issues.', 'Debugged and tested production and legacy codebases and supported production-related troubleshooting.'] },
    ],
  },
  {
    company: 'CodeAlpha', role: 'Java Programming Intern', period: 'October 2024 – January 2025',
    stack: ['Java', 'JavaFX', 'Maven'],
    groups: [{ title: 'Application development', items: ['Developed a library management system using Maven.', 'Built a file management application using JavaFX.', 'Created a Java-based coffee shop kiosk and strengthened object-oriented programming skills.'] }],
  },
];

const universityIssuer = 'University of Mindanao – College of Computing Education';

export const certificates = [
  { id: 'advanced-infinit', issuer: experience[0].company, title: 'Certificate of Completion – OJT/Internship Program', issued: 'August 26, 2026', note: '162 hours completed' },
  { id: 'office-etiquette', issuer: universityIssuer, title: 'Office Etiquette and Work Ethics', issued: 'June 10, 2026' },
  { id: 'innovative-culture', issuer: universityIssuer, title: 'Innovative Culture in the Office, Mental Hygiene, and Leadership', issued: 'June 10, 2026' },
  { id: 'gender-sensitivity', issuer: universityIssuer, title: 'Gender Sensitivity and Sexual Harassment Awareness', issued: 'June 10, 2026' },
  { id: 'pre-deployment', issuer: universityIssuer, title: 'Internship Pre-deployment Seminar', issued: 'June 11, 2026' },
];
