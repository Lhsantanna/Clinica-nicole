// Manter os dados em um módulo único evita repetição e facilita correções futuras.
const whatsappMessage = 'Olá, vim pelo site da Dra. Nicole Domingues e gostaria de mais informações sobre os atendimentos e agendamento.'; // Texto inicial sugerido, que a pessoa pode editar antes de enviar.
const developerWhatsAppMessage = 'Olá, LHSoluDev! Conheci seu trabalho pelo site da Dra. Nicole Domingues e gostaria de criar ou melhorar um site para o meu negócio. Podemos conversar sobre meu projeto e uma proposta?'; // Mensagem inicial para contatos que chegam pelo crédito do rodapé.
const clinicWhatsAppBase = 'https://wa.me/5511945325894'; // Número de destino usado para mensagens do site.

export const clinic = {
  name: 'Dra. Nicole Domingues', // Nome profissional usado no site.
  role: 'Cirurgiã-dentista', // Profissão informada no site original.
  phone: '(11) 94532-5894', // Telefone mostrado à pessoa visitante.
  phoneLink: 'tel:+5511945325894', // Link de ligação reconhecido por celulares.
  whatsappBaseLink: clinicWhatsAppBase, // Base usada quando os formulários montam uma mensagem personalizada.
  whatsappLink: `${clinicWhatsAppBase}?text=${encodeURIComponent(whatsappMessage)}`, // Abre o WhatsApp com mensagem inicial pronta, sem enviá-la automaticamente.
  developerWhatsAppLink: `https://wa.me/5511970287704?text=${encodeURIComponent(developerWhatsAppMessage)}`, // Leva os contatos da assinatura LHSoluDev ao WhatsApp profissional.
  email: 'Nicolecdomingues@gmail.com', // E-mail de contato informado no site.
  emailLink: 'mailto:Nicolecdomingues@gmail.com', // Abre o aplicativo de e-mail.
  instagram: 'https://www.instagram.com/dranicoledomingues/', // Perfil oficial indicado no protótipo Stitch.
  hours: 'Segunda a sábado, das 9h às 18h', // Horário informado no site original.
  address: 'Rua Diogenes Domingues de Godoi, 250 - Jardim do Limão, Pinhalzinho - SP, 12995-000', // Endereço atualizado conforme o preview do Stitch.
  city: 'Pinhalzinho - SP', // Localidade atualizada conforme o preview do Stitch.
};

// Categorias organizam os procedimentos e permitem que a página use acordeões.
export const treatments = [
  { title: 'Prevenção', description: 'Acompanhamento regular para manter dentes e gengivas saudáveis.', icon: '✳', image: '/images/consulta-prevencao.jpg', items: ['Profilaxia', 'Aplicação de flúor e selantes', 'Orientação de higiene bucal', 'Avaliação clínica e evidenciação de placa'] },
  { title: 'Dentística', description: 'Recuperação da função e da estrutura dos dentes.', icon: '◌', image: '/images/procedimento-dentistica.jpg', items: ['Restaurações em resina', 'Tratamento de cárie', 'Troca de restaurações', 'Reconstrução dental'] },
  { title: 'Periodontia', description: 'Cuidado com a saúde da gengiva e dos tecidos de suporte.', icon: '⌁', image: '/images/orientacao-periodontia.jpg', items: ['Raspagem', 'Alisamento radicular', 'Tratamento de gengivite', 'Manutenção periodontal'] },
  { title: 'Endodontia', description: 'Tratamentos voltados à preservação do dente comprometido.', icon: '⌇', image: '/images/avaliacao-endodontia.jpg', items: ['Tratamento e retratamento de canal', 'Curativo intracanal'] },
  { title: 'Cirurgias', description: 'Procedimentos cirúrgicos conduzidos com atenção e tranquilidade.', icon: '＋', image: '/images/avaliacao-cirurgia.jpg', items: ['Extração de dentes permanentes e decíduos', 'Remoção de restos radiculares', 'Incisão e drenagem de abscessos'] },
  { title: 'Odontopediatria', description: 'Acompanhamento infantil com paciência e ambiente acolhedor.', icon: '♡', image: '/images/odontopediatria.jpg', items: ['Atendimento infantil', 'Restauração em dentes de leite', 'Aplicação de flúor', 'Extração de dentes decíduos'] },
  { title: 'Urgência odontológica', description: 'Atenção para quadros de dor ou imprevistos dentários.', icon: '✦', image: '/images/avaliacao-cirurgia.jpg', items: ['Atendimento de dor dentária', 'Tratamento de abscessos', 'Ajuste oclusal', 'Reparo de restaurações fraturadas'] },
  { title: 'Lentes e facetas em resina', description: 'Planejamento estético em resina após avaliação clínica.', icon: '◇', image: '/images/sorriso-estetico.jpg', items: ['Lentes e facetas em resina (mediante avaliação odontológica)'] },
  { title: 'Harmonização orofacial', description: 'Procedimentos realizados conforme indicação após avaliação.', icon: '○', image: '/images/harmonizacao-orofacial.jpg', items: ['Toxina botulínica', 'Preenchedores'] },
];

// Formação fica separada do layout para manter o JSX mais fácil de ler.
export const qualifications = [
  { title: 'Endodontia', text: 'Pós-graduação em Endodontia (tratamento de canal).' },
  { title: 'Dentística', text: 'Pós-graduação em Dentística, área relacionada a restaurações.' },
  { title: 'Harmonização orofacial', text: 'Pós-graduação em toxina botulínica e preenchedores faciais.' },
];

// Estes depoimentos são transcritos do protótipo Stitch e seguem como conteúdo editável.
export const testimonials = [
  { name: 'Arthur Veronesi', source: 'Avaliação no Google', quote: 'Gostaria de registrar minha total satisfação com o atendimento da minha dentista. Trata-se de uma profissional extremamente competente, dedicada e atenciosa, que demonstra profundo conhecimento técnico e muita segurança em todos os procedimentos realizados. Desde a primeira consulta, fui muito bem acolhido(a), com explicações claras e detalhadas sobre cada etapa do tratamento, o que me trouxe muita confiança e tranquilidade. Além disso, seu cuidado com o bem-estar do paciente e sua postura sempre gentil fazem toda a diferença na experiência. Destaco também o compromisso com a qualidade, a pontualidade e a organização do atendimento, sempre prezando pelo melhor resultado possível. É nítido o quanto ela exerce sua profissão com ética, responsabilidade e paixão. Recomendo fortemente seus serviços a qualquer pessoa que esteja em busca de uma profissional de excelência na área odontológica.' },
  { name: 'Daniele Lima', source: 'Avaliação no Google', quote: 'Quero deixar aqui minha avaliação e agradecimento por todo o atendimento. Uma profissional excelente, muito atenciosa, cuidadosa e extremamente competente no que faz. Desde o primeiro momento, transmite segurança e confiança, explicando … Mais' },
  { name: 'Bruna Montero', source: 'Avaliação no Google', quote: 'Excelente profissional, muito segura do que faz! Tive um atendimento impecável desde o agendamento até o pós procedimento. Consultório organizado, limpo, Dra sempre muito atenciosa em todos os detalhes e preocupada com meu bem-estar. Recomendo.' },
];
