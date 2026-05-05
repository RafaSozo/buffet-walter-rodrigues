/* ============================================================
   HOME PAGE — Buffet Walter Rodrigues
   Design: "Brasa Viva" — Industrial Gastronômico com Luxo Rústico
   Seções: Navbar | Hero | Stats | Cardápio | Sobre | Galeria | Pacotes | CTA | Depoimentos | FAQ | Contato | Footer
   ============================================================ */

import { useEffect, useState, useRef } from 'react';
import {
  MessageCircle, Flame, Utensils, Check, ChevronDown,
  Instagram, Facebook, Phone, MapPin, Star, Menu as MenuIcon,
  X, Plus, Salad, ChefHat, Users, Coffee, Beer, GlassWater,
  Award, Heart, ChevronLeft, ChevronRight, Clock, Shield,
  Quote, ZoomIn
} from 'lucide-react';

// ─── Asset URLs ────────────────────────────────────────────────
const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/hero-churrasco-XsQ9DvoYZdrTWThvw33vmG.webp";
const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/about-churrasco-9tz6FBS4WR9zJrTedESWPE.webp";
const CTA_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/cta-brasa-k682xEEne9hkmBiTqdpxnD.webp";
const CARDAPIO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/cardapio-bg-d3QVRYtQZWCq494CZQhHUF.webp";
const LOGO_URL = "/manus-storage/logo_73cccc88.png";

const GALLERY_IMAGES = [
  { src: "/manus-storage/gallery-1_912328d5.jpg", alt: "Churrasco em evento" },
  { src: "/manus-storage/gallery-2_47ec141c.jpg", alt: "Mesa de churrasco" },
  { src: "/manus-storage/gallery-3_edee243e.jpg", alt: "Carnes grelhadas" },
  { src: "/manus-storage/gallery-4_c85a4591.jpg", alt: "Buffet completo" },
  { src: "/manus-storage/gallery-5_932fef5b.jpg", alt: "Espetinhos" },
  { src: "/manus-storage/gallery-6_0fd49505.jpg", alt: "Picanha na brasa" },
  { src: "/manus-storage/gallery-7_24be3e82.jpg", alt: "Evento corporativo" },
  { src: "/manus-storage/gallery-8_99d81f28.jpg", alt: "Casamento churrasco" },
  { src: "/manus-storage/gallery-9_467b04f1.jpg", alt: "Acompanhamentos" },
  { src: "/manus-storage/gallery-10_83e85dc4.jpg", alt: "Equipe de atendimento" },
  { src: "/manus-storage/gallery-11_85d4f4ec.jpg", alt: "Decoração de evento" },
  { src: "/manus-storage/gallery-12_49c76eb1.jpg", alt: "Churrasco ao ar livre" },
  { src: "/manus-storage/gallery-13_a622a21f.jpg", alt: "Linguiça toscana" },
  { src: "/manus-storage/gallery-14_64f9219b.jpg", alt: "Frango grelhado" },
  { src: "/manus-storage/gallery-15_9e211ddc.jpg", alt: "Saladas e acompanhamentos" },
  { src: "/manus-storage/gallery-16_703f1190.jpg", alt: "Pão de alho" },
  { src: "/manus-storage/gallery-17_e0636c5f.jpg", alt: "Evento de aniversário" },
  { src: "/manus-storage/gallery-18_adaa0026.jpg", alt: "Churrasco em família" },
  { src: "/manus-storage/gallery-19_40ff10d6.jpg", alt: "Confraternização" },
  { src: "/manus-storage/gallery-20_918113ef.jpg", alt: "Churrasco premium" },
  { src: "/manus-storage/gallery-21_f400ad04.jpg", alt: "Equipe Walter Rodrigues" },
  { src: "/manus-storage/gallery-22_be177142.jpg", alt: "Buffet de saladas" },
  { src: "/manus-storage/gallery-23_776a6e2e.jpg", alt: "Evento especial" },
  { src: "/manus-storage/gallery-24_86c6edc1.jpg", alt: "Churrasco completo" },
];

const TESTIMONIALS = [
  { author: 'Carlos Eduardo', type: 'Casamento no Campo', stars: 5, text: 'O melhor churrasco que já comi em eventos. A carne estava no ponto perfeito e a equipe foi extremamente atenciosa do início ao fim. Todos os convidados elogiaram muito!' },
  { author: 'Mariana Silva', type: 'Comemoração de 50 Anos', stars: 5, text: 'Contratei o Pacote Heineken e foi um sucesso absoluto. Os convidados elogiaram muito o pão de alho e a picanha. Recomendo de olhos fechados!' },
  { author: 'Ricardo Mendes', type: 'Evento Corporativo', stars: 5, text: 'Pontualidade e qualidade impecáveis. O Buffet Walter Rodrigues transformou nosso evento da empresa em uma experiência gastronômica inesquecível.' },
  { author: 'Juliana Paes', type: 'Aniversário Infantil', stars: 5, text: 'Incrível! A comida estava maravilhosa e as crianças adoraram os mini espetinhos. Tudo muito organizado e limpo. Voltarei a contratar com certeza.' },
  { author: 'Felipe Soares', type: 'Confraternização', stars: 5, text: 'Excelente custo-benefício. O buffet é farto e a equipe trabalha com muita agilidade. Superou todas as expectativas.' },
  { author: 'Ana Beatriz', type: 'Chá de Revelação', stars: 5, text: 'Momento mágico que ficou ainda melhor com o serviço do Walter. A equipe foi discreta, eficiente e muito simpática.' },
];

