import AppNavbar from '../components/AppNavbar.jsx';
import AppearanceToggle from '../components/AppearanceToggle.jsx';
import '../style/Home.css';
import { ScrollReveal } from '../components/ScrollBehaviour.jsx';
import { Link } from "react-router-dom";
import FilterEffect from '../components/FilterEffect.jsx';

export default function Home() {
  const NAV_LINKS = [
    { label: "About Me", to: "/about", info: "Learn more about Bruno Amadi here!" },
    { label: "Blog", to: "/blog", info: "Get updates on Bruno through his blog!" },
    { label: "Programs", to: "/projects/program", info: "View all of Bruno's program projects here!" },
    { label: "Reelhouse", to: "/projects/reelhouse", info: "View all of Bruno's REELHOUSE articles here!" },
  ];

  return (
    <>
      <FilterEffect />
      <AppearanceToggle />
      <main className="home-page-main" style={{ overflowX: "hidden" }}>
        {/* Replace home-page-opener with a custom SVG logo*/}
        <ScrollReveal variant='rise-below' amount={0.6}>
          <div className='home-page-opener'>
            <h1>Bruno Amadi</h1>
          </div>
        </ScrollReveal>
        <ScrollReveal variant='rise-above' amount={0.6}>
          <div className="floating-area">
            {NAV_LINKS.map((link) => {
              return (
                <div key={link.to} className="floating-section">
                  <Link to={link.to} className="floating-element">
                    {link.label}
                    <div className="floating-box">{link.info}</div>
                  </Link>
                </div>
              )
            })}
          </div>
        </ScrollReveal>
      </main>
    </>
  )
};

