import { useState } from 'react'; // useState guarda quais grupos estão expandidos.
import { Link } from 'react-router-dom'; // Link abre a página de solicitação dentro do app.
import { clinic, treatments } from '../data/site.js'; // Dados completos dos nove grupos vêm do módulo de conteúdo.
import { PageIntro } from '../components/Shared.jsx'; // Abertura comum para páginas internas.
import { WhatsAppIcon } from '../components/Shared.jsx'; // Ícone usado na ação de WhatsApp.

// Treatments mantém os controles de expandir e recolher vistos no Stitch.
export default function Treatments() {
  const [openItems, setOpenItems] = useState([]); // Lista de categorias abertas permite expandir mais de uma.

  // Alterna uma categoria sem alterar o estado das demais.
  function toggleItem(index) {
    setOpenItems((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }

  // O controle geral abre todas as categorias ou fecha todas de uma vez.
  function toggleAll() {
    setOpenItems((current) => current.length === treatments.length ? [] : treatments.map((_, index) => index));
  }

  return <>
    <PageIntro eyebrow="Atendimentos" title="Atendimentos odontológicos" description="Organizamos os procedimentos por área de cuidado para facilitar sua busca. Clique em qualquer categoria para expandir os procedimentos realizados." />
    <section className="section"><div className="container">
      <div className="notice-box"><strong>ⓘ Informação importante</strong><p>A indicação de qualquer procedimento depende de avaliação odontológica individualizada realizada em consulta.</p></div>
      <div className="section-heading accordion-heading"><div><span className="eyebrow">Categorias de atendimento</span></div><button className="text-button inline-button" type="button" onClick={toggleAll}>{openItems.length === treatments.length ? 'Recolher todos' : 'Expandir todos'}</button></div>
      <div className="treatment-list">{treatments.map((treatment, index) => {
        const isOpen = openItems.includes(index); // Deriva a aparência e o conteúdo a partir do estado React.
        return <article className={`accordion-card ${isOpen ? 'is-open' : ''}`} key={treatment.title}>
          <h2><button className="accordion-trigger" type="button" aria-expanded={isOpen} onClick={() => toggleItem(index)}><img className="accordion-cover" src={treatment.image} alt="" loading="lazy" /><span className="accordion-copy"><strong>{treatment.title}</strong><small>{treatment.description}</small></span><span className="accordion-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span></button></h2>
          {isOpen && <div className="accordion-content"><ul className="check-list">{treatment.items.map((item) => <li key={item}>{item}</li>)}</ul></div>}
        </article>;
      })}</div>
      <div className="question-cta"><div><h2>Ficou com dúvida sobre algum atendimento?</h2><p>Você pode solicitar um agendamento ou conversar diretamente pelo WhatsApp para tirar dúvidas iniciais.</p></div><div className="hero-actions"><Link className="button" to="/agendamento">Solicitar agendamento</Link><a className="button button-secondary button-whatsapp" href={clinic.whatsappLink} target="_blank" rel="noreferrer"><WhatsAppIcon />Falar pelo WhatsApp</a></div></div>
    </div></section>
  </>;
}