const FAQS = [
  { q: "Qual a duração padrão do evento?", a: "Nossos pacotes padrão têm duração de 5 horas de serviço contínuo. Caso seu evento precise de mais tempo, oferecemos horas adicionais que podem ser contratadas previamente." },
  { q: "Vocês atendem em qualquer localidade?", a: "Atendemos Contagem e toda a Região Metropolitana de Belo Horizonte. Para eventos em outras cidades, aplicamos uma taxa de deslocamento sob consulta." },
  { q: "Existe um número mínimo de convidados?", a: "Sim, trabalhamos com eventos a partir de 30 pessoas para garantir a viabilidade da nossa estrutura e equipe profissional." },
  { q: "O que está incluso no serviço de louças?", a: "No pacote com utensílios, fornecemos pratos de porcelana, talheres de inox, taças de vidro para água e refrigerante, além de todo o material necessário para o churrasco." },
  { q: "Vocês oferecem opções para vegetarianos?", a: "Sim! Além do churrasco, incluímos um buffet completo de saladas variadas e podemos preparar espetinhos de vegetais ou opções personalizadas sob demanda." },
  { q: "Como funciona o pagamento?", a: "Trabalhamos com uma entrada de 30% para reserva da data e o restante podendo ser parcelado até 7 dias antes do evento via PIX ou cartão de crédito." },
  { q: "O buffet leva toda a estrutura?", a: "Sim, levamos churrasqueiras portáteis (se necessário), carvão, espetos, tábuas e todo o material de serviço. Você só precisa fornecer o espaço para montagem." },
  { q: "O que acontece se chover no dia do evento?", a: "Como o churrasco exige brasa, recomendamos sempre que o local da churrasqueira tenha cobertura. Nossa equipe está acostumada a se adaptar a diferentes ambientes para garantir o serviço." },
];

