import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'motion/react';
import { Builder } from '@builder.io/react';
import { 
  ChevronRight, 
  Instagram, 
  Mail, 
  MapPin, 
  Phone, 
  Crosshair, 
  Activity, 
  Dumbbell, 
  TrendingUp,
  Menu,
  X,
  ArrowRight,
  Play,
  Hexagon
} from 'lucide-react';
import Lenis from 'lenis';
import { cn } from '@/src/lib/utils';
import { LOGO_URL, SERVICES, STAFF, PROGRAMS, SQUARE_STORE_URL } from '@/src/constants';

// --- Components ---

const Navbar = ({
  logoUrl = LOGO_URL,
  businessName = "724 BASEBALL TRAINING",
  ctaText = "Train Now",
  ctaHref = SQUARE_STORE_URL,
  navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Staff', href: '#staff' },
    { name: 'Contact', href: '#contact' },
  ]
}: {
  logoUrl?: string;
  businessName?: string;
  ctaText?: string;
  ctaHref?: string;
  navLinks?: { name: string; href: string }[];
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "bg-black/80 backdrop-blur-lg py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt={businessName} className="h-10 w-auto" referrerPolicy="no-referrer" />
          <span className="font-display font-bold text-xl tracking-tighter hidden sm:block">{businessName}</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-primary transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-black px-6 py-2 rounded-full font-bold text-sm uppercase tracking-tighter hover:scale-105 transition-transform active:scale-95"
          >
            {ctaText}
          </a>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-bold uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-black w-full py-4 rounded-xl font-bold uppercase tracking-widest text-center"
            >
              {ctaText}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({
  badgeText = "Uniontown, PA • Player Development",
  titlePart1 = "724",
  titlePart2 = "BASEBALL",
  subtitle = "Training & Culture",
  ctaText = "Start Training",
  ctaHref = SQUARE_STORE_URL,
  videoCtaText = "Watch The Standard",
  backgroundImage = "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=2070&auto=format&fit=crop",
  scrollText = "Scroll"
}: {
  badgeText?: string;
  titlePart1?: string;
  titlePart2?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  videoCtaText?: string;
  backgroundImage?: string;
  scrollText?: string;
}) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[120vh] flex items-center justify-center overflow-hidden perspective-1000">
      {/* Background Layers */}
      <motion.div 
        style={{ scale, rotateX }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black z-10" />
        <img 
          src={backgroundImage} 
          alt="Baseball Field" 
          className="w-full h-full object-cover grayscale opacity-40"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Floating 3D Elements (Simulated with Parallax) */}
      <motion.div style={{ y: y1 }} className="absolute top-1/4 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />

      <div className="relative z-20 text-center px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ opacity }}
        >
          <span className="inline-block text-primary font-bold tracking-[0.4em] uppercase text-xs mb-8 border border-primary/30 px-6 py-2 rounded-full">
            {badgeText}
          </span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-8xl md:text-[12rem] lg:text-[15rem] font-display font-extrabold tracking-tighter leading-[0.75] mb-4 select-none text-glow-primary"
          >
            {titlePart1} <br />
            <span className="text-primary italic">{titlePart2}</span>
          </motion.h1>
          <div className="text-2xl md:text-4xl font-display font-bold tracking-tight text-white/40 mb-12 uppercase italic">
            {subtitle}
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-primary text-black px-12 py-6 rounded-full font-bold text-lg uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">{ctaText}</span>
            </a>
            <button className="flex items-center gap-4 text-white font-bold uppercase tracking-widest hover:text-primary transition-colors group">
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary transition-all">
                <Play className="w-5 h-5 fill-current" />
              </div>
              {videoCtaText}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/0 via-primary to-primary/0" />
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">{scrollText}</span>
      </motion.div>
    </section>
  );
};

