import React from 'react'

const links = [
  { href: '#experience', label: 'experience' },
  { href: '#projects', label: 'projects' },
  { href: '#skills', label: 'skills' },
  { href: '#contact', label: 'contact', pen: true },
]

function Nav() {
  return (
    <header className="topbar">
      <a href="#top" className="wordmark">
        ketan.shah
      </a>
      <nav aria-label="Sections">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={link.pen ? 'pen' : undefined}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Nav
