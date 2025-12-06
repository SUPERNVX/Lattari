/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Globe, Zap, Palette, Brush, Eye, Menu, X, Calendar, ChevronLeft, ChevronRight, Mail, Grid, LayoutTemplate, PenTool, Instagram } from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ArtistCard from './components/ArtistCard';
import { Artwork } from './types';

// Featured Portfolio Data (With Descriptions)
const FEATURED_PORTFOLIO: Artwork[] = [
  {
    id: '1',
    title: 'Capadócia - Entardecer',
    medium: 'Arte Digital',
    year: '2024',
    image: 'images/Capadocia - Entardecer.webp',
    description: 'Uma representação vibrante do entardecer na Capadócia, onde balões de ar quente flutuam sobre uma paisagem silhuetada contra um céu gradiente de cores quentes e frias, evocando serenidade e aventura.'
  },
  {
    id: '2',
    title: 'Coliseu Ethereal',
    medium: 'Arte Digital',
    year: '2023',
    image: 'images/Coliseu.webp',
    description: 'Uma interpretação artística do majestoso Coliseu Romano, imerso em uma atmosfera etérea com tons de azul e texturas que remetem à passagem do tempo e à grandiosidade histórica.'
  },
  {
    id: '3',
    title: 'Everest Summit',
    medium: 'Arte Digital',
    year: '2023',
    image: 'images/Coleção Everest 2.webp',
    description: 'A imponência do Monte Everest capturada em uma composição dramática, onde a luz incide sobre os picos nevados, contrastando com as sombras profundas e texturas rochosas.'
  },
];

