import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ParallaxProvider } from 'react-scroll-parallax';
import { Menu, X, Sun, Moon, Star, Compass, Heart, Baby, Gem, MapPin, Phone, Instagram, Activity, Plane, Car, PenTool, Hash, Clock, Timer } from 'lucide-react';
import { ParallaxHero } from './components/ParallaxHero';
import { Testimonials } from './components/Testimonials';
import { BookingCalendar } from './components/BookingCalendar';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBookingCalendar, setShowBookingCalendar] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const astrologerPhone = import.meta.env.VITE_ASTROLOGER_PHONE;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

  const message = `Hi! My name is ${formData.name} and I have a consultation inquiry:
${formData.message}
Please get back to me when convenient. Thank you!`;
  
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  
  window.open(whatsappURL, '_blank');
  
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleBooking = (packageTitle: string) => {
    setSelectedPackage(packageTitle);
    setShowBookingCalendar(true);
    const element = document.getElementById('booking-calendar');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    { icon: <Sun className="w-8 h-8" />, title: 'Education', description: 'Vedic insights into your academic journey and future prospects.' },
    { icon: <Moon className="w-8 h-8" />, title: 'Career', description: 'Navigate your professional path with celestial guidance.' },
    { icon: <Heart className="w-8 h-8" />, title: 'Marriage', description: 'Discover relationship compatibility and auspicious timing.' },
    { icon: <Activity className="w-8 h-8" />, title: 'Health', description: 'Astrological insights for physical and mental well-being.' },
    { icon: <Plane className="w-8 h-8" />, title: 'Foreign Settlement', description: 'Guidance for overseas opportunities and relocation.' },
    { icon: <Car className="w-8 h-8" />, title: 'Vehicle Purchase', description: 'Auspicious timing for vehicle acquisition.' },
    { icon: <PenTool className="w-8 h-8" />, title: 'Vehicle Number', description: 'Lucky number selection for vehicles.' },
    { icon: <Hash className="w-8 h-8" />, title: 'Name Correction', description: 'Numerological analysis for name optimization.' },
    { icon: <Clock className="w-8 h-8" />, title: 'Prashan Kundli', description: 'Horary astrology for immediate answers.' },
    { icon: <Timer className="w-8 h-8" />, title: 'Birth Time Rectification', description: 'Precise birth time analysis and correction.' },
    { icon: <Star className="w-8 h-8" />, title: 'Strengths', description: 'Unlock your potential through planetary positions.' },
    { icon: <Gem className="w-8 h-8" />, title: 'Gemstone', description: 'Personalized recommendations for spiritual harmony.' },
    { icon: <MapPin className="w-8 h-8" />, title: 'Property', description: 'Auspicious timing for investments and acquisitions.' }
  ];

  const packages = [
    {
      title: 'Complete Package',
      services: ['Astrology', 'Palmistry', 'Numerology', 'Face Reading'],
      price: '2100'
    },
    {
      title: 'Astrology Package',
      services: ['Astrology'],
      price: '1100'
    },
    {
      title: 'Palmistry Package',
      services: ['Palmistry'],
      price: '1100'
    },
    {
      title: 'Tarot Reading Package',
      services: ['Tarot Reading'],
      price: '1100'
    },
    {
      title: 'Numerology Package',
      services: ['Numerology'],
      price: '800'
    }
  ];

  const serviceContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.06,
        delayChildren: 0.1
      }
    }
  };

  const serviceItemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
        duration: 0.4
      }
    }
  };

  const packageContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.25,
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const packageItemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 450,
        damping: 28,
        duration: 0.35
      }
    }
  };

  return (
    <ParallaxProvider>
      <div id="home" className="min-h-screen bg-celestial-dark">
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-glass`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center"
              >
                <span className="text-2xl font-bold text-white">
                  <Compass className="w-8 h-8 inline-block mr-2 text-white" />
                  Astrologer Sidhant
                </span>
              </motion.div>
              
              <div className="hidden md:flex space-x-8">
                {['Home', 'About', 'Services', 'Packages', 'Client Reviews', 'Contact'].map((item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-white hover:text-white/80 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>

              <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden nav-glass p-4"
            >
              <div className="flex flex-col space-y-4">
                {['Home', 'About', 'Services', 'Packages', 'Client Reviews', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-white hover:text-white/80 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </nav>

        <main className="pt-16">
          <ParallaxHero />

          {/* About Section */}
          <section id="about" className="py-20 bg-celestial-dark relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white text-glow">
                  About Astrologer Sidhant
                </h2>
                <div className="flex justify-center mb-8">
                  <div className="w-48 h-48 rounded-full overflow-hidden cosmic-border">
                    <img
                      src="/profile-pic.jpg"
                      alt="Astrologer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="text-white/90 max-w-2xl mx-auto">
                  With a background in mechanical engineering from UIET Panjab University and a scientific, analytical mind, I bring accurate predictions through Nadi and Vedic astrology, numerology, and palmistry. I started learning astrology at 20, driven by immense passion and curiosity, and have continued to refine my skills ever since. My approach is honest, straightforward, and free of myths—clients receive clear, practical guidance and simple, effective remedies for career, relationships, health, and travel. Trusted for no-nonsense insights and great client reviews, I'm dedicated to empowering people with reliable, actionable advice.</p>
              </motion.div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="py-20 bg-gradient-cosmic">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="text-3xl md:text-5xl font-bold text-center mb-16 text-white text-glow"
              >
                Celestial Services
              </motion.h2>
              <motion.div
                variants={serviceContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    variants={serviceItemVariants}
                    whileHover={{ 
                      scale: 1.03,
                      y: -5,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="service-card p-6 rounded-xl cursor-pointer"
                  >
                    <motion.div 
                      className="text-white mb-4"
                      whileHover={{ 
                        rotate: 5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {service.icon}
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2 text-white">{service.title}</h3>
                    <p className="text-white/70">{service.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Consultation Packages Section */}
          <section id="packages" className="py-20 bg-celestial-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="text-3xl md:text-5xl font-bold text-center mb-16 text-white text-glow"
              >
                Consultation Packages
              </motion.h2>
              <motion.div
                variants={packageContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-1 md:grid-cols-6 gap-7"
              >
                {packages.map((pkg, index) => (
                  <motion.div
                    key={index}
                    variants={packageItemVariants}
                    whileHover={{ 
                      scale: 1.04,
                      y: -8,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                      transition: { duration: 0.25 }
                    }}
                    whileTap={{ scale: 0.97 }}
                    className={`pricing-card p-5 rounded-xl text-center h-64 flex flex-col justify-between cursor-pointer ${
                      index < 3 
                      ? 'md:col-span-2' 
                      : index === 3 
                      ? 'md:col-span-2 md:col-start-2' 
                      : 'md:col-span-2 md:col-start-4'
                    }`}
                  >
                    <h3 className="text-lg font-semibold mb-3 text-celestial-dark">{pkg.title}</h3>
                    <ul className="text-celestial-dark/70 space-y-1 text-sm">
                      {pkg.services.map((service, i) => (
                        <li key={i}>{service}</li>
                      ))}
                    </ul>
                    <div className="text-xl font-bold text-celestial-dark mb-4">₹{pkg.price}</div>
                    <motion.button
                      onClick={() => handleBooking(pkg.title)}
                      whileHover={{ 
                        scale: 1.05,
                        backgroundColor: "rgba(8, 17, 47, 0.9)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="w-full px-4 py-2.5 bg-gradient-cosmic rounded-lg text-white font-semibold hover:opacity-90 transition-opacity text-sm"
                    >
                      Book Now
                    </motion.button>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Client Reviews Section */}
          <Testimonials />
          
          {/* Booking Calendar Section */}
          <div id="booking-calendar">
            <BookingCalendar 
              show={showBookingCalendar}
              selectedPackage={selectedPackage}
              onClose={() => setShowBookingCalendar(false)}
              astrologerPhone={astrologerPhone}
              whatsappNumber={whatsappNumber}
            />
          </div>

          {/* Contact Section */}
          <section id="contact" className="py-20 bg-celestial-dark">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold text-center mb-16 text-white text-glow"
              >
                Connect with the Cosmos
              </motion.h2>
              <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0">
                <motion.a
                  href={`tel:${astrologerPhone}`}
                  className="flex items-center space-x-3 text-xl text-white hover:text-white/80 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone className="w-6 h-6" />
                  <span>{astrologerPhone}</span>
                </motion.a>
                <motion.a
                  href="https://instagram.com/astro_sidhant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-xl text-white hover:text-white/80 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Instagram className="w-6 h-6" />
                  <span>@astro_sidhant</span>
                </motion.a>
              </div>
              <motion.form
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                onSubmit={handleSubmit}
                className="space-y-6 contact-form"
              >
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                  />
                </div>
                <motion.button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-cosmic rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Seek Guidance
                </motion.button>
              </motion.form>
            </div>
          </section>
        </main>
 
        <footer className="bg-celestial-dark py-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-bold mb-4 md:mb-0 text-white"
              >
                <Compass className="w-6 h-6 inline-block mr-2" />
                Astrologer Sidhant
              </motion.div>
              <div className="text-sm text-white/70">
                © 2025 Astrologer Sidhant. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </ParallaxProvider>
  );
}

export default App;