import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  CreditCard,
  LayoutDashboard,
  Menu,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const showcaseStores = [
  {
    name: "Nô Atelier",
    category: "Moda & acessórios",
    description: "Peças com identidade, feitas para marcar presença.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
    className: "showcase-fashion",
    label: "Moda",
  },
  {
    name: "Casa Nativa",
    category: "Casa & decoração",
    description: "Detalhes que transformam qualquer espaço.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    className: "showcase-home",
    label: "Casa",
  },
  {
    name: "Glow Lab",
    category: "Beleza & cuidado",
    description: "Uma experiência bonita em cada detalhe.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    className: "showcase-beauty",
    label: "Beleza",
  },
];

const faqs = [
  {
    question: "O que é a Vitrina?",
    answer:
      "É uma plataforma para criares uma loja online personalizada, publicares os teus produtos e apresentares a tua marca num só lugar.",
  },
  {
    question: "Preciso de saber programar?",
    answer:
      "Não. A ideia é que possas montar e personalizar a tua vitrine através de ferramentas simples, sem ter de desenvolver um site do zero.",
  },
  {
    question: "Posso personalizar a minha loja?",
    answer:
      "Sim. A proposta da plataforma é dar-te liberdade para adaptar a apresentação da loja à identidade visual e ao estilo do teu negócio.",
  },
  {
    question: "Como funcionam as assinaturas?",
    answer:
      "A plataforma terá planos de assinatura com diferentes conjuntos de recursos. Os preços e os limites de cada plano serão apresentados quando forem definidos.",
  },
  {
    question: "A plataforma também terá um painel administrativo?",
    answer:
      "Sim. A experiência está pensada para incluir uma área de gestão para quem publica lojas e uma área administrativa para gerir a plataforma.",
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="vitrina-page" id="inicio">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Vitrina — início" onClick={closeMenu}>
          <span className="brand-mark">
            <ShoppingBag size={19} strokeWidth={2.4} />
          </span>
          <span className="brand-name">vitrina<span>.</span></span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={"main-nav" + (menuOpen ? " is-open" : "")} aria-label="Navegação principal">
          <a href="#vitrines" onClick={closeMenu}>Vitrines</a>
          <a href="#funcionalidades" onClick={closeMenu}>Funcionalidades</a>
          <a href="#como-funciona" onClick={closeMenu}>Como funciona</a>
          <a href="#planos" onClick={closeMenu}>Planos</a>
          <a href="#perguntas" onClick={closeMenu}>Perguntas</a>
          <a className="nav-mobile-cta" href="#planos" onClick={closeMenu}>
            Criar a minha loja <ArrowUpRight size={16} />
          </a>
        </nav>

        <div className="header-actions">
          <a className="header-login" href="#funcionalidades">Conhecer a plataforma</a>
          <a className="button button-small button-lime" href="#planos">
            Criar loja <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <section className="hero-section section-wrap">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-dark">
            <span className="eyebrow-dot" />
            A tua marca merece o seu espaço
          </div>
          <h1>A tua loja online. <span>Do teu jeito.</span></h1>
          <p className="hero-description">
            Cria uma vitrine digital com a identidade do teu negócio, publica os teus produtos
            e dá aos teus clientes um lugar só deles para descobrir a tua marca.
          </p>
          <div className="hero-actions">
            <a className="button button-lime" href="#planos">
              Quero criar a minha loja <ArrowUpRight size={18} />
            </a>
            <a className="text-link text-link-light" href="#como-funciona">
              Descobrir como funciona <ArrowDownRight size={17} />
            </a>
          </div>
          <div className="hero-points">
            <span><Check size={15} /> Loja personalizada</span>
            <span><Check size={15} /> Produtos num só lugar</span>
            <span><Check size={15} /> Gestão simplificada</span>
          </div>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </div>

        <div className="hero-visual" aria-label="Pré-visualização de uma loja online">
          <div className="hero-visual-glow" />
          <div className="store-preview">
            <div className="browser-top">
              <div className="browser-dots"><i /><i /><i /></div>
              <div className="browser-address"><ShieldCheck size={11} /> atelier.vitrina.ao</div>
              <div className="browser-menu"><span /><span /><span /></div>
            </div>
            <div className="storefront-topbar">
              <span className="storefront-logo">ATELIER<span>.</span></span>
              <div className="storefront-links"><span>Início</span><span>Catálogo</span><span>Sobre</span></div>
              <span className="store-bag"><ShoppingBag size={15} /></span>
            </div>
            <div className="storefront-cover">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90"
                alt="Inspiração de uma loja de moda"
              />
              <div className="cover-shade" />
              <div className="cover-copy">
                <span>COLEÇÃO EM DESTAQUE</span>
                <strong>O teu estilo.<br />A tua história.</strong>
                <span className="cover-button">Explorar coleção <ArrowUpRight size={13} /></span>
              </div>
            </div>
            <div className="storefront-products">
              <div className="storefront-section-title">
                <span>Escolhas da semana</span>
                <span>Ver tudo <ArrowUpRight size={12} /></span>
              </div>
              <div className="mini-products">
                <div className="mini-product">
                  <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=360&q=80" alt="Produto em destaque" />
                  <span>Essenciais</span>
                </div>
                <div className="mini-product">
                  <img src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=360&q=80" alt="Acessórios em destaque" />
                  <span>Acessórios</span>
                </div>
                <div className="mini-product">
                  <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=360&q=80" alt="Peças selecionadas" />
                  <span>Novidades</span>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-note note-custom">
            <span className="note-icon"><Palette size={17} /></span>
            <span><strong>100% tua identidade</strong><small>Uma loja com a tua cara</small></span>
          </div>
          <div className="floating-note note-publish">
            <span className="note-icon note-icon-green"><Store size={17} /></span>
            <span><strong>Vitrine publicada</strong><small>Pronta para partilhar</small></span>
            <span className="note-check"><Check size={13} /></span>
          </div>
          <div className="hero-sticker"><Sparkles size={17} /><span>Feita para crescer contigo</span></div>
        </div>
      </section>

      <section className="trust-strip section-wrap" aria-label="O que podes fazer na plataforma">
        <span className="trust-lead">Um espaço para cada negócio</span>
        <div className="trust-item"><Store size={17} /> Criar a tua loja</div>
        <div className="trust-item"><Palette size={17} /> Personalizar a vitrine</div>
        <div className="trust-item"><ShoppingBag size={17} /> Publicar produtos</div>
        <div className="trust-item"><LayoutDashboard size={17} /> Gerir o teu negócio</div>
      </section>

      <section className="showcase-section section-wrap" id="vitrines">
        <div className="section-heading heading-row">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" /> Vitrines de exemplo</span>
            <h2>O teu negócio, com uma <span>presença à altura.</span></h2>
          </div>
          <p>
            Uma loja de moda não precisa de ter o mesmo visual de uma loja de decoração.
            A tua vitrine acompanha a personalidade da tua marca.
          </p>
        </div>

        <div className="showcase-grid">
          {showcaseStores.map((store, index) => (
            <article className={"showcase-card " + store.className} key={store.name}>
              <div className="showcase-image">
                <img src={store.image} alt={"Inspiração visual para " + store.category} loading="lazy" />
                <span className="showcase-index">0{index + 1}</span>
                <span className="showcase-label">{store.label}</span>
                <span className="showcase-arrow"><ArrowUpRight size={19} /></span>
              </div>
              <div className="showcase-info">
                <div><span className="showcase-category">{store.category}</span><h3>{store.name}</h3></div>
                <p>{store.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="showcase-footnote">
          <span className="footnote-line" />
          <span>Imagina o que podes criar para a tua marca.</span>
          <a href="#planos">Começar agora <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <section className="features-section" id="funcionalidades">
        <div className="section-wrap features-inner">
          <div className="section-heading centered-heading">
            <span className="eyebrow"><span className="eyebrow-dot" /> Tudo no mesmo lugar</span>
            <h2>Mais do que uma página.<br /><span>A base da tua presença digital.</span></h2>
            <p>As ferramentas essenciais para apresentar, personalizar e acompanhar a tua loja online.</p>
          </div>

          <div className="features-grid">
            <article className="feature-card feature-card-large">
              <div className="feature-card-copy">
                <span className="feature-icon"><Palette size={20} /></span>
                <span className="feature-kicker">A tua identidade</span>
                <h3>Uma vitrine que fala a tua língua.</h3>
                <p>Escolhe o estilo, apresenta a tua marca e organiza os teus produtos de uma forma que faça sentido para o teu negócio.</p>
                <a href="#como-funciona" className="feature-link">Ver como funciona <ArrowUpRight size={16} /></a>
              </div>
              <div className="customization-preview">
                <div className="customization-header"><span>Personalizar vitrine</span><span className="preview-live"><i /> Pré-visualização</span></div>
                <div className="customization-screen">
                  <div className="customization-sidebar"><i /><i /><i /><i /></div>
                  <div className="customization-content">
                    <span className="customization-tag">A TUA LOJA</span>
                    <strong>Feita para ser<br />inesquecível.</strong>
                    <div className="customization-swatches"><i /><i /><i /><i /></div>
                    <div className="customization-image" />
                  </div>
                </div>
              </div>
            </article>

            <article className="feature-card feature-card-blue">
              <span className="feature-icon feature-icon-blue"><ShoppingBag size={20} /></span>
              <span className="feature-kicker">Catálogo organizado</span>
              <h3>Os teus produtos, sempre em destaque.</h3>
              <p>Publica e organiza o que tens para oferecer numa vitrine clara e fácil de explorar.</p>
              <div className="catalog-illustration">
                <div className="catalog-product"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=320&q=80" alt="" /></div>
                <div className="catalog-product"><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=320&q=80" alt="" /></div>
                <div className="catalog-product"><img src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=320&q=80" alt="" /></div>
                <span className="catalog-plus">+</span>
              </div>
            </article>

            <article className="feature-card feature-card-green">
              <span className="feature-icon feature-icon-green"><LayoutDashboard size={20} /></span>
              <span className="feature-kicker">Painel do lojista</span>
              <h3>O controlo da tua loja nas tuas mãos.</h3>
              <p>Uma área própria para acompanhares a tua vitrine, os teus produtos e as informações do teu negócio.</p>
              <div className="dashboard-illustration">
                <div className="dashboard-top"><span /><span /><span /></div>
                <div className="dashboard-body">
                  <div className="dashboard-side"><i /><i /><i /><i /></div>
                  <div className="dashboard-main"><span /><span /><div className="dashboard-chart"><i /><i /><i /><i /><i /><i /><i /></div></div>
                </div>
              </div>
            </article>

            <article className="feature-card feature-card-dark">
              <span className="feature-icon feature-icon-dark"><CreditCard size={20} /></span>
              <span className="feature-kicker">Planos de assinatura</span>
              <h3>Um plano para cada fase do teu crescimento.</h3>
              <p>Uma estrutura de assinaturas pensada para acompanhar diferentes necessidades e objetivos.</p>
              <a href="#planos" className="feature-link feature-link-light">Conhecer os planos <ArrowUpRight size={16} /></a>
              <div className="subscription-orbit"><span /><span /><span /><strong>+</strong></div>
            </article>
          </div>
        </div>
      </section>

      <section className="management-section section-wrap">
        <div className="management-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> Um ecossistema simples</span>
          <h2>Duas experiências.<br /><span>Uma só plataforma.</span></h2>
          <p>
            Cada pessoa tem o seu espaço: quem vende acompanha a própria loja,
            enquanto a administração mantém uma visão geral da plataforma.
          </p>
          <a className="button button-dark" href="#como-funciona">Explorar a plataforma <ArrowUpRight size={17} /></a>
        </div>
        <div className="management-cards">
          <article className="management-card seller-card">
            <div className="management-card-top"><span className="management-icon"><Store size={19} /></span><span className="management-tag">Para quem publica</span></div>
            <div className="management-visual seller-visual">
              <div className="seller-window">
                <div className="window-heading"><span>Visão geral da loja</span><i /></div>
                <div className="seller-metrics"><div><small>Estado da loja</small><b><i /> Publicada</b></div><div><small>Os teus produtos</small><b>O teu catálogo</b></div></div>
                <div className="seller-list"><i /><span /><i /><span /><i /><span /></div>
              </div>
            </div>
            <h3>Painel do lojista</h3>
            <p>Personaliza a tua vitrine e mantém a gestão do teu negócio organizada.</p>
          </article>
          <article className="management-card admin-card">
            <div className="management-card-top"><span className="management-icon"><ShieldCheck size={19} /></span><span className="management-tag">Para a administração</span></div>
            <div className="management-visual admin-visual">
              <div className="admin-window">
                <div className="admin-window-heading"><span>Administração</span><span className="admin-status">● Sistema</span></div>
                <div className="admin-summary"><div /><div /><div /></div>
                <div className="admin-table"><i /><i /><i /><i /></div>
              </div>
            </div>
            <h3>Painel administrativo</h3>
            <p>Uma visão central para acompanhar lojas, utilizadores e a operação da plataforma.</p>
          </article>
        </div>
      </section>

      <section className="steps-section" id="como-funciona">
        <div className="section-wrap steps-inner">
          <div className="section-heading centered-heading">
            <span className="eyebrow"><span className="eyebrow-dot" /> Simples de começar</span>
            <h2>Da ideia à tua vitrine.<br /><span>Três passos para começar.</span></h2>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <span className="step-icon"><ShoppingBag size={22} /></span>
              <h3>Cria a tua conta</h3>
              <p>Começa por preparar o teu espaço e identificar o teu negócio.</p>
              <span className="step-connector" />
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <span className="step-icon"><Palette size={22} /></span>
              <h3>Personaliza a loja</h3>
              <p>Adapta a apresentação da vitrine à identidade da tua marca.</p>
              <span className="step-connector" />
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <span className="step-icon"><ArrowUpRight size={22} /></span>
              <h3>Publica e partilha</h3>
              <p>Mostra os teus produtos e leva a tua loja até aos teus clientes.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="pricing-section section-wrap" id="planos">
        <div className="section-heading heading-row">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" /> Assinaturas</span>
            <h2>O próximo passo<br /><span>começa com o plano certo.</span></h2>
          </div>
          <p>
            A tua loja muda à medida que o teu negócio cresce. A estrutura de planos
            foi pensada para acompanhar diferentes momentos dessa jornada.
          </p>
        </div>
        <div className="pricing-grid">
          <article className="pricing-card">
            <div className="plan-topline"><span className="plan-symbol"><Store size={18} /></span><span className="plan-label">Para começar</span></div>
            <h3>Essencial</h3>
            <p className="plan-description">O espaço ideal para dar os primeiros passos no digital.</p>
            <div className="plan-price">Plano de assinatura</div>
            <div className="plan-divider" />
            <span className="plan-includes">Pensado para ti:</span>
            <ul>
              <li><Check size={16} /> A tua própria vitrine online</li>
              <li><Check size={16} /> Publicação de produtos</li>
              <li><Check size={16} /> Personalização essencial</li>
            </ul>
            <a href="#perguntas" className="button button-outline">Saber mais <ArrowUpRight size={16} /></a>
          </article>
          <article className="pricing-card pricing-featured">
            <div className="plan-popular">Mais possibilidades <Sparkles size={13} /></div>
            <div className="plan-topline"><span className="plan-symbol"><Sparkles size={18} /></span><span className="plan-label">Para crescer</span></div>
            <h3>Profissional</h3>
            <p className="plan-description">Mais liberdade para fortalecer a presença da tua marca.</p>
            <div className="plan-price">Plano de assinatura</div>
            <div className="plan-divider" />
            <span className="plan-includes">Pensado para ti:</span>
            <ul>
              <li><Check size={16} /> Recursos do plano Essencial</li>
              <li><Check size={16} /> Mais opções de personalização</li>
              <li><Check size={16} /> Ferramentas adicionais de gestão</li>
            </ul>
            <a href="#perguntas" className="button button-lime">Saber mais <ArrowUpRight size={16} /></a>
          </article>
          <article className="pricing-card">
            <div className="plan-topline"><span className="plan-symbol"><ShieldCheck size={18} /></span><span className="plan-label">Para expandir</span></div>
            <h3>Avançado</h3>
            <p className="plan-description">Uma estrutura preparada para operações com mais necessidades.</p>
            <div className="plan-price">Plano de assinatura</div>
            <div className="plan-divider" />
            <span className="plan-includes">Pensado para ti:</span>
            <ul>
              <li><Check size={16} /> Recursos do plano Profissional</li>
              <li><Check size={16} /> Mais ferramentas para gerir a loja</li>
              <li><Check size={16} /> Recursos ampliados da plataforma</li>
            </ul>
            <a href="#perguntas" className="button button-outline">Saber mais <ArrowUpRight size={16} /></a>
          </article>
        </div>
        <p className="pricing-note">Os valores e os limites de cada assinatura serão definidos antes do lançamento comercial.</p>
      </section>

      <section className="faq-section" id="perguntas">
        <div className="section-wrap faq-layout">
          <div className="faq-intro">
            <span className="eyebrow"><span className="eyebrow-dot" /> Ainda tens dúvidas?</span>
            <h2>Perguntas que<br /><span>merecem resposta.</span></h2>
            <p>Um pouco mais de clareza para imaginares o teu negócio por aqui.</p>
            <div className="faq-help"><CircleHelp size={21} /><span>Não encontraste a resposta?<small>As informações serão atualizadas durante o lançamento.</small></span></div>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className={"faq-item" + (openFaq === index ? " faq-open" : "")} key={faq.question}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span><i>0{index + 1}</i>{faq.question}</span>
                  <ChevronDown size={19} />
                </button>
                {openFaq === index && <p className="faq-answer">{faq.answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta section-wrap">
        <div className="final-cta-content">
          <span className="eyebrow eyebrow-dark"><span className="eyebrow-dot" /> O teu próximo capítulo começa aqui</span>
          <h2>Está na hora de dar<br />à tua marca <span>uma vitrine.</span></h2>
          <p>Prepara o teu negócio para ser descoberto. O espaço é teu — a história também.</p>
          <a className="button button-dark" href="#inicio">Quero fazer parte <ArrowUpRight size={18} /></a>
        </div>
        <div className="final-cta-art" aria-hidden="true">
          <div className="cta-shape cta-shape-one" />
          <div className="cta-shape cta-shape-two" />
          <div className="cta-shopping-bag"><ShoppingBag size={92} strokeWidth={1.15} /></div>
          <span className="cta-spark cta-spark-one">✳</span>
          <span className="cta-spark cta-spark-two">✳</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <div className="footer-brand-block">
            <a className="brand brand-footer" href="#inicio">
              <span className="brand-mark"><ShoppingBag size={19} strokeWidth={2.4} /></span>
              <span className="brand-name">vitrina<span>.</span></span>
            </a>
            <p>O espaço digital onde a tua marca ganha forma.</p>
          </div>
          <div className="footer-column">
            <span>Explorar</span>
            <a href="#vitrines">Vitrines</a>
            <a href="#funcionalidades">Funcionalidades</a>
            <a href="#como-funciona">Como funciona</a>
          </div>
          <div className="footer-column">
            <span>Plataforma</span>
            <a href="#planos">Assinaturas</a>
            <a href="#funcionalidades">Painel do lojista</a>
            <a href="#funcionalidades">Administração</a>
          </div>
          <div className="footer-cta">
            <span>Pronto para começar?</span>
            <a href="#planos">Cria a tua vitrine <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="section-wrap footer-bottom">
          <span>© {new Date().getFullYear()} Vitrina. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao topo ↑</a>
          <span>Feito para marcas com identidade.</span>
        </div>
      </footer>
    </main>
  );
}
