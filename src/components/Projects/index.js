import CardSwap, { Card } from './CardSwap';

const projects = [
  {
    title: 'Fikat Ethiopia',
    description: 'A website with an offerings page and a contact form.',
  },
  {
    title: 'Parkinson’s Voice Analysis',
    description: 'A machine learning project that estimates motor symptom severity from voice measurements.',
  },
  {
    title: 'Privacy Chrome Extension',
    description: 'A browser extension that flags personal information before an AI prompt is sent.',
  },
];

export default function Projects() {
  return (
    <div className="portfolio-placeholder">
      <h1>Selected Projects</h1>

      <div style={{ position: 'relative', height: 380 }}>
        <CardSwap width={350} height={210} delay={4500} pauseOnHover>
          {projects.map(({ title, description }) => (
            <Card key={title}>
              <article style={{ padding: 24 }}>
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            </Card>
          ))}
        </CardSwap>
      </div>
    </div>
  );
}