// Extra Works (Simple Gallery without descriptions)
const EXTRA_WORKS = [
  { id: '1', image: 'images/Abstrato em Cores 2.webp', title: 'Abstrato em Cores 2' },
  { id: '2', image: 'images/Abstrato Realístico Quadro 2.webp', title: 'Abstrato Realístico Quadro 2' },
  { id: '3', image: 'images/Abstrato Realístico Quadro 4.webp', title: 'Abstrato Realístico Quadro 4' },
  { id: '4', image: 'images/Abstratos Realísticos - Floresta.webp', title: 'Abstratos Realísticos - Floresta' },
  { id: '5', image: 'images/Amanhecer II.webp', title: 'Amanhecer II' },
  { id: '6', image: 'images/Antardida Quadro 1.webp', title: 'Antardida Quadro 1' },
  { id: '7', image: 'images/Aurora Boreal -Cores no Ceu.webp', title: 'Aurora Boreal -Cores no Ceu' },
  { id: '8', image: 'images/Bosque Abstrato Quadro 8.webp', title: 'Bosque Abstrato Quadro 8' },
  { id: '9', image: 'images/Caos.webp', title: 'Caos' },
  { id: '10', image: 'images/Capadocia - Entardecer.webp', title: 'Capadocia - Entardecer' },
  { id: '11', image: 'images/Coleção Everest 2.webp', title: 'Coleção Everest 2' },
  { id: '12', image: 'images/Coliseu.webp', title: 'Coliseu' },
  { id: '13', image: 'images/Cores da Antardida Quadro 3.webp', title: 'Cores da Antardida Quadro 3' },
  { id: '14', image: 'images/Cores da Neve.webp', title: 'Cores da Neve' },
  { id: '15', image: 'images/Entardecer.webp', title: 'Entardecer' },
  { id: '16', image: 'images/Fuji - Serenidade.webp', title: 'Fuji - Serenidade' },
  { id: '17', image: 'images/Fuji.webp', title: 'Fuji' },
  { id: '18', image: 'images/Geometria Por do Sol.webp', title: 'Geometria Por do Sol' },
  { id: '19', image: 'images/Janelas -Quadro 3.webp', title: 'Janelas -Quadro 3' },
  { id: '20', image: 'images/Janelas Quadro 1.webp', title: 'Janelas Quadro 1' },
  { id: '21', image: 'images/Manhattan Quadro 1.webp', title: 'Manhattan Quadro 1' },
  { id: '22', image: 'images/Mar revolto.webp', title: 'Mar revolto' },
  { id: '24', image: 'images/Mares e Céus.webp', title: 'Mares e Céus' },
  { id: '25', image: 'images/Marinhas - Entardecer I.webp', title: 'Marinhas - Entardecer I' },
  { id: '26', image: 'images/Natureza - Quadro 1.webp', title: 'Natureza - Quadro 1' },
  { id: '27', image: 'images/Paris - Amanhecer.webp', title: 'Paris - Amanhecer' },
  { id: '28', image: 'images/Paris - Cores e Luzes.webp', title: 'Paris - Cores e Luzes' },
  { id: '29', image: 'images/Polo Norte - Galaxias.webp', title: 'Polo Norte - Galaxias' },
  { id: '30', image: 'images/Por do Sol Havai.webp', title: 'Por do Sol Havai' },
  { id: '31', image: 'images/Série Abstrato Realístico Quadro 11.webp', title: 'Série Abstrato Realístico Quadro 11' },
  { id: '32', image: 'images/Série Abstrato Realístico Quadro 6 Anoitecer.webp', title: 'Série Abstrato Realístico Quadro 6 Anoitecer' },
  { id: '33', image: 'images/Série Abstrato Realítico Quadro 14.webp', title: 'Série Abstrato Realítico Quadro 14' },
  { id: '34', image: 'images/Série Auroras Boreais - Polo Norte.webp', title: 'Série Auroras Boreais - Polo Norte' },
  { id: '35', image: 'images/Série Geometria Veleiro 2.webp', title: 'Série Geometria Veleiro 2' },
  { id: '36', image: 'images/Série Silhuetas - Oriente.webp', title: 'Série Silhuetas - Oriente' },
  { id: '37', image: 'images/Serie Veleiros - Reflexos.webp', title: 'Serie Veleiros - Reflexos' },
  { id: '38', image: 'images/Sol da Meia Noite.webp', title: 'Sol da Meia Noite' },
  { id: '39', image: 'images/Tempestade de Cores Quadro 1.webp', title: 'Tempestade de Cores Quadro 1' },
];

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // States for Modals
  const [selectedArtist, setSelectedArtist] = useState<Artwork | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);
  
  // Inquiry State
  const [inquiryIndex, setInquiryIndex] = useState<number | null>(null);
  const [sentIndex, setSentIndex] = useState<number | null>(null);

  // Handle keyboard navigation for artist modal and gallery lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArtist(null);
        if (selectedGalleryIndex !== null) {
            setSelectedGalleryIndex(null);
        } else {
            setIsGalleryOpen(false);
        }
      }
      
      if (selectedArtist) {
        if (e.key === 'ArrowLeft') navigateArtist('prev');
        if (e.key === 'ArrowRight') navigateArtist('next');
      }

      if (selectedGalleryIndex !== null) {
        if (e.key === 'ArrowLeft') navigateGallery('prev');
        if (e.key === 'ArrowRight') navigateGallery('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArtist, isGalleryOpen, selectedGalleryIndex]);

  const handleInquiry = (index: number) => {
    setInquiryIndex(index);
    setTimeout(() => {
      setInquiryIndex(null);
      setSentIndex(index);
    }, 2000);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navigateArtist = (direction: 'next' | 'prev') => {
    if (!selectedArtist) return;
    const currentIndex = FEATURED_PORTFOLIO.findIndex(a => a.id === selectedArtist.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % FEATURED_PORTFOLIO.length;
    } else {
      nextIndex = (currentIndex - 1 + FEATURED_PORTFOLIO.length) % FEATURED_PORTFOLIO.length;
    }
    setSelectedArtist(FEATURED_PORTFOLIO[nextIndex]);
  };

  const navigateGallery = (direction: 'next' | 'prev') => {
    if (selectedGalleryIndex === null) return;
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (selectedGalleryIndex + 1) % EXTRA_WORKS.length;
    } else {
      nextIndex = (selectedGalleryIndex - 1 + EXTRA_WORKS.length) % EXTRA_WORKS.length;
    }
    setSelectedGalleryIndex(nextIndex);
  };
  
  return (
    <div className="relative min-h-screen text-white selection:bg-[#4fb7b3] selection:text-black cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-8 py-6 mix-blend-difference">
        <div className="font-heading text-xl md:text-2xl font-bold tracking-tighter text-white cursor-default z-50">LATTARI</div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 text-sm font-bold tracking-widest uppercase">
          {['Portfolio', 'Studio', 'Serviços'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase() === 'portfolio' ? 'portfolio' : item.toLowerCase() === 'studio' ? 'studio' : 'services')}
              className="hover:text-[#a8fbd3] transition-colors text-white cursor-pointer bg-transparent border-none"
              data-hover="true"
            >
              {item}
            </button>
          ))}
        </div>
        <button 
          onClick={() => scrollToSection('services')}
          className="hidden md:inline-block border border-white px-8 py-3 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 text-white cursor-pointer bg-transparent"
          data-hover="true"
        >
          Contato
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50 relative w-10 h-10 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#31326f]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Portfolio', 'Studio', 'Serviços'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase() === 'portfolio' ? 'portfolio' : item.toLowerCase() === 'studio' ? 'studio' : 'services')}
                className="text-4xl font-heading font-bold text-white hover:text-[#a8fbd3] transition-colors uppercase bg-transparent border-none"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('services')}
              className="mt-8 border border-white px-10 py-4 text-sm font-bold tracking-widest uppercase bg-white text-black"
            >
              Contato
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header className="relative h-[100svh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden px-4">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center w-full max-w-6xl pb-24 md:pb-20"
        >
                     {/* Main Title */}
                     <div className="relative w-full flex justify-center items-center flex-col">
            <img
              src="images/Marca LATTARI.webp"
              alt="Lattari Designer Logo"
              className="w-full max-w-xs md:max-w-sm lg:max-w-md h-auto object-contain mb-4 filter drop-shadow-lg"
            />
            <span className="font-heading text-2xl md:text-5xl font-light tracking-widest uppercase mt-2 md:mt-4 text-white/80">
              Quadros Fine Art
            </span>            {/* Optimized Orb */}
            <motion.div 
               className="absolute -z-20 w-[50vw] h-[50vw] bg-white/5 blur-[40px] rounded-full pointer-events-none will-change-transform top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
               animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
               transition={{ duration: 6, repeat: Infinity }}
               style={{ transform: 'translateZ(0)' }}
            />
          </div>
          
          <motion.div
             initial={{ scaleX: 0 }}
             animate={{ scaleX: 1 }}
             transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
             className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-white/50 to-transparent mt-8 md:mt-12 mb-6 md:mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-base md:text-2xl font-light max-w-xl mx-auto text-white/90 leading-relaxed drop-shadow-lg px-4"
          >
            Transformando conceitos em experiências visuais memoráveis.
          </motion.p>
        </motion.div>

        {/* MARQUEE */}
        <div className="absolute bottom-12 md:bottom-16 left-0 w-full py-4 md:py-6 bg-white text-black z-20 overflow-hidden border-y-4 border-black shadow-[0_0_40px_rgba(255,255,255,0.4)]">
          <motion.div 
            className="flex w-fit will-change-transform"
            animate={{ x: "-50%" }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            {[0, 1].map((key) => (
              <div key={key} className="flex whitespace-nowrap shrink-0">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="text-3xl md:text-7xl font-heading font-black px-8 flex items-center gap-4">
                    LATTARI DESIGNER <span className="text-black text-2xl md:text-4xl">●</span> 
                    NOVOS PROJETOS <span className="text-black text-2xl md:text-4xl">●</span> 
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="relative z-10 py-20 md:py-32">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 px-4">
             <h2 className="text-4xl sm:text-5xl md:text-8xl font-heading font-bold uppercase leading-[0.9] drop-shadow-lg break-words w-full md:w-auto">
              Trabalhos <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Destaque</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 bg-black/20 backdrop-blur-md">
            {FEATURED_PORTFOLIO.map((item) => (
              <ArtistCard key={item.id} artist={item} onClick={() => setSelectedArtist(item)} />
            ))}
          </div>

          {/* See All Works Button */}
          <div className="flex justify-center mt-16">
            <button 
              onClick={() => setIsGalleryOpen(true)}
              className="group relative px-8 py-4 border border-white/30 hover:border-[#a8fbd3] transition-colors duration-300"
              data-hover="true"
            >
              <span className="relative z-10 flex items-center gap-3 font-heading font-bold text-lg uppercase tracking-widest">
                <Grid className="w-5 h-5" /> Ver Galeria Completa
              </span>
              <div className="absolute inset-0 bg-[#a8fbd3] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 -z-0" />
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-3 font-heading font-bold text-lg uppercase tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Grid className="w-5 h-5" /> Ver Galeria Completa
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* STUDIO SECTION */}
      <section id="studio" className="relative z-10 py-20 md:py-32 bg-black/20 backdrop-blur-md border-t border-white/10 overflow-hidden">
        {/* Decorative blurred circle - Optimized with gradient */}
        <div className="absolute top-1/2 right-[-20%] w-[50vw] h-[50vw] bg-radial-gradient from-[#4fb7b3]/20 to-transparent rounded-full pointer-events-none will-change-transform" style={{ transform: 'translateZ(0)' }} />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <h2 className="text-4xl md:text-7xl font-heading font-bold mb-6 md:mb-8 leading-tight">
                Processo <br/> <GradientText text="CRIATIVO" className="text-5xl md:text-8xl" />
              </h2>
              <p className="text-lg md:text-xl text-gray-200 mb-8 md:mb-12 font-light leading-relaxed drop-shadow-md">
                Cada projeto é único. Combino a estética da arte tradicional com ferramentas digitais avançadas para criar identidades visuais que não apenas comunicam, mas emocionam.
              </p>
              
              <div className="space-y-6 md:space-y-8">
                {[
                  { icon: LayoutTemplate, title: 'Identidade Visual', desc: 'Logos, tipografia e paleta de cores coesas.' },
                  { icon: PenTool, title: 'Design Digital', desc: 'Interfaces e artes para mídias sociais de alto impacto.' },
                  { icon: Eye, title: 'Direção de Arte', desc: 'Conceitos visuais para campanhas e editoriais.' },
                ].map((feature, i) => (
                  <div
                    key={i} 
                    className="flex items-start gap-6"
                  >
                    <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/5">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold mb-1 md:mb-2 font-heading">{feature.title}</h4>
                      <p className="text-sm text-gray-300">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 relative aspect-video w-full order-1 lg:order-2 ml-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#637ab9] to-[#4fb7b3] rounded-3xl rotate-3 opacity-30 blur-xl" />
              <div className="relative h-full w-full rounded-3xl overflow-hidden border border-white/10 group shadow-2xl">
                <img 
                  src="images/Studio.png" 
                  alt="Lattari Studio" 
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 will-change-transform" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                  <div className="text-5xl md:text-8xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/0 opacity-50">
                    STUDIO
                  </div>
                  <div className="text-lg md:text-xl font-bold tracking-widest uppercase mt-2 text-white">
                    Lattari Design
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION (Formerly Tickets/Collect) */}
      <section id="services" className="relative z-10 py-20 md:py-32 px-4 md:px-6 bg-black/30 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-20">
             <h2 className="text-5xl md:text-9xl font-heading font-bold opacity-20 text-white">
               SERVIÇOS
             </h2>
             <p className="text-[#a8fbd3] font-mono uppercase tracking-widest -mt-3 md:-mt-8 relative z-10 text-sm md:text-base">
               Soluções visuais sob medida
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Arte Digital', desc: 'Obras únicas para impressão ou uso digital.', color: 'white', accent: 'bg-white/5', features: ['Alta Resolução', 'Arquivo Editável', 'Direitos de Uso'] },
              { name: 'Identidade Visual', desc: 'Branding completo para sua marca.', color: 'teal', accent: 'bg-[#4fb7b3]/10 border-[#4fb7b3]/50', features: ['Logotipo', 'Paleta de Cores', 'Manual da Marca'] },
              { name: 'Personalizado', desc: 'Projetos especiais e comissões artísticas.', color: 'periwinkle', accent: 'bg-[#637ab9]/10 border-[#637ab9]/50', features: ['Briefing Exclusivo', 'Consultoria Criativa', 'Suporte Contínuo'] },
            ].map((item, i) => {
              const isProcessing = inquiryIndex === i;
              const isSent = sentIndex === i;
              const isDisabled = (inquiryIndex !== null) || (sentIndex !== null);

              return (
                <motion.div
                  key={i}
                  whileHover={isDisabled ? {} : { y: -20 }}
                  className={`relative p-8 md:p-10 border border-white/10 backdrop-blur-md flex flex-col min-h-[400px] transition-colors duration-300 ${item.accent} ${isDisabled && !isSent ? 'opacity-50 grayscale' : ''} will-change-transform`}
                  data-hover={!isDisabled}
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-white">{item.name}</h3>
                    <p className="text-gray-300 mb-6 min-h-[50px]">{item.desc}</p>
                    
                    <div className={`text-xl font-bold mb-8 tracking-tighter ${item.color === 'white' ? 'text-white' : item.color === 'teal' ? 'text-[#4fb7b3]' : 'text-[#637ab9]'}`}>
                      A Combinar
                    </div>

                    <ul className="space-y-4 md:space-y-6 text-sm text-gray-200">
                      {item.features.map((feat, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-3">
                          <Zap className={`w-4 h-4 ${i === 2 ? 'text-[#637ab9]' : i === 1 ? 'text-[#4fb7b3]' : 'text-white'}`} /> 
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button 
                    onClick={() => window.open('https://www.instagram.com/joaolattari_artes/', '_blank')}
                    className={`w-full py-4 text-sm font-bold uppercase tracking-[0.2em] border border-white/20 transition-all duration-300 mt-8 group overflow-hidden relative text-white cursor-pointer hover:bg-white hover:text-black`}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Solicitar no Instagram <Instagram className="w-4 h-4" />
                    </span>
                    <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out -z-0" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 py-12 md:py-16 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
             <div className="font-heading text-3xl md:text-4xl font-bold tracking-tighter mb-4 text-white">LATTARI</div>
             <div className="flex gap-2 text-xs font-mono text-gray-400">
               <span>&copy; 2025 Lattari Designer</span>
             </div>
          </div>
          
          <div className="flex gap-6 md:gap-8 flex-wrap">
            <a href="https://www.instagram.com/joaolattari_artes/" target="_blank" className="text-gray-400 hover:text-white font-bold uppercase text-xs tracking-widest transition-colors cursor-pointer" data-hover="true">
              Instagram
            </a>
          </div>
        </div>
      </footer>

      {/* FULL GALLERY MODAL (Overlay) */}
      <AnimatePresence>
        {isGalleryOpen && (
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[60] bg-[#31326f] flex flex-col overflow-hidden"
          >
             <div className="flex items-center justify-between p-6 md:p-8 bg-black/20 backdrop-blur-md border-b border-white/10 z-10">
                <h2 className="text-2xl font-heading font-bold text-white">Todas as Obras</h2>
                <button 
                  onClick={() => setIsGalleryOpen(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white hover:text-black transition-colors"
                  data-hover="true"
                >
                  <X className="w-6 h-6" />
                </button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
                  {EXTRA_WORKS.map((work, index) => (
                    <motion.div
                       key={work.id}
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       transition={{ duration: 0.3 }}
                       onClick={() => setSelectedGalleryIndex(index)}
                       className="relative aspect-square overflow-hidden group rounded-lg bg-black/40 cursor-pointer"
                    >
                      <img 
                        src={work.image} 
                        alt={work.title} 
                        loading="lazy"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                         <span className="text-white font-bold uppercase tracking-widest text-sm">{work.title}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedGalleryIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGalleryIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-xl"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedGalleryIndex(null)}
              className="absolute top-4 right-4 z-30 p-2 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => { e.stopPropagation(); navigateGallery('prev'); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-md"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); navigateGallery('next'); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-md"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Main Image */}
            <div 
                className="relative w-full h-full flex items-center justify-center p-4 md:p-12"
                onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={EXTRA_WORKS[selectedGalleryIndex].id}
                src={EXTRA_WORKS[selectedGalleryIndex].image}
                alt={EXTRA_WORKS[selectedGalleryIndex].title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
              
              <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none">
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-white drop-shadow-lg uppercase tracking-widest bg-black/50 inline-block px-6 py-2 rounded-full backdrop-blur-sm">
                      {EXTRA_WORKS[selectedGalleryIndex].title}
                  </h3>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Artist/Artwork Detail Modal (Featured) */}
      <AnimatePresence>
        {selectedArtist && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArtist(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md cursor-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#1a1b3b] border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-[#4fb7b3]/10 group/modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedArtist(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors"
                data-hover="true"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={(e) => { e.stopPropagation(); navigateArtist('prev'); }}
                className="absolute left-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors border border-white/10 backdrop-blur-sm"
                data-hover="true"
                aria-label="Previous Artwork"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); navigateArtist('next'); }}
                className="absolute right-4 bottom-4 translate-y-0 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors border border-white/10 backdrop-blur-sm md:right-8"
                data-hover="true"
                aria-label="Next Artwork"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={selectedArtist.id}
                    src={selectedArtist.image} 
                    alt={selectedArtist.title} 
                    loading="lazy"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b3b] via-transparent to-transparent md:bg-gradient-to-r" />
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 p-8 pb-24 md:p-12 flex flex-col justify-center relative">
                <motion.div
                  key={selectedArtist.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <div className="flex items-center gap-3 text-[#4fb7b3] mb-4">
                     <Calendar className="w-4 h-4" />
                     <span className="font-mono text-sm tracking-widest uppercase">{selectedArtist.year}</span>
                  </div>
                  
                  <h3 className="text-4xl md:text-5xl font-heading font-bold uppercase leading-none mb-2 text-white">
                    {selectedArtist.title}
                  </h3>
                  
                  <p className="text-lg text-[#a8fbd3] font-medium tracking-widest uppercase mb-6 flex items-center gap-2">
                    <Brush className="w-4 h-4" />
                    {selectedArtist.medium}
                  </p>
                  
                  <div className="h-px w-20 bg-white/20 mb-6" />
                  
                  <p className="text-gray-300 leading-relaxed text-lg font-light mb-8">
                    {selectedArtist.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;