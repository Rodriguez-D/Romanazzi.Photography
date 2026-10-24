import { useState, useEffect, useRef } from "react";
import { Upload, Instagram, MapPin, ChevronRight, ChevronLeft } from "lucide-react";
import claraPhoto from "@/imports/ChatGPT_Image_15_jul_2026__01_31_32_a.m..png";
import marcaPersonal1 from "@/imports/Captura_de_pantalla_2026-07-15_014712.png";
import marcaPersonal2 from "@/imports/espalda.png";
import marcaPersonal3 from "@/imports/Captura_de_pantalla_2026-07-15_014746.png";
import marcaPersonal4 from "@/imports/yoga_2.png";
import marcaPersonal5 from "@/imports/gato.png";
import teatro1 from "@/imports/Captura_de_pantalla_2026-07-15_014547.png";
import teatro2 from "@/imports/Captura_de_pantalla_2026-07-15_014619.png";
import teatro3 from "@/imports/Captura_de_pantalla_2026-07-15_014506.png";
import teatro4 from "@/imports/2h-media-h0EeXV_21nY-unsplash-1.jpg";
import retrato1 from "@/imports/retrato.png";
import otro1 from "@/imports/fcdyifhjvb.png";
import otro2 from "@/imports/pipi.png";
import otro3 from "@/imports/Captura_de_pantalla_2026-07-15_044842.png";
import contactBg from "@/imports/footer_2.png";
import heroSlide1 from "@/imports/2h-media-h0EeXV_21nY-unsplash.jpg";
import heroSlide2 from "@/imports/panagiotis-falcos-C6Be-N5PbaY-unsplash.jpg";
import heroSlide3 from "@/imports/andre-hunter-QjwghSDCy_s-unsplash.jpg";

const HERO_IMG = "https://images.unsplash.com/photo-1506863530036-1efeddceb993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcG9ydHJhaXQlMjBwaG90b2dyYXBoeSUyMHdvbWFuJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3ODI3MTU0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080";
const HERO_SIDE_1 = "https://images.unsplash.com/photo-1533392151650-269f96231f65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmYXNoaW9uJTIwcG9ydHJhaXQlMjBwaG90b2dyYXBoeSUyMHdvbWFuJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3ODI3MTU0NDF8MA&ixlib=rb-4.1.0&q=80&w=400";
const HERO_SIDE_2 = "https://images.unsplash.com/photo-1574015974293-817f0ebebb74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxmYXNoaW9uJTIwcG9ydHJhaXQlMjBwaG90b2dyYXBoeSUyMHdvbWFuJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3ODI3MTU0NDF8MA&ixlib=rb-4.1.0&q=80&w=400";
const PHOTOGRAPHER_IMG = "https://images.unsplash.com/photo-1641253785609-2a32d783e1f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjYXVjYXNpYW4lMjB3b21hbiUyMGN1cmx5JTIwaGFpciUyMHByb2Zlc3Npb25hbCUyMGNhbWVyYSUyMHBob3RvZ3JhcGhlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc4NDA4NjkzOXww&ixlib=rb-4.1.0&q=80&w=1080";
const TESTIMONIAL_IMG = "https://images.unsplash.com/photo-1613483812100-a473b639b423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx3b21hbiUyMGFyY2hpdGVjdCUyMGRyYXdpbmclMjB0YWJsZSUyMGNyZWF0aXZlJTIwc3R1ZGlvfGVufDF8fHx8MTc4NDA4Njk0M3ww&ixlib=rb-4.1.0&q=80&w=400";
const THEATER_IMG = "https://images.unsplash.com/photo-1579539760267-b2e78d9d735e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx0aGVhdGVyJTIwc3RhZ2UlMjBwZXJmb3JtYW5jZSUyMGRyYW1hdGljJTIwbGlnaHRzfGVufDF8fHx8MTc4NDA4NzgxNHww&ixlib=rb-4.1.0&q=80&w=400";
const PORTFOLIO_1 = "https://images.unsplash.com/photo-1651020355001-1add3df23643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwcG9ydHJhaXQlMjBwcm9mZXNzaW9uYWwlMjBicmFuZGluZyUyMGRhcmt8ZW58MXx8fHwxNzg0MDk2MDM1fDA&ixlib=rb-4.1.0&q=80&w=800";
const PORTFOLIO_2 = "https://images.unsplash.com/photo-1614968017289-459022d12033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxiYXJiZXIlMjBzaG9wJTIwcG9ydHJhaXQlMjBwcm9mZXNzaW9uYWwlMjBicmFuZGluZyUyMGRhcmt8ZW58MXx8fHwxNzg0MDk2MDM1fDA&ixlib=rb-4.1.0&q=80&w=800";
const PORTFOLIO_3 = "https://images.unsplash.com/photo-1772442126046-29faff1ad234?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxqZXdlbGVyJTIwYXJ0aXNhbiUyMGNyYWZ0c21hbiUyMHBvcnRyYWl0JTIwc3R1ZGlvfGVufDF8fHx8MTc4NDA5NjAzNnww&ixlib=rb-4.1.0&q=80&w=800";
const PORTFOLIO_4 = "https://images.unsplash.com/photo-1614107070261-2aa1304618f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbGx1c3RyYXRvciUyMGFydGlzdCUyMGNyZWF0aXZlJTIwcG9ydHJhaXQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzg0MDk2MDM2fDA&ixlib=rb-4.1.0&q=80&w=800";
const PORTFOLIO_5 = "https://images.unsplash.com/photo-1581841064838-a470c740e8ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbGx1c3RyYXRvciUyMGFydGlzdCUyMGNyZWF0aXZlJTIwcG9ydHJhaXQlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzg0MDk2MDM2fDA&ixlib=rb-4.1.0&q=80&w=800";
const CONTACT_BG = "https://images.unsplash.com/photo-1620122303020-87ec826cf70d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxmYXNoaW9uJTIwcG9ydHJhaXQlMjBwaG90b2dyYXBoeSUyMHdvbWFuJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3ODI3MTU0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080";

