import { useState } from "react";
import AppearanceToggle from "../components/AppearanceToggle.jsx";
import AppFooter from "../components/AppFooter.jsx";
import AppNavbar from "../components/AppNavbar.jsx";
import Pagination from "../components/Pagination.jsx";
import projectposts from "../data/projectsData.js";
import ProjectCard from "../components/ProjectCard.jsx";
import '../style/ProjectPages.css';
import FilterEffect from "../components/FilterEffect.jsx";

const ProgramProjects = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(4);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const programPosts = projectposts.filter((post) => post.type === "program");

  const currentPosts = programPosts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <>
      <FilterEffect />
      <AppNavbar />
      <AppearanceToggle />
      <main className="project-home-main">
        <h1 className="top-heading project-page-title">Programs</h1>
        <p className="project-page-title">All the programs, applications, and software I created and produced</p>
        <div className="project-page-grid-container">
          {currentPosts.map((post) => (
            post.type === 'program' ? <ProjectCard key={post.id} {...post} /> : null
          ))}
        </div>
        <Pagination postsPerPage={postsPerPage} totalPosts={programPosts.length} setCurrentPage={setCurrentPage} currentPage={currentPage} />
      </main>
      <AppFooter />
    </>
  )
}

export default ProgramProjects;