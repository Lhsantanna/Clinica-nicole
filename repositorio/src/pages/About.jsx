import { Link } from 'react-router-dom'; // Link conecta o perfil aos atendimentos e agendamento.
import { clinic, qualifications } from '../data/site.js'; // Formação e endereço ficam centralizados.
import { ClinicPhoto, ContactCta, InstagramReel, PageIntro, PortraitPhoto } from '../components/Shared.jsx'; // Blocos reutilizados.

// About segue a estrutura de perfil e fotos presente na tela Sobre do Stitch.
export default function About() {
  return <>
    <PageIntro eyebrow="Sobre a Dra. Nicole" title="Sobre a Dra. Nicole Domingues" description={`Cirurgiã-dentista atuando em ${clinic.city}, com prática guiada por um atendimento humanizado, acolhedor, com conversa e atenção para que cada paciente se sinta seguro.`} />
    <section className="section"><div className="container about-page-grid">
      <PortraitPhoto className="about-portrait" />
      <div>
        <span className="eyebrow">Uma consulta com conversa e cuidado</span>
        <h2>Escuta, explicações claras e confiança.</h2>
        <p className="lead">O objetivo de cada consulta é ouvir suas dúvidas com calma, explicar as etapas do cuidado odontológico de forma clara e construir confiança antes de qualquer procedimento.</p>
        <Link className="button" to="/agendamento">Solicitar agendamento</Link>
      </div>
    </div></section>
    <section className="section section-warm"><div className="container about-reel-section">
      <div><span className="eyebrow">Um pouco sobre a clínica</span><h2>Conheça a Dra. Nicole e os atendimentos</h2><p>Veja a apresentação da profissional e alguns dos cuidados oferecidos no consultório.</p></div>
      <InstagramReel url="https://www.instagram.com/reel/DgLirSnBSJZ/" title="Apresentação da Dra. Nicole" caption="A Dra. Nicole se apresenta e fala sobre os procedimentos oferecidos no consultório." />
    </div></section>
    <section className="section section-warm"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">Formação</span><h2>Formação em pós-graduação</h2><p>Áreas de formação em pós-graduação informadas pela profissional:</p></div></div>
      <div className="qualification-grid">{qualifications.map((qualification) => <article className="qualification-card" key={qualification.title}><span className="credential-icon" aria-hidden="true">✓</span><h3>{qualification.title}</h3><p>{qualification.text}</p></article>)}</div>
    </div></section>
    <section className="section"><div className="container paper-card"><span className="credential-icon" aria-hidden="true">▤</span><div><span className="eyebrow">Artigo científico</span><h2>Produção científica</h2><p>A Dra. Nicole é autora de artigo científico publicado em revista internacional.</p></div></div></section>
    <section className="section section-warm"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">O consultório</span><h2>Estrutura e ambiente do consultório</h2></div></div>
      <div className="clinic-gallery"><ClinicPhoto src="/images/recepcao.jpg" label="Recepção acolhedora" /><ClinicPhoto src="/images/sala-atendimento.jpg" label="Sala de atendimento" /><ClinicPhoto src="/images/fachada.jpg" label="Fachada e acesso" /></div>
    </div></section>
    <section className="section"><div className="container about-closing"><h2>Agende uma conversa e avaliação inicial</h2><p>{clinic.hours}, em {clinic.city}.</p><div className="hero-actions"><Link className="button" to="/agendamento">Solicitar agendamento</Link><Link className="button button-secondary" to="/atendimentos">Ver atendimentos</Link></div></div></section>
  </>;
}