const categories = ["Eventos teatrales", "Eventos musicales", "Backstage", "Retrato", "Lifestyle", "Marca personal", "Otros"];

const LIFESTYLE_1 = "https://images.unsplash.com/photo-1545386673-7723f55e5490?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvZmZlZSUyMG1vcm5pbmclMjBsaWdodCUyMHdpbmRvdyUyMGNvenklMjBjYW5kaWR8ZW58MXx8fHwxNzg0MDk2NTg2fDA&ixlib=rb-4.1.0&q=80&w=800";
const LIFESTYLE_2 = "https://images.unsplash.com/photo-1548191194-b3d4f051fd7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJlYWRpbmclMjBib29rJTIwY296eSUyMG5hdHVyYWwlMjBsaWdodCUyMHBvcnRyYWl0JTIwbGlmZXN0eWxlfGVufDF8fHx8MTc4NDA5Njk5MHww&ixlib=rb-4.1.0&q=80&w=800";
const LIFESTYLE_3 = "https://images.unsplash.com/photo-1556908153-a685b0352d59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtYW4lMjBjb29raW5nJTIwa2l0Y2hlbiUyMHBvcnRyYWl0JTIwbmF0dXJhbCUyMGxpZ2h0JTIwbGlmZXN0eWxlJTIwdmVydGljYWx8ZW58MXx8fHwxNzg0MDk3MzI2fDA&ixlib=rb-4.1.0&q=80&w=800";
const LIFESTYLE_4 = "https://images.unsplash.com/photo-1723036820308-c8d5098df7bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx3b21hbiUyMHlvZ2ElMjBwb3NlJTIwbmF0dXJhbCUyMGxpZ2h0JTIwaG9tZSUyMHN0dWRpbyUyMHBvcnRyYWl0JTIwdmVydGljYWx8ZW58MXx8fHwxNzg0MDk3MDk3fDA&ixlib=rb-4.1.0&q=80&w=800";
const LIFESTYLE_5 = "https://images.unsplash.com/photo-1676107240833-c5475c83c56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHx3b21hbiUyMHBpbGF0ZXMlMjBzdHJldGNoaW5nJTIwaG9tZSUyMGV4ZXJjaXNlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzg0MDk3MTg2fDA&ixlib=rb-4.1.0&q=80&w=800";

