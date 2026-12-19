import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Menu, Instagram, MessageCircle } from 'lucide-react';
import './style.css';

const pieces = [
  { name: 'The Aveline Gown', type: 'Signature couture · Hand embellished', price: '$4,800', image: 'https://images.unsplash.com/photo-1594552072238-b8a33785b9cd?auto=format&fit=crop&w=1000&q=85' },
  { name: 'The Celeste Dress', type: 'Modern romance · Made to order', price: '$3,950', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85' },
  { name: 'The Seraphina Gown', type: 'Atelier exclusive · Bespoke finish', price: '$5,600', image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85' }
];

function App() {
  return <main>
    <div className="topline">COMPLIMENTARY PRIVATE CONSULTATIONS · WORLDWIDE SHIPPING</div>
    <header className="nav">
      <a className="wordmark" href="#">THE GREAT <span>IMRAN</span></a>
      <nav><a href="#collection">COLLECTION</a><a href="#atelier">THE ATELIER</a><a href="#consultation">CONSULTATION</a></nav>
      <a className="nav-cta" href="#collection">EXPLORE <ArrowUpRight size={14}/></a>
      <button className="mobile-menu" aria-label="Menu"><Menu/></button>
    </header>

    <section className="hero">
      <img className="hero-image" src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90" alt="Bride in an elegant couture gown" />
      <div className="hero-shade"></div>
      <div className="hero-copy">
        <p className="eyebrow light">BRIDAL COUTURE · EST. WITH LOVE</p>
        <h1>A moment.<br/><i>Forever.</i></h1>
        <p className="hero-sub">For the woman who was never made to blend in.</p>
        <a className="light-link" href="#collection">DISCOVER THE COLLECTION <ArrowUpRight size={16}/></a>
      </div>
      <div className="hero-index">01 — 03 <span></span> COUTURE STORIES</div>
      <div className="hero-side">MADE TO BE REMEMBERED</div>
    </section>

    <div className="ticker"><div>THE ART OF THE UNFORGETTABLE <b>✳</b> MADE FOR YOUR FOREVER <b>✳</b> THE ART OF THE UNFORGETTABLE <b>✳</b> MADE FOR YOUR FOREVER <b>✳</b></div></div>

    <section className="intro" id="atelier">
      <p className="eyebrow">A DIFFERENT KIND OF BRIDAL</p>
      <h2>Not simply a dress.<br/><i>Your once-in-a-lifetime feeling.</i></h2>
      <p className="intro-text">Every stitch tells a story. Every detail has a purpose. Discover bridal pieces created with imagination, precision and a devotion to the extraordinary.</p>
      <a className="text-link" href="#consultation">MEET YOUR ATELIER <ArrowUpRight size={15}/></a>
    </section>

    <section className="collection" id="collection">
      <div className="section-head"><div><p className="eyebrow">THE EDIT · 2026</p><h2>Pieces to <i>fall for.</i></h2></div><a className="text-link" href="#consultation">VIEW ALL ENQUIRIES <ArrowUpRight size={15}/></a></div>
      <div className="products">{pieces.map((p, i) => <article className="product" key={p.name}>
        <a className="product-image" href="#consultation"><img src={p.image} alt={p.name}/><span className="product-number">0{i+1}</span><span className="image-arrow"><ArrowUpRight/></span></a>
        <div className="product-info"><div><h3>{p.name}</h3><p>{p.type}</p></div><strong>{p.price}</strong></div>
      </article>)}</div>
      <p className="price-note">Prices shown in USD. Bespoke customisation may affect the final price.</p>
    </section>

    <section className="statement">
      <img src="https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1800&q=85" alt="Elegant bridal editorial" />
      <div className="statement-panel"><p className="eyebrow light">THE GREAT IMRAN EXPERIENCE</p><h2>Your story.<br/><i>Our craft.</i></h2><p>From the first sketch to the final fitting, your bridal journey deserves the rarest attention.</p><a className="light-link" href="#consultation">DISCOVER THE EXPERIENCE <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="consult" id="consultation">
      <p className="eyebrow">BEGIN YOUR STORY</p>
      <h2>Let's create your <i>forever.</i></h2>
      <p>Whether you have found your dress or are dreaming of something entirely your own, our team would love to hear from you.</p>
      <div className="consult-actions"><a className="dark-button" href="https://wa.me/?text=Hello%20The%20Great%20Imran%2C%20I%20would%20like%20a%20private%20bridal%20consultation."><MessageCircle size={16}/> BOOK A PRIVATE CONSULTATION</a><a className="text-link" href="#collection">SHOP THE COLLECTION <ArrowUpRight size={15}/></a></div>
    </section>

    <footer><a className="wordmark" href="#">THE GREAT <span>IMRAN</span></a><p>BRIDAL COUTURE, WITHOUT COMPROMISE.</p><div className="footer-right"><a href="https://instagram.com"><Instagram size={17}/></a><span>© 2026 THE GREAT IMRAN</span></div></footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