// ─── Utility Hook ───────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Counter Animation ─────────────────────────────────────────
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, duration / steps);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Navbar ────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Pacotes', href: '#pacotes' },
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-500 ${
        scrolled ? 'bg-[#1A1A1A]/98 shadow-2xl shadow-black/50 h-16' : 'bg-[#1A1A1A] h-20 lg:h-24'
      }`}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-full flex items-center justify-between">
          {/* Left nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 3).map(link => (
              <a key={link.label} href={link.href}
                className="relative text-white/70 text-[0.72rem] uppercase tracking-[0.22em] font-semibold hover:text-white transition-colors group">
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C0201A] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Logo */}
          <a href="#" className="flex-shrink-0 flex items-center justify-center" aria-label="Buffet Walter Rodrigues">
            <img src={LOGO_URL} alt="Buffet Walter Rodrigues" className="h-12 lg:h-16 w-auto"
              onError={e => {
                const t = e.target as HTMLImageElement;
                t.style.display = 'none';
                const p = t.parentElement;
                if (p) p.innerHTML = `<div class="flex items-center gap-2"><span style="color:#C0201A">🔥</span><span style="font-family:'Bebas Neue',sans-serif;font-size:1.5rem;color:white;letter-spacing:0.1em">W. RODRIGUES</span></div>`;
              }} />
          </a>

          {/* Right nav */}
          <div className="flex items-center gap-6">
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.slice(3).map(link => (
                <a key={link.label} href={link.href}
                  className="relative text-white/70 text-[0.72rem] uppercase tracking-[0.22em] font-semibold hover:text-white transition-colors group">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C0201A] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>
            <a href="https://wa.me/553191092311?text=Olá! Gostaria de solicitar um orçamento."
              target="_blank" rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-[#C0201A] hover:bg-[#D93025] text-white text-[0.7rem] font-bold uppercase tracking-[0.15em] px-5 py-2.5 rounded transition-all hover:-translate-y-px no-underline whitespace-nowrap">
              <MessageCircle size={14} />
              Orçamento
            </a>
            <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}>
              {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[190] bg-[#1A1A1A] pt-20 px-6 lg:hidden flex flex-col">
          <nav className="flex flex-col gap-6 items-center mt-8">
            {navLinks.map(link => (
              <a key={link.label} href={link.href}
                className="text-white text-2xl uppercase tracking-widest font-display hover:text-[#C0201A] transition-colors"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                onClick={() => setMobileOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="https://wa.me/553191092311"
              className="mt-4 bg-[#C0201A] text-white px-10 py-4 rounded font-bold uppercase tracking-widest flex items-center gap-3 no-underline"
              onClick={() => setMobileOpen(false)}>
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </nav>
        </div>
      )}
    </>
  );
}

// ─── Hero ──────────────────────────────────────────────────────
function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [
    HERO_IMG,
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/carne-1-picanha-EXeZ2KwUVPFYWUJkjUMsvG.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/carne-2-costela-BBwL9nfKxZQBHfEtUNCTAh.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/carne-3-linguica-fnF4CH5NhCzbd3XjM923Vm.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/carne-4-frango-exEXifkqx7fssKVP4JEiZD.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/carne-5-coracoes-AhTQsyXjEsQNhg9y8NmPHR.webp",
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663615968043/oL2dnrApwbgvQn3jWBB2B6/carne-6-variada-GJVanTMmZUWp5oGyhuSKU5.webp",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="hero" className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
      {/* Background Carousel */}
      <div className="absolute inset-0 bg-[#1A1A1A]">
        {heroImages.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt="Churrasco premium"
            loading={idx === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
              idx === currentSlide
                ? `opacity-100 ${
                    idx % 2 === 0
                      ? 'scale-100'
                      : 'scale-102'
                  }`
                : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/95 via-[#1A1A1A]/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 via-transparent to-transparent" />

      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#C0201A] z-10" />

      {/* Content */}
      <div className="relative z-10 px-8 md:px-16 max-w-3xl transition-all duration-1000 opacity-100 translate-y-0">
        <div className="flex items-center gap-3 text-[#C0201A] text-[0.65rem] uppercase tracking-[0.3em] font-semibold mb-6">
          <span className="w-8 h-px bg-[#C0201A]" />
          Contagem & Região Metropolitana de BH
        </div>

        <h1 className="text-white leading-[0.92] mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(3.5rem, 10vw, 8rem)', letterSpacing: '0.04em' }}>
          CHURRASCO<br />
          <span style={{ color: '#C0201A' }}>PREMIUM</span><br />
          PARA EVENTOS
        </h1>

        <p className="text-white/60 text-lg md:text-xl mb-10 max-w-md leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}>
          Mais de 20 anos transformando eventos em experiências gastronômicas inesquecíveis.
        </p>

        <div className="flex flex-wrap gap-4">
          <a href="#pacotes"
            className="bg-[#C0201A] hover:bg-[#D93025] text-white font-bold text-[0.73rem] uppercase tracking-[0.14em] px-9 py-4 rounded transition-all hover:-translate-y-0.5 hover:shadow-2xl flex items-center gap-2.5 no-underline">
            <Plus size={16} strokeWidth={3} />
            Ver Pacotes
          </a>
          <a href="https://wa.me/553191092311"
            target="_blank" rel="noopener noreferrer"
            className="bg-transparent text-white/80 font-medium text-[0.73rem] uppercase tracking-[0.14em] px-9 py-4 border border-white/25 rounded transition-all hover:border-[#C0201A] hover:text-white hover:bg-[#C0201A]/10 no-underline">
            Falar no WhatsApp
          </a>
        </div>
      </div>

      {/* Stats bottom right */}
      <div className="absolute bottom-16 right-8 md:right-16 z-10 flex gap-12 md:gap-20">
        <div className="text-left">
          <span className="block text-[#C0201A] leading-none tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '3rem' }}>+500</span>
          <span className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">Eventos Realizados</span>
        </div>
        <div className="text-left">
          <span className="block text-[#C0201A] leading-none tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '3rem' }}>20+</span>
          <span className="text-[0.62rem] uppercase tracking-[0.18em] text-white/40">Anos de Experiência</span>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide ? 'bg-[#C0201A] w-8' : 'bg-white/30 hover:bg-white/50'}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/30 text-[0.58rem] uppercase tracking-[0.2em] animate-scroll-bounce">
        <span>Rolar</span>
        <ChevronDown size={16} />
      </div>
    </section>
  );
}

// ─── Stats Bar ─────────────────────────────────────────────────
function StatsBar() {
  return (
    <section className="bg-[#C0201A] py-6">
      <div className="max-w-7xl mx-auto px-6 md:px-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: 500, suffix: '+', label: 'Eventos Realizados' },
            { value: 20, suffix: '+', label: 'Anos de Experiência' },
            { value: 30, suffix: '+', label: 'Convidados Mínimo' },
            { value: 5, suffix: '★', label: 'Avaliação Média' },
          ].map(item => (
            <div key={item.label} className="text-white">
              <div className="text-3xl font-bold tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                <AnimatedCounter target={item.value} suffix={item.suffix} />
              </div>
              <div className="text-[0.65rem] uppercase tracking-[0.2em] text-white/70 mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tipos de Eventos ────────────────────────────────────────────
function TiposEventos() {
  const eventos = [
    { icon: '💍', title: 'Casamentos', desc: 'Tornamos o dia mais especial ainda mais memorável com churrasco premium para todos os convidados.' },
    { icon: '🎂', title: 'Aniversários', desc: 'Do íntimo ao grandioso, celebramos cada aniversário com o melhor churrasco da região.' },
    { icon: '🏢', title: 'Corporativos', desc: 'Confraternizações, eventos de equipe e celebrações empresariais com qualidade e pontualidade.' },
    { icon: '🎉', title: 'Festas & Comemorações', desc: 'Chá de bebê, chá revelação, formaturas e qualquer celebração especial.' },
    { icon: '🤝', title: 'Eventos Sociais', desc: 'Reuniões de família, encontros de amigos e qualquer ocasião que mereça um bom churrasco.' },
    { icon: '🌿', title: 'Eventos ao Ar Livre', desc: 'Chácaras, sítios, clubes e espaços abertos — levamos toda a estrutura necessária.' },
  ];

  return (
    <section className="py-20 bg-[#F4F1EE]">
      <div className="max-w-7xl mx-auto px-6 md:px-14">
        <div className="text-center mb-12 reveal">
          <span className="text-[0.62rem] uppercase tracking-[0.3em] text-[#C0201A] font-bold mb-3 inline-block">Para cada ocasião</span>
          <h2 className="text-[#1A1A1A] leading-none mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '0.06em' }}>
            TIPOS DE <span style={{ color: '#C0201A', fontStyle: 'italic' }}>EVENTOS</span>
          </h2>
          <div className="w-12 h-1 bg-[#C0201A] mx-auto rounded-sm" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 reveal d1">
          {eventos.map(ev => (
            <div key={ev.title} className="bg-white rounded-xl p-6 border border-[#E8E2DC] hover:border-[#C0201A]/30 hover:shadow-md transition-all group">
              <div className="text-3xl mb-3">{ev.icon}</div>
              <h3 className="font-bold text-[#1A1A1A] text-sm mb-2 group-hover:text-[#C0201A] transition-colors">{ev.title}</h3>
              <p className="text-[#444] text-xs leading-relaxed">{ev.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Cardápio ──────────────────────────────────────────────────
function Cardapio() {
  return (
    <section id="cardapio" className="py-24 bg-[#F4F1EE] relative overflow-hidden">
      {/* Background decorative image */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
        <img src={CARDAPIO_IMG} alt="" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4F1EE] via-[#F4F1EE]/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-14 relative z-10">
        <div className="text-center mb-16 reveal">
          <span className="inline-block text-[0.62rem] uppercase tracking-[0.3em] text-[#C0201A] font-bold mb-3">Nosso Cardápio</span>
          <h2 className="text-[#1A1A1A] leading-none mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.06em' }}>
            CHURRASCO <span style={{ color: '#C0201A', fontStyle: 'italic' }}>COMPLETO</span>
          </h2>
          <div className="w-12 h-1 bg-[#C0201A] mx-auto rounded-sm" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Carnes */}
          <div className="reveal d1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#C0201A] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                <Flame size={18} />
              </div>
              <h3 className="text-[#1A1A1A]" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.6rem', letterSpacing: '0.1em' }}>CARNES & GRELHADOS</h3>
            </div>
            <div className="w-8 h-0.5 bg-[#C0201A] mb-6 rounded-sm" />
            <div className="space-y-3">
              {[
                { name: 'Picanha Premium', desc: 'Suculenta, macia e no ponto perfeito' },
                { name: 'Linguiça Toscana', desc: 'Artesanal, defumada e temperada' },
                { name: 'Coração de Frango', desc: 'Tempero especial da casa' },
                { name: 'Asa de Frango', desc: 'Saborosa e muito crocante' },
                { name: 'Costela Bovina', desc: 'Assada lentamente na brasa' },
              ].map(item => (
                <div key={item.name} className="flex items-start gap-3 py-3 border-b border-[#1A1A1A]/8 hover:translate-x-1 transition-transform">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C0201A] mt-2 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-[#1A1A1A] tracking-tight">{item.name}</div>
                    <div className="text-xs text-[#444] italic mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Acompanhamentos */}
          <div className="reveal d2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#C0201A] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                <Salad size={18} />
              </div>
              <h3 className="text-[#1A1A1A]" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.6rem', letterSpacing: '0.1em' }}>ACOMPANHAMENTOS</h3>
            </div>
            <div className="w-8 h-0.5 bg-[#C0201A] mb-6 rounded-sm" />
            <div className="space-y-3">
              {[
                { name: 'Feijão Tropeiro', desc: 'Com bacon defumado' },
                { name: 'Arroz Branco', desc: 'Soltinho, fresco e bem temperado' },
                { name: 'Vinagrete de Pimentão', desc: 'Refrescante e bem temperado' },
                { name: 'Salada Tropical', desc: 'Frutas e vegetais frescos' },
                { name: 'Pão de Alho', desc: 'Crocante por fora, cremoso por dentro' },
                { name: 'Farofa Especial', desc: 'Receita exclusiva da casa' },
              ].map(item => (
                <div key={item.name} className="flex items-start gap-3 py-3 border-b border-[#1A1A1A]/8 hover:translate-x-1 transition-transform">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C0201A] mt-2 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-[#1A1A1A] tracking-tight">{item.name}</div>
                    <div className="text-xs text-[#444] italic mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bebidas */}
          <div className="reveal d3">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#C0201A] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                <Beer size={18} />
              </div>
              <h3 className="text-[#1A1A1A]" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.6rem', letterSpacing: '0.1em' }}>BEBIDAS (OPEN BAR)</h3>
            </div>
            <div className="w-8 h-0.5 bg-[#C0201A] mb-6 rounded-sm" />
            <div className="space-y-3">
              {[
                { name: 'Cerveja Heineken', desc: 'Gelada e sempre farta' },
                { name: 'Refrigerantes', desc: 'Coca-Cola, Guaraná e mais' },
                { name: 'Água Mineral', desc: 'Com e sem gás' },
                { name: 'Suco de Fruta', desc: 'Natural e industrializado' },
                { name: 'Água de Coco', desc: 'Fresca e refrescante' },
              ].map(item => (
                <div key={item.name} className="flex items-start gap-3 py-3 border-b border-[#1A1A1A]/8 hover:translate-x-1 transition-transform">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C0201A] mt-2 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-[#1A1A1A] tracking-tight">{item.name}</div>
                    <div className="text-xs text-[#444] italic mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-[#C0201A]/8 border border-[#C0201A]/20 rounded-lg">
              <p className="text-xs text-[#C0201A] font-semibold uppercase tracking-wider">Pacote Open Bar disponível</p>
              <p className="text-xs text-[#444] mt-1">Bebidas inclusas no Pacote Heineken e Pacote Premium</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Sobre Nós ─────────────────────────────────────────────────
function Sobre() {
  return (
    <section id="sobre" className="py-24 bg-[#1A1A1A] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block opacity-20">
        <img src={ABOUT_IMG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent" />
      </div>
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C0201A]/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-14 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal d1">
            <span className="text-[0.62rem] uppercase tracking-[0.3em] text-white/40 font-bold mb-3 inline-block">Nossa História</span>
            <h2 className="text-white leading-none mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.06em' }}>
              SOBRE <span style={{ color: '#C0201A', fontStyle: 'italic' }}>NÓS</span>
            </h2>
            <div className="w-12 h-1 bg-[#C0201A] mb-8 rounded-sm" />

            <div className="space-y-4 text-white/60 text-base leading-relaxed">
              <p>Com mais de <strong className="text-white">20 anos de experiência</strong>, desde <strong className="text-white">2006</strong>, o <strong className="text-white">Buffet Walter Rodrigues</strong> é referência em churrasco para eventos em Contagem, Belo Horizonte e toda a região metropolitana.</p>
              <p>Nosso serviço baseia-se no uso de <strong className="text-white">carnes selecionadas</strong>, temperos artesanais produzidos internamente com rigoroso controle de receita e procedimentos padronizados de preparo e atendimento.</p>
              <p>Atendemos desde pequenas reuniões a grandes eventos corporativos, casamentos e comemorações íntimas, mantendo consistência inalterável no padrão de serviço. Nossos diferenciais incluem <strong className="text-white">logística própria</strong> e foco absoluto na satisfação dos nossos clientes.</p>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {['Picanha Premium', 'Tempero Artesanal', 'Open Bar', 'Equipe Treinada', 'Pontualidade', 'Desde 2006'].map((tag, idx) => (
                <span key={tag} className={`px-3 py-1.5 rounded text-[0.68rem] font-semibold uppercase tracking-widest border ${
                  idx % 2 === 0 ? 'bg-[#C0201A]/15 border-[#C0201A]/50 text-[#C0201A]' : 'bg-white/5 border-white/10 text-white/60'
                }`}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Diferenciais */}
          <div className="reveal d2 grid grid-cols-2 gap-4">
            {[
              { icon: <Flame size={24} />, title: 'Tradição', desc: 'Receitas e técnicas passadas por gerações desde 2006' },
              { icon: <Award size={24} />, title: 'Qualidade Premium', desc: 'Cortes selecionados e ponto perfeito garantido' },
              { icon: <Users size={24} />, title: 'Equipe Dedicada', desc: 'Churrasqueiros e garçons com anos de experiência' },
              { icon: <Heart size={24} />, title: 'Atendimento Próximo', desc: 'Cuidamos de cada detalhe do seu evento especial' },
              { icon: <Clock size={24} />, title: 'Pontualidade', desc: 'Chegamos antes para garantir tudo pronto no horário' },
              { icon: <Shield size={24} />, title: 'Estrutura Própria', desc: 'Levamos tudo: churrasqueira, utensílios e equipe' },
            ].map(item => (
              <div key={item.title} className="bg-white/5 border border-white/8 rounded-xl p-5 hover:border-[#C0201A]/30 transition-all hover:bg-[#C0201A]/5">
                <div className="text-[#C0201A] mb-3">{item.icon}</div>
                <div className="text-white font-bold text-sm mb-1">{item.title}</div>
                <div className="text-white/50 text-xs leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Galeria ───────────────────────────────────────────────────
function Galeria() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [visibleCount, setVisibleCount] = useState(12);

  const openLightbox = (idx: number) => { setSelectedIdx(idx); setLightboxOpen(true); };
  const closeLightbox = () => setLightboxOpen(false);
  const prev = () => setSelectedIdx(i => (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  const next = () => setSelectedIdx(i => (i + 1) % GALLERY_IMAGES.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  return (
    <section id="galeria" className="py-24 bg-[#F4F1EE]">
      <div className="max-w-7xl mx-auto px-6 md:px-14">
        <div className="text-center mb-14 reveal">
          <span className="text-[0.62rem] uppercase tracking-[0.3em] text-[#C0201A] font-bold mb-3 inline-block">Nossos Eventos</span>
          <h2 className="text-[#1A1A1A] leading-none mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '0.06em' }}>
            GALERIA DE <span style={{ color: '#C0201A', fontStyle: 'italic' }}>MOMENTOS</span>
          </h2>
          <div className="w-12 h-1 bg-[#C0201A] mx-auto rounded-sm" />
          <p className="text-[#444] italic mt-4 text-base" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Momentos gastronômicos que marcam o seu evento.
          </p>
        </div>

        <div className="reveal d2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {GALLERY_IMAGES.slice(0, visibleCount).map((img, i) => (
            <div key={i} className="group relative overflow-hidden rounded-lg cursor-pointer aspect-square"
              onClick={() => openLightbox(i)}>
              <img src={img.src} alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-[#1A1A1A]/0 group-hover:bg-[#1A1A1A]/50 transition-all duration-300 flex items-center justify-center">
                <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>

        {visibleCount < GALLERY_IMAGES.length && (
          <div className="text-center mt-10 reveal">
            <button onClick={() => setVisibleCount(GALLERY_IMAGES.length)}
              className="bg-[#1A1A1A] hover:bg-[#C0201A] text-white font-bold text-[0.72rem] uppercase tracking-[0.15em] px-8 py-3.5 rounded transition-all">
              Ver Todas as Fotos ({GALLERY_IMAGES.length})
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[300] bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={closeLightbox}>
          <button className="absolute top-4 right-4 text-white bg-white/10 p-2 rounded-full hover:bg-[#C0201A] transition-colors z-10"
            onClick={closeLightbox}>
            <X size={22} />
          </button>

          <div className="flex items-center gap-4 w-full max-w-5xl" onClick={e => e.stopPropagation()}>
            <button className="text-white p-3 hover:bg-white/10 rounded-full transition-colors flex-shrink-0" onClick={prev}>
              <ChevronLeft size={32} />
            </button>
            <div className="flex-1 flex items-center justify-center">
              <img src={GALLERY_IMAGES[selectedIdx].src} alt={GALLERY_IMAGES[selectedIdx].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl" />
            </div>
            <button className="text-white p-3 hover:bg-white/10 rounded-full transition-colors flex-shrink-0" onClick={next}>
              <ChevronRight size={32} />
            </button>
          </div>

          <div className="text-white/50 text-sm mt-4">
            {selectedIdx + 1} / {GALLERY_IMAGES.length} — {GALLERY_IMAGES[selectedIdx].alt}
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Pacotes ───────────────────────────────────────────────────
function Pacotes() {
  const packages = [
    {
      name: 'Pacote Tradição',
      subtitle: 'Experiência Essencial',
      duration: '5 horas',
      price: 'R$ 95',
      priceNote: 'por pessoa (sem bebidas)',
      featured: false,
      items: [
        { icon: <Flame size={14} />, text: 'Churrasco Completo' },
        { icon: <Salad size={14} />, text: 'Todos os Acompanhamentos' },
        { icon: <Users size={14} />, text: 'Equipe de Atendimento' },
        { icon: <Utensils size={14} />, text: 'Utensílios e Louças' },
      ],
      cta: 'Reservar Agora',
      waText: 'Interesse no Pacote Tradição',
    },
    {
      name: 'Pacote Heineken',
      subtitle: 'Mais Popular',
      duration: '5 horas',
      price: 'R$ 135',
      priceNote: 'por pessoa (com open bar)',
      featured: true,
      items: [
        { icon: <Flame size={14} />, text: 'Churrasco Completo' },
        { icon: <Salad size={14} />, text: 'Todos os Acompanhamentos' },
        { icon: <Beer size={14} />, text: 'Open Bar Heineken' },
        { icon: <GlassWater size={14} />, text: 'Refrigerantes e Água' },
        { icon: <Users size={14} />, text: 'Equipe de Atendimento' },
        { icon: <Utensils size={14} />, text: 'Utensílios e Louças' },
      ],
      cta: 'Quero Este Pacote',
      waText: 'Interesse no Pacote Heineken',
    },
    {
      name: 'Pacote Premium',
      subtitle: 'Experiência Completa',
      duration: '6 horas',
      price: 'Sob Consulta',
      priceNote: 'personalizado para seu evento',
      featured: false,
      items: [
        { icon: <Flame size={14} />, text: 'Cortes Especiais (Picanha, Costela)' },
        { icon: <Salad size={14} />, text: 'Buffet Completo Premium' },
        { icon: <Beer size={14} />, text: 'Open Bar Completo' },
        { icon: <Coffee size={14} />, text: 'Café e Sobremesas' },
        { icon: <ChefHat size={14} />, text: 'Chef Dedicado' },
        { icon: <Users size={14} />, text: 'Equipe Ampliada' },
      ],
      cta: 'Solicitar Orçamento',
      waText: 'Interesse no Pacote Premium',
    },
  ];

  return (
    <section id="pacotes" className="py-24 bg-[#1A1A1A] relative overflow-hidden px-6 md:px-14">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C0201A]/8 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Diferenciais */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20 reveal">
          {[
            { icon: <Flame size={26} />, title: 'TRADIÇÃO', desc: 'Receitas e técnicas passadas por gerações.' },
            { icon: <Award size={26} />, title: 'QUALIDADE PREMIUM', desc: 'Cortes selecionados e ponto perfeito.' },
            { icon: <Users size={26} />, title: 'EQUIPE DEDICADA', desc: 'Churrasqueiros e garçons experientes.' },
            { icon: <Heart size={26} />, title: 'ATENDIMENTO PRÓXIMO', desc: 'Cuidamos de cada detalhe do seu evento.' },
          ].map(item => (
            <div key={item.title} className="text-center p-5 bg-white/4 rounded-xl border border-white/6 hover:border-[#C0201A]/30 transition-all">
              <div className="w-14 h-14 mx-auto bg-[#C0201A]/10 rounded-full flex items-center justify-center mb-3 text-[#C0201A]">{item.icon}</div>
              <p className="font-bold text-white text-xs uppercase tracking-wider mb-1">{item.title}</p>
              <p className="text-white/50 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mb-16 reveal">
          <span className="text-[0.62rem] uppercase tracking-[0.3em] text-white/40 font-bold mb-3 block">Escolha seu Pacote</span>
          <h2 className="text-white leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.06em' }}>
            PACOTES & <span style={{ color: '#C0201A', fontStyle: 'italic' }}>PREÇOS</span>
          </h2>
          <div className="w-12 h-1 bg-[#C0201A] mx-auto mt-4 rounded-sm" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-center">
          {packages.map((pkg, idx) => (
            <div key={pkg.name} className={`rounded-2xl p-8 text-center reveal d${idx + 1} transition-all ${
              pkg.featured
                ? 'bg-[#C0201A]/15 border-2 border-[#C0201A] lg:-translate-y-4 shadow-2xl relative'
                : 'bg-white/5 border border-white/10 hover:border-[#C0201A]/40'
            }`}>
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C0201A] text-white text-[0.6rem] font-black uppercase tracking-widest px-5 py-1.5 rounded-full">
                  ⭐ Mais Escolhido
                </div>
              )}
              <span className="text-[#C0201A] font-bold text-[0.6rem] uppercase tracking-widest mb-4 block">{pkg.subtitle}</span>
              <h4 className="text-white/50 text-[0.65rem] uppercase tracking-widest font-medium mb-3">{pkg.name} ({pkg.duration})</h4>
              <div className="text-[#C0201A] mb-1 tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '2.5rem' }}>{pkg.price}</div>
              <span className="text-[0.6rem] uppercase tracking-widest text-white/30 block mb-8">{pkg.priceNote}</span>

              <ul className="text-left space-y-3 mb-8">
                {pkg.items.map(item => (
                  <li key={item.text} className="flex items-center gap-3 text-white/60 text-[0.82rem]">
                    <div className="text-[#C0201A] flex-shrink-0">{item.icon}</div>
                    {item.text}
                  </li>
                ))}
              </ul>

              <a href={`https://wa.me/553191092311?text=${encodeURIComponent(`Olá! ${pkg.waText}.`)}`}
                target="_blank" rel="noopener noreferrer"
                className={`block w-full py-3.5 rounded font-bold text-[0.68rem] uppercase tracking-[0.14em] transition-all text-center no-underline ${
                  pkg.featured
                    ? 'bg-[#C0201A] text-white hover:bg-[#D93025]'
                    : 'border border-[#C0201A] text-white/80 hover:bg-[#C0201A] hover:text-white'
                }`}>
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-white/30 text-xs mt-10 reveal">
          * Preços sujeitos a alteração conforme localidade e número de convidados. Solicite um orçamento personalizado.
        </p>
      </div>
    </section>
  );
}

