import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import '../styles.css';

const profile = 'https://github.com/25A31A43I8';

type Category = 'all' | 'web' | 'cli';
type Project = {
  title: string;
  stack: string;
  category: Exclude<Category, 'all'>;
  description: string;
  href?: string;
  action?: string;
};

const projects: Project[] = [
  {title: 'Personal Portfolio', stack: 'React · TypeScript', category: 'web',
    description: 'A single place to see my work and the skills I’m building.',
    href: './projects/personal-portfolio/', action: 'View project details'},
  {title: 'City Weather', stack: 'JavaScript · Open-Meteo', category: 'web',
    description: 'Look up a place in India and see when the weather will change.',
    href: './projects/city-weather/', action: 'View project details'},
  {title: 'Study Desk', stack: 'JavaScript · Local storage', category: 'web',
    description: 'A coding bookshelf with eight textbooks, practice, and a personal study plan.',
    href: './projects/study-desk/', action: 'View project details'},
  {title: 'Build Notes', stack: 'JavaScript · SQLite', category: 'web',
    description: 'A blog for walking through a software problem, its fix, and how to test it.',
    href: './projects/build-notes/', action: 'View project details'},
  {title: 'Job Campus', stack: 'JavaScript · SVG', category: 'web',
    description: 'A visual guide for college placements, interview English and application tracking.',
    href: './projects/job-campus/', action: 'View project details'},
  {title: 'Hostel Mess Bill Calculator', stack: 'C++', category: 'cli',
    description: 'Enter your meal counts to calculate the total hostel mess bill at fixed rates.',
    href: profile + '/hostel-mess-management/blob/main/hostel%20mess%20management', action: 'Read C++ source'},
  {title: 'Engineering Physics Calculator', stack: 'C', category: 'cli',
    description: 'A menu-driven calculator with arithmetic and degree-based trigonometry.',
    href: profile + '/Physics-lab-calculator-/blob/main/physics-lab-claculator', action: 'Read C source'}
];

const filters: [Category, string][] = [['all', 'All'], ['web', 'Web'], ['cli', 'Command line']];

function App() {
  const [category, setCategory] = useState<Category>('all');
  const visible = projects.filter(project => category === 'all' || project.category === category);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="shell">
      <strong>RSRN / Portfolio</strong>
      <nav className="row" aria-label="Main navigation">
        <a href="#projects">Projects</a><a href="#about">Skills</a><a href="#contact">Contact</a><a href={profile}>GitHub</a>
      </nav>
    </div></header>
    <main id="main">
      <section className="hero personal-hero"><div><p className="tag">B.Tech · Year 2 · Semester 2</p>
        <h1>RAAVI SRI RAM NIKHIL</h1><p className="role">Full-Stack Developer Intern</p>
        <p className="lede">I’m a second-year B.Tech student in my second semester. I enjoy building websites and learning how the frontend and backend work together.</p>
        <div className="hero-actions"><a href="#projects">View projects</a><a href="#contact">Get in touch</a></div></div>
        <figure className="profile-portrait"><img src={`${import.meta.env.BASE_URL}portfolio-portrait.webp`} alt="Portrait of Raavi Sri Ram Nikhil" width="768" height="768" fetchPriority="high" /></figure></section>
      <section className="panel featured" aria-labelledby="featured-title"><div>
        <p className="tag">Current project</p><h2 id="featured-title">ZypoStore</h2>
        <p>A digital marketplace for discovering and buying games.</p>
      </div><span className="project-status">In progress</span></section>
      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Selected projects</h2>
        <div className="row" aria-label="Filter projects">
          {filters.map(([value, name]) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{name}</button>)}
        </div>
        <p role="status" className="muted space">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
        <div className="grid">
          {visible.map(project => <article className="panel" key={project.title}>
            <p className="tag">{String(projects.indexOf(project) + 1).padStart(2, '0')} / {project.stack}</p>
            <h3>{project.action === 'View project details' ? <a className="project-title" href={project.href}>{project.title}</a> : project.title}</h3><p>{project.description}</p>{project.href && <a href={project.href} aria-label={project.action === 'View project details' ? `View ${project.title} project details` : undefined}>{project.action}</a>}
          </article>)}
        </div>
      </section>
      <section id="about" className="panel"><p className="tag">Skills</p><h2>Foundations</h2>
        <p>Languages and web fundamentals I’m learning and practicing.</p>
        <ul className="skill-list" aria-label="Foundational skills"><li>HTML</li><li>CSS</li><li>Java</li><li>Python</li><li>C</li><li>C++</li></ul></section>
      <section id="contact" className="panel"><p className="tag">Contact</p><h2>Find me online</h2>
        <p><a href="mailto:sriramnikhil833@gmail.com">sriramnikhil833@gmail.com</a></p>
        <div className="profile-links" aria-label="Profile links"><a href="https://github.com/25A31A43I8">GitHub</a><a href="https://in.linkedin.com/in/sri-ram-nikhil-7172a9392">LinkedIn</a><a href="https://www.hackerrank.com/profile/25A31A43I8">HackerRank</a><a href="https://leetcode.com/u/25A31A43I8/">LeetCode</a></div></section>
      <footer>RAAVI SRI RAM NIKHIL · Built with React, TypeScript, and Vite</footer>
    </main>
  </>;
}

const root = document.getElementById('root');
if (!root) throw new Error('Portfolio root is missing');
createRoot(root).render(<App />);
