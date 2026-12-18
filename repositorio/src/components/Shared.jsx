import { Link } from 'react-router-dom'; // Link navega entre páginas sem recarregar.
import { clinic } from '../data/site.js'; // O WhatsApp vem do cadastro único da clínica.

// PageIntro padroniza título e apresentação das páginas internas.
export function PageIntro({ eyebrow, title, description }) {
  return <section className="page-intro"><div className="container narrow"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>;
}

// WhatsAppIcon usa o SVG local da marca e mantém a imagem decorativa fora da leitura assistiva.
export function WhatsAppIcon({ inverse = true }) {
  return <span className={`whatsapp-icon-wrap ${inverse ? 'whatsapp-icon-on-color' : ''}`} aria-hidden="true"><img className="whatsapp-icon" src="/images/whatsapp.svg" alt="" /></span>;
}

// PointerSurface inclina o cartão alguns graus conforme a posição do mouse sem acionar novo render React.
export function PointerSurface({ as: Element = 'div', className = '', children, ...props }) {
  function followPointer(event) {
    if (event.pointerType !== 'mouse') return; // Em telas de toque, não há movimento a acompanhar.
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    const vertical = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    event.currentTarget.style.setProperty('--pointer-rotate-x', `${vertical * -2}deg`);
    event.currentTarget.style.setProperty('--pointer-rotate-y', `${horizontal * 2}deg`);
    event.currentTarget.classList.add('is-pointer-active');
  }

  function resetPointer(event) {
    event.currentTarget.style.removeProperty('--pointer-rotate-x');
    event.currentTarget.style.removeProperty('--pointer-rotate-y');
    event.currentTarget.classList.remove('is-pointer-active');
  }

  return <Element className={`pointer-surface ${className}`} onPointerMove={followPointer} onPointerLeave={resetPointer} {...props}>{children}</Element>;
}

// ContactCta oferece próximos passos consistentes ao final das páginas.
export function ContactCta({ title = 'Vamos conversar?' }) {
  return <section className="contact-cta"><div className="container cta-inner"><div><span className="eyebrow eyebrow-light">Um passo de cada vez</span><h2>{title}</h2><p>Entre em contato para tirar dúvidas ou solicitar um agendamento. A equipe confirma os detalhes com você.</p></div><div className="cta-actions"><Link className="button button-light" to="/agendamento">Solicitar agendamento</Link><a className="button button-outline-light button-whatsapp" href={clinic.whatsappLink} target="_blank" rel="noreferrer"><WhatsAppIcon />Falar pelo WhatsApp</a></div></div></section>;
}

// PortraitPhoto usa o retrato real publicado pela clínica no site atual.
export function PortraitPhoto({ className = '', alt = 'Dra. Nicole Domingues, cirurgiã-dentista', src = '/images/dra-nicole.png' }) {
  return <div className={`portrait-frame ${className}`}><img src={src} alt={alt} loading="lazy" /></div>;
}

// ClinicPhoto mostra as imagens do consultório recuperadas diretamente do Stitch.
export function ClinicPhoto({ label, src, className = '' }) {
  return <PointerSurface as="figure" className={`clinic-photo ${className}`}>
    <img src={src} alt={label} loading="lazy" />
    <figcaption>{label}</figcaption>
  </PointerSurface>;
}

// InstagramReel incorpora o vídeo público e mantém um link alternativo para abri-lo no Instagram.
export function InstagramReel({ url, title, caption }) {
  const shortcode = url.split('/').filter(Boolean).pop();

  return <article className="reel-card">
    <div className="reel-frame">
      <iframe src={`https://www.instagram.com/reel/${shortcode}/embed`} title={title} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen />
    </div>
    <div className="reel-caption"><span className="eyebrow">Vídeo da Dra. Nicole</span><h3>{title}</h3><p>{caption}</p><a className="text-link" href={url} target="_blank" rel="noreferrer">Assistir no Instagram ↗</a></div>
  </article>;
}