const CultureSection = ({
  parallaxText1 = "DISCIPLINE PURPOSE INTENSITY",
  parallaxText2 = "COMPETE GROW DEVELOP",
  mainImage = "https://images.unsplash.com/photo-1516731415730-0c607149933a?q=80&w=1974&auto=format&fit=crop",
  floatingCardLabel = "System Protocol",
  floatingCardTitle = "The 724 Standard",
  floatingCardText = "Confidence isn't given, it's built through thousands of reps in a competitive environment.",
  missionBadge = "Our Mission",
  missionTitlePart1 = "MORE THAN",
  missionTitlePart2 = "LESSONS.",
  missionDescription = "We are building a culture within the baseball community where athletes train with purpose, compete with intensity, and grow through disciplined work. Our environment pushes players to develop confidence, skill, and a deeper understanding of the game.",
  features = [
    { icon: Crosshair, title: "Purpose", desc: "Every rep counts" },
    { icon: Activity, title: "Intensity", desc: "Game-speed training" },
    { icon: Dumbbell, title: "Discipline", desc: "The 724 standard" },
    { icon: TrendingUp, title: "Growth", desc: "Development first" },
  ]
}: {
  parallaxText1?: string;
  parallaxText2?: string;
  mainImage?: string;
  floatingCardLabel?: string;
  floatingCardTitle?: string;
  floatingCardText?: string;
  missionBadge?: string;
  missionTitlePart1?: string;
  missionTitlePart2?: string;
  missionDescription?: string;
  features?: { icon: any; title: string; desc: string }[];
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const x2 = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={ref} className="py-32 relative overflow-hidden">
      {/* Background Text Parallax */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none opacity-[0.03] select-none">
        <motion.h2 style={{ x: x1 }} className="text-[20vw] font-display font-black whitespace-nowrap leading-none">{parallaxText1}</motion.h2>
        <motion.h2 style={{ x: x2 }} className="text-[20vw] font-display font-black whitespace-nowrap leading-none">{parallaxText2}</motion.h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="aspect-[4/5] rounded-3xl overflow-hidden relative group"
          >
            <img 
              src={mainImage} 
              alt="Baseball Training" 
              className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
          </motion.div>
          
          {/* Floating Card */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-10 -right-10 glass p-8 rounded-2xl max-w-xs hidden md:block border-l-4 border-primary"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 bg-primary rounded-full" />
              <span className="text-technical text-primary">{floatingCardLabel}</span>
            </div>
            <h4 className="font-display font-bold text-xl mb-2 italic">{floatingCardTitle}</h4>
            <p className="text-sm text-white/60 leading-relaxed">{floatingCardText}</p>
          </motion.div>
        </div>

        <div>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            {missionBadge}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-bold mb-8 leading-tight"
          >
            {missionTitlePart1} <span className="text-primary italic">{missionTitlePart2}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/60 mb-10 leading-relaxed"
          >
            {missionDescription}
          </motion.p>
          
          <div className="grid grid-cols-2 gap-8">
            {features.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/50 transition-colors relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <item.icon className="text-primary w-5 h-5 relative z-10" />
                </div>
                <div>
                  <h5 className="text-technical text-white/90 mb-1">{item.title}</h5>
                  <p className="text-[11px] text-editorial text-white/40">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProgramsSection = ({
  badgeText = "Development Systems",
  titlePart1 = "TRAINING",
  titlePart2 = "PROGRAMS",
  description = "Development-driven training designed to build disciplined and confident athletes. We challenge our athletes to grow and compete every single day.",
  labTitle = "724 Performance Lab",
  labPrice = "$35",
  labPriceSub = "/ Month",
  labDescription = "A competitive group development program focused on game-speed reps, skill progression, and building disciplined athletes.",
  labFeatures = ['Weekly At-Home Drills', 'Game-Speed Reps', 'Skill Progression', 'Competitive Environment'],
  labCtaText = "Join The Lab",
  labCtaHref = SQUARE_STORE_URL,
  services = SERVICES.slice(0, 4)
}: {
  badgeText?: string;
  titlePart1?: string;
  titlePart2?: string;
  description?: string;
  labTitle?: string;
  labPrice?: string;
  labPriceSub?: string;
  labDescription?: string;
  labFeatures?: string[];
  labCtaText?: string;
  labCtaHref?: string;
  services?: any[];
}) => {
  return (
    <section id="programs" className="py-32 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">{badgeText}</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter">{titlePart1} <br /><span className="text-primary italic">{titlePart2}</span></h2>
          </div>
          <p className="max-w-md text-white/40 text-lg">
            {description}
          </p>
        </div>
      </div>

      <div className="px-6 max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Performance Lab Card */}
        <motion.div 
          whileHover={{ y: -10, rotateY: 5, rotateX: -5 }}
          style={{ perspective: 1000 }}
          className="glass p-10 rounded-[2rem] relative overflow-hidden group border-primary/20"
        >
          <div className="absolute top-0 right-0 p-8">
            <Activity className="text-primary w-12 h-12 opacity-20 group-hover:opacity-100 transition-opacity" />
          </div>
          <h3 className="text-3xl font-display font-bold mb-4">{labTitle}</h3>
          <div className="text-4xl font-black text-primary mb-6">{labPrice}<span className="text-sm text-white/40 font-normal uppercase tracking-widest ml-2">{labPriceSub}</span></div>
          <p className="text-white/60 mb-8 leading-relaxed">
            {labDescription}
          </p>
          <ul className="space-y-4 mb-10">
            {labFeatures.map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm font-medium">
                <ChevronRight className="text-primary w-4 h-4" />
                {item}
              </li>
            ))}
          </ul>
          <a 
            href={labCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 rounded-xl bg-primary text-black font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-3 group/btn"
          >
            <span>{labCtaText}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Services Grid */}
        <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-2xl hover:border-primary/30 transition-colors flex flex-col justify-between"
            >
              <div>
                <h4 className="font-display font-bold text-xl mb-2">{service.name}</h4>
                <p className="text-sm text-white/40 uppercase tracking-widest">{service.duration}</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-black text-primary font-mono tracking-tighter">{service.price}</span>
                <a 
                  href={SQUARE_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all"
                >
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StaffSection = ({
  badgeText = "The Experts",
  titlePart1 = "MEET THE",
  titlePart2 = "STAFF",
  description = "Our staff is committed to building disciplined athletes through high-level instruction and a competitive training environment.",
  staffMembers = STAFF
}: {
  badgeText?: string;
  titlePart1?: string;
  titlePart2?: string;
  description?: string;
  staffMembers?: any[];
}) => {
  return (
    <section id="staff" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">{badgeText}</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">{titlePart1} <span className="text-primary italic">{titlePart2}</span></h2>
          <p className="max-w-2xl mx-auto text-white/40 text-lg">
            {description}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {staffMembers.map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="group"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-8 relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-3xl font-display font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-bold uppercase tracking-widest text-xs">{member.role}</p>
                </div>
              </div>
              <p className="text-white/50 leading-relaxed text-sm">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = ({
  titlePart1 = "READY TO",
  titlePart2 = "ELEVATE?",
  description = "Join the culture. Train with purpose. Raising the standard for player development in Uniontown and beyond.",
  locationTitle = "Location",
  locationValue = "135 Oliver Rd, Uniontown, PA 15401",
  phoneTitle = "Call Us",
  phoneValue = "(724) 984-1543",
  emailTitle = "Email",
  emailValue = "724baseballtraining@gmail.com",
  formNameLabel = "Name",
  formEmailLabel = "Email",
  formInterestLabel = "Program Interest",
  formMessageLabel = "Message",
  formSubmitText = "Send Message"
}: {
  titlePart1?: string;
  titlePart2?: string;
  description?: string;
  locationTitle?: string;
  locationValue?: string;
  phoneTitle?: string;
  phoneValue?: string;
  emailTitle?: string;
  emailValue?: string;
  formNameLabel?: string;
  formEmailLabel?: string;
  formInterestLabel?: string;
  formMessageLabel?: string;
  formSubmitText?: string;
}) => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          {/* Background Accent */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
          
          <div className="grid lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8">{titlePart1} <br /><span className="text-primary italic">{titlePart2}</span></h2>
              <p className="text-xl text-white/60 mb-12 leading-relaxed">
                {description}
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/50 transition-all">
                    <MapPin className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-technical text-white/40 mb-1">{locationTitle}</h5>
                    <p className="text-lg font-medium">{locationValue}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/50 transition-all">
                    <Phone className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-technical text-white/40 mb-1">{phoneTitle}</h5>
                    <p className="text-lg font-medium">{phoneValue}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/50 transition-all">
                    <Mail className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-technical text-white/40 mb-1">{emailTitle}</h5>
                    <p className="text-lg font-medium">{emailValue}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">{formNameLabel}</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">{formEmailLabel}</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">{formInterestLabel}</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors appearance-none">
                    <option className="bg-black">Performance Lab</option>
                    <option className="bg-black">Individual Lessons</option>
                    <option className="bg-black">Group Sessions</option>
                    <option className="bg-black">Team Training</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">{formMessageLabel}</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors" placeholder="Tell us about your goals..."></textarea>
                </div>
                <button className="w-full py-5 rounded-xl bg-primary text-black font-bold uppercase tracking-widest hover:scale-[1.02] transition-transform active:scale-95">
                  {formSubmitText}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({
  logoUrl = LOGO_URL,
  businessName = "724 BASEBALL TRAINING",
  businessSub = "Player Development LLC",
  instagramUrl = "https://www.instagram.com/724baseballtraining/",
  beaconsUrl = "https://724baseball.beacons.ai/",
  squareStoreUrl = SQUARE_STORE_URL,
  copyrightText = "© 2026 724 Baseball Training. All Rights Reserved."
}: {
  logoUrl?: string;
  businessName?: string;
  businessSub?: string;
  instagramUrl?: string;
  beaconsUrl?: string;
  squareStoreUrl?: string;
  copyrightText?: string;
}) => {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex items-center gap-4">
          <img src={logoUrl} alt={businessName} className="h-12 w-auto" referrerPolicy="no-referrer" />
          <div>
            <h3 className="font-display font-bold text-xl leading-none">{businessName}</h3>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mt-1">{businessSub}</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><Instagram /></a>
          <a href={beaconsUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors font-bold uppercase tracking-widest text-xs">Beacons.ai</a>
          <a href={squareStoreUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors font-bold uppercase tracking-widest text-xs">Square Store</a>
        </div>

        <p className="text-xs text-white/20">
          {copyrightText}
        </p>
      </div>
    </footer>
  );
};

// --- Builder.io Registration ---

Builder.registerComponent(Navbar, {
  name: 'Navbar',
  inputs: [
    { name: 'logoUrl', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg'], defaultValue: LOGO_URL },
    { name: 'businessName', type: 'string', defaultValue: '724 BASEBALL TRAINING' },
    { name: 'ctaText', type: 'string', defaultValue: 'Train Now' },
    { name: 'ctaHref', type: 'url', defaultValue: SQUARE_STORE_URL },
    {
      name: 'navLinks',
      type: 'list',
      defaultValue: [
        { name: 'About', href: '#about' },
        { name: 'Programs', href: '#programs' },
        { name: 'Staff', href: '#staff' },
        { name: 'Contact', href: '#contact' },
      ],
      subFields: [
        { name: 'name', type: 'string' },
        { name: 'href', type: 'string' },
      ],
    },
  ],
});

Builder.registerComponent(Hero, {
  name: 'Hero',
  inputs: [
    { name: 'badgeText', type: 'string', defaultValue: 'Uniontown, PA • Player Development' },
    { name: 'titlePart1', type: 'string', defaultValue: '724' },
    { name: 'titlePart2', type: 'string', defaultValue: 'BASEBALL' },
    { name: 'subtitle', type: 'string', defaultValue: 'Training & Culture' },
    { name: 'ctaText', type: 'string', defaultValue: 'Start Training' },
    { name: 'ctaHref', type: 'url', defaultValue: SQUARE_STORE_URL },
    { name: 'videoCtaText', type: 'string', defaultValue: 'Watch The Standard' },
    { name: 'backgroundImage', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png'], defaultValue: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=2070&auto=format&fit=crop' },
    { name: 'scrollText', type: 'string', defaultValue: 'Scroll' },
  ],
});

Builder.registerComponent(CultureSection, {
  name: 'CultureSection',
  inputs: [
    { name: 'parallaxText1', type: 'string', defaultValue: 'DISCIPLINE PURPOSE INTENSITY' },
    { name: 'parallaxText2', type: 'string', defaultValue: 'COMPETE GROW DEVELOP' },
    { name: 'mainImage', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png'], defaultValue: 'https://images.unsplash.com/photo-1516731415730-0c607149933a?q=80&w=1974&auto=format&fit=crop' },
    { name: 'floatingCardLabel', type: 'string', defaultValue: 'System Protocol' },
    { name: 'floatingCardTitle', type: 'string', defaultValue: 'The 724 Standard' },
    { name: 'floatingCardText', type: 'longText', defaultValue: "Confidence isn't given, it's built through thousands of reps in a competitive environment." },
    { name: 'missionBadge', type: 'string', defaultValue: 'Our Mission' },
    { name: 'missionTitlePart1', type: 'string', defaultValue: 'MORE THAN' },
    { name: 'missionTitlePart2', type: 'string', defaultValue: 'LESSONS.' },
    { name: 'missionDescription', type: 'longText', defaultValue: 'We are building a culture within the baseball community where athletes train with purpose, compete with intensity, and grow through disciplined work. Our environment pushes players to develop confidence, skill, and a deeper understanding of the game.' },
  ],
});

Builder.registerComponent(ProgramsSection, {
  name: 'ProgramsSection',
  inputs: [
    { name: 'badgeText', type: 'string', defaultValue: 'Development Systems' },
    { name: 'titlePart1', type: 'string', defaultValue: 'TRAINING' },
    { name: 'titlePart2', type: 'string', defaultValue: 'PROGRAMS' },
    { name: 'description', type: 'longText', defaultValue: 'Development-driven training designed to build disciplined and confident athletes. We challenge our athletes to grow and compete every single day.' },
    { name: 'labTitle', type: 'string', defaultValue: '724 Performance Lab' },
    { name: 'labPrice', type: 'string', defaultValue: '$35' },
    { name: 'labPriceSub', type: 'string', defaultValue: '/ Month' },
    { name: 'labDescription', type: 'longText', defaultValue: 'A competitive group development program focused on game-speed reps, skill progression, and building disciplined athletes.' },
    {
      name: 'labFeatures',
      type: 'list',
      defaultValue: ['Weekly At-Home Drills', 'Game-Speed Reps', 'Skill Progression', 'Competitive Environment'],
      subFields: [{ name: 'item', type: 'string' }],
    },
    { name: 'labCtaText', type: 'string', defaultValue: 'Join The Lab' },
    { name: 'labCtaHref', type: 'url', defaultValue: SQUARE_STORE_URL },
  ],
});

Builder.registerComponent(StaffSection, {
  name: 'StaffSection',
  inputs: [
    { name: 'badgeText', type: 'string', defaultValue: 'The Experts' },
    { name: 'titlePart1', type: 'string', defaultValue: 'MEET THE' },
    { name: 'titlePart2', type: 'string', defaultValue: 'STAFF' },
    { name: 'description', type: 'longText', defaultValue: 'Our staff is committed to building disciplined athletes through high-level instruction and a competitive training environment.' },
  ],
});

Builder.registerComponent(ContactSection, {
  name: 'ContactSection',
  inputs: [
    { name: 'titlePart1', type: 'string', defaultValue: 'READY TO' },
    { name: 'titlePart2', type: 'string', defaultValue: 'ELEVATE?' },
    { name: 'description', type: 'longText', defaultValue: 'Join the culture. Train with purpose. Raising the standard for player development in Uniontown and beyond.' },
    { name: 'locationTitle', type: 'string', defaultValue: 'Location' },
    { name: 'locationValue', type: 'string', defaultValue: '135 Oliver Rd, Uniontown, PA 15401' },
    { name: 'phoneTitle', type: 'string', defaultValue: 'Call Us' },
    { name: 'phoneValue', type: 'string', defaultValue: '(724) 984-1543' },
    { name: 'emailTitle', type: 'string', defaultValue: 'Email' },
    { name: 'emailValue', type: 'string', defaultValue: '724baseballtraining@gmail.com' },
    { name: 'formNameLabel', type: 'string', defaultValue: 'Name' },
    { name: 'formEmailLabel', type: 'string', defaultValue: 'Email' },
    { name: 'formInterestLabel', type: 'string', defaultValue: 'Program Interest' },
    { name: 'formMessageLabel', type: 'string', defaultValue: 'Message' },
    { name: 'formSubmitText', type: 'string', defaultValue: 'Send Message' },
  ],
});

Builder.registerComponent(Footer, {
  name: 'Footer',
  inputs: [
    { name: 'logoUrl', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg'], defaultValue: LOGO_URL },
    { name: 'businessName', type: 'string', defaultValue: '724 BASEBALL TRAINING' },
    { name: 'businessSub', type: 'string', defaultValue: 'Player Development LLC' },
    { name: 'instagramUrl', type: 'url', defaultValue: 'https://www.instagram.com/724baseballtraining/' },
    { name: 'beaconsUrl', type: 'url', defaultValue: 'https://724baseball.beacons.ai/' },
    { name: 'squareStoreUrl', type: 'url', defaultValue: SQUARE_STORE_URL },
    { name: 'copyrightText', type: 'string', defaultValue: '© 2026 724 Baseball Training. All Rights Reserved.' },
  ],
});

// --- Main App ---

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative bg-black text-white">
      {/* Global Background Noise/Grain */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <Navbar />
      <Hero />
      <CultureSection />
      <ProgramsSection />
      <StaffSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
