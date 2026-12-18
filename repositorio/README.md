# Site da Dra. Nicole Domingues

Projeto de estudo com Vite, React e React Router. O visual segue o sistema enviado pelo Stitch: ameixa, verde-sálvia, marfim, títulos editoriais e cartões arredondados.

## Como iniciar

1. Instale uma versão atual do Node.js.
2. Abra um terminal nesta pasta.
3. Execute `npm install` para instalar React, Vite e React Router.
4. Execute `npm run dev` e abra o endereço local mostrado no terminal.
5. Execute `npm run build` para gerar os arquivos de produção na pasta `dist`.

## Como estudar o código

- `src/main.jsx` é a entrada: conecta a aplicação React à página HTML.
- `src/App.jsx` declara as rotas e relaciona cada endereço à sua página.
- `src/components/` guarda partes reutilizadas, como cabeçalho, rodapé e CTA.
- `src/pages/` contém uma página por arquivo; isso deixa a leitura e a manutenção mais simples.
- `src/data/site.js` guarda conteúdo repetido, como telefone, endereço e atendimentos.
- `src/styles.css` define tokens visuais, componentes e ajustes para telas menores.
- `useState` aparece no menu, acordeões e formulário para guardar informação que muda na tela.
- `map()` transforma uma lista de dados em componentes; `key` ajuda o React a identificar cada item.
- `Link` e `NavLink` fazem navegação interna sem recarregar o documento.
- `label`, atributos ARIA e foco visível ajudam quem navega por teclado ou tecnologia assistiva.

Os comentários em cada módulo explicam o papel dos trechos e os conceitos React usados, mantendo o código de interface legível. Em projetos reais, comentar cada linha de JSX repetiria o que a sintaxe já mostra; aqui os comentários se concentram no propósito e no problema resolvido.

## Preparar para publicação

- Gere a versão de produção com `npm run build`. Os arquivos publicáveis ficam em `dist/`.
- Publique o conteúdo de `dist/` em uma hospedagem estática. Configure a hospedagem para encaminhar rotas desconhecidas para `index.html`, para que links como `/agendamento` continuem funcionando ao serem abertos diretamente.
- Para a Vercel, use `repositorio` como diretório raiz do projeto, `npm run build` como comando de build e `dist` como diretório de saída. O arquivo `vercel.json` já configura o encaminhamento das rotas do React.
- Os formulários validam os campos e preparam uma mensagem com os dados informados. A pessoa precisa abrir o WhatsApp, revisar e tocar em enviar; o site não envia nem armazena respostas.
- O mapa usa um iframe do Google Maps. O site também incorpora Reels do Instagram e carrega fontes do Google, então esses serviços dependem de conexão e podem aplicar suas próprias políticas.
- Antes de divulgar o endereço, confirme com a clínica o telefone/WhatsApp, endereço, horários, fotos e textos de depoimentos, além da autorização de uso das imagens e avaliações.
- Revise a Política de Privacidade com a responsável pela clínica para que ela reflita os procedimentos reais de atendimento de solicitações e mensagens.
