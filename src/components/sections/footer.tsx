import { profile, socialLinks } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-inner">
        <p>© 2026 <strong>{profile.name}</strong></p>
        <div>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">CV English</a>
          <a href={profile.resumeIdUrl} target="_blank" rel="noreferrer" hrefLang="id">CV Indonesia</a>
          <span className="footer-separator">|</span>
          {socialLinks.map((social, index) => (
            <span className="footer-social" key={social.label}>
              {index > 0 && <span className="footer-separator">·</span>}
              <a href={social.href} target="_blank" rel="noreferrer">{social.label}</a>
            </span>
          ))}
          <span className="footer-separator">|</span>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
