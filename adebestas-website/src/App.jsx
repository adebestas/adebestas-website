import React, { useState, useEffect } from "react";
import { 
  Play, 
  Plus, 
  ThumbsUp, 
  Volume2, 
  VolumeX, 
  Fullscreen, 
  Minimize, 
  Search, 
  User, 
  Menu, 
  X, 
  Home, 
  Tv, 
  Film, 
  BookOpen, 
  Briefcase, 
  Phone, 
  Mail, 
  MapPin,
  Clock,
  Star,
  TrendingUp,
  Target,
  Rocket,
  Award,
  Users,
  Shield,
  Code,
  PenTool,
  Smartphone,
  Globe,
  Heart,
  ArrowRight,
  Instagram,
  Twitter,
  Linkedin,
  Facebook
} from "lucide-react";

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  const heroSlides = [
    {
      title: "Digital Excellence Redefined",
      subtitle: "Adebestas Innovations - Where Vision Meets Digital Reality",
      description: "We craft compelling digital experiences that transform brands and captivate audiences worldwide.",
      image: "https://placehold.co/1920x1080/1a1a1a/ffffff?text=Digital+Marketing+Excellence",
      cta: "Explore Our Services"
    },
    {
      title: "Innovative Marketing Solutions",
      subtitle: "Data-Driven Strategies for Maximum Impact",
      description: "From social media mastery to SEO dominance, we deliver results that matter.",
      image: "https://placehold.co/1920x1080/2a2a2a/ffffff?text=Marketing+Innovation",
      cta: "See Case Studies"
    },
    {
      title: "Brand Transformation",
      subtitle: "Elevating Brands to New Heights",
      description: "Comprehensive digital strategies that position your brand as an industry leader.",
      image: "https://placehold.co/1920x1080/3a3a3a/ffffff?text=Brand+Transformation",
      cta: "Start Your Journey"
    }
  ];

  const services = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Strategy & Consulting",
      description: "Custom digital strategies tailored to your business goals and market position.",
      features: ["Market Analysis", "Competitive Research", "Growth Planning", "ROI Optimization"]
    },
    {
      icon: <PenTool className="w-8 h-8" />,
      title: "Creative Design",
      description: "Stunning visual identities and user experiences that captivate your audience.",
      features: ["Brand Identity", "UI/UX Design", "Visual Storytelling", "Content Creation"]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Digital Marketing",
      description: "Comprehensive campaigns across all digital channels for maximum reach.",
      features: ["SEO/SEM", "Social Media", "Email Marketing", "Content Marketing"]
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Cutting-edge websites and applications built for performance and conversion.",
      features: ["Responsive Design", "E-commerce", "Web Applications", "CMS Integration"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Solutions",
      description: "Engaging mobile experiences that connect with users on the go.",
      features: ["App Development", "Mobile Marketing", "ASO", "Push Notifications"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Analytics & Optimization",
      description: "Data-driven insights to continuously improve performance and ROI.",
      features: ["Performance Tracking", "A/B Testing", "Conversion Optimization", "Reporting"]
    }
  ];

  const portfolio = [
    {
      title: "TechVision 2025",
      category: "Branding & Web",
      image: "https://placehold.co/400x300/1a1a1a/ffffff?text=TechVision",
      client: "Technology Startup",
      results: "Increased conversion by 180%"
    },
    {
      title: "EcoLux Living",
      category: "Digital Marketing",
      image: "https://placehold.co/400x300/2a2a2a/ffffff?text=EcoLux",
      client: "Sustainable Brand",
      results: "Generated 500K+ impressions"
    },
    {
      title: "HealthPlus App",
      category: "Mobile Development",
      image: "https://placehold.co/400x300/3a3a3a/ffffff?text=HealthPlus",
      client: "Healthcare Provider",
      results: "Reached 100K+ downloads"
    },
    {
      title: "FinancePro Platform",
      category: "Web Development",
      image: "https://placehold.co/400x300/4a4a4a/ffffff?text=FinancePro",
      client: "Financial Services",
      results: "Improved engagement by 220%"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      image: "https://placehold.co/80x80/1a1a1a/ffffff?text=SJ",
      content: "Adebestas Innovations transformed our digital presence. Their strategic approach and creative excellence delivered results beyond our expectations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Marketing Director, Global Brands",
      image: "https://placehold.co/80x80/2a2a2a/ffffff?text=MC",
      content: "Working with Adebestas was a game-changer for our brand. Their team's expertise in digital marketing is unparalleled.",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      role: "Founder, EcoLife",
      image: "https://placehold.co/80x80/3a3a3a/ffffff?text=ER",
      content: "The results speak for themselves. Our online visibility increased by 300% in just three months. Outstanding work!",
      rating: 5
    }
  ];

  const teamMember = {
    name: "Adeolu Mathew Oyekanmi",
    title: "Founder & CEO",
    image: "https://placehold.co/400x500/1a1a1a/ffffff?text=Adeolu+Oyekanmi",
    bio: "Adeolu Mathew Oyekanmi is a visionary digital strategist with over 12 years of experience in transforming brands through innovative digital solutions. As the founder of Adebestas Innovations, he has led numerous successful campaigns for global brands, driving unprecedented growth and market penetration.",
    expertise: ["Digital Strategy", "Brand Development", "Marketing Innovation", "Business Growth"],
    achievements: [
      "Launched 50+ successful digital campaigns",
      "Grew Adebestas Innovations to 15+ team members",
      "Delivered $50M+ in client revenue growth",
      "Featured speaker at major marketing conferences"
    ],
    philosophy: "I believe that digital innovation should serve a higher purpose - creating meaningful connections between brands and their audiences while driving sustainable business growth."
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const HeroSection = () => (
    <section id="home" className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-6">
              {heroSlides[currentSlide].subtitle}
            </p>
            <p className="text-lg text-gray-400 mb-8 max-w-3xl mx-auto">
              {heroSlides[currentSlide].description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('services')}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md font-semibold text-lg transition duration-300 flex items-center gap-2"
              >
                <Play className="w-5 h-5" /> {heroSlides[currentSlide].cta}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="border border-gray-400 hover:border-white text-white px-8 py-4 rounded-md font-semibold text-lg transition duration-300"
              >
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );

  const Navigation = () => (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrollY > 50 ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-white">ADEBESTAS</h1>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['home', 'services', 'portfolio', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 capitalize ${
                    activeSection === item
                      ? 'text-red-500'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-300 hover:text-white">
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {['home', 'services', 'portfolio', 'about', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md w-full text-left capitalize"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );

  const ServicesSection = () => (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to elevate your brand and drive measurable results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-900 p-8 rounded-lg hover:bg-gray-800 transition-colors duration-300"
            >
              <div className="text-red-500 mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="mt-6 text-red-500 hover:text-red-400 font-semibold flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  const PortfolioSection = () => (
    <section id="portfolio" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover how we've helped brands achieve digital excellence and remarkable growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolio.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                    <p className="text-sm text-gray-300 mb-2">{project.client}</p>
                    <p className="text-sm text-green-400">{project.results}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h4 className="text-lg font-semibold text-white">{project.title}</h4>
                <p className="text-sm text-gray-400">{project.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  const AboutSection = () => (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={teamMember.image}
              alt={teamMember.name}
              className="rounded-lg shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              {teamMember.name}
            </h2>
            <p className="text-xl text-red-500 font-semibold">{teamMember.title}</p>
            
            <div className="prose prose-lg text-gray-300">
              <p>{teamMember.bio}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {teamMember.expertise.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Key Achievements</h3>
              <ul className="space-y-2">
                {teamMember.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <Star className="w-4 h-4 text-yellow-400 mr-2" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="border-l-4 border-red-500 pl-6 py-2 text-gray-300 italic">
              "{teamMember.philosophy}"
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );

  const TestimonialsSection = () => (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-400">
            Hear what our clients say about working with Adebestas Innovations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-gray-800 p-8 rounded-lg"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="text-lg font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 italic">"{testimonial.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  const ContactSection = () => (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Let's Transform Your Digital Presence
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Ready to elevate your brand? Contact us today to discuss your digital marketing needs.
            </p>

            <div className="space-y-6">
              <div className="flex items-center">
                <Mail className="w-6 h-6 text-red-500 mr-4" />
                <div>
                  <h3 className="text-white font-semibold">Email</h3>
                  <p className="text-gray-400">contact@adebestas.com</p>
                </div>
              </div>

              <div className="flex items-center">
                <Phone className="w-6 h-6 text-red-500 mr-4" />
                <div>
                  <h3 className="text-white font-semibold">Phone</h3>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center">
                <MapPin className="w-6 h-6 text-red-500 mr-4" />
                <div>
                  <h3 className="text-white font-semibold">Location</h3>
                  <p className="text-gray-400">New York, NY & London, UK</p>
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-md font-semibold transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );

  const Footer = () => (
    <footer className="bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">ADEBESTAS INNOVATIONS</h3>
            <p className="text-gray-400 mb-6">
              We are a full-service digital marketing agency dedicated to helping brands achieve excellence in the digital landscape.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Digital Strategy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Creative Design</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Web Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Marketing Campaigns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">
            © 2024 Adebestas Innovations. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default App;