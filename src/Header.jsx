import { useState } from 'react'
import { colors, img } from './data.js'
import { years } from './years.js'

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Header({ query, setQuery, wishCount, cartCount, openPanel }) {
  const [menu, setMenu] = useState(false)
  const jump = (id) => (e) => { e.preventDefault(); setMenu(false); go(id) }
  return (
    <>
      <div className="top">
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>{menu ? '×' : '☰'}</button>
        <img className="logo" src={img('Swatch-Vintage-logo-tagline.png?v=1742792561', 500)} alt="SwatchVintage" />
        <form className="search" onSubmit={(e) => { e.preventDefault(); go('finder') }}>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" aria-label="Search products" />
          <button aria-label="Search"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg></button>
        </form>
        <div className="icons">
          <button aria-label="Account (demo)" onClick={() => openPanel('account')}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-5 4-7 8-7s7 2 8 7" /></svg></button>
          <button onClick={() => openPanel('wish')} aria-label="Wishlist">♡{wishCount > 0 && <sup>{wishCount}</sup>}</button>
          <button onClick={() => openPanel('cart')} aria-label="Cart"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{ verticalAlign: '-3px' }}><path d="M5 8h14l-1 13H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>{cartCount > 0 && <sup>{cartCount}</sup>}</button>
        </div>
      </div>
      <nav className={menu ? 'open' : ''}>
        <div className="shopby">
          <span>Shop by</span>
          <a href="#new" onClick={jump('new')}><b>New Swatch Watches ▸</b><small>Unworn Vintage Models</small></a>
          <a className="on" href="#finder" onClick={jump('finder')}><b>Used Swatch watches ▸</b><small>Pre-Owned &amp; Vintage</small></a>
        </div>
        <div className="links">
          <div className="drop"><a href="#colors" onClick={jump('colors')}>Color ⌄</a>
            <ul>{colors.map(([n, c]) => <li key={n}><a href="#colors" onClick={jump('colors')}><i style={{ background: c }} />{n}</a></li>)}</ul></div>
          <div className="drop"><a href="#finder" onClick={jump('finder')}>Swatch Finder ⌄</a>
            <ul>{years.slice(0, 6).map((y) => <li key={y.year}><a href="#finder" onClick={jump('finder')}>{y.year}</a></li>)}</ul></div>
          <a className="hot" href="#arrivals" onClick={jump('arrivals')}>Browse Preloved</a>
          <a href="#reviews" onClick={jump('reviews')}>Blogs</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); setMenu(false); scrollTo({ top: 1e6, behavior: 'smooth' }) }}>Contact</a>
        </div>
      </nav>
    </>
  )
}
