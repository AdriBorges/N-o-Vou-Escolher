import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Heart, 
  Flame, 
  Sparkles, 
  Crown, 
  BookMarked, 
  CheckCircle2, 
  ChevronDown, 
  Star, 
  Smartphone,
  Quote
} from 'lucide-react';

// ✨ DICA: Altere o valor abaixo para o nome do seu arquivo local quando for para produção
// Exemplo: const BOOK_COVER_IMAGE = "/Capa de Livro.png"; (caso coloque na pasta public)
const BOOK_COVER_IMAGE = "ChatGPT Image 1 de jul. de 2026, 15_38_36.png";

const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
    
    body {
      background-color: #090909;
      color: #F6F6F6;
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
    }

    h1, h2, h3, h4, h5, h6, .font-serif {
      font-family: 'Playfair Display', serif;
    }

    .gold-gradient-text {
      background: linear-gradient(to right, #C8A15A, #E8CBA3, #C8A15A);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .glass-panel {
      background: rgba(26, 26, 26, 0.4);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(200, 161, 90, 0.15);
    }

    .gold-glow {
      box-shadow: 0 0 30px rgba(200, 161, 90, 0.15);
    }
      
    /* Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #090909; 
    }
    ::-webkit-scrollbar-thumb {
      background: #1A1A1A; 
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #C8A15A; 
    }

    /* Ambient Smoke Effect */
    .smoke-bg {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: radial-gradient(circle at 50% 50%, rgba(200,161,90,0.03) 0%, rgba(9,9,9,1) 60%);
      pointer-events: none;
      z-index: 0;
    }
  `}} />
);

const useSEO = () => {
  useEffect(() => {
    document.title = "Não Vou Escolher | Romance de Jade Sterling";
    
    const metaTags = [
      { name: 'description', content: 'Entre o desejo, a culpa e a obsessão existe uma história capaz de prender você até a última página. Descubra o novo romance de Jade Sterling.' },
      { property: 'og:title', content: 'Não Vou Escolher | Romance de Jade Sterling' },
      { property: 'og:description', content: 'Um romance intenso, envolvente e impossível de largar. Disponível na Amazon Kindle.' },
      { property: 'og:type', content: 'book' },
      { name: 'twitter:card', content: 'summary_large_image' }
    ];

    metaTags.forEach(tag => {
      let element = document.querySelector(`meta[name="${tag.name}"]`) || document.querySelector(`meta[property="${tag.property}"]`);
      if (!element) {
        element = document.createElement('meta');
        if (tag.name) element.setAttribute('name', tag.name);
        if (tag.property) element.setAttribute('property', tag.property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', tag.content);
    });
  }, []);
};

const Button = ({ children, primary = true, className = "", icon = null, href = "#" }) => {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-500 transform active:scale-95 tracking-wide text-sm md:text-base";
  const primaryStyle = "bg-gradient-to-r from-[#C8A15A] via-[#E8CBA3] to-[#C8A15A] text-[#090909] font-semibold shadow-[0_0_20px_rgba(200,161,90,0.3)] hover:shadow-[0_0_40px_rgba(200,161,90,0.6)] hover:-translate-y-1 bg-[length:200%_auto] hover:bg-right";
  const secondaryStyle = "bg-transparent border border-[#C8A15A]/50 text-[#C8A15A] hover:bg-[#C8A15A]/10 hover:-translate-y-1 hover:border-[#C8A15A]";

  return (
    <a href={href} className={`${baseStyle} ${primary ? primaryStyle : secondaryStyle} ${className}`}>
      {icon}
      {children}
    </a>
  );
};

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <a href="#amazon" className="group flex items-center gap-3 bg-[#1A1A1A] border border-[#C8A15A]/30 p-2 pr-6 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.8)] hover:border-[#C8A15A] transition-all duration-300">
            <div className="bg-gradient-to-r from-[#C8A15A] to-[#E8CBA3] p-3 rounded-full text-[#090909]">
              <Smartphone size={20} className="group-hover:scale-110 transition-transform" />
            </div>
            <span className="font-medium text-sm text-[#F6F6F6] group-hover:text-[#C8A15A] transition-colors">Ler na Amazon</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Stars = ({ rating = 5 }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={16} className={i < rating ? "fill-[#C8A15A] text-[#C8A15A]" : "text-[#C8A15A]/30"} />
    ))}
  </div>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 lg:py-0 overflow-hidden">
      <div className="smoke-bg"></div>
      
      {/* Golden particles effect simulation */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iI0M4QTE1QSIvPjwvc3ZnPg==')] bg-[length:30px_30px] animate-[pulse_4s_ease-in-out_infinite]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: 3D Book Cover */}
          <FadeIn direction="right" className="flex justify-center lg:justify-end order-2 lg:order-1 relative">
            <div className="relative w-full max-w-[400px] xl:max-w-[500px]">
              <div className="absolute inset-0 bg-[#C8A15A] blur-[80px] opacity-20 rounded-full animate-pulse"></div>
              <img 
                src={BOOK_COVER_IMAGE} 
                alt="Capa do livro Não Vou Escolher" 
                className="relative z-10 w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-700"
              />
            </div>
          </FadeIn>

          {/* Right: Typography and CTAs */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-1 lg:order-2">
            <FadeIn delay={0.1}>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
                {['Romance Erótico', 'Drama', 'Tensão', 'Kindle'].map((badge, idx) => (
                  <span key={idx} className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium uppercase tracking-wider border border-[#C8A15A]/30 rounded-full text-[#C8A15A] bg-[#C8A15A]/5">
                    <CheckCircle2 size={12} />
                    {badge}
                  </span>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-4 tracking-tight drop-shadow-lg">
                Não Vou <br/><span className="gold-gradient-text italic">Escolher</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <h2 className="text-xl md:text-2xl text-[#C8A15A] font-serif italic mb-6">
                "Algumas paixões não permitem escolhas."
              </h2>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="text-gray-300 text-lg mb-10 max-w-lg leading-relaxed font-light">
                Entre o desejo, a culpa e a obsessão existe uma história capaz de prender você até a última página.
              </p>
            </FadeIn>

            <FadeIn delay={0.5} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button href="#amazon" icon={<BookOpen size={20} />}>
                Ler agora na Amazon
              </Button>
              <Button href="#amostra" primary={false}>
                Ler a amostra
              </Button>
            </FadeIn>

            <FadeIn delay={0.7} className="mt-8 flex flex-col items-center lg:items-start gap-2">
              <Stars rating={5} />
              <p className="text-sm text-gray-400 uppercase tracking-widest">Disponível para Kindle</p>
            </FadeIn>
          </div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-[#C8A15A]/50 hidden lg:block"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const EmotionalSection = () => (
  <section className="py-32 bg-[#050505] relative border-y border-[#1A1A1A]">
    <div className="container mx-auto px-6 text-center max-w-4xl">
      <FadeIn>
        <h3 className="text-[#C8A15A] text-sm uppercase tracking-[0.3em] mb-6">Você conseguiria escolher?</h3>
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-8">
          "E quando o coração insiste em desejar aquilo que a <span className="gold-gradient-text italic">razão jamais permitiria</span>?"
        </h2>
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#C8A15A] to-transparent mx-auto mb-8"></div>
        <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">
          Mergulhe em uma narrativa onde as regras são reescritas a cada toque, e o certo e o errado se perdem em meio a uma atração arrebatadora.
        </p>
      </FadeIn>
    </div>
  </section>
);

const AboutSection = () => (
  <section className="py-24 lg:py-32 relative">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn direction="right" className="order-2 lg:order-1 glass-panel p-8 md:p-12 rounded-2xl relative">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <BookMarked size={100} className="text-[#C8A15A]" />
          </div>
          <h2 className="font-serif text-4xl mb-8 relative z-10">Sobre a <span className="text-[#C8A15A] italic">história</span></h2>
          <div className="space-y-6 text-gray-300 font-light text-lg leading-relaxed relative z-10">
            <p>
              Ela tinha a vida perfeitamente planejada. Ele chegou para quebrar todas as regras. O que começa como uma antipatia mútua logo se transforma em um jogo perigoso de <strong className="text-[#C8A15A] font-normal">sedução e poder</strong>.
            </p>
            <p>
              Em "Não Vou Escolher", acompanhamos a jornada intensa de protagonistas complexos, presos em uma teia de sentimentos conflitantes. Um <strong className="text-[#C8A15A] font-normal">romance arrebatador</strong> que explora os limites do desejo e as consequências de se entregar a uma paixão proibida.
            </p>
            <p className="italic text-gray-400 border-l-2 border-[#C8A15A] pl-4 mt-8">
              "Prepare-se para reviravoltas emocionais e uma tensão sexual que salta das páginas."
            </p>
          </div>
        </FadeIn>

        <FadeIn direction="left" className="order-1 lg:order-2 flex justify-center">
          <img 
            src={BOOK_COVER_IMAGE} 
            alt="Detalhe da Capa" 
            className="w-full max-w-[350px] rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
          />
        </FadeIn>
      </div>
    </div>
  </section>
);

const FeaturesSection = () => {
  const features = [
    { icon: <Heart size={24} />, title: "Romance intenso", desc: "Uma conexão profunda e inegável." },
    { icon: <Flame size={24} />, title: "Tensão crescente", desc: "Um slow burn que acelera o coração." },
    { icon: <Quote size={24} />, title: "Conflitos emocionais", desc: "Decisões que dividem a alma." },
    { icon: <Crown size={24} />, title: "Personagens inesquecíveis", desc: "Dominantes, falhos e cativantes." },
    { icon: <Sparkles size={24} />, title: "Narrativa envolvente", desc: "Escrita sofisticada e imersiva." },
    { icon: <BookOpen size={24} />, title: "Leitura viciante", desc: "Impossível largar até o fim." },
  ];

  return (
    <section className="py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl mb-4">Por que este livro <span className="gold-gradient-text italic">prende o leitor?</span></h2>
          <p className="text-gray-400">Uma experiência literária desenhada para despertar emoções.</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="glass-panel p-8 rounded-xl hover:bg-[#1A1A1A] transition-colors duration-300 group cursor-default">
                <div className="bg-[#C8A15A]/10 w-14 h-14 rounded-full flex items-center justify-center text-[#C8A15A] mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_0_15px_rgba(200,161,90,0.4)]">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-medium mb-2 text-gray-100">{feat.title}</h3>
                <p className="text-gray-400 font-light">{feat.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const BannerSection = () => (
  <section className="py-24 relative overflow-hidden bg-[#C8A15A]">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-multiply opacity-20"></div>
    <div className="container mx-auto px-6 relative z-10 text-center">
      <FadeIn>
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#090909] font-bold tracking-tight">
          "Você não vai apenas ler esta história.<br/>
          <span className="italic font-normal">Vai sentir cada escolha.</span>"
        </h2>
      </FadeIn>
    </div>
  </section>
);

const ExpectationsSection = () => {
  const indicators = [
    { label: "Romance", rating: 5 },
    { label: "Drama", rating: 4 },
    { label: "Sensualidade", rating: 5 },
    { label: "Mistério", rating: 4 },
    { label: "Emoção", rating: 5 },
    { label: "Personagens", rating: 5 },
  ];

  return (
    <section className="py-24 bg-[#090909] border-b border-[#1A1A1A]">
      <div className="container mx-auto px-6 max-w-4xl">
        <FadeIn className="text-center mb-16">
          <h2 className="font-serif text-4xl">O que esperar da <span className="text-[#C8A15A] italic">leitura</span></h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
          {indicators.map((item, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} className="flex justify-between items-center border-b border-[#1A1A1A] pb-4">
              <span className="text-lg text-gray-300 font-light tracking-wide">{item.label}</span>
              <Stars rating={item.rating} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExcerptsSection = () => {
  const quotes = [
    "Aproximei-me o suficiente para sentir o calor do seu corpo, mas recuei antes que fosse tarde demais. Ele sabia o efeito que causava em mim, e eu odiava o sorriso vitorioso que brincava em seus lábios.",
    "Havia uma linha tênue entre o ódio e a paixão, e nós estávamos dançando sobre ela com os olhos vendados.",
    "O problema das escolhas erradas é que, no momento em que as fazemos, elas parecem ser a única coisa certa a se fazer no mundo."
  ];

  return (
    <section className="py-24 bg-[#050505] relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#090909] to-transparent"></div>
      <div className="container mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-16">
          <h2 className="font-serif text-4xl mb-4">Trechos da <span className="gold-gradient-text italic">obra</span></h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {quotes.map((quote, idx) => (
            <FadeIn key={idx} delay={idx * 0.2} direction="up" className="relative p-8 border border-[#1A1A1A] bg-[#090909] rounded-sm hover:border-[#C8A15A]/40 transition-colors">
              <div className="text-[#C8A15A]/20 font-serif text-6xl absolute top-4 left-4 leading-none">"</div>
              <p className="font-serif text-gray-300 text-lg md:text-xl leading-relaxed italic relative z-10 pt-4">
                {quote}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const TargetAudienceSection = () => {
  const audience = [
    "Quem gosta de romances intensos",
    "Quem ama tensão sexual",
    "Quem gosta de personagens dominantes",
    "Quem aprecia histórias emocionalmente profundas",
    "Quem procura um livro impossível de largar"
  ];

  return (
    <section className="py-24 bg-[#0A0A0A]">
      <div className="container mx-auto px-6 max-w-3xl">
        <FadeIn className="glass-panel p-10 md:p-16 rounded-2xl">
          <h2 className="font-serif text-3xl md:text-4xl text-center mb-10">Para quem este <span className="text-[#C8A15A] italic">livro é:</span></h2>
          <ul className="space-y-6">
            {audience.map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} direction="left">
                <li className="flex items-center gap-4 text-gray-200 text-lg md:text-xl font-light">
                  <div className="flex-shrink-0 bg-[#C8A15A]/10 p-2 rounded-full text-[#C8A15A]">
                    <CheckCircle2 size={24} />
                  </div>
                  {item}
                </li>
              </FadeIn>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
};

const AuthorSection = () => (
  <section className="py-24 bg-[#090909] border-t border-[#1A1A1A]">
    <div className="container mx-auto px-6 max-w-5xl">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <FadeIn direction="right" className="w-full md:w-1/3 flex justify-center">
          <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-[#1A1A1A] relative group">
            <div className="absolute inset-0 bg-[#C8A15A]/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
            {/* Imagem representativa para a autora */}
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop" 
              alt="Jade Sterling" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </FadeIn>
        <FadeIn direction="left" className="w-full md:w-2/3 text-center md:text-left">
          <h3 className="text-[#C8A15A] uppercase tracking-widest text-sm mb-2">Sobre a Autora</h3>
          <h2 className="font-serif text-4xl mb-6">Jade Sterling</h2>
          <p className="text-gray-400 font-light text-lg leading-relaxed mb-6">
            Apaixonada por criar universos onde a moralidade é uma área cinzenta e os sentimentos são levados ao extremo. Jade escreve para mulheres que buscam escapar da rotina e mergulhar em narrativas onde a paixão domina a razão. Seus personagens são moldados por falhas, desejos ocultos e uma intensidade que salta das páginas.
          </p>
        </FadeIn>
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="pt-32 pb-16 bg-[#000000] relative overflow-hidden flex flex-col items-center text-center">
    
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-4xl h-96 bg-[#C8A15A] blur-[150px] opacity-10 rounded-full pointer-events-none"></div>

    <FadeIn className="relative z-10 container mx-auto px-6 flex flex-col items-center">
      <img 
        src={BOOK_COVER_IMAGE} 
        alt="Não Vou Escolher" 
        className="w-full max-w-[250px] mb-12 drop-shadow-[0_0_30px_rgba(200,161,90,0.2)]"
      />
      
      <h2 className="font-serif text-5xl md:text-7xl mb-6">
        Está pronta para viver <br className="hidden md:block"/><span className="gold-gradient-text italic">essa história?</span>
      </h2>
      <p className="text-xl text-gray-400 mb-10 font-light">Comece hoje mesmo.</p>
      
      <Button href="#amazon" className="text-lg px-12 py-5 w-full md:w-auto">
        Ler agora na Amazon
      </Button>
      
      <p className="mt-6 text-sm text-gray-500 flex items-center gap-2">
        <Smartphone size={16} /> Leitura imediata no Kindle.
      </p>
    </FadeIn>

    <footer className="w-full mt-32 border-t border-[#1A1A1A] pt-12 text-gray-500 text-sm">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-6">
          <a href="#" className="hover:text-[#C8A15A] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#C8A15A] transition-colors">Contato</a>
          <a href="#" className="hover:text-[#C8A15A] transition-colors">Amazon</a>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-[#F6F6F6] transition-colors">Política de Privacidade</a>
          <span>&copy; {new Date().getFullYear()} Jade Sterling. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  </section>
);

export default function App() {
  useSEO();

  return (
    <div className="min-h-screen bg-[#090909] text-[#F6F6F6] selection:bg-[#C8A15A]/30 selection:text-white">
      <GlobalStyles />
      <FloatingCTA />
      
      <main>
        <HeroSection />
        <EmotionalSection />
        <AboutSection />
        <FeaturesSection />
        <BannerSection />
        <ExpectationsSection />
        <ExcerptsSection />
        <TargetAudienceSection />
        <AuthorSection />
        <FinalCTA />
      </main>
    </div>
  );
}