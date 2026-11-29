export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-mark">Kanishka<span className="brand-period">.</span></p>
        <p className="footer-note">Made with curiosity, somewhere in the present.</p>
        <div className="footer-links">
          <a href="https://github.com/Ksh-16" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://linkedin.com/in/kanishka-sharma-5933a436a/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="/Kanishka-Resume.pdf" download>Resume <span aria-hidden="true">↓</span></a>
        </div>
        <span className="footer-year mono">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
