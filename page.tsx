"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type CSSProperties } from "react";
import { products, type Product } from "@/data/products";

const ProductCan = dynamic(() => import("@/components/ProductCan"), { ssr: false, loading: () => <div className="can-loading" /> });

type CartLine = { product: Product; quantity: number };

export default function Home() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setCartOpen(false); setMenuOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function addToCart(product: Product) {
    setCart((current) => {
      const found = current.find((line) => line.product.id === product.id);
      return found
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function changeQuantity(id: string, delta: number) {
    setCart((current) => current.map((line) => line.product.id === id ? { ...line, quantity: line.quantity + delta } : line).filter((line) => line.quantity > 0));
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Fizz and Form home">F<span>·</span>F</a>
        <nav className={menuOpen ? "main-nav main-nav--open" : "main-nav"}>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
        </nav>
        <div className="header-actions">
          <button className="cart-trigger" onClick={() => setCartOpen(true)}>Bag <span>{count}</span></button>
          <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? "CLOSE" : "MENU"}</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-topline"><span>GOOD THINGS / GOOD ENERGY</span><span>EST. 2026 — MADE TO MOVE</span></div>
        <div className="hero-copy hero-copy--left"><span className="eyebrow">A FRESH TAKE ON THE EVERYDAY</span><h1>MAKE<br/><em>ROOM</em><br/>FOR MORE.</h1></div>
        <div className="hero-can-wrap"><div className="hero-orbit hero-orbit--one"/><div className="hero-orbit hero-orbit--two"/><ProductCan color={products[0].accent} title={products[0].label.replace("\n", " ")} scale={1.12}/></div>
        <div className="hero-copy hero-copy--right"><p>Not just another product.<br/>A little reminder to<br/><strong>feel everything.</strong></p><a className="round-link" href="#shop">DISCOVER<br/>THE DUO <span>↘</span></a></div>
        <div className="hero-bottomline"><span>BRIGHT IDEAS. BETTER DAYS.</span><span className="scroll-note">SCROLL TO EXPLORE ↓</span><span>01 — 04</span></div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-head"><span className="eyebrow">02 / THE EXPERIENCE</span><span className="section-note">A LITTLE DIFFERENT BY DESIGN</span></div>
        <div className="experience-stage">
          <div className="ingredient ingredient--left">✳</div><div className="ingredient ingredient--right">✺</div>
          <div className="experience-word experience-word--top">FRESH</div>
          <div className="experience-can"><ProductCan color={products[activeProduct].accent} title={products[activeProduct].label.replace("\n", " ")} scale={0.96}/></div>
          <div className="experience-word experience-word--bottom">FEELING.</div>
          <p className="experience-caption">GOOD DESIGN. GOOD INGREDIENTS.<br/>A BETTER KIND OF EVERYDAY.</p>
        </div>
        <div className="experience-footer"><p>Two distinct expressions.<br/>One simple idea: make every day<br/>feel a little more alive.</p><div className="flavour-controls"><button onClick={() => setActiveProduct((activeProduct + products.length - 1) % products.length)} aria-label="Previous product">←</button><span>0{activeProduct + 1} <i>/</i> 0{products.length}</span><button onClick={() => setActiveProduct((activeProduct + 1) % products.length)} aria-label="Next product">→</button></div></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="shop-heading"><div><span className="eyebrow">03 / THE GOOD STUFF</span><h2>MEET YOUR<br/><em>NEW FAVOURITES.</em></h2></div><p>Two picks. Zero overthinking.<br/>Find the one that feels like you.</p></div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id} style={{ "--product-accent": product.accent } as CSSProperties}>
              <div className="product-card-top"><span>{product.eyebrow}</span><span>0{index + 1} / 02</span></div>
              <div className="product-art"><div className="product-halo"/><ProductCan color={product.accent} title={product.label.replace("\n", " ")} scale={0.73} compact/><span className="product-stamp">THE<br/>FEEL-GOOD<br/>THING</span></div>
              <div className="product-meta"><div><h3>{product.name}</h3><p>{product.description}</p></div><strong>₹{product.price}</strong></div>
              <button className="add-button" onClick={() => addToCart(product)}>ADD TO BAG <span>+</span></button>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="story-visual"><div className="story-sun"/><div className="story-circle story-circle--a"/><div className="story-circle story-circle--b"/><span className="story-vertical">A NOTE FROM US TO YOU</span><span className="story-big-type">LIVE<br/><i>A</i><br/>LITTLE.</span><span className="story-scribble">✳</span></div>
        <div className="story-copy"><span className="eyebrow">04 / OUR STORY</span><h2>MADE WITH<br/>INTENTION.<br/><em>MEANT FOR LIFE.</em></h2><p>We believe the everyday deserves a little more imagination. More colour. More curiosity. More moments that make you pause and smile.</p><p>That belief is where we begin. Thoughtful details, a playful spirit and products designed to bring a fresh point of view to your day.</p><a className="text-link" href="#shop">GET TO KNOW THE DUO <span>↗</span></a></div>
      </section>

      <footer className="site-footer"><div className="footer-top"><a className="footer-logo" href="#top">F<span>·</span>F</a><p>MAKE ROOM<br/>FOR MORE.</p><a href="#top" className="back-top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 FIZZ / FORM — DEMO BRAND</span><span>MADE FOR THE CURIOUS.</span><span>INSTAGRAM ↗</span></div></footer>

      {cartOpen && <div className="cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" aria-label="Shopping bag">
          <div className="cart-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>THE BAG <sup>{count}</sup></h2></div><button className="close-cart" onClick={() => setCartOpen(false)} aria-label="Close bag">×</button></div>
          {cart.length === 0 ? <div className="empty-cart"><span>✳</span><h3>IT'S A LITTLE<br/>EMPTY IN HERE.</h3><p>Your next favourite is waiting.</p><button className="add-button" onClick={() => { setCartOpen(false); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}>EXPLORE THE DUO <span>↗</span></button></div> : <>
            <div className="cart-lines">{cart.map(({ product, quantity }) => <div className="cart-line" key={product.id}><div className="cart-thumb" style={{ background: product.accent }}><span>{product.label.replace("\n", " ")}</span></div><div className="cart-line-info"><h3>{product.name}</h3><p>₹{product.price}</p><div className="quantity-control"><button onClick={() => changeQuantity(product.id, -1)} aria-label="Decrease quantity">−</button><span>{quantity}</span><button onClick={() => changeQuantity(product.id, 1)} aria-label="Increase quantity">+</button></div></div><strong>₹{product.price * quantity}</strong></div>)}</div>
            <div className="cart-summary"><div><span>SUBTOTAL</span><strong>₹{subtotal}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="checkout-button" onClick={() => alert("Demo cart only — connect your commerce checkout to accept orders.")}>CONTINUE TO CHECKOUT <span>↗</span></button><button className="continue-shopping" onClick={() => setCartOpen(false)}>CONTINUE SHOPPING</button></div>
          </>}
        </aside>
      </div>}
    </main>
  );
}
