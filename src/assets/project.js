const projects = [
  {
    title: 'AI-Enabled E-commerce Platform',
    desc:
      'Architected a scalable full-stack platform covering end-to-end user workflows. Designed and optimized RESTful APIs for cart, checkout and order history, secured with token-based auth and role-based access via Clerk. Ships with an admin dashboard for inventory/order management and an AI-powered chatbot for personalized recommendations.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Clerk', 'AI API'],
    featured: true,
    github: 'https://github.com/ysaisathwik'
  },
  {
    title: 'Finance Dashboard',
    desc:
      'Interactive, role-based finance dashboard with Admin/Viewer access control to securely visualize and manage financial data. Dynamic charts with optimized rendering and data handling keep the UI responsive on large datasets.',
    tech: ['React', 'Vite', 'Charts', 'RBAC'],
    featured: true,
    github: 'https://github.com/ysaisathwik',
    live: 'https://finance-c4vnhrqox-ysaisathwikreddys-projects.vercel.app/'
  },
  {
    title: 'Blog Application',
    desc:
      'Full-stack blogging platform with authentication and role-based authorization, following RESTful design principles for scalable client-server communication. Tuned MongoDB queries and indexing strategy to measurably cut average API response time.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    github: 'https://github.com/ysaisathwik/blogapp'
  },
  {
    title: 'Student Attendance Portal',
    desc:
      'Automated attendance-analytics web app that logs attendance, computes percentages and surfaces what a student needs to reach the 75% requirement — built with Pandas for processing and Matplotlib for visual insights.',
    tech: ['Python', 'Streamlit', 'Pandas', 'Matplotlib', 'SQLite'],
    github: 'https://github.com/ysaisathwik/streamlit-attendance-calculator',
    live: 'https://attendance-app-calc-by-1266.streamlit.app/'
  }
];

export default projects;