const categoryImages: Record<string, { src: string }[]> = {
  "Marca personal": [],
  "Lifestyle": [
    { src: marcaPersonal1 },
    { src: marcaPersonal2 },
    { src: marcaPersonal3 },
    { src: marcaPersonal4 },
    { src: marcaPersonal5 },
  ],
  "Eventos teatrales": [
    { src: teatro1 },
    { src: teatro2 },
    { src: teatro3 },
    { src: teatro4 },
    { src: "https://images.unsplash.com/photo-1761998535969-11ca31e89f78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx0aGVhdGVyJTIwc3RhZ2UlMjBkcmFtYXRpYyUyMHNwb3RsaWdodCUyMHBlcmZvcm1hbmNlJTIwZGFya3xlbnwxfHx8fDE3ODQwOTgyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  ],
  "Eventos musicales": [],
  "Backstage": [
    { src: "https://images.unsplash.com/photo-1592854911470-e41ff5a57f16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx0aGVhdGVyJTIwcmVoZWFyc2FsJTIwYWN0b3JzJTIwZm9nJTIwc21va2UlMjBkYXJrJTIwc3RhZ2UlMjBzY3JpcHRzfGVufDF8fHx8MTc4NDA5OTA4Nnww&ixlib=rb-4.1.0&q=80&w=1080" },
    { src: "https://images.unsplash.com/photo-1551723454-7565a1f5b161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYWtldXAlMjB2YW5pdHklMjBtaXJyb3IlMjBsaWdodHMlMjBiYWNrc3RhZ2UlMjBwZXJmb3JtZXIlMjB3YXJtJTIwZ2xvd3xlbnwxfHx8fDE3ODQwOTkwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080" },
    { src: "https://images.unsplash.com/photo-1558970439-add78fc68990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx0aGVhdGVyJTIwc3RhZ2UlMjBlbXB0eSUyMGRyYW1hdGljJTIwbGlnaHRzJTIwZm9nJTIwYXRtb3NwaGVyaWN8ZW58MXx8fHwxNzg0MDk4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080" },
    { src: "https://images.unsplash.com/photo-1613210434051-4b00d62d03fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVhdGVyJTIwc3RhZ2UlMjBlbXB0eSUyMGRyYW1hdGljJTIwbGlnaHRzJTIwZm9nJTIwYXRtb3NwaGVyaWN8ZW58MXx8fHwxNzg0MDk4OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080" },
    { src: "https://images.unsplash.com/photo-1639070882750-99dd6ba7dff6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxhY3RvcnMlMjByZWhlYXJzYWwlMjBkYXJrJTIwc3RhZ2UlMjBzbW9rZSUyMGF0bW9zcGhlcmUlMjBncm91cCUyMHNpbGhvdWV0dGV8ZW58MXx8fHwxNzg0MDk5MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  ],
  "Retrato": [
    { src: retrato1 },
  ],
  "Otros": [
    { src: otro1 },
    { src: otro2 },
    { src: otro3 },
  ],
};

const categoryCredits: Record<string, string> = {
  "Marca personal": "/ Barma Yoga",
  "Eventos teatrales": "/ Las promesas",
  "Otros": "/ Voluntariado \"Soplo de vida\"",
};

const portfolioImages = [
  { src: PORTFOLIO_1 },
  { src: PORTFOLIO_2 },
  { src: PORTFOLIO_3 },
  { src: PORTFOLIO_4 },
  { src: PORTFOLIO_5 },
];

const AnimatedStat = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }
    
    let startTime: number | null = null;
    const duration = 2000;
    let animationFrameId: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };
    animationFrameId = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [isVisible, end]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export default function App() {
  const [heroSlide, setHeroSlide] = useState(0);
  const heroImages = [heroSlide1, heroSlide2, heroSlide3];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);
  const [activeCategory, setActiveCategory] = useState("Eventos teatrales");
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Realmente te sentís cómoda con Clara, sabe exactamente lo que hace y disfruté cada momento del proceso.",
      name: "Denise Rodríguez",
      category: "Marca personal",
      img: TESTIMONIAL_IMG,
      extra: "Capturó la esencia de mi marca personal con autenticidad y profesionalismo. ¡Gracias!",
    },
    {
      quote: "Clara retrató Las Promesas con una mirada sensible, creativa y profesional. Sus imágenes transmitieron la emoción de la obra y la intensidad de cada escena. ¡Estamos muy agradecidos!",
      name: 'Obra "Las Promesas"',
      category: "Eventos teatrales",
      img: THEATER_IMG,
      extra: "Un trabajo impecable que conservó la emoción, la atmósfera y nuestra identidad.",
    },
  ];

