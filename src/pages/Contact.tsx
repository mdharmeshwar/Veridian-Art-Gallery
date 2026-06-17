import React, { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  useDocumentTitle('Contact');

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = { name: '', email: '', message: '' };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full patron name.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required for correspondence.';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid electronic mail address.';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please specify your pricing or general gallery inquiry.';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  return (
    <div className="fade-in bg-bg-dark min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page title */}
        <header className="text-center space-y-3 mb-16 max-w-2xl mx-auto">
          <span className="font-mono text-xs text-gold-accent tracking-[0.25em] uppercase font-bold block animate-pulse">
            Curator Desk
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Contact Curation
          </h1>
          <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed">
            Inquire about pricing list portfolios, private collection curation, commission services, or scheduling private virtual exhibition previews.
          </p>
          <div className="h-[2px] w-12 bg-gold-accent mx-auto mt-6"></div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          {/* Gallery Contact Information Cards - Span 5 */}
          <div className="lg:col-span-5 bg-card-dark text-stone-100 p-8 md:p-10 border border-white/5 rounded-2xl shadow-lg space-y-8">
            <h2 className="font-serif text-2xl font-bold text-white tracking-wide border-b border-white/10 pb-4">
              Veridian Plaza
            </h2>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-bg-dark border border-white/5 rounded-md text-gold-accent shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-stone-400 font-semibold">
                    Gallery Address
                  </h4>
                  <p className="text-sm mt-1 text-stone-300 font-light">
                    77 Arts Plaza, Suite 400<br />
                    Chelsea Arts District, New York, NY 10011
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-bg-dark border border-white/5 rounded-md text-gold-accent shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-stone-400 font-semibold">
                    Telephone Inquiry
                  </h4>
                  <p className="text-sm mt-1 text-gold-accent hover:text-white transition-colors">
                    <a href="tel:+12125550198">+1 (212) 555-0198</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-bg-dark border border-white/5 rounded-md text-gold-accent shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-stone-400 font-semibold">
                    Electronic Mail
                  </h4>
                  <p className="text-sm mt-1 text-gold-accent hover:text-white transition-colors">
                    <a href="mailto:concierge@veridian.gallery" className="break-all">
                      concierge@veridian.gallery
                    </a>
                  </p>
                </div>
              </div>

              {/* Curation Access hours */}
              <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-bg-dark border border-white/5 rounded-md text-gold-accent shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-stone-400 font-semibold">
                    Curatorial Hours
                  </h4>
                  <p className="text-xs mt-1 text-stone-350 font-mono space-y-1">
                    <span>Mon - Fri: 10:00 AM – 06:00 PM</span><br />
                    <span>Saturday: 11:00 AM – 04:00 PM</span><br />
                    <span className="text-gold-accent italic block mt-1">Sundays by Private Invitation Only</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form Block - Span 7 */}
          <div className="lg:col-span-7 bg-card-dark p-8 md:p-10 border border-white/5 rounded-2xl shadow-lg">
            {isSubmitted ? (
              <div className="text-center py-12 px-4 space-y-4 fade-in">
                <div className="inline-flex p-3 bg-veridian-green/20 text-gold-accent rounded-full border border-gold-accent/20">
                  <CheckCircle size={44} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-white">Inquiry Transmitted</h3>
                  <p className="text-stone-300 text-sm max-w-sm mx-auto leading-relaxed font-light">
                    Success! Your inquiry has been registered with our curatorial collective. A Senior Arts Curator will contact you shortly.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 border border-white/10 rounded-sm text-xs font-mono font-bold uppercase tracking-widest text-gold-accent hover:bg-white/5 hover:border-gold-accent transition-all cursor-pointer"
                  >
                    Send Another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <h3 className="font-serif text-xl font-bold text-white border-b border-white/10 pb-2">
                  Inquiry Application
                </h3>

                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-stone-400 font-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-md bg-[#0c0e0c]/60 border text-sm text-white hover:border-gold-accent/40 placeholder-stone-550 focus:outline-hidden focus:ring-2 focus:ring-gold-accent focus:bg-bg-dark transition-all ${
                      errors.name ? 'border-red-400 focus:ring-red-500' : 'border-white/10'
                    }`}
                    placeholder="E.g., Baroness Penelope Sterling"
                    required
                  />
                  {errors.name && <p className="text-red-400 text-xs font-mono">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-stone-400 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-md bg-[#0c0e0c]/60 border text-sm text-white hover:border-gold-accent/40 placeholder-stone-550 focus:outline-hidden focus:ring-2 focus:ring-gold-accent focus:bg-bg-dark transition-all ${
                      errors.email ? 'border-red-400 focus:ring-red-500' : 'border-white/10'
                    }`}
                    placeholder="E.g., p.sterling@patrons.net"
                    required
                  />
                  {errors.email && <p className="text-red-400 text-xs font-mono">{errors.email}</p>}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-stone-400 font-semibold">
                    Inquiry Statement
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-md bg-[#0c0e0c]/60 border text-sm text-white hover:border-gold-accent/40 placeholder-stone-550 focus:outline-hidden focus:ring-2 focus:ring-gold-accent focus:bg-bg-dark transition-all ${
                      errors.message ? 'border-red-400 focus:ring-red-500' : 'border-white/10'
                    }`}
                    placeholder="State details regarding specific exhibited works, purchase procedures, or requesting curated portfolio packets."
                    required
                  />
                  {errors.message && <p className="text-red-400 text-xs font-mono">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-veridian-green text-white font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-veridian-green/85 shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 cursor-pointer"
                >
                  Submit Private Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
