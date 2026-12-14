import { useEffect, useState } from 'react'
import Header from './Header.jsx'
import { Moods, Colors, YearFinder, Arrivals, Reviews } from './Sections.jsx'
import { collections, perks, trust, img } from './data.js'

export default function App() {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState(2016)
  const [color, setColor] = useState('Black')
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
      <Header query={query} setQuery={setQuery} wishCount={wish.length} cartCount={cart.length} openPanel={setPanel} setYear={(y) => { setQuery(''); setYear(y) }} setColor={setColor} />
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
        <Colors active={color} setActive={setColor} />
        <YearFinder {...shop} year={year} setYear={setYear} />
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

const socials = [
  ['Facebook', <path fill="currentColor" d="M14 8h3V4h-3c-3 0-4 2-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5c0-.4.3-.5.5-.5z" />],
  ['Instagram', <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" /></g>],
]
const pay = [['AMEX', '#1f72cd', '#fff'], [' Pay', '#fff', '#000'], ['Banc', '#fff', '#005498'], ['blik', '#111', '#fff'], ['G Pay', '#fff', '#3c4043'], ['iDEAL', '#ffe58a', '#c06'], ['●●', '#fff', '#2f7de1'], ['●●', '#111', '#f79e1b'], ['MB WAY', '#fff', '#c1121f'], ['PayPal', '#fff', '#003087'], ['shop', '#5a31f4', '#fff'], ['TWINT', '#000', '#fff'], ['UnionPay', '#0a6b7c', '#fff'], ['VISA', '#1434cb', '#fff']]
const stop = (e) => e.preventDefault()

function Social() {
  return socials.map(([name, icon]) => <a key={name} href="#" aria-label={name} onClick={stop}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></a>)
}

function Footer({ notify }) {
  return (
    <footer>
      <div className="brand"><img src={img('Swatch-Vintage-logo-tagline_d53220e6-e945-4ef3-ace8-25c5ef351223.avif?v=1792828583', 500)} alt="SwatchVintage" />
        <p>Original watches. Remarkable stories. Always unmistakably Swatch.</p></div>
      <div className="cols">
        <div><h4>Used Swatch Collection</h4><p>Discover authentic used Swatch watches selected for collectors and enthusiasts. Every piece is inspected and prepared to help you find the right vintage style.</p>
          <div className="social"><Social /></div></div>
        <div><h4>Information</h4>{['Privacy Policy', 'Shipping Policy', 'Refund Policy', 'Terms of Service', 'Contact Information', 'Order Support Center'].map((l) => <a key={l} href="#" onClick={stop}>{l}</a>)}</div>
        <div><h4>Company Information</h4><p>Demo Company<br />1 Example Street<br />0000 Sample City<br />VAT: not a real business<br />E-mail:<br />contact@example.com</p></div>
        <div><h4>Stay Updated</h4><p>Get notified about newly listed used Swatches and special offers.</p>
          <form onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); notify('Demo form: nothing was sent') }}>
            <span aria-hidden="true">✉</span><input type="email" required placeholder="Enter your email" aria-label="Email" /><button aria-label="Subscribe">→</button>
          </form></div>
      </div>
      <div className="bottom">
        <span>© Practice clone 2026</span>
        <button className="follow" onClick={() => notify('Demo button: nothing was followed')}>♡ Follow on <b>shop</b></button>
        <div className="paybox"><Social />
          <ul aria-label="Payment methods">{pay.map(([label, bg, fg], i) => <li key={i} style={{ background: bg, color: fg }}>{label}</li>)}</ul></div>
      </div>
      <p className="note">Practice clone for a recruitment assessment. Not affiliated with SwatchVintage.</p>
    </footer>
  )
}
