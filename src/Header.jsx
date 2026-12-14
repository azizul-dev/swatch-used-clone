import { useState } from 'react'
import { colors, img } from './data.js'
import { years } from './years.js'

const eras = [['Latest', 2020, 2099], ['2010s', 2010, 2019], ['2000s', 2000, 2009], ['1990s', 1990, 1999], ['1980s', 1980, 1989]]

// Pull the element a little toward the mouse, then let it spring back.
const magnet = {
  onPointerMove: (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.32}px`
  },
  onPointerLeave: (e) => { e.currentTarget.style.translate = '' },
}

function Mega({ eyebrow, title, action, onAction, children }) {
  return (
    <div className={`mega mega-${title.split(" ")[0]}`}>
      <div className="megahead">
        <div><small>{eyebrow}</small><h4>{title}</h4></div>
        <a href="#" onClick={onAction}>{action} <span>→</span></a>
      </div>
      {children}
    </div>
  )
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Header({ query, setQuery, wishCount, cartCount, openPanel, setYear, setColor }) {
  const [menu, setMenu] = useState(false)
  const [drop, setDrop] = useState(null)
  const close = () => { setMenu(false); setDrop(null) }
  const jump = (id) => (e) => { e.preventDefault(); close(); go(id) }
  const hover = (name) => (e) => e.pointerType === 'mouse' && setDrop(name)
  const toggle = (name) => (e) => { e.preventDefault(); setDrop((d) => (d === name ? null : name)) }
  const item = (label, id, pick) => (
    <li key={label}><a href={`#${id}`} onClick={(e) => { pick?.(); jump(id)(e) }}>{label}</a></li>
  )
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
      <nav className={menu ? 'open' : ''} onPointerLeave={hover(null)} onKeyDown={(e) => e.key === 'Escape' && setDrop(null)}>
        <div className="shopby" onPointerEnter={hover('used')}>
          <span>Shop by</span>
          <a className="magnet" {...magnet} href="#new" onPointerEnter={hover(null)} onClick={jump('new')}><b>New Swatch Watches ↗</b><small>Unworn Vintage Models</small></a>
          <a className="on magnet" {...magnet} href="#finder" onPointerEnter={hover('used')} onClick={jump('finder')}><b>Used Swatch watches ⌄</b><small>Pre-Owned &amp; Vintage</small></a>
        </div>
        <div className="links">
          {[['color', 'Color'], ['finder', 'Swatch Finder']].map(([key, label]) => (
            <button key={key} className={`magnet link${drop === key ? ' open' : ''}`} {...magnet} aria-expanded={drop === key} onPointerEnter={hover(key)} onClick={toggle(key)}>{label} <i className="chev" /></button>
          ))}
          <a className="magnet link hot" {...magnet} href="#arrivals" onPointerEnter={hover(null)} onClick={jump('arrivals')}>Browse Preloved</a>
          <a className="magnet link" {...magnet} href="#reviews" onPointerEnter={hover(null)} onClick={jump('reviews')}>Blogs</a>
          <a className="magnet link" {...magnet} href="#contact" onPointerEnter={hover(null)} onClick={(e) => { e.preventDefault(); close(); scrollTo({ top: 1e6, behavior: 'smooth' }) }}>Contact</a>
        </div>
        {drop === 'used' && (
          <Mega eyebrow="Explore collection" title="Used Swatch" action="View All Used Swatches" onAction={jump('finder')}>
            <ul className="cols4">{['Classic', 'Bold', 'Funky', 'Sporty'].map((n) => item(n, 'new'))}</ul>
          </Mega>
        )}
        {drop === 'color' && (
          <Mega eyebrow="Explore collection" title="Color" action="View all Color" onAction={jump('colors')}>
            <ul className="cols4">{colors.map(([n]) => item(`${n} Colored Preloved Swatches`, 'colors', () => setColor(n)))}</ul>
          </Mega>
        )}
        {drop === 'finder' && (
          <Mega eyebrow="Explore the archive" title="Shop Vintage Swatch by Release Year" action="Browse complete archive" onAction={jump('finder')}>
            <div className="eras">{eras.map(([label, from, to]) => (
              <div key={label}><h5>{label}</h5><ul>{years.filter((y) => y.year >= from && y.year <= to).map((y) => item(y.year, 'finder', () => setYear(y.year)))}</ul></div>
            ))}</div>
            <p className="range"><b>Archive range</b>{Math.min(...years.map((y) => y.year))} — {Math.max(...years.map((y) => y.year))}</p>
          </Mega>
        )}
      </nav>
    </>
  )
}
