import { useState } from "react";
import AppearanceToggle from "../components/AppearanceToggle.jsx";
import AppFooter from "../components/AppFooter.jsx";
import AppNavbar from "../components/AppNavbar.jsx";
import Pagination from "../components/Pagination.jsx";
import projectposts from "../data/projectsData.js";
import ProjectCard from "../components/ProjectCard.jsx";
import '../style/ProjectPages.css';
import FilterEffect from "../components/FilterEffect.jsx";

const ReelhouseProjects = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(6);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const reelhousePosts = projectposts.filter((post) => post.type === "reelhouse");

  const currentPosts = reelhousePosts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <>
      <FilterEffect />
      <AppNavbar />
      <AppearanceToggle />
      <main className="project-home-main">
        <h1 className="top-heading project-page-title">Reelhouse</h1>
        <p className="project-page-title">All the articles I've pitched and wrote for REELHOUSE, UK's student film and TV magazine!</p>
        <div className="project-page-grid-container">
          {currentPosts.map((post) => (
            <ProjectCard key={post.id} {...post} />
          ))}
        </div>
        <Pagination postsPerPage={postsPerPage} totalPosts={reelhousePosts.length} setCurrentPage={setCurrentPage} currentPage={currentPage} />
      </main>
      <AppFooter />
    </>
  )
}

export default ReelhouseProjects;