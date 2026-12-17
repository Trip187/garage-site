import React, { useEffect, useRef, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../utils/firebase";
import { Link } from "react-router-dom";
import "../layout.css"; // trimmed version — see note at bottom

// Replaces the 3 hardcoded <div class="hero-image position-X"> blocks
const HERO_IMAGES = [
  { src: `${process.env.PUBLIC_URL}/images/cargarage.avif`, alt: "Garage" },
  {
    src: `${process.env.PUBLIC_URL}/images/paintBooth.webp`,
    alt: "Paint Booth",
  },
  {
    src: `${process.env.PUBLIC_URL}/images/wheelAlignment.avif`,
    alt: "Wheel Alignment",
  },
];

const SERVICES = [
  {
    id: 1,
    name: "Oil Change",
    image: `${process.env.PUBLIC_URL}/images/oil_change.jpg`,
  },
  {
    id: 2,
    name: "Car Painting",
    image: `${process.env.PUBLIC_URL}/images/paintBooth.webp`,
  },
  {
    id: 3,
    name: "Engine Diagnostics",
    image: `${process.env.PUBLIC_URL}/images/engine_diagnostics.jpg`,
  },
  {
    id: 4,
    name: "Wheel Alignment",
    image: `${process.env.PUBLIC_URL}/images/tire_replacement.jpg`,
  },
];

function HomePage() {
  // --- index.js: rotates which image sits in position-1/2/3 every 3s ---
  const [order, setOrder] = useState([0, 1, 2]); // indices into HERO_IMAGES

  useEffect(() => {
    const interval = setInterval(() => {
      // same rotation as the original: pos1->pos3, pos2->pos1, pos3->pos2
      setOrder(([p1, p2, p3]) => [p2, p3, p1]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // --- services: cycle one image at a time, every 3s ---
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % SERVICES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // --- aboutUs.js: IntersectionObserver toggling "in-view" on scroll ---
  const animatedRefs = useRef([]);

  const registerAnimatedRef = (el) => {
    if (el && !animatedRefs.current.includes(el)) {
      animatedRefs.current.push(el);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.1 },
    );

    animatedRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // --- contact form: was raw jQuery/DOM, now controlled inputs ---
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await addDoc(collection(db, "contactMessages"), {
        ...form,
        createdAt: serverTimestamp(),
      });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Contact form failed:", err);
      setStatus("error");
    }
  };

  return (
    <>
      {/* NAVBAR intentionally omitted — handled by your Navbar component */}

      <section className="hero">
        <div className="hero-container">
          <h1>Welcome to Our Garage</h1>
          <p>Your trusted partner for all automotive needs.</p>
        </div>

        <div className="hero-images">
          {order.map((imgIndex, posIdx) => {
            const image = HERO_IMAGES[imgIndex];
            return (
              <div
                key={image.src}
                className={`hero-image position-${posIdx + 1}`}
              >
                <img src={image.src} alt={image.alt} />
              </div>
            );
          })}
        </div>
      </section>

      <section id="about" className="about-us">
        <h1 ref={registerAnimatedRef} className="animate-header-on-scroll">
          About Us
        </h1>
        <div className="about-us-container">
          <p ref={registerAnimatedRef} className="para1about_Text">
            We are a team of experienced mechanics dedicated to providing
            high-quality automotive services.
          </p>
          <p ref={registerAnimatedRef} className="para2about_Text">
            We are committed to delivering reliable and affordable automotive
            solutions, ensuring every vehicle receives the care it deserves
          </p>
          <p ref={registerAnimatedRef} className="para3about_Text">
            Our skilled team uses quality parts, modern tools, and proven
            techniques to keep your vehicle running safely and efficiently
          </p>
          <p ref={registerAnimatedRef} className="para4about_Text">
            We build lasting relationships with our customers through honest
            advice, professional workmanship, and exceptional customer service.
          </p>
        </div>
        <div className="about-us-image">
          <img
            src={`${process.env.PUBLIC_URL}/images/carGarage3.avif`}
            alt="About Us"
          />
        </div>
      </section>

      <section id="services" className="services">
        <h1 ref={registerAnimatedRef} className="animate-header-on-scroll">
          Our Services
        </h1>
        <div className="services-container">
          <div className="service-slide">
            <img
              src={SERVICES[activeService].image}
              alt={SERVICES[activeService].name}
            />
            <p className="service-name">{SERVICES[activeService].name}</p>
          </div>
        </div>
        <Link
          ref={registerAnimatedRef}
          className="btn btn-primary animate-header-on-scroll"
          to="/booking"
          role="button"
        >
          Book Now
        </Link>
      </section>

      <section id="contact" className="contact">
        <h1 ref={registerAnimatedRef} className="animate-header-on-scroll">
          Contact Us
        </h1>
        <div className="contact-image">
          <img
            src={`${process.env.PUBLIC_URL}/images/contactUs.jpg`}
            alt="Contact Us"
          />
        </div>
        <div
          ref={registerAnimatedRef}
          className="contact-info animate-on-scroll"
        >
          <p className="contact-text">
            Address: 254 Mfangano Street, Nairobi, KENYA
            <br />
            Phone/
            <span>
              <img
                src={`${process.env.PUBLIC_URL}/images/whatsapp.png`}
                alt="whatsapp Icon"
              />
            </span>
            : (254) 728-887-485
            <br />
            Email: info@ourgarage.com
          </p>
        </div>
        <div
          ref={registerAnimatedRef}
          className="contact-container animate-on-scroll"
        >
          <form
            className="contact-form"
            id="contactForm"
            onSubmit={handleSubmit}
          >
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                className="form-control"
                id="message"
                maxLength={2000}
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Submit"}
            </button>
            {status === "sent" && <p>Thanks — we'll be in touch.</p>}
            {status === "error" && <p>Something went wrong. Try again.</p>}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-links">
          <a href="/contact">Contact</a>
        </div>
        <p>&copy; 2026 Garage Site. All rights reserved.</p>
      </footer>
    </>
  );
}

export default HomePage;
