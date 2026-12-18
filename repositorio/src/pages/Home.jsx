import { Link } from 'react-router-dom'; // Link navega às páginas internas sem recarregar o documento.
import { clinic, testimonials, treatments } from '../data/site.js'; // Textos e listas vêm de uma fonte central.
import { ClinicPhoto, ContactCta, InstagramReel, PointerSurface, PortraitPhoto, WhatsAppIcon } from '../components/Shared.jsx'; // Reutiliza blocos visuais do site.

// Home mantém a ordem das seções apresentada na página inicial do Stitch.
export default function Home() {
  const featuredGroups = [
    { image: '/images/consulta-prevencao.jpg', title: 'Prevenção e Periodontia', text: 'Profilaxia, flúor, orientação de higiene bucal, avaliação clínica e cuidado gengival.' },
    { image: '/images/procedimento-dentistica.jpg', title: 'Dentística, Canal e Cirurgias', text: 'Restaurações em resina, tratamento de canal, extrações e atendimento de urgência odontológica.' },
    { image: '/images/odontopediatria.jpg', title: 'Infantil, Lentes e Harmonização', text: 'Odontopediatria acolhedora, lentes e facetas em resina, toxina botulínica e preenchedores.' },
  ]; // Três grupos resumem a lista completa como no protótipo.

  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" /> {clinic.city} · Atendimento adulto e infantil</span>
          <h1>Cuidado odontológico com <em>conversa, escuta e acolhimento.</em></h1>
          <p>Atendimento pensado para que você e sua família se sintam seguros em cada etapa — da prevenção ao cuidado clínico, com calma e atenção individualizada.</p>
          <div className="hero-actions">
            <Link className="button" to="/agendamento">Solicitar agendamento <span aria-hidden="true">→</span></Link>
            <a className="button button-secondary button-whatsapp" href={clinic.whatsappLink} target="_blank" rel="noreferrer"><WhatsAppIcon />Falar pelo WhatsApp</a>
          </div>
          <p className="hero-caption">Atendimento de segunda a sábado, das 9h às 18h.<br />Todo tratamento depende de avaliação odontológica.</p>
        </div>
        <PointerSurface as="figure" className="hero-photo">
          <PortraitPhoto alt="Dra. Nicole Domingues, cirurgiã-dentista" />
          <figcaption>Um cuidado feito com presença</figcaption>
        </PointerSurface>
      </div>
    </section>

    <section className="section section-warm">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">Atendimento odontológico</span><h2>Como podemos cuidar do seu sorriso</h2><p>Conheça os principais grupos de atendimento oferecidos no consultório. A indicação adequada é definida após avaliação clínica.</p></div>
          <Link className="text-link" to="/atendimentos">Ver todos os atendimentos <span aria-hidden="true">→</span></Link>
        </div>
        <div className="treatment-grid">
          {featuredGroups.map((group) => <PointerSurface as="article" className="treatment-card" key={group.title}>
            <img className="treatment-card-cover" src={group.image} alt="" loading="lazy" />
            <h3>{group.title}</h3>
            <p>{group.text}</p>
            <Link className="text-link" to="/atendimentos">Explorar procedimentos →</Link>
          </PointerSurface>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container about-preview">
        <PortraitPhoto className="about-portrait" src="/images/dra-nicole-conheca.jpg" />
        <div className="about-copy">
          <span className="eyebrow">Conheça a profissional</span>
          <h2>Conheça a Dra. Nicole Domingues</h2>
          <p>Cirurgiã-dentista dedicada a um atendimento humanizado e acolhedor, com conversa aberta e atenção cuidadosa para que cada paciente se sinta tranquilo e seguro durante a consulta.</p>
          <div className="credential-row">
            <div><span className="credential-icon" aria-hidden="true">⌂</span><span><strong>Formação em pós-graduação</strong><small>Pós-graduação em Endodontia, Dentística, toxina botulínica e preenchedores faciais.</small></span></div>
            <div><span className="credential-icon" aria-hidden="true">▤</span><span><strong>Produção científica</strong><small>Autora de artigo científico publicado em revista internacional.</small></span></div>
          </div>
          <Link className="text-link" to="/sobre">Conhecer formação e abordagem →</Link>
        </div>
      </div>
    </section>

    <section className="section section-warm">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow">Experiências de atendimento</span><h2>Relatos de pacientes</h2><p>Um depoimento em vídeo e avaliações compartilhadas no Google.</p></div></div>
        <div className="testimonial-feature"><InstagramReel url="https://www.instagram.com/reel/DfVfOzkBAYy/" title="Depoimento após extração de siso" caption="Um relato em vídeo sobre a experiência de atendimento após a extração do siso." /></div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => <article className="testimonial-card" key={testimonial.name}>
            <div className="review-topline"><span className="review-avatar" aria-hidden="true">{testimonial.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><div className="testimonial-author"><strong>{testimonial.name}</strong><small>{testimonial.source}</small></div><span className="review-stars" aria-label="5 estrelas">★★★★★</span></div>
            <span className="quote-mark" aria-hidden="true">“</span>
            <p className="review-excerpt">{testimonial.quote}</p>
            <details className="review-details"><summary>Ler avaliação completa</summary><p>{testimonial.quote}</p></details>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container location-row">
        <div><span className="eyebrow">Onde estamos</span><h2>Onde estamos e horário de atendimento</h2><span className="location-chip">⌖ {clinic.city}</span><p>{clinic.address}</p><p className="hours-line">Horário de atendimento<br />{clinic.hours}</p><Link className="text-link" to="/contato">Ver mapa e informações de contato →</Link></div>
        <ClinicPhoto src="/images/consultorio-localizacao.png" label="Sala de atendimento do consultório odontológico" />
      </div>
    </section>

    <ContactCta title="Pronta para conversar ou agendar sua avaliação?" />
    <div className="container home-final-note"><p>Envie sua solicitação pelo site ou inicie uma conversa pelo WhatsApp. Nossa equipe responde em horário comercial para confirmar o melhor momento para você.</p></div>
  </>;
}
