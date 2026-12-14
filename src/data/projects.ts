export const categories = ['Full-Stack Development', 'Web Development', 'AI and Machine Learning'] as const;

interface Project {
  id: string;
  title: string;
  category: typeof categories[number];
  description: string;
  features: string[];
  stack: string[];
  live?: string;
  github?: string;
  note?: string;
}

export const projects: Project[] = [
  {
    id: 'katipunan', title: 'Katipunan Cooperative Management System', category: categories[0],
    description: 'A web-based management platform developed for the Katipunan Small Coconut Farmers Multipurpose Cooperative.',
    features: ['Member management', 'Loan management', 'Savings and capital shares', 'Financial transactions', 'Attendance and seminars', 'Administrative reporting', 'Member portal'],
    stack: ['Laravel', 'PHP', 'React', 'MySQL'], live: 'https://katipunan-coop.onrender.com/',
  },
  {
    id: 'ccdc-connect', title: 'CCDC Connect', category: categories[0],
    description: 'A centralized cooperative directory and compliance monitoring platform for cooperative administration and document management.',
    features: ['Superadmin and administrator dashboards', 'Cooperative directory', 'Role-based access control', 'Compliance tracking', 'File submission and approval', 'Yearly cooperative data profiles', 'Temporary file access requests', 'PDF and Excel reports', 'Archived records and restoration'],
    stack: ['Laravel', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'thekingsvault', title: 'TheKingsVault', category: categories[0],
    description: 'A multimedia booking and file management platform designed for Kings Media to streamline studio operations and client services.',
    features: ['Admin and client portals', 'Booking management', 'Calendar scheduling', 'Employee management', 'Payment tracking', 'Photo and file management', 'Client galleries', 'PDF and Excel reports', 'Notification management'],
    stack: ['Laravel', 'React', 'TypeScript', 'Inertia.js', 'Tailwind CSS'],
  },
  {
    id: 'resumeiq', title: 'ResumeIQ', category: categories[2],
    description: 'An AI-assisted résumé–job fit screening and recommendation system that uses natural language processing and an enhanced Support Vector Machine to support human review.',
    features: ['Applicant and HR portals', 'PDF and DOCX résumé uploads', 'Job management', 'Application tracking', 'HR authentication', 'Good Fit, Potential Fit, and No Fit classifications', 'Human review', 'Sentence embeddings', 'Enhanced Support Vector Machine'],
    stack: ['Python', 'Gradio', 'SQLite', 'Scikit-learn', 'Sentence Transformers', 'SVM'],
  },
  {
    id: 'sonokidney', title: 'SonoKidney AI', category: categories[2],
    description: 'An academic deep learning prototype that classifies kidney images as Normal, Cyst, Stone, or Tumor. It has no clinical validation and is intended for academic use only.',
    features: ['Medical image upload', 'CNN-based classification', 'Interactive prediction interface', 'Prediction confidence scores', 'Classification report', 'Confusion matrix'],
    stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Streamlit'],
  },
  {
    id: 'cacao-xai', title: 'Cacao Disease Classification with Explainable AI', category: categories[2],
    description: 'A completed academic computer vision project that classifies cacao diseases using a modified CNN and visualizes the regions behind its predictions.',
    features: ['Healthy cacao, Black Pod Rot, and Pod Borer classification', 'Batch Normalization', 'Global Average Pooling', 'Grad-CAM explanations', 'RISE visual explanations'],
    stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Grad-CAM', 'RISE'],
  },
  {
    id: 'money-glitch', title: 'Money Glitch', category: categories[0],
    description: 'A financial management platform for loans, savings, member accounts, payments, and financial transactions.',
    features: ['Loans and savings', 'Member accounts', 'Payments and financial transactions'],
    stack: ['Python', 'Flask', 'React', 'SQLAlchemy'], note: 'Portfolio screenshots pending update',
  },
  {
    id: 'document-tracking', title: 'Panabo City Hall Document Tracking System', category: categories[1],
    description: 'A tracking system designed for the City Legal Office of Panabo to monitor document locations, status, routing history, and responsible personnel.',
    features: ['Document registry', 'Status monitoring', 'Routing history', 'Priority alerts', 'Overdue document monitoring', 'Reporting dashboard'],
    stack: ['Laravel', 'JavaScript', 'MySQL', 'HTML', 'CSS'],
  },
];
