import { clinic } from '../data/site.js'; // Contatos da responsável ficam em uma única fonte.
import { Link } from 'react-router-dom'; // Link retorna à página inicial sem recarregar.
import { PageIntro } from '../components/Shared.jsx'; // Mantém o mesmo padrão das outras páginas.

// Privacy explica, em linguagem simples, como os formulários atuais funcionam.
export default function Privacy() {
  return <>
    <PageIntro eyebrow="Privacidade" title="Privacidade e dados de contato" description="Estas informações descrevem o funcionamento atual deste site e dos formulários de contato." />
    <section className="section"><div className="container narrow privacy-copy">
      <h2>Quem atende às solicitações</h2>
      <p>A clínica da Dra. Nicole Domingues recebe as solicitações de contato. Para dúvidas sobre seus dados ou sobre uma mensagem enviada, fale pelo <a href={clinic.emailLink}>{clinic.email}</a> ou telefone <a href={clinic.phoneLink}>{clinic.phone}</a>.</p>

      <h2>Quais informações são usadas e por quê</h2>
      <p>Os formulários podem incluir nome, telefone ou WhatsApp, preferência de período, motivo geral do contato e a mensagem que você escrever. Essas informações são usadas para preparar uma solicitação de atendimento ou responder à sua mensagem. Não informe sintomas detalhados, histórico médico ou outros dados clínicos nos formulários.</p>

      <h2>O que acontece quando você envia um formulário</h2>
      <p>Este site não envia os campos preenchidos a um sistema ou banco de dados da clínica. Ao continuar, seus dados são colocados em uma mensagem pré-preenchida do WhatsApp. Você poderá revisar o texto e só o enviará à clínica se tocar em enviar no WhatsApp. Depois disso, a conversa é tratada pela clínica e pelo WhatsApp conforme seus próprios procedimentos e políticas.</p>

      <h2>Serviços externos</h2>
      <p>Este site incorpora conteúdo do Instagram, carrega fontes do Google e apresenta um mapa do Google Maps. Esses serviços podem receber dados técnicos do navegador quando seus conteúdos são carregados ou utilizados, segundo as políticas de cada fornecedor.</p>

      <h2>Seus pedidos sobre dados</h2>
      <p>Você pode entrar em contato pelos canais acima para solicitar informações ou exercer direitos relacionados aos seus dados, como acesso e correção, além de outros previstos para cada situação. A <a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados-1/direito-dos-titulares" target="_blank" rel="noreferrer">ANPD explica os direitos dos titulares de dados pessoais</a>.</p>
      <Link className="text-link" to="/">← Voltar ao início</Link>
    </div></section>
  </>;
}
