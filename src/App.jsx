import { useEffect, useState } from 'react'
import Header from './Header.jsx'
import { Moods, Colors, YearFinder, Arrivals, Reviews } from './Sections.jsx'
import { collections, perks, trust, img } from './data.js'

export default function App() {
  const [query, setQuery] = useState('')
  const [wish, setWish] = useState([])
  const [cart, setCart] = useState([])
  const [toast, setToast] = useState('')
  const [panel, setPanel] = useState(null)
  const [top, setTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 700)
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const shop = {
    query, wish,
    toggleWish: (name) => setWish((w) => (w.includes(name) ? w.filter((n) => n !== name) : [...w, name])),
    add: (name, price) => { setCart((c) => [...c, [name, price]]); setToast('Added to cart (demo)') },
  }

  return (
    <>
      <Header query={query} setQuery={setQuery} wishCount={wish.length} cartCount={cart.length} openPanel={setPanel} />
      <main>
        <section className="hero">
          <img src={img('Screenshot_2026-07-09_at_4.12.21_PM.png?v=1783591966', 2000)} alt="Vintage Swatch worn with denim" />
          <div>
            <p className="eyebrow">Pre-loved. Authentic. Timeless.</p>
            <h1>Wear a Piece of History</h1>
            <p>From colorful classics to rare finds, browse our collection of pre-loved authentic vintage Swatch watches and rediscover an icon that never goes out of style.</p>
          </div>
        </section>
        <Moods />
        <Colors />
        <YearFinder {...shop} />
        <section className="wrap center">
          <p className="eyebrow red">Beyond pre-loved.</p>
          <h2 className="caps">New Swatch Watches, Straps &amp; Care</h2>
          <p className="lead">Explore new-in-box Swatch watches, replacement straps, accessories and practical care guides.</p>
          <div className="trio">
            {collections.map(([title, text, cta, pic]) => (
              <a className="tile" href="#" key={title} onClick={(e) => e.preventDefault()}>
                <img loading="lazy" src={img(pic, 900)} alt="" />
                <span><b>{title}</b><small>{text}</small><i>{cta} →</i></span>
              </a>
            ))}
          </div>
        </section>
        <section className="wrap trio center">
          {perks.map(([icon, title, text]) => (
            <div key={title}><img className="perk" loading="lazy" src={img(icon, 120)} alt="" /><h3>{title}</h3><p>{text}</p></div>
          ))}
        </section>
        <Arrivals {...shop} />
        <section className="banner">
          <img loading="lazy" src={img('read-blogs-3_e73e4e0f-346b-4960-bb9f-d431539c39a6.png?v=1784113551', 1500)} alt="Read our blogs" />
        </section>
        <Reviews />
        <section className="trust">
          {trust.map(([icon, title, text]) => (
            <div key={title}><img loading="lazy" src={img(icon, 80)} alt="" /><span><b>{title}</b>{text}</span></div>
          ))}
        </section>
      </main>
      <Footer notify={setToast} />

      {panel && (
        <div className="overlay" onClick={() => setPanel(null)}>
          <aside onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setPanel(null)} aria-label="Close">×</button>
            <h3>{{ cart: 'Your cart', wish: 'Wishlist', account: 'Account', chat: 'Chat' }[panel]}</h3>
            {(panel === 'cart' ? cart : panel === 'wish' ? wish.map((n) => [n]) : []).map(([n, p], i) => (
              <p className="line" key={i}>{n}{p && <b>Tk {p}</b>}</p>
            ))}
            {(panel === 'cart' || panel === 'wish') && !(panel === 'cart' ? cart : wish).length && <p>Nothing here yet.</p>}
            {panel === 'account' && <p>Sign-in is not part of this practice clone.</p>}
            {panel === 'chat' && <p>Chat is a demo. No messages are sent.</p>}
            <small>Demo only. Nothing is sold.</small>
          </aside>
        </div>
      )}
      <button className="chat" onClick={() => setPanel('chat')}>💬 Chat</button>
      {toast && <div className="toast" role="status">{toast}</div>}
      {top && <button className="totop" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}
    </>
  )
}

function Footer({ notify }) {
  return (
    <footer>
      <div className="brand"><img src={img('Swatch-Vintage-logo-tagline_d53220e6-e945-4ef3-ace8-25c5ef351223.avif?v=1792828583', 400)} alt="SwatchVintage" />
        <p>Original watches. Remarkable stories. Always unmistakably Swatch.</p></div>
      <div className="cols">
        <div><h4>Used Swatch Collection</h4><p>Discover authentic used Swatch watches selected for collectors and enthusiasts. Every piece is inspected and prepared to help you find the right vintage style.</p>
          <div className="social">{['f', '◎'].map((x, i) => <a key={x} href="#" aria-label={['Facebook', 'Instagram'][i]} onClick={(e) => e.preventDefault()}>{x}</a>)}</div></div>
        <div><h4>Information</h4>{['Privacy Policy', 'Shipping Policy', 'Refund Policy', 'Terms of Service', 'Contact Information'].map((l) => <a key={l} href="#" onClick={(e) => e.preventDefault()}>{l}</a>)}</div>
        <div><h4>Company Information</h4><p>Demo company details<br />Not a real store</p></div>
        <div><h4>Stay Updated</h4><p>Get notified about newly listed used Swatches and special offers.</p>
          <form onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); notify('Demo form: nothing was sent') }}>
            <input type="email" required placeholder="Enter your email" aria-label="Email" /><button aria-label="Subscribe">→</button>
          </form></div>
      </div>
      <ul className="pay" aria-label="Payment methods">{['AMEX', 'Apple Pay', 'Bancontact', 'G Pay', 'iDEAL', 'Maestro', 'Mastercard', 'PayPal', 'Shop Pay', 'VISA'].map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="note">Practice clone for a recruitment assessment. Not affiliated with SwatchVintage.</p>
    </footer>
  )
}
