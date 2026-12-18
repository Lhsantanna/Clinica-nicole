import { useEffect, useState } from 'react'; // useState controla o menu e useEffect observa a rolagem.
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'; // Links mudam de página e useLocation reinicia as animações ao navegar.
import { clinic } from '../data/site.js'; // Reutiliza dados de contato centralizados.
import { WhatsAppIcon } from './Shared.jsx'; // Ícone de marca para a chamada flutuante.

// O cabeçalho é compartilhado para manter a navegação igual em todo o site.
function Header() {
  const [menuOpen, setMenuOpen] = useState(false); // Estado local controla o menu mobile.
  const closeMenu = () => setMenuOpen(false); // Fecha o menu depois da navegação.

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="Dra. Nicole Domingues — página inicial">
          <img className="brand-logo" src="/images/logo.png" alt="" />
          <span><strong>Dra. Nicole Domingues</strong><small>Cirurgiã-dentista</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span><span className="sr-only">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
        <nav id="main-navigation" className={`main-navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
          <NavLink to="/" end onClick={closeMenu}>Início</NavLink>
          <NavLink to="/atendimentos" onClick={closeMenu}>Atendimentos</NavLink>
          <NavLink to="/sobre" onClick={closeMenu}>Sobre</NavLink>
          <NavLink to="/contato" onClick={closeMenu}>Contato</NavLink>
          <Link className="button button-small" to="/agendamento" onClick={closeMenu}>Solicitar agendamento</Link>
        </nav>
      </div>
    </header>
  );
}

// O rodapé concentra dados práticos e permanece igual em todas as páginas.
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><Link className="footer-brand" to="/">{clinic.name}</Link><p>{clinic.role}. Atendimento humanizado e acolhedor.</p><p className="small-note">Toda indicação de tratamento depende de avaliação odontológica.</p></div>
        <div><h2>Contato e horário</h2><a href={clinic.phoneLink}>{clinic.phone}</a><a href={clinic.emailLink}>{clinic.email}</a><span>{clinic.hours}</span><a href={clinic.instagram} target="_blank" rel="noreferrer">Instagram (@dranicoledomingues) ↗</a></div>
        <div><h2>Endereço</h2><span>{clinic.address}</span><Link to="/contato">Contato e localização →</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {clinic.name}</span><a className="footer-credit" href={clinic.developerWhatsAppLink} target="_blank" rel="noreferrer" aria-label="Fale com a LHSoluDev pelo WhatsApp">Desenvolvido por <strong>LHSoluDev</strong></a><Link to="/privacidade">Política de privacidade</Link></div>
    </footer>
  );
}

// ScrollRevealObserver anima cada bloco uma vez, quando ele entra na área visível.
function ScrollRevealObserver() {
  const { pathname } = useLocation(); // Reobserva os novos elementos quando a rota muda.

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // Não anima se a pessoa pediu menos movimento.
    if (!('IntersectionObserver' in window)) return; // Mantém todo conteúdo visível em navegadores antigos.

    const elements = document.querySelectorAll('#conteudo > .hero, #conteudo > .section, #conteudo > .page-intro, #conteudo > .contact-cta, #conteudo .treatment-card, #conteudo .testimonial-card, #conteudo .qualification-card, #conteudo .clinic-photo, #conteudo .accordion-card, #conteudo .contact-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return; // Espera o bloco chegar à tela.
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Mostra apenas na primeira entrada para não distrair.
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`); // Pequena sequência entre cartões vizinhos.
      observer.observe(element);
    });

    return () => observer.disconnect(); // Evita manter observadores antigos entre páginas.
  }, [pathname]);

  return null; // O observador não adiciona um elemento visual ao layout.
}

// SiteLayout combina cabeçalho e rodapé com Outlet, que recebe a página escolhida.
export default function SiteLayout() {
  return <><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header /><main id="conteudo"><ScrollRevealObserver /><Outlet /></main><Footer /><a className="whatsapp-float" href={clinic.whatsappLink} target="_blank" rel="noreferrer" aria-label="Falar com a clínica pelo WhatsApp"><WhatsAppIcon inverse={false} /><span className="whatsapp-float-copy"><strong>Fale com a clínica</strong><small>Agende pelo WhatsApp</small></span><span className="whatsapp-float-arrow" aria-hidden="true">↗</span></a></>;
}
