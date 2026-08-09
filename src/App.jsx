import { Cake, Facebook, Instagram, Mail, MapPin, Menu, Phone, Star, Twitter, X } from 'lucide-react';
import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import cakeToppersImage from '../images/cake-toppers.jpg';
import edibleDecorationsImage from '../images/edible-decorations.jpg';
import pipingToolsImage from '../images/piping-tools.jpg';
import aboutCake1 from '../images/about-cake-1.png';
import aboutCake2 from '../images/about-cake-2.png';
import aboutCake3 from '../images/about-cake-3.png';
import aboutCake4 from '../images/about-cake-4.jpg';
import aboutCake5 from '../images/about-cake-5.jpg';
import aboutCake6 from '../images/about-cake-6.jpg';
import aboutCake7 from '../images/about-cake-7.jpg';

const galleryItems = [
  { title: 'Cake Toppers & Decorations', image: cakeToppersImage },
  { title: 'Piping Tools & Supplies', image: pipingToolsImage },
  { title: 'Fondant & Edible Decorations', image: edibleDecorationsImage },
];

const aboutImages = [
  { src: aboutCake1, alt: 'Paw Patrol birthday cake' },
  { src: aboutCake2, alt: 'Collection of celebration cakes' },
  { src: aboutCake3, alt: 'Farewell celebration cake' },
  { src: aboutCake4, alt: 'Birthday cakes and decorated cupcakes' },
  { src: aboutCake5, alt: 'Colourful custom birthday cakes' },
  { src: aboutCake6, alt: 'Assorted custom celebration cakes' },
  { src: aboutCake7, alt: 'Collection of elegant birthday cakes' },
];

const testimonials = [
  {
    quote:
      "Amazing selection of cake decorating supplies! I found everything I needed for my daughter's birthday cake. The quality of their accessories is outstanding!",
    author: 'James Odero',
  },
  {
    quote:
      "Best cake accessory shop in Nairobi! Their range of piping tips, fondant tools, and cake toppers is incredible. Great quality and helpful staff!",
    author: 'Emily Wangui',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || '';
    const message = formData.get('message') || '';

    const recipient = 'cakestre11@gmail.com';
    const subject = `Enquiry from ${name} - ${email}`;
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const newWindow = window.open(gmailUrl, '_blank');

    if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      alert('Please allow popups for this site, or your default email client will open.');
    } else {
      alert('Gmail will open in a new tab. Please send the email to complete your enquiry.');
    }

    event.currentTarget.reset();
  };

  return (
    <div className="page-container">
      <div className="blob-background" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <nav className="navbar" aria-label="Main navigation">
        <div className="nav-content">
          <a href="#top" className="logo" onClick={closeMenu}>
            <Cake size={32} />
            <span>Cakestre Delights</span>
          </a>
          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <div id="site-navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#gallery" onClick={closeMenu}>Gallery</a>
            <a href="#testimonials" onClick={closeMenu}>Testimonials</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Everything You Need,
            <br />
            <span className="hero-highlight">To Decorate Perfectly</span>
          </h1>
          <p className="hero-subtitle">
            Premium cake accessories and decorating supplies for every celebration. From cake toppers to piping tools, we have everything to make your cakes stunning.
          </p>
          <a href="#contact" className="cta-button">Shop Accessories</a>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container">
          <div className="glass-card">
            <h2 className="section-title">About Cakestre Delights</h2>
            <div className="about-grid">
              <div className="about-text">
                <p>
                  For over 5 years, Cakestre Delights has been your premier destination for high-quality cake decorating supplies and accessories. Our passion for helping bakers create stunning masterpieces has made us the go-to store for all your cake decorating needs.
                </p>
                <p>
                  We offer an extensive range of cake accessories including cake toppers, piping bags, decorating tips, fondant tools, cake stands, edible decorations, and much more. Our carefully curated collection features both essential basics and premium specialty items.
                </p>
                <p>
                  Whether you're a professional baker, a home enthusiast, or planning a special celebration, we have everything you need to make your cakes look amazing. We also offer custom cakes to complement our accessory range, ensuring a complete solution for your celebration needs.
                </p>
              </div>
              <div className="about-images">
                {aboutImages.map((image) => (
                  <figure className="about-image-item" key={image.src}>
                    <img src={image.src} alt={image.alt} />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery-section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <div className="gallery-item" key={item.title} data-delay={index}>
                <img src={item.image} alt={item.title} />
                <div className="gallery-overlay">
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <h2 className="section-title">Word from our most valued customers</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div className="testimonial-card" key={testimonial.author} data-delay={index}>
                <div className="stars" aria-label="Five star rating">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star key={starIndex} className="star-filled" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.quote}"</p>
                <p className="testimonial-author">- {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get in Touch</h2>
          <div className="contact-grid">
            <div className="contact-info glass-card">
              <h3>Contact Information</h3>
              <div className="contact-items">
                <div className="contact-item">
                  <Phone className="contact-icon" />
                  <div>
                    <p className="contact-label">Phone</p>
                    <p className="contact-value">+254 711 247243</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail className="contact-icon" />
                  <div>
                    <p className="contact-label">Email</p>
                    <p className="contact-value">cakestre11@gmail.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <p className="contact-label">Address</p>
                    <p className="contact-value">Cakestre Delights and Cake accessories, Eastern Bypass, Nairobi, Kenya.</p>
                  </div>
                </div>
              </div>
              <div className="opening-hours">
                <h4>Opening Hours</h4>
                <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                <p>Saturday: 8:30 AM - 6:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            <div className="contact-form-container glass-card">
              <h3>Send Us a Message</h3>
              <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" name="phone" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" required />
                </div>
                <button type="submit" className="submit-button">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <Cake size={32} />
              <span>Cakestre Delights</span>
            </div>
            <div className="social-links">
              <a href="https://www.facebook.com/100075994704595/?locale=nb_NO" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook">
                <Facebook />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="https://x.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="X">
                <Twitter />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Cakestre Delights. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}

export default App;
