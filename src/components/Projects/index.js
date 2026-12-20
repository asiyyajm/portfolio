import { Link } from 'react-router-dom';
import CardSwap, { Card } from './CardSwap';
import './index.scss';
import Dither from './Dither/Dither.jsx';

const groups = [
  {
    name: 'Research',
    slug: 'research',
    descriptions: [
      'Introduce your research question and why it matters.',
      'Summarize a study and the methods you used.',
      'Highlight a finding or insight from your research.',
    ],
  },
  {
    name: 'Academic',
    slug: 'academic',
    descriptions: [
      'Describe a course project and what you built.',
      'Summarize a technical problem and your approach.',
      'Introduce a team project and your contribution.',
    ],
  },
  {
    name: 'Applied AI',
    slug: 'applied-ai',
    descriptions: [
      'Describe an AI tool, who it helps, and what it does.',
      'Introduce a machine learning project and its goal.',
      'Summarize an AI prototype and how you evaluated it.',
    ],
  },
].map(({ name, slug, descriptions }) => ({
  name,
  slug,
  projects: descriptions.map((description, index) => ({
    slug: `${slug}-${index + 1}`,
    title: `${name} Project ${index + 1}`,
    description,
  })),
}));

function ProjectStack({ group }) {
  return (
    <section className="project-group" aria-labelledby={group.slug}>
      <h2 id={group.slug}>{group.name}</h2>

      <div className="project-stack">
        <CardSwap
          width={320}
          height={235}
          cardDistance={16}
          verticalDistance={24}
          skewAmount={3}
          delay={6000}
          autoplay
          pauseOnHover
        >
          {group.projects.map((project) => (
            <Card key={project.slug} className="portfolio-project-card">
              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Link to={`/projects/${project.slug}`}>View project →</Link>
              </div>
            </Card>
          ))}
        </CardSwap>
      </div>
    </section>
  );
}

export default function Projects() {
  return (
    <div className="projects-screen projects-screen--overview">
      <div className="projects-dither" aria-hidden="true">
        <Dither />
      </div>

      <div className="projects-content">
        <h1>Selected Projects</h1>

        <div className="project-columns">
          {groups.map((group) => (
            <ProjectStack key={group.slug} group={group} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetail({ slug }) {
  const project = groups
    .flatMap((group) => group.projects)
    .find((item) => item.slug === slug);

  return (
    <div className="projects-screen">
      <article className="project-detail">
        <Link to="/projects">← Back to Selected Projects</Link>

        {project ? (
          <>
            <h1>{project.title}</h1>
            <p>{project.description}</p>

            <section>
              <h2>Overview</h2>
              <p>Add the problem, project context, and your role here.</p>
            </section>

            <div className="project-images">
              <div>Project screenshot</div>
              <div>Results or diagram</div>
            </div>

            <section>
              <h2>Approach</h2>
              <p>Add the tools you used and the decisions you made.</p>
            </section>

            <section>
              <h2>Outcome</h2>
              <p>Add what you built, found, or learned.</p>
            </section>

            {project.url && <a href={project.url}>Open project ↗</a>}
          </>
        ) : (
          <h1>Project not found</h1>
        )}
      </article>
    </div>
  );
}