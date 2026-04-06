export default function Footer({ socialLinks, time, date, getSocialIcon }) {
  return (
    <footer className="site-footer-wrap w-full mt-auto">
      <section
        id="contact"
        className="footer w-full flex flex-col sm:flex-row justify-between items-center px-8 py-6 gap-4"
      >
        <div className="footer-brand text-center sm:text-left">
          <p className="footer-kicker">Let&apos;s build something thoughtful</p>
          <h1 className="font-bold text-gray-900 text-center sm:text-left">
            <a
              href="mailto:aashusharma375@gmail.com"
              className="cursor-hover footer-email-link hover:text-blue-600 transition"
            >
              <i className="fa fa-google footer-inline-icon" aria-hidden="true" />
              aashusharma375@gmail.com
            </a>
          </h1>
        </div>

        <div className="footer-links-wrap flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`cursor-hover footer-social-link ${link.className}`}
            >
              <i className={`fa ${getSocialIcon(link.label)} footer-inline-icon`} aria-hidden="true" />
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-meta text-center sm:text-right">
          <p className="text-gray-500 text-sm">
            <i className="fa fa-copyright" aria-hidden="true" /> All rights Reserved 2025
          </p>
          <h4 className="font-light tracking-tighter text-gray-400 text-sm">
            <span>
              Time: <span className="timing" aria-label="Current time">{time}</span>
            </span>{" "}
            |{" "}
            <span>
              Date: <span className="date" aria-label="Current date">{date}</span>
            </span>
          </h4>
        </div>
      </section>
    </footer>
  );
}
