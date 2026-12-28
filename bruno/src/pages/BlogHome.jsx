import { useState } from 'react';
import blogposts from '../data/postsData.js';
import AppNavbar from '../components/AppNavbar.jsx';
import AppearanceToggle from '../components/AppearanceToggle.jsx';
import AppFooter from '../components/AppFooter.jsx';
import BlogCard from '../components/BlogCard.jsx';
import Pagination from '../components/Pagination.jsx';
import FilterEffect from '../components/FilterEffect.jsx';
import '../style/BlogHome.css';

const BlogHome = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(6);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const currentPosts = blogposts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <>
      <FilterEffect />
      <AppNavbar />
      <AppearanceToggle />
      <main className="blog-main">
        <h1 className="top-heading blog-home-title">Blog</h1>
        <div className="grid-container">
          {currentPosts.map((post) => (
            <BlogCard key={post.id} {...post} />
          ))}
        </div>
        <Pagination postsPerPage={postsPerPage} totalPosts={blogposts.length} setCurrentPage={setCurrentPage} currentPage={currentPage} />
      </main>
      <AppFooter />
    </>
  );
};

export default BlogHome;