const icon = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}.svg`;

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', img: icon('java/java-original') },
      { name: 'C', img: icon('c/c-original') },
      { name: 'C++', img: icon('cplusplus/cplusplus-original') },
      { name: 'Python', img: icon('python/python-original') },
      { name: 'JavaScript', img: icon('javascript/javascript-original') },
      { name: 'SQL', img: icon('mysql/mysql-original') }
    ]
  },
  {
    title: 'Web & Backend',
    skills: [
      { name: 'React.js', img: icon('react/react-original') },
      { name: 'Node.js', img: icon('nodejs/nodejs-original') },
      { name: 'Express.js', img: icon('express/express-original'), invert: true },
      { name: 'HTML5', img: icon('html5/html5-original') },
      { name: 'CSS3', img: icon('css3/css3-original') },
      { name: 'Bootstrap', img: icon('bootstrap/bootstrap-original') }
    ]
  },
  {
    title: 'Databases & Tools',
    skills: [
      { name: 'MongoDB', img: icon('mongodb/mongodb-original') },
      { name: 'MySQL', img: icon('mysql/mysql-original') },
      { name: 'Git', img: icon('git/git-original') },
      { name: 'GitHub', img: icon('github/github-original'), invert: true },
      { name: 'VS Code', img: icon('vscode/vscode-original') },
      { name: 'Vite', img: icon('vitejs/vitejs-original') }
    ]
  },
  {
    title: 'CS Fundamentals',
    chips: [
      'Data Structures & Algorithms',
      'Object-Oriented Design',
      'Operating Systems',
      'DBMS',
      'Complexity Analysis',
      'RESTful Architecture',
      'Distributed Systems Concepts',
      'Agile / Scrum',
      'Code Reviews'
    ]
  }
];

export default skillCategories;