// ─── CTA Banner ────────────────────────────────────────────────
function CtaBanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={CTA_IMG} alt="Churrasco na brasa" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#1A1A1A]/85" />
      </div>
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div className="reveal">
          <span className="text-[0.62rem] uppercase tracking-[0.3em] text-[#C0201A] font-bold mb-4 block">Pronto para um evento inesquecível?</span>
          <h2 className="text-white leading-none mb-6" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', letterSpacing: '0.06em' }}>
            SOLICITE SEU<br />
            <span style={{ color: '#C0201A' }}>ORÇAMENTO AGORA</span>
          </h2>
          <p className="text-white/60 text-lg mb-10" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}>
            Atendemos Contagem e toda a Região Metropolitana de BH.<br />
            Resposta rápida e sem compromisso.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://wa.me/553191092311?text=Olá! Gostaria de solicitar um orçamento para meu evento."
              target="_blank" rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1eb558] text-white font-black uppercase tracking-widest px-10 py-5 rounded flex items-center gap-3 transition-all hover:-translate-y-1 shadow-xl no-underline animate-pulse-glow">
              <MessageCircle size={22} fill="currentColor" />
              WhatsApp
            </a>
            <a href="tel:3191092311"
              className="bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-widest px-10 py-5 rounded flex items-center gap-3 transition-all hover:-translate-y-1 no-underline border border-white/20">
              <Phone size={20} />
              (31) 9109-2311
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Depoimentos ───────────────────────────────────────────────
function Depoimentos() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage);
  const current = TESTIMONIALS.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="avaliacoes" className="py-24 bg-[#F4F1EE]">
      <div className="max-w-7xl mx-auto px-6 md:px-14">
        <div className="text-center mb-14 reveal">
          <span className="text-[0.62rem] uppercase tracking-[0.3em] text-[#C0201A] font-bold mb-3 inline-block">O que dizem nossos clientes</span>
          <h2 className="text-[#1A1A1A] leading-none mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '0.06em' }}>
            AVALIAÇÕES & <span style={{ color: '#C0201A', fontStyle: 'italic' }}>DEPOIMENTOS</span>
          </h2>
          <div className="w-12 h-1 bg-[#C0201A] mx-auto rounded-sm" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 reveal d1">
          {current.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 shadow-sm border border-[#E8E2DC] hover:shadow-md transition-shadow relative">
              <Quote size={32} className="text-[#C0201A]/20 absolute top-5 right-5" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star key={s} size={14} className="text-[#D4A853] fill-[#D4A853]" />
                ))}
              </div>
              <p className="text-[#444] text-sm leading-relaxed mb-6 italic" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem' }}>
                "{t.text}"
              </p>
              <div className="border-t border-[#E8E2DC] pt-4">
                <div className="font-bold text-[#1A1A1A] text-sm">{t.author}</div>
                <div className="text-[#C0201A] text-xs uppercase tracking-wider mt-0.5">{t.type}</div>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center gap-3 mt-10 reveal">
            <button onClick={() => setPage(p => (p - 1 + totalPages) % totalPages)}
              className="w-10 h-10 rounded-full border border-[#C0201A]/30 flex items-center justify-center text-[#C0201A] hover:bg-[#C0201A] hover:text-white transition-all">
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === page ? 'bg-[#C0201A] scale-125' : 'bg-[#C0201A]/30 hover:bg-[#C0201A]/60'}`} />
            ))}
            <button onClick={() => setPage(p => (p + 1) % totalPages)}
              className="w-10 h-10 rounded-full border border-[#C0201A]/30 flex items-center justify-center text-[#C0201A] hover:bg-[#C0201A] hover:text-white transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── FAQ ───────────────────────────────────────────────────────
function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-3xl mx-auto px-6 md:px-14">
        <div className="text-center mb-14 reveal">
          <span className="text-[0.62rem] uppercase tracking-[0.3em] text-white/40 font-bold mb-3 inline-block">Dúvidas Frequentes</span>
          <h2 className="text-white leading-none mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '0.06em' }}>
            PERGUNTAS <span style={{ color: '#C0201A', fontStyle: 'italic' }}>FREQUENTES</span>
          </h2>
          <div className="w-12 h-1 bg-[#C0201A] mx-auto rounded-sm" />
        </div>

        <div className="space-y-3 reveal d1">
          {FAQS.map((faq, i) => (
            <div key={i} className={`border rounded-xl overflow-hidden transition-all ${
              open === i ? 'border-[#C0201A]/50 bg-[#C0201A]/5' : 'border-white/8 bg-white/3 hover:border-white/15'
            }`}>
              <button className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-white font-semibold text-sm leading-snug">{faq.q}</span>
                <ChevronDown size={18} className={`text-[#C0201A] flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contato / Footer ──────────────────────────────────────────
function Contato() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = (name: string, value: string) => {
    if (name === 'name' && !value.trim()) return 'Nome é obrigatório';
    if (name === 'name' && value.trim().length < 3) return 'Mínimo 3 caracteres';
    if (name === 'phone' && !value.trim()) return 'Telefone é obrigatório';
    if (name === 'message' && !value.trim()) return 'Mensagem é obrigatória';
    if (name === 'message' && value.trim().length < 10) return 'Mínimo 10 caracteres';
    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: value }));
    setErrors(p => ({ ...p, [name]: validate(name, value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = {
      name: validate('name', formData.name),
      phone: validate('phone', formData.phone),
      message: validate('message', formData.message),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).every(v => !v)) {
      setStatus('submitting');
      // Redirect to WhatsApp with the form data
      const msg = `Olá! Me chamo ${formData.name}.\nTelefone: ${formData.phone}\n${formData.email ? `E-mail: ${formData.email}\n` : ''}Mensagem: ${formData.message}`;
      setTimeout(() => {
        window.open(`https://wa.me/553191092311?text=${encodeURIComponent(msg)}`, '_blank');
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      }, 800);
    }
  };

  return (
    <footer id="contato" className="bg-[#1A1A1A] text-white/60 py-20 px-6 md:px-14 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 mb-16 items-start">
          {/* Info */}
          <div className="space-y-8 reveal d1">
            <div>
              <img src={LOGO_URL} alt="Buffet Walter Rodrigues" className="h-20 w-auto mb-4"
                onError={e => {
                  const t = e.target as HTMLImageElement;
                  t.style.display = 'none';
                  const p = t.parentElement;
                  if (p) p.innerHTML = `<div style="font-family:'Bebas Neue',sans-serif;font-size:2rem;color:white;letter-spacing:0.1em;margin-bottom:1rem">W. RODRIGUES</div>`;
                }} />
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/35 font-medium">O seu churrasco favorito em Contagem - MG</p>
              <div className="w-10 h-0.5 bg-[#C0201A] mt-4" />
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.15em' }}>Contatos</h4>
                <div className="space-y-3">
                  <a href="tel:3191092311" className="flex items-center gap-3 text-white/55 hover:text-[#C0201A] transition-colors text-sm no-underline group">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#C0201A]/20 transition-colors">
                      <Phone size={13} className="text-[#C0201A]" />
                    </div>
                    (31) 9109-2311
                  </a>
                  <a href="https://wa.me/553191092311" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/55 hover:text-[#C0201A] transition-colors text-sm no-underline group">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#C0201A]/20 transition-colors">
                      <MessageCircle size={13} className="text-[#C0201A]" />
                    </div>
                    WhatsApp
                  </a>
                  <a href="https://www.instagram.com/walterrodriguesbuffet/" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/55 hover:text-[#C0201A] transition-colors text-sm no-underline group">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#C0201A]/20 transition-colors">
                      <Instagram size={13} className="text-[#C0201A]" />
                    </div>
                    @walterrodriguesbuffet
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.15em' }}>Endereço</h4>
                <div className="flex items-start gap-3 text-white/55 text-sm leading-relaxed">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={13} className="text-[#C0201A]" />
                  </div>
                  <span>R. Tertuliano, 36<br />Linda Vista, Contagem - MG<br />CEP: 32041-690</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {[
                { icon: <Instagram size={18} />, url: 'https://www.instagram.com/walterrodriguesbuffet', label: 'Instagram' },
                { icon: <Facebook size={18} />, url: 'https://www.facebook.com/walterfestaseeventos/', label: 'Facebook' },
                { icon: <MessageCircle size={18} />, url: 'https://wa.me/553191092311', label: 'WhatsApp' },
              ].map(s => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#C0201A] hover:border-[#C0201A] hover:bg-[#C0201A]/5 transition-all no-underline"
                  aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Horário */}
            <div className="bg-white/4 border border-white/8 rounded-xl p-5">
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Atendimento</h4>
              <div className="space-y-1.5 text-white/50 text-xs">
                <div className="flex justify-between"><span>Segunda a Sexta</span><span>08h – 18h</span></div>
                <div className="flex justify-between"><span>Sábado</span><span>08h – 14h</span></div>
                <div className="flex justify-between"><span>WhatsApp</span><span className="text-[#25D366]">24h</span></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white/[0.03] border border-white/10 p-8 md:p-10 rounded-2xl reveal d2 shadow-2xl">
            <h4 className="text-white mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.8rem', letterSpacing: '0.08em' }}>
              Envie uma <span style={{ color: '#C0201A', fontStyle: 'italic' }}>Mensagem</span>
            </h4>
            <p className="text-white/40 text-xs mb-8">Responderemos via WhatsApp em breve.</p>

            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12">
                <div className="w-16 h-16 rounded-full bg-[#C0201A]/20 flex items-center justify-center">
                  <Check size={32} className="text-[#C0201A]" strokeWidth={3} />
                </div>
                <div className="text-center">
                  <p className="text-white font-bold text-lg">Mensagem enviada!</p>
                  <p className="text-sm text-white/40 mt-1">Abrindo WhatsApp para continuar...</p>
                </div>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[0.62rem] uppercase tracking-widest text-white/40">Nome Completo *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange}
                      placeholder="Seu nome"
                      className={`w-full bg-white/5 border rounded-lg p-3.5 text-white text-sm outline-none transition-all placeholder:text-white/20 ${errors.name ? 'border-[#C0201A]' : 'border-white/10 focus:border-[#C0201A]/60 focus:bg-white/8'}`} />
                    {errors.name && <p className="text-[0.65rem] text-[#C0201A]">{errors.name}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[0.62rem] uppercase tracking-widest text-white/40">Telefone / WhatsApp *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                      placeholder="(31) 9xxxx-xxxx"
                      className={`w-full bg-white/5 border rounded-lg p-3.5 text-white text-sm outline-none transition-all placeholder:text-white/20 ${errors.phone ? 'border-[#C0201A]' : 'border-white/10 focus:border-[#C0201A]/60 focus:bg-white/8'}`} />
                    {errors.phone && <p className="text-[0.65rem] text-[#C0201A]">{errors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[0.62rem] uppercase tracking-widest text-white/40">E-mail (opcional)</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange}
                    placeholder="seu@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3.5 text-white text-sm outline-none transition-all placeholder:text-white/20 focus:border-[#C0201A]/60 focus:bg-white/8" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[0.62rem] uppercase tracking-widest text-white/40">Sobre o seu evento *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange}
                    placeholder="Fale sobre o seu evento (data, local, número de convidados)..."
                    className={`w-full bg-white/5 border rounded-lg p-3.5 text-white text-sm outline-none transition-all h-32 resize-none placeholder:text-white/20 ${errors.message ? 'border-[#C0201A]' : 'border-white/10 focus:border-[#C0201A]/60 focus:bg-white/8'}`} />
                  {errors.message && <p className="text-[0.65rem] text-[#C0201A]">{errors.message}</p>}
                </div>

                <button type="submit" disabled={status === 'submitting'}
                  className={`w-full bg-[#C0201A] py-4 rounded-lg text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-[#D93025] transition-all flex items-center justify-center gap-3 border-none shadow-xl ${status === 'submitting' ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-0.5'}`}>
                  {status === 'submitting' ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <MessageCircle size={16} />
                  )}
                  {status === 'submitting' ? 'Enviando...' : 'Enviar via WhatsApp'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Mapa */}
        <div className="reveal d3 w-full mb-12">
          <div className="h-80 md:h-96 w-full overflow-hidden rounded-2xl border border-white/10 relative group shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.1234567890!2d-44.0533!3d-19.9322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sR.%20Tertuliano%2C%2036%20-%20Linda%20Vista%2C%20Contagem%20-%20MG!5e0!3m2!1spt-BR!2sbr!4v1713385789123!5m2!1spt-BR!2sbr"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              title="Localização do Buffet Walter Rodrigues — Contagem MG"
            />
            <div className="absolute inset-0 bg-[#1A1A1A]/20 pointer-events-none group-hover:bg-transparent transition-colors duration-700" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/25 text-xs">
          <p>© {new Date().getFullYear()} Buffet Walter Rodrigues. Todos os direitos reservados.</p>
          <p>R. Tertuliano, 36 — Linda Vista, Contagem - MG | (31) 9109-2311</p>
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Float Button ─────────────────────────────────────
function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return show ? (
    <a href="https://wa.me/553191092311?text=Olá! Gostaria de solicitar um orçamento."
      target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-[#25D366] hover:bg-[#1eb558] rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 no-underline animate-pulse-glow"
      aria-label="Falar no WhatsApp">
      <MessageCircle size={26} fill="white" className="text-white" />
    </a>
  ) : null;
}

// ─── Back to Top ───────────────────────────────────────────────
function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return show ? (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 right-6 z-[100] w-10 h-10 bg-[#1A1A1A]/80 hover:bg-[#C0201A] border border-white/10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
      aria-label="Voltar ao topo">
      <ChevronDown size={18} className="rotate-180" />
    </button>
  ) : null;
}

// ─── Main Page ─────────────────────────────────────────────────
export default function Home() {
  useReveal();

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <TiposEventos />
        <Cardapio />
        <Sobre />
        <Galeria />
        <Pacotes />
        <CtaBanner />
        <Depoimentos />
        <Faq />
      </main>
      <Contato />
      <WhatsAppFloat />
      <BackToTop />
    </div>
  );
}
