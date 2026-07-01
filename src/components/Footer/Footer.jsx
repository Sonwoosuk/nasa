import './Footer.css';

const COLUMNS = [
  {
    title: 'Explore',
    links: ['Missions', 'News', 'Picture of the Day', 'Gallery'],
  },
  {
    title: 'About NASA',
    links: ['History', 'Careers', 'Contact', 'FAQ'],
  },
  {
    title: 'Connect',
    links: ['Twitter / X', 'Instagram', 'YouTube', 'Facebook'],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="nav__logo">
            <span className="nav__logo-mark" />
            <span>NASA</span>
          </div>
          <p>
            National Aeronautics and Space Administration
            <br />
            Washington, D.C.
          </p>
        </div>

        <div className="footer__columns">
          {COLUMNS.map((col) => (
            <div key={col.title} className="footer__col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer__bottom container">
        <span>© 2026 NASA. Fan-made concept renewal for demo purposes.</span>
      </div>
    </footer>
  );
}
