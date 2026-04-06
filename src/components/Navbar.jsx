export default function Navbar({ navItems, menuOpen, setMenuOpen, onNavigate }) {
  return (
    <nav className="flex px-[1rem] justify-between items-center sm:px-[5rem] sm:justify-around relative">
      <h1 className="sm:font-bold hidden px-3 sm:block">My Portfolio</h1>
      <h1 className="font-bold px-1 sm:hidden">My Portfolio</h1>

      <div className="links gap-6 font-bold hidden sm:flex">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="cursor-hover opacity-45 hover:opacity-100 hover:scale-110 hover:text-blue-500 transition duration-300"
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        id="menu-btn"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        className="cursor-hover mobile-menu-button sm:hidden"
        onClick={() => setMenuOpen((current) => !current)}
      >
        <span className={`menu-bar ${menuOpen ? "is-open" : ""}`} />
        <span className={`menu-bar ${menuOpen ? "is-open" : ""}`} />
        <span className={`menu-bar ${menuOpen ? "is-open" : ""}`} />
      </button>

      <div
        className={`mobile-nav-overlay sm:hidden ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />
      <div className={`mobile-nav-panel sm:hidden ${menuOpen ? "is-open" : ""}`}>
        <div className="mobile-nav-header">
          <h2 className="font-bold text-lg">Navigate</h2>
          <button
            type="button"
            aria-label="Close menu"
            className="cursor-hover mobile-close-button"
            onClick={() => setMenuOpen(false)}
          >
            <i className="fa fa-times" aria-hidden="true" />
          </button>
        </div>

        <div className="mobile-nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="cursor-hover mobile-nav-link"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
