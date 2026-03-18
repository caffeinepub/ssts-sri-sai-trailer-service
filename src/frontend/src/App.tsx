import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitInquiry } from "@/hooks/useQueries";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ArrowUpDown,
  ChevronRight,
  Clock,
  Globe,
  Loader,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  Shield,
  Star,
  Truck,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const queryClient = new QueryClient();

function useIntersection(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Fleet", href: "#fleet" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-xl" : ""
      }`}
      style={{ backgroundColor: "oklch(var(--navy))" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3"
            data-ocid="nav.link"
          >
            <img
              src="/assets/generated/ssts-logo-transparent.dim_400x200.png"
              alt="SSTS Logo"
              className="h-10 lg:h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className="text-sm font-medium text-white/80 hover:text-orange transition-colors duration-200 uppercase tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden lg:block">
              <Button
                data-ocid="nav.primary_button"
                className="bg-orange hover:bg-orange/90 text-white font-semibold px-6 py-2 uppercase tracking-wide text-sm"
                style={{ backgroundColor: "oklch(var(--orange))" }}
              >
                Get a Quote
              </Button>
            </a>
            <button
              type="button"
              className="lg:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              data-ocid="nav.toggle"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden"
            style={{ backgroundColor: "oklch(var(--navy))" }}
            data-ocid="nav.panel"
          >
            <div className="px-6 py-4 flex flex-col gap-4 border-t border-white/10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-white/80 hover:text-orange font-medium uppercase tracking-wide text-sm transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="w-full font-semibold uppercase text-sm text-white"
                style={{ backgroundColor: "oklch(var(--orange))" }}
                onClick={() => {
                  setMenuOpen(false);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/ssts-hero.dim_1400x700.jpg')",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(11,47,68,0.92) 0%, rgba(11,47,68,0.75) 55%, rgba(11,47,68,0.30) 100%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "oklch(var(--orange))" }}
          >
            Reliable • Professional • Trusted
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-tight mb-6">
            TRUSTED TRANSPORTATION SOLUTIONS IN{" "}
            <span style={{ color: "oklch(var(--orange))" }}>KOLKATA</span>
          </h1>
          <p className="text-lg text-white/75 font-light mb-10 leading-relaxed">
            Sri Sai Trailer Service (SSTS) delivers heavy haulage, goods
            transport, and logistics solutions across West Bengal and Pan-India
            — with precision, safety, and reliability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact">
              <Button
                data-ocid="hero.primary_button"
                size="lg"
                className="font-bold uppercase tracking-wide text-white px-8 w-full sm:w-auto"
                style={{ backgroundColor: "oklch(var(--orange))" }}
              >
                Request a Quote
                <ChevronRight size={18} className="ml-1" />
              </Button>
            </a>
            <a href="#about">
              <Button
                data-ocid="hero.secondary_button"
                size="lg"
                variant="outline"
                className="font-bold uppercase tracking-wide border-white text-white hover:bg-white/10 hover:text-white px-8 w-full sm:w-auto"
              >
                Learn More
              </Button>
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-sm"
          >
            {[
              { value: "15+", label: "Years Experience" },
              { value: "500+", label: "Projects Completed" },
              { value: "100%", label: "On-Time Delivery" },
            ].map((stat) => (
              <div key={stat.label} className="text-white">
                <div
                  className="text-2xl font-black"
                  style={{ color: "oklch(var(--orange))" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-white/60 font-medium mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function AboutSection() {
  const { ref, visible } = useIntersection();
  return (
    <section id="about" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
              style={{ color: "oklch(var(--orange))" }}
            >
              About Us
            </p>
            <h2
              className="text-3xl lg:text-4xl font-black uppercase leading-tight mb-6"
              style={{ color: "oklch(var(--navy))" }}
            >
              Moving West Bengal Forward, One Load at a Time
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Sri Sai Trailer Service (SSTS) is a professionally managed
              transportation company headquartered at Khidirpur, Kolkata. With
              over 15 years of hands-on experience in heavy haulage and goods
              transport, we have earned the trust of clients across
              manufacturing, construction, and infrastructure sectors.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              From a single office in Karl Marx Sarani, SSTS has grown into a
              recognized name for timely, safe, and cost-effective logistics.
              Our fleet covers routes across West Bengal and beyond, ensuring
              your cargo reaches its destination without delay.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                "Heavy Haulage",
                "Trailer Transport",
                "Pan-India Network",
                "Goods Transport",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-sm font-semibold text-white"
                  style={{ backgroundColor: "oklch(var(--navy))" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-2xl overflow-hidden shadow-card"
            style={{ backgroundColor: "oklch(var(--navy))" }}
          >
            <div
              className="px-6 py-4 font-bold text-white uppercase text-sm tracking-widest"
              style={{ backgroundColor: "oklch(var(--orange))" }}
            >
              Company Information
            </div>
            <div className="p-8 space-y-6">
              {[
                { label: "Company", value: "Sri Sai Trailer Service" },
                { label: "Short Name", value: "SSTS" },
                { label: "Proprietor", value: "Mr. Shailendra Kr Pandey" },
                {
                  label: "Address",
                  value:
                    "Karl Marx Sarani, Babu Bazar, Bhukailash, Khidirpur, Kolkata, West Bengal 700034",
                },
                { label: "Domain", value: "www.ssts.com" },
                { label: "Established", value: "2009" },
                {
                  label: "Services",
                  value: "Heavy Haulage, Goods Transport, Trailer Transport",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    className="text-xs font-semibold uppercase tracking-widest mb-1"
                    style={{ color: "oklch(var(--orange))" }}
                  >
                    {item.label}
                  </div>
                  <div className="text-white/90 text-sm font-medium">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-8 py-5 flex items-center gap-2 border-t border-white/10">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  size={16}
                  style={{ color: "oklch(var(--orange))" }}
                  fill="oklch(var(--orange))"
                />
              ))}
              <span className="text-white/70 text-sm ml-2 font-medium">
                Trusted by 200+ clients
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    icon: Truck,
    title: "Trailer Transport",
    desc: "Comprehensive trailer transport solutions for all types of cargo across West Bengal and Pan-India routes with full safety assurance.",
  },
  {
    icon: ArrowUpDown,
    title: "Heavy Haulage",
    desc: "Specialized heavy haulage services for oversized and over-dimensional cargo, including industrial machinery and construction equipment.",
  },
  {
    icon: Package,
    title: "Goods Transport",
    desc: "Reliable goods transport for commercial and industrial clients — from raw materials to finished products — delivered on schedule.",
  },
  {
    icon: Loader,
    title: "Loading & Unloading",
    desc: "Professional loading and unloading services with skilled manpower and equipment to handle cargo safely and efficiently.",
  },
];

function ServicesSection() {
  const { ref, visible } = useIntersection();
  return (
    <section
      id="services"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "oklch(var(--alt-bg))" }}
      ref={ref}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "oklch(var(--orange))" }}
          >
            What We Offer
          </p>
          <h2
            className="text-3xl lg:text-4xl font-black uppercase"
            style={{ color: "oklch(var(--navy))" }}
          >
            Our Core Services
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col gap-5 group"
              data-ocid={`services.card.${i + 1}`}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: "oklch(var(--orange) / 0.12)" }}
              >
                <svc.icon size={28} style={{ color: "oklch(var(--orange))" }} />
              </div>
              <div>
                <h3
                  className="text-base font-bold uppercase mb-2"
                  style={{ color: "oklch(var(--navy))" }}
                >
                  {svc.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {svc.desc}
                </p>
              </div>
              <div className="mt-auto">
                <a
                  href="#contact"
                  className="text-sm font-semibold flex items-center gap-1 transition-colors"
                  style={{ color: "oklch(var(--orange))" }}
                >
                  Enquire Now <ChevronRight size={15} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Fleet ────────────────────────────────────────────────────────────────────
const FLEET = [
  {
    image: "/assets/generated/fleet-flatbed.dim_600x400.jpg",
    name: "Flatbed Trailer",
    specs: [
      { label: "Payload Capacity", value: "30–40 Tonnes" },
      { label: "Deck Length", value: "Up to 45 ft" },
      { label: "Load Type", value: "Open Cargo, Machinery" },
      { label: "Availability", value: "Pan-India" },
    ],
  },
  {
    image: "/assets/generated/fleet-lowbed.dim_600x400.jpg",
    name: "Lowbed Trailer",
    specs: [
      { label: "Payload Capacity", value: "50–80 Tonnes" },
      { label: "Deck Height", value: "Approx. 800 mm" },
      { label: "Load Type", value: "Heavy Machinery, Equipment" },
      { label: "Availability", value: "West Bengal & Beyond" },
    ],
  },
  {
    image: "/assets/generated/fleet-semi.dim_600x400.jpg",
    name: "Semi Trailer",
    specs: [
      { label: "Payload Capacity", value: "20–25 Tonnes" },
      { label: "Container", value: "20 ft / 40 ft" },
      { label: "Load Type", value: "Container, Goods" },
      { label: "Availability", value: "Pan-India" },
    ],
  },
];

function FleetSection() {
  const { ref, visible } = useIntersection();
  return (
    <section id="fleet" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "oklch(var(--orange))" }}
          >
            Our Vehicles
          </p>
          <h2
            className="text-3xl lg:text-4xl font-black uppercase"
            style={{ color: "oklch(var(--navy))" }}
          >
            Our Fleet
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FLEET.map((vehicle, i) => (
            <motion.div
              key={vehicle.name}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 border border-border"
              data-ocid={`fleet.card.${i + 1}`}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 px-5 py-3 text-white font-black text-lg uppercase"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(11,47,68,0.85), transparent)",
                  }}
                >
                  {vehicle.name}
                </div>
              </div>
              <div className="p-5 space-y-3">
                {vehicle.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between items-center text-sm py-2 border-b border-border last:border-0"
                  >
                    <span className="font-semibold text-muted-foreground">
                      {spec.label}
                    </span>
                    <span
                      className="font-bold"
                      style={{ color: "oklch(var(--navy))" }}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Our drivers and logistics staff bring 15+ years of hands-on expertise in handling all types of cargo safely.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We pride ourselves on punctuality. Your cargo reaches its destination on schedule, every time.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    desc: "All shipments are handled with industry-best safety protocols, including proper securing and documentation.",
  },
  {
    icon: Globe,
    title: "Pan-India Network",
    desc: "From Kolkata to every corner of India, our network ensures seamless cargo movement across the country.",
  },
];

function WhyChooseSection() {
  const { ref, visible } = useIntersection();
  return (
    <section
      className="py-20 lg:py-28"
      style={{ backgroundColor: "oklch(var(--alt-bg))" }}
      ref={ref}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "oklch(var(--orange))" }}
          >
            Our Advantage
          </p>
          <h2
            className="text-3xl lg:text-4xl font-black uppercase"
            style={{ color: "oklch(var(--navy))" }}
          >
            Why Choose SSTS?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-7 text-center shadow-card"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ backgroundColor: "oklch(var(--navy) / 0.08)" }}
              >
                <feat.icon size={30} style={{ color: "oklch(var(--navy))" }} />
              </div>
              <h3
                className="text-base font-bold uppercase mb-3"
                style={{ color: "oklch(var(--navy))" }}
              >
                {feat.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const { ref, visible } = useIntersection();
  const { mutateAsync, isPending } = useSubmitInquiry();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutateAsync(form);
      setSuccess(true);
      setForm({ name: "", phone: "", email: "", message: "" });
      toast.success("Inquiry submitted! We will contact you shortly.");
    } catch {
      toast.error("Failed to submit inquiry. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: "oklch(var(--orange))" }}
          >
            Get In Touch
          </p>
          <h2
            className="text-3xl lg:text-4xl font-black uppercase"
            style={{ color: "oklch(var(--navy))" }}
          >
            Contact Us
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3
              className="text-xl font-bold uppercase mb-6"
              style={{ color: "oklch(var(--navy))" }}
            >
              Sri Sai Trailer Service
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Reach out to us for trailer transport, heavy haulage, or any
              logistics requirement. Our team is ready to provide you with a
              customized solution and competitive pricing.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "oklch(var(--orange) / 0.12)" }}
                >
                  <MapPin size={20} style={{ color: "oklch(var(--orange))" }} />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm uppercase tracking-wide mb-1"
                    style={{ color: "oklch(var(--navy))" }}
                  >
                    Address
                  </div>
                  <div className="text-muted-foreground text-sm">
                    Karl Marx Sarani, Babu Bazar, Bhukailash,
                    <br />
                    Khidirpur, Kolkata, West Bengal 700034
                  </div>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "oklch(var(--orange) / 0.12)" }}
                >
                  <Phone size={20} style={{ color: "oklch(var(--orange))" }} />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm uppercase tracking-wide mb-1"
                    style={{ color: "oklch(var(--navy))" }}
                  >
                    Phone
                  </div>
                  <a
                    href="tel:9903726702"
                    className="text-muted-foreground text-sm hover:text-orange transition-colors"
                  >
                    +91 9903726702
                  </a>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "oklch(var(--orange) / 0.12)" }}
                >
                  <Mail size={20} style={{ color: "oklch(var(--orange))" }} />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm uppercase tracking-wide mb-1"
                    style={{ color: "oklch(var(--navy))" }}
                  >
                    Email
                  </div>
                  <a
                    href="mailto:amitpandey39439@gmail.com"
                    className="text-muted-foreground text-sm hover:text-orange transition-colors"
                  >
                    amitpandey39439@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl p-10 text-center flex flex-col items-center gap-4"
                  style={{ backgroundColor: "oklch(var(--alt-bg))" }}
                  data-ocid="contact.success_state"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-black"
                    style={{ backgroundColor: "oklch(var(--orange))" }}
                  >
                    ✓
                  </div>
                  <h3
                    className="text-xl font-bold"
                    style={{ color: "oklch(var(--navy))" }}
                  >
                    Inquiry Submitted!
                  </h3>
                  <p className="text-muted-foreground">
                    Thank you for contacting SSTS. Our team will reach out to
                    you shortly.
                  </p>
                  <Button
                    onClick={() => setSuccess(false)}
                    className="mt-4 text-white"
                    style={{ backgroundColor: "oklch(var(--navy))" }}
                  >
                    Submit Another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="rounded-2xl p-8 shadow-card space-y-5"
                  style={{ backgroundColor: "oklch(var(--alt-bg))" }}
                  data-ocid="contact.modal"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: "oklch(var(--navy))" }}
                    >
                      Full Name *
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      data-ocid="contact.input"
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: "oklch(var(--navy))" }}
                    >
                      Phone Number *
                    </label>
                    <Input
                      id="contact-phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      required
                      data-ocid="contact.input"
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: "oklch(var(--navy))" }}
                    >
                      Email Address
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      data-ocid="contact.input"
                      className="bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold mb-1.5"
                      style={{ color: "oklch(var(--navy))" }}
                    >
                      Message *
                    </label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe your transport requirement..."
                      rows={4}
                      required
                      data-ocid="contact.textarea"
                      className="bg-white resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isPending}
                    data-ocid="contact.submit_button"
                    className="w-full font-bold uppercase tracking-wide text-white py-3"
                    style={{ backgroundColor: "oklch(var(--orange))" }}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Send Inquiry"
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "ssts.com";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer style={{ backgroundColor: "oklch(var(--navy))" }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <img
              src="/assets/generated/ssts-logo-transparent.dim_400x200.png"
              alt="SSTS Logo"
              className="h-14 w-auto object-contain mb-4"
            />
            <p className="text-white/60 text-sm leading-relaxed">
              Sri Sai Trailer Service — your trusted partner for heavy haulage
              and goods transport across India.
            </p>
          </div>

          <div>
            <h4
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "oklch(var(--orange))" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {["Home", "About Us", "Services", "Fleet", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(" ", "-")}`}
                      data-ocid="nav.link"
                      className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-2"
                    >
                      <ChevronRight
                        size={13}
                        style={{ color: "oklch(var(--orange))" }}
                      />
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "oklch(var(--orange))" }}
            >
              Our Services
            </h4>
            <ul className="space-y-3">
              {[
                "Trailer Transport",
                "Heavy Haulage",
                "Goods Transport",
                "Loading & Unloading",
              ].map((svc) => (
                <li key={svc}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-2"
                  >
                    <ChevronRight
                      size={13}
                      style={{ color: "oklch(var(--orange))" }}
                    />
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "oklch(var(--orange))" }}
            >
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start text-sm text-white/60">
                <MapPin
                  size={15}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "oklch(var(--orange))" }}
                />
                Karl Marx Sarani, Babu Bazar, Bhukailash, Khidirpur, Kolkata
                700034
              </li>
              <li className="flex gap-3 items-center text-sm">
                <Phone size={15} style={{ color: "oklch(var(--orange))" }} />
                <a
                  href="tel:9903726702"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  +91 9903726702
                </a>
              </li>
              <li className="flex gap-3 items-center text-sm">
                <Mail size={15} style={{ color: "oklch(var(--orange))" }} />
                <a
                  href="mailto:amitpandey39439@gmail.com"
                  className="text-white/60 hover:text-white transition-colors break-all"
                >
                  amitpandey39439@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <span>© {year} Sri Sai Trailer Service. All Rights Reserved.</span>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/70 transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
function AppContent() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <FleetSection />
        <WhyChooseSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
