const groups = [
  ['Languages', [
    ['JavaScript', 'JS', 'Builds interactive web interfaces and client-side behavior.'],
    ['TypeScript', 'TS', 'Keeps React dashboards, forms, and shared models type-safe.'],
    ['PHP', 'PHP', 'Implements Laravel business logic, validation, and data workflows.'],
    ['Python', 'Py', 'Powers ResumeIQ, academic machine learning prototypes, and the Money Glitch backend.'],
    ['Java', 'Java', 'Used for the CodeAlpha library manager, file manager, and coffee shop kiosk.'],
  ]],
  ['Frontend', [
    ['HTML5', 'HTML', 'Structures accessible web pages and forms.'],
    ['CSS3', 'CSS', 'Styles responsive interfaces and interactive states.'],
    ['React', 'React', 'Builds administrative dashboards, portals, and multi-step forms.'],
    ['Tailwind CSS', 'TW', 'Styles CCDC Connect and TheKingsVault using utility classes.'],
  ]],
  ['Backend', [
    ['Laravel', 'Lara', 'Builds cooperative platforms, dashboard workflows, and database integrations.'],
    ['Flask', 'Flask', 'Supports the Python backend of Money Glitch.'],
    ['Inertia.js', 'Inrt', 'Connects Laravel routing and React pages in TheKingsVault.'],
  ]],
  ['Databases', [
    ['MySQL', 'SQL', 'Stores cooperative records and supports database integrations in Laravel applications.'],
    ['SQLite', 'Lite', 'Persists users, jobs, and applications in ResumeIQ.'],
  ]],
  ['AI & ML', [
    ['TensorFlow', 'TF', 'Trains academic CNNs for kidney image and cacao disease classification.'],
    ['Keras', 'Keras', 'Defines layers and trains CNNs for academic image classification.'],
    ['Scikit-learn', 'SKL', 'Supports the enhanced SVM workflow in ResumeIQ.'],
    ['Sentence Transformers', 'ST', 'Encodes résumés and job descriptions for the ResumeIQ model.'],
    ['Streamlit', 'Stlt', 'Hosts the interactive SonoKidney AI prediction interface.'],
    ['Gradio', 'Grad', 'Builds the applicant and HR interfaces in ResumeIQ.'],
    ['Label Studio', 'LS', 'Supports image annotation and dataset preparation.'],
  ]],
  ['Developer tools', [
    ['Git', 'Git', 'Tracks changes across internship and project codebases.'],
    ['GitHub', 'GH', 'Hosts repositories and supports collaborative version control.'],
    ['Composer', 'Comp', 'Manages PHP dependencies and Laravel setup.'],
    ['Laragon', 'Lgn', 'Runs local PHP and MySQL environments for internship projects.'],
    ['Vite', 'Vite', 'Provides the development server and asset build tooling for frontend projects.'],
    ['Figma', 'Fig', 'Supports interface design and layout exploration.'],
    ['VS Code', 'Code', 'Used to write and debug web and machine learning projects.'],
  ]],
] as const;

const shortcuts = 'QWERTYUIASDFGHJKZXCVBNM12345';
const colors = ['#265b6b', '#154364', '#24516b', '#2e486a', '#166877', '#1d3a57'];

export const skills = groups.flatMap(([category, entries], group) =>
  entries.map(([name, label, description]) => ({ category, name, label, description, color: colors[group] })),
).map((skill, index) => ({ ...skill, shortcut: shortcuts[index] }));

export type Skill = typeof skills[number];

