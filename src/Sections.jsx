import { useRef, useState } from 'react'
import { moods, colors, arrivals, reviews, img } from './data.js'
import { years } from './years.js'

export function Moods() {
  return (
    <section className="moods" id="new">
      <h2>Find Your Swatch Mood</h2>
      <p className="lead">From timeless classics to loud collector pieces, explore vintage Swatches by the energy they bring to your wrist.</p>
      <div className="moodgrid">
        {moods.map((m) => (
          <article key={m.name} className={m.wide ? 'wide' : ''} style={{ background: m.color, '--tilt': `${m.tilt}deg` }}>
            <img loading="lazy" src={img(m.pic)} alt={`${m.name} Swatch`} />
            <div><h3>{m.name}</h3><p>{m.text}</p><a href="#finder">Explore {m.name} →</a></div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Colors() {
  const [active, setActive] = useState('Black')
  return (
    <section className="wrap center" id="colors">
      <h2>Discover By Color</h2>
      <p className="lead">Explore vintage Swatch watches by color and find the perfect tone for your wrist or collection.</p>
      <div className="swatches">
        {colors.map(([name, c, text]) => (
          <button key={name} className={active === name ? 'on' : ''} aria-pressed={active === name} onClick={() => setActive(name)}>
            <i style={{ background: c }} /><b>{name}</b><span>{text}</span>
          </button>
        ))}
        <button><i className="rainbow" /><b>All Colors</b><span>Explore the full vintage Swatch color archive.</span></button>
      </div>
    </section>
  )
}

function Card({ name, price, pic, tag, wish, toggleWish, add }) {
  const liked = wish.includes(name)
  return (
    <article className="card">
      <button className={liked ? 'tag liked' : 'tag'} onClick={() => toggleWish(name)} aria-pressed={liked}>{liked ? '♥' : '♡'} {tag}</button>
      <div className="pic"><img loading="lazy" src={img(pic, 500)} alt={name} /></div>
      <h4>{name}</h4>
      <p>Tk {price}</p>
      <button className="add" onClick={() => add(name, price)}>Add to cart</button>
    </article>
  )
}

const match = (name, q) => name.toLowerCase().includes(q.trim().toLowerCase())

export function YearFinder({ query, ...shop }) {
  const [year, setYear] = useState(2016)
  const chips = useRef(null)
  const current = years.find((y) => y.year === year)
  const found = query.trim()
    ? [...new Map(years.flatMap((y) => y.items.map((i) => [i[0], [...i, y.year]]))).values()].filter((i) => match(i[0], query))
    : current.items.map((i) => [...i, year])
  const slide = (d) => chips.current.scrollBy({ left: d * 300, behavior: 'smooth' })
  return (
    <section className="finder" id="finder">
      <p className="eyebrow red">Swatch Finder</p>
      <h2>Find Vintage Swatch Watches by Year</h2>
      <p className="lead">Choose a release year, then browse the watches that match the exact production period you want.</p>
      <div className="box">
        <p className="eyebrow red">{query.trim() ? `${found.length} results for "${query}"` : `${current.count} watches available from ${year}`}</p>
        <h3>Swatch watches from {query.trim() ? 'your search' : year}</h3>
        <label>Choose production year
          <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {years.map((y) => <option key={y.year} value={y.year}>{y.year} ({y.count})</option>)}
          </select>
        </label>
        <div className="chiprow">
          <button onClick={() => slide(-1)} aria-label="Previous years">←</button>
          <div ref={chips}>{years.map((y) => (
            <button key={y.year} className={y.year === year ? 'on' : ''} onClick={() => setYear(y.year)}>{y.year}<em>{y.count}</em></button>
          ))}</div>
          <button onClick={() => slide(1)} aria-label="Next years">→</button>
        </div>
        <div className="grid">
          {found.map(([name, price, pic, y]) => <Card key={name} name={name} price={price} pic={pic} tag={y} {...shop} />)}
        </div>
      </div>
    </section>
  )
}

export function Arrivals({ query, ...shop }) {
  const list = arrivals.filter((a) => match(a[0], query))
  return (
    <section className="arrivals" id="arrivals">
      <h2>Just Arrived</h2>
      <p className="lead">Freshly curated pre-owned Swatch watches from the 80s, 90s, and beyond.</p>
      <div className="grid">
        {list.map(([name, price, pic]) => <Card key={name} name={name} price={price} pic={pic} tag="Just arrived" {...shop} />)}
      </div>
      {!list.length && <p className="lead">No new arrivals match your search.</p>}
      <a className="cta" href="#finder">View all new arrivals</a>
    </section>
  )
}

export function Reviews() {
  return (
    <section className="reviewsec center" id="reviews">
      <p className="eyebrow red">Collector stories</p>
      <h2>Loved By Vintage Swatch Collectors</h2>
      <p className="lead">Discover why collectors around the world trust SwatchVintage for rare nostalgic pieces.</p>
      <p><b>Reviews from Etsy</b></p>
      <div className="marquee">
        <div className="track">
          {[0, 1].map((copy) => (
            <div className="group" key={copy} aria-hidden={copy === 1}>
              {[...reviews, ...reviews].map(([name, role, text], i) => (
                <blockquote key={i} aria-hidden={i >= reviews.length || undefined}>
                  <span className="badge">Etsy review</span>
                  <strong>{name}</strong><small>{role}</small><span className="stars">★★★★★</span><p>“{text}”</p>
                </blockquote>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