const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "+54", service: "", comments: "", agree: false });
  const [refs, setRefs] = useState<(File | null)[]>([null, null, null]);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [uploads, setUploads] = useState<Record<string, string>>({});

  const handleSlotUpload = (key: string, file?: File) => {
    if (!file || !/^image\/(png|jpe?g)$/.test(file.type)) return;
    setUploads((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
  };

  const renderSlot = (i: number, fallback: string, spanClass: string, height: string) => {
    const key = `${activeCategory}:${i}`;
    const src = uploads[key] ?? fallback;
    const shift = key === "Lifestyle:6" ? 15 : key === "Retrato:0" && src === retrato1 ? 30 : 0;
    return (
      <div
        key={key}
        className={`relative overflow-hidden group cursor-pointer ${spanClass}`}
        style={{ height }}
        onClick={() => setLightboxSrc(src)}
      >
        <img
          src={src}
          alt={`Portfolio ${i + 1}`}
          style={key === "Retrato:4" && src === PORTFOLIO_5 ? { objectPosition: "50% 0%" } : shift ? { height: `calc(100% + ${shift}px)`, maxWidth: "none", transform: `translateY(-${shift}px)`, objectPosition: src === retrato1 ? "60% 0%" : undefined } : undefined}
          className={`w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ${i === 0 ? "object-top" : ""}`}
        />
        <label
          className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/70 hover:bg-primary text-white text-[11px] tracking-wide px-2.5 py-1.5 cursor-pointer transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <Upload size={12} />
          Subir foto
          <input
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={(e) => {
              handleSlotUpload(key, e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </label>
      </div>
    );
  };
  const [submitted, setSubmitted] = useState(false);

  const handleRefUpload = (index: number, file: File | null) => {
    setRefs((prev) => { const next = [...prev]; next[index] = file; return next; });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Raleway', sans-serif" }}
    >
      {/* ── NAV ── */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur" style={{ borderBottom: "2px solid rgba(255,255,255,0.12)" }}>
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#" className="flex items-center gap-1">
            <span
              className="text-4xl font-bold tracking-tight leading-none"
              style={{ fontFamily: "'Megrim', serif", color: "#B030E0", lineHeight: 1 }}
            >ACR</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-foreground/70">
            {[
              { label: "Sobre mí", href: "#about" },
              { label: "Portfolio", href: "#portfolio" },
              { label: "Mi proceso", href: "#process" },
              { label: "Contactame", href: "#contact-us" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center">
            <a href="#" aria-label="Instagram" style={{ color: "#B030E0" }} className="hover:opacity-80 transition-opacity">
              <Instagram size={18} />
            </a>
          </div>
          <button
            className="md:hidden text-foreground/70 hover:text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-current transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-current transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border px-6 py-4 flex flex-col gap-4 text-sm font-medium">
            {[
              { label: "Sobre mí", href: "#about" },
              { label: "Portfolio", href: "#portfolio" },
              { label: "Mi proceso", href: "#process" },
              { label: "Contactame", href: "#contact-us" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground/70 hover:text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative bg-background overflow-hidden">

        {/* Tagline strip — bounded by two horizontal rules */}
        <div
          className="w-full"
          style={{ borderBottom: "2px solid rgba(255,255,255,0.12)" }}
        >
          <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
            <p className="flex-1 text-center text-xs tracking-[0.18em] text-foreground/70 uppercase">
              Capturemos{" "}
              <em style={{ fontFamily: "'Cormorant Garamond', serif", color: "#B030E0", fontStyle: "italic", fontSize: "1.2em", letterSpacing: "0.08em", opacity: 1 }}>
                momentos
              </em>{" "}
              juntos
            </p>
          </div>
        </div>

        {/* Full-width hero carousel */}
        <div className="relative w-full overflow-hidden" style={{ height: "clamp(400px, 68vh, 700px)" }}>

          {/* Slides */}
          <div
            className="flex h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${heroSlide * 100}%)` }}
          >
            {heroImages.map((src, i) => (
              <div key={i} className="relative w-full h-full flex-shrink-0">
                <img
                  src={src}
                  alt={`Slide ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover grayscale"
                />
              </div>
            ))}
          </div>

          {/* Gradient + text overlay (always visible) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent pointer-events-none" />
          <div className="absolute top-8 left-11 z-10">
            <h1
              className="leading-[1.05] font-light text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
            >
              Ana
              <br />
              Clara
              <br />
              <em className="font-semibold" style={{ color: "#B030E0" }}>Romanazzi</em>
            </h1>
            <button
              className="mt-8 flex items-center gap-3 group"
              onClick={() => document.getElementById("contact-us")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <ChevronRight size={16} className="text-white" />
              </span>
              <span className="text-xs tracking-[0.25em] uppercase text-foreground/60 group-hover:text-primary transition-colors">
                Agenda una sesión conmigo
              </span>
            </button>
          </div>

          {/* Dot indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroSlide(i)}
                className={`transition-all duration-300 rounded-full ${i === heroSlide ? "w-6 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-white/40 hover:bg-white/70"}`}
                aria-label={`Ir a slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="bg-card" style={{ paddingBottom: "4rem" }}>
        <div
          className="w-full mb-10"
          style={{ borderTop: "2px solid rgba(255,255,255,0.12)", borderBottom: "2px solid rgba(255,255,255,0.12)" }}
        >
          <div className="max-w-7xl mx-auto px-6 flex justify-end" style={{ padding: "16px 24px" }}>
            <h2
              className="text-3xl font-medium tracking-widest text-foreground/80"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Sobre mí
            </h2>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6">

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 border-b border-border pb-12">
            {[
              { end: 10, suffix: "+", label: "Años en la industria" },
              { end: 280, suffix: "+", label: "Clientes satisfechos" },
              { end: 100, suffix: "+", label: "Eventos teatrales" },
              { end: 19500, suffix: "+", label: "Fotos retocadas" },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <div
                  className="text-4xl font-light text-foreground"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  <AnimatedStat end={stat.end} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left: photo + bio */}
            <div className="flex flex-col md:flex-row gap-6">
              <img
                src={claraPhoto}
                alt="Ana Clara Romanazzi, fotógrafa"
                className="w-full md:w-48 object-cover flex-shrink-0"
                style={{ height: "260px" }}
              />
              <div className="flex flex-col justify-center">
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">Hola, soy Clara.</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Soy fotógrafa radicada en la Ciudad Autónoma de Buenos Aires.
                  <br /><br />
                  Hace más de 10 años comencé mi camino como fotógrafa freelance y hoy dirijo con orgullo mi propio estudio, Ana Clara Romanazzi Photography.
                  <br /><br />
                  Me apasiona contar historias a través de imágenes y encontrar en cada persona, marca o proyecto aquello que lo hace único. Por eso, en cada sesión buscamos combinar creatividad, sensibilidad y una mirada auténtica para crear contenido que represente verdaderamente a nuestros clientes.
                </p>
                <p className="text-xs text-muted-foreground">
                  Con cariño,<br />
                  CEO y fundadora de ACR
                </p>
                <p
                  className="text-2xl mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", color: "#B030E0" }}
                >Clara</p>
              </div>
            </div>

            {/* Right: clientes */}
            <div>
              <p className="text-sm text-muted-foreground tracking-widest uppercase mb-6">
                <span style={{ color: "#B030E0" }}>//</span>{" "}Clientes que confiaron en mí
              </p>
              <div className="bg-muted p-6 rounded-sm" style={{ minHeight: "200px" }}>
                {/* Logos de clientes — próximamente */}
              </div>

              <button
                className="mt-5 text-xs tracking-widest uppercase border border-primary text-primary px-6 py-2 hover:bg-primary hover:text-white transition-colors"
                onClick={() => document.getElementById("contact-us")?.scrollIntoView({ behavior: "smooth" })}
              >
                Hablemos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="portfolio" className="bg-background" style={{ paddingBottom: "4rem" }}>
        <div
          className="w-full mb-10"
          style={{ borderTop: "2px solid rgba(255,255,255,0.12)", borderBottom: "2px solid rgba(255,255,255,0.12)" }}
        >
          <div className="max-w-7xl mx-auto px-6" style={{ padding: "16px 24px" }}>
            <h2
              className="text-3xl font-medium tracking-widest text-foreground/80"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Portfolio
            </h2>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Categories sidebar */}
            <div className="md:w-40 flex-shrink-0">
              <p className="text-xs text-muted-foreground tracking-widest uppercase mb-4">/ Categorías de fotografías</p>
              <ul className="space-y-3">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`text-sm transition-colors flex items-center gap-2 ${
                        activeCategory === cat
                          ? "text-primary font-semibold"
                          : "text-foreground/50 hover:text-foreground/80"
                      }`}
                    >
                      {activeCategory === cat && (
                        <span className="w-3 h-px bg-primary inline-block" />
                      )}
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Photo grid */}
            <div className="flex-1 flex flex-col gap-3">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[0, 1, 2, 3, 4].map((i) => renderSlot(i, (categoryImages[activeCategory] || [])[i]?.src ?? portfolioImages[i].src, i === 0 ? "row-span-2" : "", i === 0 ? "420px" : "200px"))}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {renderSlot(5, PORTFOLIO_4, "col-span-1 md:col-span-2", "200px")}
                {renderSlot(6, PORTFOLIO_5, "col-span-1", "200px")}
              </div>
            </div>
          </div>

          {categoryCredits[activeCategory] && (
            <div className="mt-4 text-right">
              <p className="text-xs text-muted-foreground tracking-wide">
                {categoryCredits[activeCategory]}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── PROCESS ── */}

      <section id="process" className="bg-background" style={{ paddingBottom: "4rem" }}>
        <div
          className="w-full mb-10"
          style={{ borderTop: "2px solid rgba(255,255,255,0.12)", borderBottom: "2px solid rgba(255,255,255,0.12)" }}
        >
          <div className="max-w-7xl mx-auto px-6" style={{ padding: "16px 24px" }}>
            <h2
              className="text-3xl font-medium tracking-widest text-foreground/80"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Mi proceso
            </h2>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-8">
            {[
              {
                num: "01",
                title: "Primer contacto",
                desc: "Por llamada o reunión virtual, me contás tu idea para conocernos mejor antes de iniciar una colaboración y si somos un perfecto match.",
              },
              {
                num: "02",
                title: "Reunión",
                desc: "Definimos detalles de la sesión: hora, fecha, precios, decoración, formas de pago, contrato, etc.",
              },
              {
                num: "03",
                title: "Sesión",
                desc: "Realizamos las fotos según lo pactado entre ambos.",
              },
              {
                num: "04",
                title: "Entrega",
                desc: "Cuando las fotos estén listas, recibirás el enlace de descarga.",
              },
            ].map((step) => (
              <div key={step.num} className="flex items-start gap-6 group">
                <span
                  className="text-5xl font-light text-foreground/10 group-hover:text-primary transition-colors flex-shrink-0 leading-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif", minWidth: "4rem" }}
                >
                  {step.num}
                </span>
                <span className="text-primary/60 text-xl mt-1 flex-shrink-0">/</span>
                <div className="pt-1">
                  <h4
                    className="text-2xl text-foreground mb-1"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-foreground" style={{ lineHeight: "1.8" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact-us" className="relative bg-background overflow-hidden py-16">
        <img
          src={contactBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-15"
          style={{ filter: "grayscale(100%)", transform: "scaleX(-1)" }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-lg mx-auto text-center mb-10">
            <h2
              className="text-4xl font-medium mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Contame tu idea
            </h2>
            <p className="text-sm text-muted-foreground italic">
              La transformamos con luz y arte
            </p>
          </div>
          {submitted ? (
            <div className="max-w-md mx-auto text-center py-12">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span style={{ color: "#B030E0", fontSize: "2rem" }}>✓</span>
              </div>
              <p className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                ¡Mensaje enviado! Nos pondremos en contacto pronto.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
              <input
                type="text"
                placeholder="Nombre completo"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-sm placeholder:text-white/40 text-white/90 transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-sm placeholder:text-white/40 text-white/90 transition-colors"
              />
              <input
                type="tel"
                placeholder="+54"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-sm placeholder:text-white/40 text-white/90 transition-colors"
              />
              <div className="relative">
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  required
                  className="w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-sm transition-colors appearance-none cursor-pointer"
                  style={{ color: form.service ? "inherit" : "var(--muted-foreground)" }}
                >
                  <option value="" disabled style={{ background: "var(--card)", color: "var(--muted-foreground)" }}>Servicios</option>
                  {["Eventos teatrales", "Eventos musicales", "Backstage", "Retrato", "Lifestyle", "Marca personal", "Otros"].map((s) => (
                    <option key={s} value={s} style={{ background: "var(--card)", color: "var(--foreground)" }}>{s}</option>
                  ))}
                </select>
                <ChevronRight size={14} className="absolute right-0 top-1/2 -translate-y-1/2 rotate-90 text-muted-foreground pointer-events-none" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-3 pt-1">Adjuntame 3 referencias de tu idea</p>
                <div className="grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((i) => (
                    <label
                      key={i}
                      className="relative flex flex-col items-center justify-center border border-border/60 hover:border-primary transition-colors cursor-pointer group"
                      style={{ height: "90px" }}
                    >
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg"
                        className="sr-only"
                        onChange={(e) => handleRefUpload(i, e.target.files?.[0] ?? null)}
                      />
                      {refs[i] ? (
                        <img
                          src={URL.createObjectURL(refs[i]!)}
                          alt={`Referencia ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <span className="text-xl text-muted-foreground group-hover:text-primary transition-colors leading-none mb-1">+</span>
                          <span className="text-[10px] text-muted-foreground tracking-wide">{i + 1}</span>
                        </>
                      )}
                    </label>
                  ))}
                </div>
              </div>
              <textarea
                placeholder="Comentarios"
                value={form.comments}
                onChange={(e) => setForm({ ...form, comments: e.target.value })}
                rows={3}
                className="w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-sm placeholder:text-white/40 text-white/90 transition-colors resize-none"
              />
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                  required
                  className="mt-1 accent-primary flex-shrink-0"
                />
                <span className="text-xs text-muted-foreground leading-relaxed">
                  Acepto el tratamiento de mis datos personales
                </span>
              </label>
              <button
                type="submit"
                className="w-full bg-primary text-white py-3 text-xs tracking-widest uppercase hover:bg-primary/90 transition-colors mt-2"
              >
                Enviar mensaje
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.85)" }}
          onClick={() => setLightboxSrc(null)}
        >
          <div
            className="relative"
            style={{ maxWidth: "min(900px, 90vw)", maxHeight: "80vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxSrc}
              alt="Vista ampliada"
              className="block object-contain rounded-sm"
              style={{ maxWidth: "min(900px, 90vw)", maxHeight: "80vh", width: "auto", height: "auto" }}
            />
            <button
              onClick={() => setLightboxSrc(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors text-white/70 hover:text-white"
              style={{ background: "rgba(0,0,0,0.5)" }}
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer className="bg-card py-8" style={{ borderTop: "2px solid rgba(255,255,255,0.12)" }}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center gap-4">
          <span
            className="text-3xl font-bold tracking-tight"
            style={{ fontFamily: "'Megrim', serif", color: "#B030E0" }}
          >
            ACR
          </span>
          <div className="flex justify-center">
            <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity" style={{ color: "#B030E0" }}>
              <Instagram size={20} />
            </a>
          </div>
          <div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
            <span>Buenos Aires, Argentina</span>
            <MapPin size={12} style={{ color: "#B030E0" }} />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-4 text-center" style={{ borderTop: "2px solid rgba(255,255,255,0.08)" }}>
          <p className="text-xs text-muted-foreground">© 2026 ACR Photography. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
