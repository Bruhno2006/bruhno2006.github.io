import '../style/AppFooter.css';
import { Link, Mail } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';

function AppFooter() {
  return (
    <footer>
      <div className="footer-line" />
      <div className="footer-container">
        <div>
          <section className="footer-row">
            <li className="footer-col">
              <h3>Look Around</h3>
              {[
                { text: "About ", link: "/about" },
                { text: "Blog", link: "/blog" },
                { text: "Projects", link: "/projects" },
              ].map(({ text, link }, i) => {
                return (
                  <a key={i} href={link} target='_parent' className="footer-link">
                    <ul>
                      <span className="footer-link-name">{text}</span>
                    </ul>
                  </a>
                );
              })}
            </li>
            <li className="footer-col">
              <h3>Contact Me!</h3>
              {[
                { icon: <Mail size={30} />, text: "brunoamadibusiness@gmail.com", link: "mailto:brunoamadibusiness@gmail.com" },
                { icon: <Link size={30} />, text: "LinkedIn", link: "https://www.linkedin.com/in/bruno-amadi/" },
              ].map(({ icon, text, link }, i) => {
                return (
                  <a key={i} href={link} target='_blank' className="footer-link">
                    <ul>
                      <span className="footer-link-icon">{icon}</span>
                      <span className="footer-link-name">{text}</span>
                    </ul>
                  </a>
                );
              })}
            </li>
            <li>
              <h3>View My Projects</h3>
              {[
                { icon: <SiGithub size={30} />, text: "GitHub", link: "https://github.com/Bruhno2006" },
              ].map(({ icon, text, link }, i) => {
                return (
                  <a key={i} href={link} target='_blank' className="footer-link">
                    <ul>
                      <span className="footer-link-icon">{icon}</span>
                      <span className="footer-link-name">{text}</span>
                    </ul>
                  </a>
                );
              })}
            </li>
            <li>
              <h3>Current Projects</h3>
              {[
                {text: "Reelhouse Issue 7 Article", link: "/projects/reelhouse/reelhouse-issue-7-article"},
                {text: "JUMPER MAN", link: "/projects/program/jumper-man-project"},
              ].map(({ text, link }, i) => {
                return (
                  <a key={i} href={link} target='_parent' className="footer-link">
                    <ul>
                      <span className="footer-link-name">{text}</span>
                    </ul>
                  </a>
                );
              })}
            </li>
          </section>
        </div>
      </div>
    </footer>
  );
}

export default AppFooter;