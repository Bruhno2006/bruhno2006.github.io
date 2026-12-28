import { useParams } from 'react-router-dom';
import MarkdownIt from 'markdown-it';
import markdownItAttrs from 'markdown-it-attrs';
import AppNavbar from "../components/AppNavbar";
import AppearanceToggle from "../components/AppearanceToggle";
import AppFooter from "../components/AppFooter";
import projectposts from "../data/projectsData";
import { full as emoji } from 'markdown-it-emoji';
import '../style/ProjectPost.css';
import '../style/custom-post-style.css';
import { ScrollReveal } from '../components/ScrollBehaviour';
import ErrorPage from './ErrorPage';
import withBase from '../components/withBase';
import FilterEffect from '../components/FilterEffect';

function ProjectLogo({ data }) {
  if (!data.logo) {
    return (
      <h1 className='project-primary-title'>{data.title}</h1>
    );
  }

  return (
    <div className="project-title-container">
      <img className='project-logo' src={withBase(data.logo)} alt={data.title} />
      <h1 className='project-title'>{data.title}</h1>
    </div>
  );
}

const ProjectPost = () => {
  const { slug } = useParams();

  const md = new MarkdownIt({
    html: true,
    linkify: true
  }).use(emoji).use(markdownItAttrs);

  if (!slug) return null;

  const projectData = projectposts.find((p) => p.slug === slug);

  if (!projectData) {
    return (
      <ErrorPage />
    );
  }

  const projectBody = md.render(projectData.content);

  return (
    <>
      <FilterEffect />
      <AppNavbar />
      <AppearanceToggle />
      <main className="project-main content-rise-below">
        <div className="project-grid-format">
          <div id="project-header" className="project-header">
            <img className="project-header-image" src={withBase(projectData.image)} alt={projectData.title} />
            <div className="project-name">
              <ProjectLogo data={projectData} />
              <p className="project-subheading">{projectData.subtitle}</p>
              <p className="project-date">{projectData.date}</p>
            </div>
          </div>
          <div className="project-left">
          </div>
          <article className="project-content no-animation">
            <ScrollReveal variant='rise-below' duration={0.8} amount={"some"}>
              <div dangerouslySetInnerHTML={{ __html: projectBody }} />
            </ScrollReveal>
          </article>
          <div className="project-right">
          </div>
        </div>
      </main>
      <AppFooter />
    </>
  )
}

export default ProjectPost;