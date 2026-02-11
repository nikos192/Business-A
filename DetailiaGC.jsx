import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Instagram } from 'lucide-react';

// ============================================
// BUSINESS CONFIGURATION OBJECT
// Edit everything here to customize your site
// ============================================

const BUSINESS_CONFIG = {
  name: 'Detailia GC',
  phone: '0478 451 171',
  email: 'info@detailiagc.com.au',
  instagram: '@detailiagc',
  hours: '9:00 AM – 5:00 PM Daily',
  serviceArea: 'Gold Coast & Brisbane',
  tagline: 'Professional Interior & Exterior Detailing',
  subTagline: 'Premium mobile car detailing across Gold Coast & Brisbane',

  hero: {
    headline: 'Professional Interior & Exterior Detailing',
    description: 'We bring showroom-finish detailing to your doorstep across Gold Coast & Brisbane',
  },

  trustBar: [
    'Mobile Service',
    'Premium Products',
    'Paint Correction',
    'Ceramic Coatings',
  ],

  about: {
    title: 'Why Detailia GC',
    description: `At Detailia GC, we obsess over the details. Every vehicle receives meticulous attention using premium products and proven techniques. We don't just wash cars—we restore their beauty and protect their investment. Whether you're preparing for a special occasion or maintaining daily brilliance, our team delivers showroom-quality results with convenience you deserve.`,
    highlight: 'Safe wash methods. High-end finishes. Premium protection.',
  },

  services: [
    {
      title: 'Mobile Detailing',
      description: 'Complete exterior wash, dry, and polish at your location',
      icon: '🚗',
    },
    {
      title: 'Paint Correction',
      description: 'Remove swirls, scratches, and oxidation for flawless paint',
      icon: '✨',
    },
    {
      title: 'Ceramic Coatings',
      description: 'Multi-year paint protection and hydrophobic finish',
      icon: '🛡️',
    },
    {
      title: 'Interior Deep Clean',
      description: 'Vacuum, stain removal, leather conditioning, detailing',
      icon: '🪑',
    },
    {
      title: 'Exterior Detail',
      description: 'Wheels, tyres, trim restoration, and final polish',
      icon: '⚙️',
    },
    {
      title: 'Odor Removal',
      description: 'Professional treatment for stubborn odors',
      icon: '💨',
    },
  ],

  whyChooseUs: [
    {
      title: 'Showroom Finish',
      description: 'Every car leaves looking better than the day it rolled off the lot',
    },
    {
      title: 'Paint Protection',
      description: 'Ceramic coatings and premium products keep your car protected',
    },
    {
      title: 'Ultimate Convenience',
      description: 'We come to you. No trips needed. Service your car at home or work',
    },
    {
      title: 'Clear Pricing',
      description: 'Transparent quotes. No surprises. You know exactly what you\'re getting',
    },
  ],

  contact: {
    title: 'Get Your Detailing Quote',
    subtitle: 'Fill out the form below or give us a call',
  },
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function DetailiaGC() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicle: '',
    service: '',
    message: '',
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // In production, send this to your backend or email service
    console.log('Form submitted:', formData);
    alert('Thanks! We'll be in touch soon.');
    setFormData({ name: '', phone: '', email: '', vehicle: '', service: '', message: '' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-white text-gray-900">
      {/* ============ HEADER / NAV ============ */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-bold text-gray-900">{BUSINESS_CONFIG.name}</div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition">
              Services
            </button>
            <button onClick={() => scrollToSection('why')} className="text-gray-700 hover:text-blue-600 transition">
              Why Us
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition">
              Contact
            </button>
            <a href={`tel:${BUSINESS_CONFIG.phone}`} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Call Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-50 px-6 py-4 border-t flex flex-col gap-4">
            <button onClick={() => scrollToSection('services')} className="text-left text-gray-700 hover:text-blue-600">
              Services
            </button>
            <button onClick={() => scrollToSection('why')} className="text-left text-gray-700 hover:text-blue-600">
              Why Us
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-blue-600">
              Contact
            </button>
            <a href={`tel:${BUSINESS_CONFIG.phone}`} className="bg-blue-600 text-white px-6 py-2 rounded-lg text-center">
              Call Now
            </a>
          </div>
        )}
      </header>

      {/* ============ HERO SECTION ============ */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{BUSINESS_CONFIG.hero.headline}</h1>
          <p className="text-xl text-gray-300 mb-8">{BUSINESS_CONFIG.hero.description}</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Get a Quote
            </button>
            <a
              href={`tel:${BUSINESS_CONFIG.phone}`}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition"
            >
              Call {BUSINESS_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ============ TRUST BAR ============ */}
      <section className="bg-gray-100 py-8 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {BUSINESS_CONFIG.trustBar.map((point, idx) => (
            <div key={idx} className="flex items-center justify-center">
              <div className="text-lg font-semibold text-gray-800">{point}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ ABOUT SECTION ============ */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">{BUSINESS_CONFIG.about.title}</h2>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">{BUSINESS_CONFIG.about.description}</p>
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
          <p className="text-gray-800 font-semibold">{BUSINESS_CONFIG.about.highlight}</p>
        </div>
      </section>

      {/* ============ SERVICES SECTION ============ */}
      <section id="services" className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {BUSINESS_CONFIG.services.map((service, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section id="why" className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">Why Choose Detailia GC</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {BUSINESS_CONFIG.whyChooseUs.map((item, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="flex-shrink-0 text-blue-600 text-2xl">✓</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CONTACT / FORM ============ */}
      <section id="contact" className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-2 text-center">{BUSINESS_CONFIG.contact.title}</h2>
          <p className="text-gray-400 text-center mb-12">{BUSINESS_CONFIG.contact.subtitle}</p>

          <form onSubmit={handleFormSubmit} className="space-y-6 mb-12">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleFormChange}
                className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-600 outline-none"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleFormChange}
                className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-600 outline-none"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleFormChange}
                className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-600 outline-none"
                required
              />
              <input
                type="text"
                name="vehicle"
                placeholder="Vehicle (e.g., 2021 Toyota Camry)"
                value={formData.vehicle}
                onChange={handleFormChange}
                className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-600 outline-none"
                required
              />
            </div>

            <select
              name="service"
              value={formData.service}
              onChange={handleFormChange}
              className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-600 outline-none"
              required
            >
              <option value="">Select a Service</option>
              {BUSINESS_CONFIG.services.map((service, idx) => (
                <option key={idx} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>

            <textarea
              name="message"
              placeholder="Additional Details (optional)"
              rows="4"
              value={formData.message}
              onChange={handleFormChange}
              className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-600 outline-none"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Send Quote Request
            </button>
          </form>

          <div className="border-t border-gray-700 pt-8">
            <h3 className="text-xl font-bold mb-6 text-center">Contact Info</h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <a href={`tel:${BUSINESS_CONFIG.phone}`} className="hover:text-blue-400 transition">
                <Phone className="mx-auto mb-2" size={24} />
                <p>{BUSINESS_CONFIG.phone}</p>
              </a>
              <a href={`mailto:${BUSINESS_CONFIG.email}`} className="hover:text-blue-400 transition">
                <Mail className="mx-auto mb-2" size={24} />
                <p>{BUSINESS_CONFIG.email}</p>
              </a>
              <a href="https://instagram.com" className="hover:text-blue-400 transition">
                <Instagram className="mx-auto mb-2" size={24} />
                <p>{BUSINESS_CONFIG.instagram}</p>
              </a>
            </div>
            <div className="mt-6 text-center text-gray-400">
              <p className="mb-2">
                <MapPin className="inline mr-2" size={18} />
                Mobile Service • {BUSINESS_CONFIG.serviceArea}
              </p>
              <p>{BUSINESS_CONFIG.hours}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-gray-950 text-gray-400 py-6 px-6 text-center">
        <p>© 2026 {BUSINESS_CONFIG.name}. Mobile detailing across {BUSINESS_CONFIG.serviceArea}. All rights reserved.</p>
      </footer>
    </div>
  );
}
