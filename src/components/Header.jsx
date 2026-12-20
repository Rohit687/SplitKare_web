import { useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Header({ currentPath = '/' }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/">
          <img src="/images/app-icon.png" alt="Splitkare logo" />
          <span>
            Split<span>Kare</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav className={`nav-links${open ? ' open' : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={currentPath === link.href || (link.href !== '/' && currentPath.startsWith(link.href)) ? 'active' : ''}
            >
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary" href="/download">
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
