import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import { submitContact } from '../services/api';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please complete your name, email, and message.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await submitContact(formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      console.error("Contact submission error:", err);
      setError("Unable to deliver message at this time. Please call or WhatsApp us directly at +1 (929) 403-7867.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-luxury-bg text-white">
      {/* Hero */}
      <PageHero
        eyebrow="EVEREST EXECUTIVE LIMO LLC"
        title="We're Here to Assist Your Journey."
        subtitle="Welcome to Everest Executive Limo LLC. Reach out for private 2025 Lincoln Navigator L reservations, airport transfers, or corporate travel across Hershey, Harrisburg, Lancaster, Lebanon, and the Tri-State corridor."
        breadcrumb={[{ name: "Contact" }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      {/* Quick Action Bar: Call Now | Book Your Ride */}
      <section className="py-6 bg-[#111114] border-b border-[#242428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-zinc-300 text-center sm:text-left">
            Need immediate assistance or ready to reserve our black 2025 Lincoln Navigator L?
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <a
              href="tel:+19294037867"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-all w-full sm:w-auto min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-[#C5A46D]" />
              <span>Call Now</span>
            </a>
            <a
              href="https://wa.me/19294037867"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs font-semibold uppercase tracking-wider transition-all w-full sm:w-auto min-h-[44px]"
            >
              <span>WhatsApp</span>
            </a>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] text-xs font-bold uppercase tracking-wider transition-all shadow-luxury-gold w-full sm:w-auto min-h-[44px]"
            >
              <span>Book Your Ride</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 md:py-28 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Contact Info & Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold block mb-2">
                  DIRECT ASSISTANCE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white mb-4">
                  Connect With Everest Executive
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                  Whether planning a corporate meeting, airport transfer (MDT, PHL, JFK, LGA, EWR, BWI, DCA), or private special event, we provide personalized attention and clear pricing.
                </p>
              </div>

              {/* Direct Info Cards */}
              <div className="space-y-4">
                <a
                  href="tel:+19294037867"
                  className="flex items-start gap-4 p-5 rounded-2xl bg-luxury-surface border border-luxury-border hover:border-luxury-gold/50 transition-colors group shadow-luxury"
                >
                  <div className="w-12 h-12 rounded-xl bg-luxury-card border border-luxury-gold/30 flex items-center justify-center text-luxury-gold shrink-0 group-hover:border-luxury-gold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-medium">
                      Phone
                    </span>
                    <span className="text-base font-semibold text-white group-hover:text-luxury-gold transition-colors">
                      +1 (929) 403-7867
                    </span>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Call for reservations and inquiries.
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/19294037867"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 rounded-2xl bg-luxury-surface border border-luxury-border hover:border-luxury-gold/50 transition-colors group shadow-luxury"
                >
                  <div className="w-12 h-12 rounded-xl bg-luxury-card border border-luxury-gold/30 flex items-center justify-center text-green-600 shrink-0 group-hover:border-green-600">
                    <span className="text-2xl">💬</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-medium">
                      WhatsApp
                    </span>
                    <span className="text-base font-semibold text-white group-hover:text-green-600 transition-colors">
                      +1 9294037867
                    </span>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Message us directly on WhatsApp for quick responses.
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:202322abl@gmail.com"
                  className="flex items-start gap-4 p-5 rounded-2xl bg-luxury-surface border border-luxury-border hover:border-luxury-gold/50 transition-colors group shadow-luxury"
                >
                  <div className="w-12 h-12 rounded-xl bg-luxury-card border border-luxury-gold/30 flex items-center justify-center text-luxury-gold shrink-0 group-hover:border-luxury-gold">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-medium">
                      Email Address
                    </span>
                    <span className="text-base font-semibold text-white group-hover:text-luxury-gold transition-colors">
                      202322abl@gmail.com
                    </span>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Fast email response for quotes, itineraries, and corporate billing.
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-luxury-surface border border-luxury-border shadow-luxury">
                  <div className="w-12 h-12 rounded-xl bg-luxury-card border border-luxury-gold/30 flex items-center justify-center text-luxury-gold shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-medium">
                      Head Office &amp; Service Area
                    </span>
                    <span className="text-sm font-semibold text-white block">
                      1039 E Cherry Street, Palmyra, PA 17078
                    </span>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Serving Hershey, Harrisburg, Lancaster, Lebanon, and long-distance PA, NY, NJ, MD &amp; Washington D.C.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-luxury-surface border border-luxury-border shadow-luxury">
                  <div className="w-12 h-12 rounded-xl bg-luxury-card border border-luxury-gold/30 flex items-center justify-center text-luxury-gold shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-medium">
                      Reservations &amp; Availability
                    </span>
                    <span className="text-sm font-semibold text-white">
                      Advance Private Reservations
                    </span>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Book in advance for scheduled airport pickups, corporate travel, and special occasions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Supporting SUV Visual */}
              <div className="rounded-2xl overflow-hidden border border-luxury-border shadow-2xl relative">
                <img
                  src="/images/custom/fleet-escalade-front.webp"
                  alt="Everest Executive Limo LLC Black Luxury SUV"
                  className="w-full h-52 object-cover object-center filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <p className="text-xs text-zinc-300 font-serif italic">
                    "Every client is escorted with discretion, courtesy, and respect."
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7 bg-luxury-card border border-luxury-border rounded-3xl p-8 sm:p-12 shadow-2xl">
              <div className="mb-8">
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-luxury-gold block mb-2">
                  CLIENT INQUIRY FORM
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  Fill out the form below and an executive coordinator will respond promptly.
                </p>
              </div>

              {success ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-2xl font-normal text-white">
                    Message Received
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto">
                    Thank you for reaching out. Our dispatch team has received your message and will follow up promptly via email or phone.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 rounded-full bg-luxury-gold text-luxury-bg text-xs font-semibold uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200 flex items-center gap-2.5">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 uppercase tracking-wider mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your Name"
                        className="w-full px-4 py-3 rounded-xl bg-luxury-surface border border-luxury-border text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-luxury-surface border border-luxury-border text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 uppercase tracking-wider mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(929) 403-7867"
                        className="w-full px-4 py-3 rounded-xl bg-luxury-surface border border-luxury-border text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 uppercase tracking-wider mb-2">
                        Subject / Topic
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Corporate Account Inquiry"
                        className="w-full px-4 py-3 rounded-xl bg-luxury-surface border border-luxury-border text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 uppercase tracking-wider mb-2">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Please share details about your travel dates, preferred vehicle, or specific inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-luxury-surface border border-luxury-border text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-full bg-luxury-gold text-luxury-bg font-semibold text-xs uppercase tracking-wider hover:bg-luxury-goldHover transition-all shadow-luxury-gold disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Sending Message...</span>
                      ) : (
                        <>
                          <span>Submit Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Request a Quote CTA Box */}
              <div className="mt-8 pt-8 border-t border-luxury-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-zinc-400">
                  Ready to book an exact itinerary?
                </span>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-luxury-gold hover:text-luxury-goldHover transition-colors"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
