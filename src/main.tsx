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
  {title: 'City Weather', stack: 'JavaScript', category: 'web',
    description: 'Compare current conditions and a five-day forecast with an offline demo.'},
  {title: 'Task Desk', stack: 'JavaScript', category: 'web',
    description: 'Organize everyday tasks with filters and persistence in your browser.'},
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
      <strong>Dev / Portfolio</strong>
      <nav className="row" aria-label="Main navigation">
        <a href="#projects">Projects</a><a href="#about">About</a><a href={profile}>GitHub</a>
      </nav>
    </div></header>
    <main id="main">
      <section className="hero">
        <p className="tag">Developer portfolio / 01</p>
        <h1>Small tools. Clear ideas.</h1>
        <p className="lede">A collection of web and command-line projects. Browse the projects and explore the public source links.</p>
        <a href="#projects">Explore projects ↓</a>
      </section>
      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Selected projects</h2>
        <div className="row" aria-label="Filter projects">
          {filters.map(([value, name]) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{name}</button>)}
        </div>
        <p role="status" className="muted space">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
        <div className="grid">
          {visible.map(project => <article className="panel" key={project.title}>
            <p className="tag">{String(projects.indexOf(project) + 1).padStart(2, '0')} / {project.stack}</p>
            <h3>{project.title}</h3><p>{project.description}</p>{project.href && <a href={project.href}>{project.action}</a>}
          </article>)}
        </div>
      </section>
      <section id="about" className="panel">
        <h2>About this portfolio</h2>
        <p>These projects demonstrate responsive interfaces, API integration, browser storage, and command-line programming.</p>
        <a href={profile}>View GitHub profile</a>
      </section>
      <footer>Developer portfolio · Built with React, TypeScript, and Vite</footer>
    </main>
  </>;
}

const root = document.getElementById('root');
if (!root) throw new Error('Portfolio root is missing');
createRoot(root).render(<App />);
