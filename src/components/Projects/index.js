import { Link } from 'react-router-dom';
import CardSwap, { Card } from './CardSwap';
import './index.scss';

const categories = [
  {
    name: 'Research',
    projects: [
      {
        slug: 'research-1',
        title: 'Immersive Visual Displays and Mental Wellness',
        description: 'Explored how immersive visual displays relate to self-reported anxiety.',
        sections: [
          ['Study design', 'The study was designed around three 60-minute sessions and used the State-Trait Anxiety Inventory to capture self-reported anxiety.'],
        ],
      },
      { slug: 'research-2', title: 'Research Project 2', description: 'Project details coming soon.' },
      { slug: 'research-3', title: 'Research Project 3', description: 'Project details coming soon.' },
    ],
  },
  {
    name: 'Academic',
    projects: [
      {
        slug: 'academic-1',
        title: 'Fikat Ethiopia',
        course: 'Web Development',
        description: 'A full-stack website with an offerings directory and a contact form.',
        url: 'https://github.com/asiyyajm/Fikat-Ethiopia',
        sections: [
          ['Overview', 'Fikat Ethiopia gives visitors one place to explore the organization’s offerings and get in touch.'],
          ['What I built', 'I built the site pages, including the A–Z directory, and an Express route for the contact form. The project uses Node.js, Express, and MongoDB.'],
        ],
      },
      {
        slug: 'academic-2',
        title: 'CASS Code',
        course: 'Large-Scale Software Design',
        description: 'An assessment administration and grading platform.',
        url: 'https://github.com/asiyyajm/Cass_code',
        sections: [
          ['Overview', 'CASS Code brings assessment administration and grading into one application. I worked on the platform as part of my Large-Scale Software Design course.'],
        ],
      },
      {
        slug: 'academic-3',
        title: 'Predicting Parkinson’s Motor Symptoms from Voice',
        course: 'Machine Learning and Data Mining',
        description: 'Compared regression models that estimate motor symptom severity from voice measurements.',
        sections: [
          ['Approach', 'I analyzed 5,875 recordings from 42 participants. I kept each participant’s recordings together when splitting the data so models were evaluated on people they had not seen during training.'],
          ['Results', 'The strongest individual voice features reached a mean RMSE of 8.12 motor UPDRS points, a small improvement over the 8.16-point baseline.'],
        ],
        images: [
          { file: 'parkinsons-model-comparison.png', caption: 'Prediction error across participant folds' },
          { file: 'parkinsons-voice-features.png', caption: 'Voice measurements and motor UPDRS scores' },
        ],
      },
    ],
  },
  {
    name: 'Applied AI',
    projects: [
      {
        slug: 'applied-ai-1',
        title: 'AI Prompt Privacy Extension',
        description: 'A Chrome extension that flags personal information before an AI prompt is sent.',
        sections: [
          ['How it works', 'I used Presidio to detect personal information and surfaced color-coded warnings through a browser badge and side panel.'],
        ],
      },
      { slug: 'applied-ai-2', title: 'Applied AI Project 2', description: 'Project details coming soon.' },
      { slug: 'applied-ai-3', title: 'Applied AI Project 3', description: 'Project details coming soon.' },
    ],
  },
];

const pageStyle = {
  top: 76,
  bottom: 72,
  paddingTop: 24,
  paddingBottom: 24,
};

const buttonStyle = {
  display: 'inline-block',
  alignSelf: 'flex-start',
  padding: '8px 14px',
  border: '1px solid #82b9e8',
  color: '#a4d2ff',
  textDecoration: 'none',
  fontSize: 13,
  fontWeight: 600,
};

export default function Projects() {
  return (
    <div className="projects-screen" style={pageStyle}>
      <h1>Selected Projects</h1>

      <div className="project-columns">
        {categories.map(({ name, projects }) => (
          <section className="project-group" key={name}>
            <h2>{name}</h2>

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
                {projects.map((project) => (
                  <Card key={project.slug} className="portfolio-project-card">
                    <div className="project-card-content">
                      <h3>{project.title}</h3>
                      {project.course && <small>{project.course}</small>}
                      <p>{project.description}</p>
                      <Link
                        to={'/projects/' + project.slug}
                        style={{
                          marginTop: 'auto',
                          alignSelf: 'flex-start',
                          fontSize: 14,
                          fontWeight: 600,
                          textDecoration: 'none',
                        }}
                      >
                        View project →
                      </Link>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function ProjectDetail({ slug }) {
  const project = categories
    .flatMap((category) => category.projects)
    .find((item) => item.slug === slug);

  return (
    <div className="projects-screen" style={pageStyle}>
      <article className="project-detail">
        <Link to="/projects" style={buttonStyle}>← Back to projects</Link>

        {project ? (
          <>
            <h1>{project.title}</h1>
            {project.course && <p>{project.course}</p>}
            <p>{project.description}</p>

            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer" style={buttonStyle}>
                View GitHub repository ↗
              </a>
            )}

            {project.sections?.map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}

            {project.images && (
              <section>
                <h2>Project visuals</h2>
                <div className="project-images">
                  {project.images.map(({ file, caption }) => (
                    <figure key={file} style={{ margin: 0 }}>
                      <img
                        src={(process.env.PUBLIC_URL || '') + '/project-images/' + file}
                        alt={caption}
                        style={{ display: 'block', width: '100%', height: 'auto' }}
                      />
                      <figcaption>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <h1>Project not found</h1>
        )}
      </article>
    </div>
  );
}