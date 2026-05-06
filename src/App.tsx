/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight,
  Heart,
  Star,
  Users,
  Calendar,
  Sparkles,
  Music,
  PenTool,
  Route,
  Plane,
  Timer
} from 'lucide-react';

// --- Constants & Data ---

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Events', href: '#events' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const PAST_EVENTS = [
  {
    id: 1,
    title: "Editorial Street Vows",
    location: "City Streets",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
    category: "Editorial",
    grid: "md:col-span-4 md:row-span-3"
  },
  {
    id: 2,
    title: "Floral Splendor",
    location: "Garden Arch",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
    category: "Decor",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 3,
    title: "The Solitary Bride",
    location: "Industrial Loft",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
    category: "Portrait",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 4,
    title: "Beachside Exit",
    location: "Malibu Shores",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop",
    category: "Moment",
    grid: "md:col-span-2 md:row-span-3"
  },
  {
    id: 5,
    title: "The Wedding Party",
    location: "Heritage Steps",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1170&auto=format&fit=crop",
    category: "Group",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 6,
    title: "Red Carpet Celebration",
    location: "Grand Ballroom",
    image: "https://images.unsplash.com/photo-1769230359769-fb28dfc915ed?q=80&w=1169&auto=format&fit=crop",
    category: "Party",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 7,
    title: "Coastal Gazing",
    location: "Terrace View",
    image: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=2070&auto=format&fit=crop",
    category: "Destination",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 8,
    title: "Desert Horizons",
    location: "Badlands",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974&auto=format&fit=crop",
    category: "Adventure",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 9,
    title: "Architectural Vows",
    location: "Modern Museum",
    image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2072&auto=format&fit=crop",
    category: "Urban",
    grid: "md:col-span-2 md:row-span-3"
  },
  {
    id: 10,
    title: "Champagne Celebration",
    location: "Beach Party",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop",
    category: "Fun",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 11,
    title: "The Grand Entrance",
    location: "Mansion Galla",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=2070&auto=format&fit=crop",
    category: "Event",
    grid: "md:col-span-2 md:row-span-2"
  },
  {
    id: 12,
    title: "Nighttime Sparkles",
    location: "Rooftop Finale",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
    category: "Night",
    grid: "md:col-span-2 md:row-span-2"
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priyanka & Rahul",
    text: "Event Basket made our dream wedding a reality. Their attention to detail and cultural understanding of our traditions was unmatched. We couldn't have asked for a better team.",
    role: "Happy Couple"
  },
  {
    id: 2,
    name: "Mrs. Kapoor",
    text: "As a parent, I was stressed about the logistics, but Event Basket handled everything with such grace. The decor was breathtaking and every guest was impressed.",
    role: "Mother of the Bride"
  },
  {
    id: 3,
    name: "Anjali & Vikram",
    text: "The sangeet was the highlight of our wedding! The energy, the lighting, and the flow of events were perfect. Thank you for making our celebration truly special.",
    role: "Happy Couple"
  },
  {
    id: 4,
    name: "Sanjana & Kabir",
    text: "The most seamless destination wedding experience! From coordinating 300 guests in Udaipur to the stunning mandap decor, Event Basket exceeded every expectation.",
    role: "Happy Couple"
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2">
          <div className="bg-brand-primary p-1 rounded-sm">
            <Sparkles className="text-brand-accent w-6 h-6" />
          </div>
          <span className={`font-serif text-2xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-brand-primary' : 'text-white'}`}>EVENT BASKET</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium tracking-widest uppercase transition-colors duration-300 hover:text-brand-accent ${scrolled ? 'text-brand-primary' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="primary-btn px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Enquire Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className={`md:hidden transition-colors duration-300 ${scrolled ? 'text-brand-primary' : 'text-white'}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-cream border-t border-brand-accent/10 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-serif italic py-2 border-b border-brand-accent/5"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="primary-btn w-full py-4 text-center rounded-lg font-bold uppercase tracking-widest mt-4"
              >
                Enquire Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2070" 
          alt="Luxury Pool-side Wedding setup with pink canopy" 
          className="w-full h-full object-cover brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span 
            variants={itemVariants}
            className="text-brand-accent font-sans uppercase tracking-[0.4em] text-xs font-bold mb-6 block"
          >
            Premier Indian Wedding Planners
          </motion.span>
          <motion.h1 
            variants={itemVariants}
            className="text-white text-5xl md:text-8xl font-serif mb-8 leading-tight"
          >
            Crafting <span className="italic">Timeless</span> <br /> 
            Celebrations
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-white/70 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            From regal palace weddings to intimate beach ceremonies, we bring your 
            distinct vision to life with elegance, luxury, and cultural authenticity.
          </motion.p>
          <motion.div 
            variants={itemVariants}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <a href="#events" className="primary-btn px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest shadow-2xl">
              View Our Portfolio
            </a>
            <a href="#contact" className="bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest transition-all">
              Book a Consultation
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Hero Accent */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="uppercase tracking-widest text-[10px] font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-row-2 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop" 
              alt="Indian Wedding Tradition" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Accent decoration */}
          <div className="absolute -bottom-8 -right-8 bg-brand-primary text-white p-8 rounded-2xl hidden md:block shadow-xl max-w-xs">
            <p className="font-serif italic text-xl mb-2">"We don't just plan events; we weave stories of love."</p>
            <p className="text-xs uppercase tracking-widest font-bold text-brand-accent">- Event Basket Team</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl mb-6">Our Legacy of <br /><span className="text-brand-primary italic">Excellence</span></h2>
          <div className="w-20 h-1 bg-brand-accent mb-8"></div>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            At Event Basket, we don’t just plan weddings - we design experiences that feel like poetry in motion.
          </p>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Rooted in the rich cultural heart of Rajasthan and built on a passion for curating beautiful moments, Event Basket was born to serve couples who seek more than just a celebration. We believe a wedding should feel like you - refined, emotional, memorable, and effortlessly joyful.
          </p>
          <p className="text-gray-600 text-lg mb-10 leading-relaxed">
            Whether it’s a regal palace wedding in Udaipur, an intimate lakeside affair, or a vibrant mehendi drenched in marigold hues, our team tailors every event to match your unique love story. From concept to execution, we bring creativity, precision, and warmth into every detail.
          </p>
          
          <div className="grid grid-cols-2 gap-8 py-6 border-y border-brand-accent/10 mb-10">
            <div>
              <h4 className="text-3xl font-serif text-brand-primary">200+</h4>
              <p className="text-xs uppercase tracking-widest font-bold text-gray-400">Weddings Planned</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif text-brand-primary">13+</h4>
              <p className="text-xs uppercase tracking-widest font-bold text-gray-400">Destination Covered</p>
            </div>
          </div>

          <a href="#contact" className="inline-flex items-center gap-3 font-bold uppercase tracking-[0.2em] text-sm group">
            Our Wedding Story <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { 
      image: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=2070&auto=format&fit=crop", 
      title: "Wedding Events", 
      desc: "Crafting grand, personalized celebrations that honor your traditions and tell your unique love story with elegance." 
    },
    { 
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop", 
      title: "Artist Management", 
      desc: "Curating world-class entertainment, from soulful traditional musicians to high-energy performers for your sangeet." 
    },
    { 
      image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2072&auto=format&fit=crop", 
      title: "Social Gatherings", 
      desc: "Elegant coordination for life's biggest milestones—anniversaries, birthdays, and cherished family reunions." 
    }
  ];

  return (
    <section className="bg-brand-dark py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl mb-4">The Event Basket <span className="text-brand-accent italic">Curation</span></h2>
          <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Our Bespoke Services</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
              className="group flex flex-col h-full rounded-3xl overflow-hidden border border-white/5 hover:border-brand-accent/30 hover:bg-white/5 transition-all duration-500"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8 pb-10">
                <h3 className="text-2xl mb-4 text-brand-accent">{service.title}</h3>
                <p className="text-white/50 leading-relaxed font-light">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Venues = () => {
  const venues = [
    {
      name: "The Royal Pavilion",
      location: "Jaipur, Rajasthan",
      image: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=2070&auto=format&fit=crop",
      desc: "An architectural marvel offering a regal backdrop with intricate carvings and expansive courtyards."
    },
    {
      name: "Azure Sands Resort",
      location: "Goa, India",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
      desc: "A luxury beachside retreat perfect for intimate ceremonies and vibrant sundowner parties."
    },
    {
      name: "Umaid Lake Palace",
      location: "Udaipur, Rajasthan",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974&auto=format&fit=crop",
      desc: "Floating like a jewel on Lake Pichola, this venue defines the pinnacle of heritage luxury."
    }
  ];

  return (
    <section id="venues" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-4">Iconic <span className="italic text-brand-primary">Venues</span></h2>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Where Dreams Find a Home</p>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-gray-500 italic text-sm md:text-right"
          >
            "We partner with India's most prestigious properties to ensure your celebration is held in a space as extraordinary as your love."
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {venues.map((venue, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="h-72 overflow-hidden">
                <img 
                  src={venue.image} 
                  alt={venue.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif">{venue.name}</h3>
                  <div className="bg-brand-accent/10 px-3 py-1 rounded-full flex items-center gap-1 text-brand-accent">
                    <MapPin size={12} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">{venue.location.split(',')[0]}</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{venue.desc}</p>
                <div className="flex items-center gap-2 text-brand-primary font-bold uppercase text-[10px] tracking-widest cursor-pointer group-hover:gap-4 transition-all">
                  Explore Venue <ChevronRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <Sparkles />,
      title: "WEDDING\nSPECIALISTS",
      desc: "Dedicated to crafting seamless, stylish, and stress-free weddings."
    },
    {
      icon: <PenTool />,
      title: "PERSONALIZED\nAPPROACH",
      desc: "Fresh creativity meets decades of expertise for bespoke celebrations."
    },
    {
      icon: <Route />,
      title: "END-TO-END\nSERVICES",
      desc: "Décor, logistics, hospitality, artists, and more - all under one roof."
    },
    {
      icon: <Plane />,
      title: "DESTINATION\nEXPERTISE",
      desc: "Masters of Udaipur’s palaces and luxury venues across India."
    },
    {
      icon: <Timer />,
      title: "FLAWLESS\nEXECUTION",
      desc: "Detail-driven planning ensuring you enjoy every moment, worry-free."
    }
  ];

  return (
    <section className="py-24 bg-brand-dark text-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl mb-4">Why <span className="italic text-brand-accent">Event Basket</span>?</h2>
          <p className="text-white/40 uppercase tracking-widest text-xs font-bold">The Difference is in the Detail</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group text-center p-6 lg:p-4 xl:p-6 rounded-3xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
            >
              <div className="w-16 h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center text-brand-accent mx-auto mb-6 group-hover:scale-110 group-hover:bg-brand-accent group-hover:text-brand-dark transition-all duration-300">
                {reason.icon}
              </div>
              <h3 className="text-xl mb-4 font-serif text-brand-accent whitespace-pre-line leading-tight">{reason.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  return (
    <section id="events" className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 md:px-10 mb-16 flex flex-col md:flex-row justify-between items-end gap-6 text-left">
        <div>
          <h2 className="text-4xl md:text-6xl mb-4">Past <span className="italic text-brand-primary">Masterpieces</span></h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Our Wedding Gallery</p>
        </div>
        <div className="hidden md:block">
          <p className="max-w-xs text-gray-500 text-sm italic">
            "A glimpse into the celebrations we've had the honor of orchestrating across the globe."
          </p>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-8 gap-2 md:gap-4 auto-rows-[100px] md:auto-rows-[150px]">
          {PAST_EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px -5% 0px" }}
              transition={{ delay: (index % 6) * 0.1, duration: 0.6, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-xl md:rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 ${event.grid}`}
            >
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 text-center px-4">
                  <span className="text-brand-accent text-[10px] font-bold uppercase tracking-widest mb-2 block">{event.category}</span>
                  <h3 className="text-white text-lg font-serif">{event.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 px-6 bg-brand-dark relative overflow-hidden text-white">
      {/* Background Decorative patterns could be SVGs, but let's keep it minimal */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12 relative z-10">
        <div className="lg:col-span-1">
          <h2 className="text-4xl md:text-6xl mb-6">Whispers of <br /><span className="italic text-brand-accent">Love</span></h2>
          <div className="w-16 h-1 bg-brand-accent mb-8"></div>
          <p className="text-white/70 italic mb-8">
            What our clients say about their experience with Event Basket.
          </p>
          <div className="flex gap-1 text-brand-accent">
            <Star fill="currentColor" className="w-5 h-5" />
            <Star fill="currentColor" className="w-5 h-5" />
            <Star fill="currentColor" className="w-5 h-5" />
            <Star fill="currentColor" className="w-5 h-5" />
            <Star fill="currentColor" className="w-5 h-5" />
          </div>
        </div>

        <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl border border-white/10 relative"
            >
              <div className="absolute top-10 right-10 text-brand-accent/10">
                <Heart size={64} fill="currentColor" />
              </div>
              <p className="text-white/80 text-lg italic mb-6 leading-relaxed relative z-10">
                "{item.text}"
              </p>
              <div>
                <h4 className="font-serif text-xl text-brand-accent">{item.name}</h4>
                <p className="text-xs uppercase tracking-widest font-bold text-white/40 mt-1">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-8">Let's Begin Your <br /><span className="italic text-brand-primary">Ever After</span></h2>
            <p className="text-gray-500 mb-12 text-lg">
              Start your planning journey with a complimentary consultation. 
              Fill out the form and our senior planner will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Phone />, label: "Call Us", value: "+91 98765 43210" },
                { icon: <Mail />, label: "Email Us", value: "hello@eventbasket.com" },
                { icon: <MapPin />, label: "Visit Us", value: "102, Royal Residency, \nVasant Kunj, New Delhi" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-brand-cream p-3 rounded-full text-brand-primary">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs text-gray-400 mb-1">{item.label}</h4>
                    <p className="text-xl font-serif whitespace-pre-line">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-cream p-8 md:p-12 rounded-3xl"
          >
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="bg-brand-primary text-white w-20 h-20 rounded-full flex items-center justify-center mb-6">
                  <Sparkles size={40} />
                </div>
                <h3 className="text-3xl mb-4">Message Received!</h3>
                <p className="text-gray-600">Your dream wedding is one step closer. We'll be in touch very soon.</p>
                <button 
                  onClick={() => setFormState('idle')} 
                  className="mt-8 text-brand-primary font-bold uppercase text-xs tracking-widest underline decoration-2 underline-offset-8"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Name</label>
                    <input required type="text" className="w-full bg-white rounded-xl border border-gray-100 p-4 focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
                    <input required type="email" className="w-full bg-white rounded-xl border border-gray-100 p-4 focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Event Date (Approx)</label>
                    <input required type="date" className="w-full bg-white rounded-xl border border-gray-100 p-4 focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Estimated Guest Count</label>
                    <select className="w-full bg-white rounded-xl border border-gray-100 p-4 focus:ring-2 focus:ring-brand-accent outline-none transition-all">
                      <option>Under 100</option>
                      <option>100 - 300</option>
                      <option>300 - 600</option>
                      <option>600+</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Tell us about your dream wedding</label>
                  <textarea rows={4} className="w-full bg-white rounded-xl border border-gray-100 p-4 focus:ring-2 focus:ring-brand-accent outline-none transition-all resize-none"></textarea>
                </div>
                <button 
                  disabled={formState === 'submitting'}
                  className="primary-btn w-full py-5 rounded-xl font-bold uppercase tracking-[0.2em] shadow-xl disabled:opacity-50"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Schedule Vision Session'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark py-16 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-brand-primary p-1 rounded-sm">
              <Sparkles className="text-brand-accent w-5 h-5" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight">EVENT BASKET</span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed mb-8">
            The architect of your most cherished memories. Redefining Indian wedding luxury since 2012.
          </p>
        </div>

        <div>
          <h4 className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/60 text-sm uppercase tracking-wider">
            <li><a href="#about" className="hover:text-white transition-colors">Our Story</a></li>
            <li><a href="#events" className="hover:text-white transition-colors">Portfolio</a></li>
            <li><a href="#testimonials" className="hover:text-white transition-colors">Client Vows</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Book Now</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">Offices</h4>
          <ul className="space-y-4 text-white/60 text-sm uppercase tracking-wider">
            <li>New Delhi</li>
            <li>Jaipur</li>
            <li>Udaipur</li>
            <li>Mumbai</li>
          </ul>
        </div>

        <div>
          <h4 className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">Join Our World</h4>
          <p className="text-white/40 text-xs mb-4">Sign up for wedding trends & inspiration.</p>
          <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
            <input type="email" placeholder="Your Email" className="bg-transparent border-none outline-none px-4 text-xs flex-grow" />
            <button className="bg-brand-accent text-brand-dark w-10 h-10 rounded-full flex items-center justify-center">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-white/20">
        <p>© 2026 Event Basket. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Venues />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
