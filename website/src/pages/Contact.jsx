import ContactForm from "../component/ContactForm";
import "./contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p className="intro">
        Have questions or want to work with us? Fill out the form below or reach us directly.
      </p>

      {/* Contact Form */}
      <ContactForm />

      {/* Company Info */}
      <div className="contact-info">
        <h3>Our Office</h3>
        <p>Email: info@company.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Location: Kozhikode, Kerala, India</p>
      </div>

      {/* Social Links */}
      <div className="social-links">
        <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
      </div>
    </div>
  );
}

export default Contact;
