import { useState } from 'react'; // useState mantém os campos e erros sincronizados com a tela.
import { Link } from 'react-router-dom'; // Link oferece retorno à página inicial.
import { clinic } from '../data/site.js'; // Contatos ficam centralizados em um módulo.
import { PageIntro, WhatsAppIcon } from '../components/Shared.jsx'; // Reutiliza o título e a marca do WhatsApp.

// Appointment prepara uma solicitação para a pessoa revisar e enviar pelo WhatsApp.
export default function Appointment() {
  const emptyForm = { name: '', phone: '', period: '', reason: '' };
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
    if (form.name.trim().split(/\s+/).filter(Boolean).length < 2) nextErrors.name = 'Informe seu nome completo.';
    if (form.phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Informe um número de WhatsApp ou telefone com DDD.';
    if (!form.period) nextErrors.period = 'Escolha uma preferência de período.';
    if (!form.reason) nextErrors.reason = 'Selecione o motivo geral do contato.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setWhatsappUrl('');
      return;
    }

    const periodLabels = {
      'weekdays-morning': 'Segunda a sexta, manhã (9h às 12h)',
      'weekdays-afternoon': 'Segunda a sexta, tarde (13h às 18h)',
      saturday: 'Sábado (9h às 18h)',
      any: 'Qualquer período disponível',
    };
    const message = [
      'Olá, vim pelo site da Dra. Nicole Domingues e gostaria de solicitar um agendamento.',
      `Nome: ${form.name.trim()}`,
      `Telefone/WhatsApp: ${form.phone.trim()}`,
      `Preferência: ${periodLabels[form.period]}`,
      `Motivo geral: ${form.reason}`,
    ].join('\n');

    setWhatsappUrl(`${clinic.whatsappBaseLink}?text=${encodeURIComponent(message)}`);
  }

  return <>
    <PageIntro eyebrow="Agendamento" title="Solicitar agendamento" description="Informe seus dados e sua preferência de período. A equipe confirmará o horário pelo WhatsApp." />
    <section className="section"><div className="container appointment-layout">
      <div>
        {whatsappUrl ? <div className="success-notice" role="status"><span aria-hidden="true">✓</span><div><strong>Seu pedido está pronto.</strong><p>Abra o WhatsApp para revisar a mensagem e enviá-la à equipe. O horário só fica confirmado após a resposta da clínica.</p><a className="button button-secondary button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon />Abrir WhatsApp e enviar pedido</a><button className="text-button" type="button" onClick={() => setWhatsappUrl('')}>Editar solicitação</button></div></div> : <form className="request-form" onSubmit={handleSubmit} noValidate>
          <label>Nome completo *<input name="name" autoComplete="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'appointment-name-error' : undefined} />{errors.name && <span className="field-error" id="appointment-name-error">{errors.name}</span>}</label>
          <label>Telefone ou WhatsApp *<input name="phone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" value={form.phone} onChange={handleChange} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'appointment-phone-error' : undefined} />{errors.phone && <span className="field-error" id="appointment-phone-error">{errors.phone}</span>}</label>
          <label>Preferência de dia ou período *<select name="period" value={form.period} onChange={handleChange} aria-invalid={Boolean(errors.period)} aria-describedby={errors.period ? 'appointment-period-error' : undefined}><option value="">Selecione uma preferência</option><option value="weekdays-morning">Segunda a sexta — manhã (9h às 12h)</option><option value="weekdays-afternoon">Segunda a sexta — tarde (13h às 18h)</option><option value="saturday">Sábado (9h às 18h)</option><option value="any">Qualquer período disponível</option></select><small>Preferência sujeita à confirmação da agenda pela clínica.</small>{errors.period && <span className="field-error" id="appointment-period-error">{errors.period}</span>}</label>
          <label>Motivo geral do contato *<select name="reason" value={form.reason} onChange={handleChange} aria-invalid={Boolean(errors.reason)} aria-describedby={errors.reason ? 'appointment-reason-error' : undefined}><option value="">Selecione o motivo geral</option><option>Avaliação odontológica inicial</option><option>Prevenção / limpeza</option><option>Atendimento infantil (Odontopediatria)</option><option>Urgência odontológica / dor</option><option>Lentes, facetas ou harmonização orofacial</option><option>Outro atendimento</option></select>{errors.reason && <span className="field-error" id="appointment-reason-error">{errors.reason}</span>}</label>
          <p className="form-note">Ao continuar, seus dados serão organizados numa mensagem do WhatsApp. Você poderá revisar e enviar. Não informe detalhes médicos ou histórico clínico.</p>
          <button className="button" type="submit">Preparar solicitação no WhatsApp</button>
        </form>}
      </div>
      <aside className="side-note"><span className="eyebrow">Quer conversar agora?</span><h2>Você também pode chamar no WhatsApp.</h2><p>Fale diretamente com a equipe para tirar dúvidas iniciais.</p><a className="button button-secondary button-whatsapp" href={clinic.whatsappLink} target="_blank" rel="noreferrer"><WhatsAppIcon />Continuar pelo WhatsApp</a><p className="hours-line">{clinic.city} · {clinic.hours}</p></aside>
    </div></section>
    <div className="container appointment-back"><Link className="text-link" to="/">← Voltar ao início</Link></div>
  </>;
}
