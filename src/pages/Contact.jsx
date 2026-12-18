
import { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, ArrowUpRight
} from 'lucide-react';

import PageHero from '../components/PageHero';

const WHATSAPP_NUMBER = '91XXXXXXXXXX';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    destination: '',
    message: ''
  });

  const submitForm = (e) => {
    e.preventDefault();

    const text = `Hello Shakthi Tours and Travels!

Name: ${form.name}
Phone: ${form.phone}
Destination: ${form.destination}
Message: ${form.message}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title={<>Let's plan your<br /><span>next journey.</span></>}
        description="Have a destination in mind? Get in touch with us."
      />

      <section className="section">
        <div className="container contact-grid">

          <div className="contact-details">
            <span className="eyebrow">GET IN TOUCH</span>

            <h2>We're here to help you plan.</h2>

            <p>
              Share your travel requirements and we'll help you
              discuss the next steps.
            </p>

            <div className="contact-item">
              <span><Phone /></span>
              <div>
                <small>PHONE</small>
                <strong>+91 XXXXXXXXXX</strong>
              </div>
            </div>

            <div className="contact-item">
              <span><Mail /></span>
              <div>
                <small>EMAIL</small>
                <strong>Business email</strong>
              </div>
            </div>

            <div className="contact-item">
              <span><MapPin /></span>
              <div>
                <small>LOCATION</small>
                <strong>Mangalore, Karnataka</strong>
              </div>
            </div>

            <div className="contact-item">
              <span><Clock /></span>
              <div>
                <small>ENQUIRIES</small>
                <strong>Contact us for availability</strong>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={submitForm}>
            <h3>Send an enquiry</h3>
            <p>Fill in your details to start a conversation.</p>

            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              required
              value={form.phone}
              onChange={e =>
                setForm({ ...form, phone: e.target.value })
              }
            />

            <label>Destination / Travel Requirement</label>
            <input
              type="text"
              placeholder="Where would you like to travel?"
              required
              value={form.destination}
              onChange={e =>
                setForm({ ...form, destination: e.target.value })
              }
            />

            <label>Additional Message</label>
            <textarea
              rows="4"
              placeholder="Tell us more about your journey..."
              value={form.message}
              onChange={e =>
                setForm({ ...form, message: e.target.value })
              }
            />

            <button
              type="submit"
              className="button button-orange form-submit"
              disabled={!/^91\d{10}$/.test(WHATSAPP_NUMBER)}
            >
              Send Enquiry on WhatsApp <ArrowUpRight />
            </button>

            {!/^91\d{10}$/.test(WHATSAPP_NUMBER) && (
              <p className="form-notice">
                Configure the business WhatsApp number before enabling enquiries.
              </p>
            )}
          </form>

        </div>
      </section>
    </>
  );
}
