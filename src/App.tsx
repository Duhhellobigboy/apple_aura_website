import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Play, 
  Shield, 
  Zap, 
  Battery, 
  Layers, 
  Globe, 
  Check, 
  ArrowRight,
  Menu,
  X,
  Volume2,
  Cpu,
  Smartphone
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`glass-nav transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <a href="#" className="text-2xl font-bold font-display tracking-tighter">AURA</a>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-black transition-colors">Features</a>
            <a href="#specs" className="hover:text-black transition-colors">Specs</a>
            <a href="#compare" className="hover:text-black transition-colors">Compare</a>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="hidden sm:block apple-button-primary text-sm py-2 px-5">
            Buy Now
          </button>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#features" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
            <a href="#specs" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Specs</a>
            <a href="#compare" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Compare</a>
            <button className="apple-button-primary w-full py-3 mt-2">Buy Now</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 max-w-4xl"
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-gray-100 rounded-full">
          New Release
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-[1.1] text-balance">
          Sound that moves <br className="hidden md:block" /> with you.
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 mb-10 max-w-2xl mx-auto text-balance font-light">
          Experience the world's first truly adaptive spatial audio headset. Engineered for pure immersion.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="apple-button-primary px-10 py-4 text-lg">
            Buy Aura Pro
          </button>
          <button className="apple-button-secondary text-lg group">
            Watch the film <Play size={18} className="fill-current group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
        className="mt-16 w-full max-w-5xl relative"
      >
        <img 
          src="https://picsum.photos/seed/aura-headset/1200/600" 
          alt="Aura Pro Headset" 
          className="rounded-3xl shadow-2xl w-full object-cover h-[400px] md:h-[600px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
      </motion.div>
    </section>
  );
};

const ValueStrip = () => {
  const benefits = [
    { icon: <Volume2 className="text-brand-accent" />, title: "Spatial Audio", desc: "360-degree soundstage" },
    { icon: <Cpu className="text-brand-accent" />, title: "H2 Chip", desc: "Ultra-low latency processing" },
    { icon: <Battery className="text-brand-accent" />, title: "40h Battery", desc: "All-day listening power" },
    { icon: <Shield className="text-brand-accent" />, title: "Pro ANC", desc: "2x more noise cancellation" }
  ];

  return (
    <section className="bg-gray-50 py-16 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {benefits.map((b, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center md:items-start md:text-left gap-3"
          >
            <div className="p-2 bg-white rounded-xl shadow-sm">{b.icon}</div>
            <div>
              <h3 className="font-bold text-sm">{b.title}</h3>
              <p className="text-xs text-gray-500">{b.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const FeatureSection = ({ title, subtitle, description, image, reverse = false }) => {
  return (
    <section className="section-padding overflow-hidden">
      <div className={`max-w-7xl mx-auto flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16`}>
        <motion.div 
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <span className="text-brand-accent font-bold text-sm uppercase tracking-widest mb-4 block">
            {subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            {description}
          </p>
          <button className="apple-button-secondary group">
            Learn more <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full"
        >
          <img 
            src={image} 
            alt={title} 
            className="rounded-3xl shadow-xl w-full aspect-square object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};

const InteractiveExperience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="h-[150vh] bg-black text-white relative flex items-center justify-center overflow-hidden">
      <motion.div 
        style={{ scale, opacity, y }}
        className="sticky top-1/4 z-10 text-center px-6"
      >
        <h2 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter">
          Engineered for <br /> Perfection.
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto font-light">
          Every component is meticulously designed to provide the most comfortable and immersive listening experience ever created.
        </p>
      </motion.div>
      
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://picsum.photos/seed/aura-internal/1920/1080" 
          alt="Internal Engineering" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
};

const SpecsSection = () => {
  const specs = [
    { label: "Audio Technology", value: "Adaptive EQ, Spatial Audio, Active Noise Cancellation" },
    { label: "Sensors", value: "Optical, Position, Case-detect, Accelerometer, Gyroscope" },
    { label: "Microphones", value: "Nine total microphones for voice and noise cancellation" },
    { label: "Connectivity", value: "Bluetooth 5.3, AuraLink™ proprietary wireless" },
    { label: "Battery Life", value: "Up to 40 hours with ANC enabled" }
  ];

  return (
    <section id="specs" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Tech Specs</h2>
        <div className="space-y-0">
          {specs.map((spec, i) => (
            <div key={i} className="py-8 border-b border-gray-100 flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
              <span className="font-bold text-sm w-48 shrink-0">{spec.label}</span>
              <span className="text-gray-600">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ComparisonSection = () => {
  const models = [
    { name: "Aura Air", price: "$299", features: ["Spatial Audio", "24h Battery", "Standard ANC"], recommended: false },
    { name: "Aura Pro", price: "$549", features: ["Adaptive Spatial Audio", "40h Battery", "2x Pro ANC", "Lossless Audio"], recommended: true },
    { name: "Aura Max", price: "$899", features: ["Studio Grade Drivers", "60h Battery", "Ultra ANC", "Carbon Fiber Frame"], recommended: false }
  ];

  return (
    <section id="compare" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-16">Which Aura is right for you?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {models.map((model, i) => (
            <div 
              key={i} 
              className={`bg-white p-10 rounded-3xl border ${model.recommended ? 'border-brand-accent shadow-xl scale-105 z-10' : 'border-gray-200'} flex flex-col`}
            >
              {model.recommended && (
                <span className="text-brand-accent text-xs font-bold uppercase mb-4 block">Recommended</span>
              )}
              <h3 className="text-2xl font-bold mb-2">{model.name}</h3>
              <p className="text-3xl font-bold mb-8">{model.price}</p>
              <ul className="space-y-4 mb-10 flex-grow">
                {model.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-2 text-gray-600 text-sm">
                    <Check size={16} className="text-green-500" /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-full font-medium transition-all ${model.recommended ? 'bg-brand-accent text-white hover:bg-blue-700' : 'bg-gray-100 text-black hover:bg-gray-200'}`}>
                Select
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-4xl font-bold mb-6 tracking-tight">Loved by the pros.</h2>
            <p className="text-gray-500">Industry leaders and audiophiles agree: Aura Pro is in a league of its own.</p>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-8">
            {[
              { text: "The spatial audio is so convincing, I forgot I was wearing headphones. Truly magical.", author: "Sarah Jenkins", role: "Music Producer" },
              { text: "Battery life that actually lasts through a long-haul flight and then some. Incredible.", author: "Marcus Thorne", role: "Tech Reviewer" }
            ].map((t, i) => (
              <div key={i} className="p-8 bg-gray-50 rounded-2xl">
                <p className="text-lg italic mb-6 text-gray-700">"{t.text}"</p>
                <div>
                  <p className="font-bold">{t.author}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="section-padding bg-black text-white text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Ready for the future of sound?</h2>
        <p className="text-xl text-gray-400 mb-12 font-light">Order Aura Pro today and get free express shipping.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all">
            Buy Now
          </button>
          <button className="text-white hover:underline flex items-center gap-2 text-lg">
            Compare all models <ArrowRight size={20} />
          </button>
        </div>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2 md:col-span-1">
          <a href="#" className="text-2xl font-bold font-display tracking-tighter mb-6 block">AURA</a>
          <p className="text-sm text-gray-500 max-w-xs">
            Redefining the way the world hears. Premium audio engineering for the modern era.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-black">Features</a></li>
            <li><a href="#" className="hover:text-black">Tech Specs</a></li>
            <li><a href="#" className="hover:text-black">Comparison</a></li>
            <li><a href="#" className="hover:text-black">Accessories</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-black">Order Status</a></li>
            <li><a href="#" className="hover:text-black">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-black">Help Center</a></li>
            <li><a href="#" className="hover:text-black">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><a href="#" className="hover:text-black">About Us</a></li>
            <li><a href="#" className="hover:text-black">Sustainability</a></li>
            <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-black">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <p>© 2026 Aura Audio Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-600">Twitter</a>
          <a href="#" className="hover:text-gray-600">Instagram</a>
          <a href="#" className="hover:text-gray-600">YouTube</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      
      <main>
        <Hero />
        
        <ValueStrip />
        
        <div id="features">
          <FeatureSection 
            subtitle="Performance"
            title="A masterclass in audio engineering."
            description="The custom-built H2 chip works in concert with a low-distortion driver and amplifier to deliver crisp, clear high notes and deep, rich bass in stunning definition."
            image="https://picsum.photos/seed/aura-performance/800/800"
          />
          
          <FeatureSection 
            subtitle="Design"
            title="Comfort you can't even feel."
            description="From the breathable knit mesh canopy to the acoustically engineered memory foam ear cushions, every detail is designed for an exceptional fit."
            image="https://picsum.photos/seed/aura-design/800/800"
            reverse
          />
          
          <FeatureSection 
            subtitle="Ecosystem"
            title="Magical connection. Seamless switching."
            description="Aura Pro connects instantly to all your devices. Switch from a call on your phone to a movie on your tablet without missing a beat."
            image="https://picsum.photos/seed/aura-ecosystem/800/800"
          />
        </div>

        <InteractiveExperience />
        
        <SpecsSection />
        
        <Testimonials />
        
        <ComparisonSection />
        
        <FinalCTA />
      </main>
      
      <Footer />
    </div>
  );
}
