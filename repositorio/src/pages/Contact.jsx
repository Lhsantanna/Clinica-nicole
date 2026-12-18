import { useState } from 'react'; // useState mantém os campos, erros e mensagem preparada.
import { clinic } from '../data/site.js'; // Reutiliza os dados de contato e endereço.
import { PageIntro, WhatsAppIcon } from '../components/Shared.jsx'; // Componentes compartilhados entre as páginas.

// Contact reúne os canais e prepara mensagens para a equipe receber pelo WhatsApp.
export default function Contact() {
  const emptyForm = { name: '', phone: '', message: '' };
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [whatsappUrl, setWhatsappUrl] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Informe seu nome para podermos retornar.';
    if (form.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    if (!form.message.trim()) nextErrors.message = 'Escreva uma breve mensagem para a equipe.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setWhatsappUrl('');
      return;
    }

    const message = [
      'Olá, vim pelo site da Dra. Nicole Domingues e gostaria de entrar em contato.',
      `Nome: ${form.name.trim()}`,
      `Telefone/WhatsApp: ${form.phone.trim()}`,
      `Mensagem: ${form.message.trim()}`,
    ].join('\n');

    setWhatsappUrl(`${clinic.whatsappBaseLink}?text=${encodeURIComponent(message)}`);
  }

  const mapLink = `https://maps.google.com/?q=${encodeURIComponent(clinic.address)}`;
  const mapEmbedLink = `https://www.google.com/maps?q=${encodeURIComponent(clinic.address)}&output=embed`;

  return <>
    <PageIntro eyebrow="Contato e localização" title="Contato e localização" description="Escolha o canal mais prático para conversar com nossa equipe ou prepare uma mensagem pelo formulário." />
    <section className="section"><div className="container">
      <div className="contact-detail-grid">
        <article className="contact-card"><WhatsAppIcon inverse={false} /><div><h2>Telefone e WhatsApp</h2><a href={clinic.phoneLink}>{clinic.phone}</a></div></article>
        <article className="contact-card"><span className="contact-icon" aria-hidden="true">✉</span><div><h2>E-mail</h2><a href={clinic.emailLink}>{clinic.email}</a></div></article>
        <article className="contact-card"><span className="contact-icon" aria-hidden="true">◷</span><div><h2>Horário</h2><p>{clinic.hours}</p></div></article>
        <article className="contact-card"><span className="contact-icon" aria-hidden="true">⌖</span><div><h2>Endereço</h2><p>{clinic.address}</p></div></article>
      </div>
      <div className="contact-actions"><a className="button button-secondary button-whatsapp" href={clinic.whatsappLink} target="_blank" rel="noreferrer"><WhatsAppIcon />Iniciar conversa pelo WhatsApp</a><a className="text-link" href={clinic.phoneLink}>Ligar para {clinic.phone}</a></div>
      <div className="map-panel"><div className="map-frame"><iframe src={mapEmbedLink} title={`Mapa de localização: ${clinic.address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div><a className="text-link" href={mapLink} target="_blank" rel="noreferrer">Abrir localização no mapa ↗</a></div>
    </div></section>
    <section className="section section-warm"><div className="container contact-form-layout">
      <div><span className="eyebrow">Fale com a clínica</span><h2>Enviar mensagem para a equipe</h2><p>Preencha seus dados para preparar uma mensagem no WhatsApp. Não informe dados clínicos sensíveis.</p></div>
      <div>
        {whatsappUrl ? <div className="success-notice" role="status"><span aria-hidden="true">✓</span><div><strong>Sua mensagem está pronta.</strong><p>Abra o WhatsApp para revisar o texto e enviá-lo à equipe. Nada é enviado até você tocar em enviar no WhatsApp.</p><a className="button button-secondary button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon />Abrir WhatsApp e enviar mensagem</a><button className="text-button" type="button" onClick={() => setWhatsappUrl('')}>Editar mensagem</button></div></div> : <form className="request-form" onSubmit={handleSubmit} noValidate>
          <label>Seu nome *<input name="name" autoComplete="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} />{errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}</label>
          <label>Telefone ou WhatsApp *<input name="phone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" value={form.phone} onChange={handleChange} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'contact-phone-error' : undefined} />{errors.phone && <span className="field-error" id="contact-phone-error">{errors.phone}</span>}</label>
          <label>Mensagem *<textarea name="message" rows="4" value={form.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} />{errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}</label>
          <p className="form-note">Ao continuar, seus dados serão colocados numa mensagem do WhatsApp para você revisar e enviar.</p>
          <button className="button" type="submit">Preparar mensagem no WhatsApp</button>
        </form>}
      </div>
    </div></section>
  </>;
}
