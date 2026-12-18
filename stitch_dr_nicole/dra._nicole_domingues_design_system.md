---
name: "Acolhimento Editorial — Dra. Nicole Domingues"
description: "Identidade visual acolhedora, humana e confiável para o consultório odontológico da Dra. Nicole Domingues em Pinhalzinho - SP."
---

## Overview

O sistema visual **Acolhimento Editorial** foi projetado para transmitir calma, clareza e confiança a pacientes — especialmente pessoas que chegam pelo Instagram pelo celular ou que sentem ansiedade antes de uma consulta odontológica. A estética combina uma base marfim quente com tons profundos de ameixa (autoridade serena) e verde-sálvia suave (cuidado e saúde), apoiada por tipografia humanista de alta legibilidade e amplo respiro entre seções.

- **Personalidade:** Acolhedora, clara, transparente e profissional.
- **Público-alvo:** Adultos, pais ou responsáveis em busca de odontopediatria e pacientes interessados em prevenção, tratamentos clínicos e harmonização orofacial em Pinhalzinho - SP e região.
- **Estilo:** Minimalismo orgânico e editorial, com superfícies tonais suaves, cantos arredondados táteis e hierarquia escaneável sem ruído visual ou promessas comerciais.

### Do's and Don'ts

- **Use** linguagem direta, empática e em português do Brasil, sempre condicionando indicações de tratamento à avaliação odontológica.
- **Use** espaços reservados claramente identificados para fotos reais da profissional, do consultório e depoimentos aprovados.
- **Nunca** invente depoimentos, avaliações, preços, convênios, horários disponíveis ou resultados garantidos.
- **Nunca** use imagens odontológicas intimidantes, fotos de "antes e depois", excesso de dourado ou jargões de urgência comercial.

## Colors

A paleta combina **Ameixa Profunda** (`primary`) para transmitir serenidade e confiança clínica, **Verde-Sálvia** (`secondary`) como acento de cuidado e bem-estar, e uma superfície **Marfim Quente** (`surface`) que reduz a frieza hospitalar tradicional.

- **Primary:** Ações principais ("Solicitar agendamento"), cabeçalhos de destaque e âncoras de navegação.
- **Secondary:** Ações de contato direto ("Falar pelo WhatsApp"), selos informativos e indicadores de acolhimento.
- **Surface:** Camadas tonais quentes (`surface`, `surface-container-low`, `surface-container`) que criam profundidade sem depender de bordas pesadas.

```yaml
colors:
  primary: "#41172B"
  on-primary: "#FFFFFF"
  primary-container: "#5B2C41"
  on-primary-container: "#FFECF1"
  secondary: "#2D5A50"
  on-secondary: "#FFFFFF"
  secondary-container: "#D6EFE7"
  on-secondary-container: "#143830"
  tertiary: "#4A5D46"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#DCE8D8"
  on-tertiary-container: "#1E2E1B"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
  success: "#1F5E3B"
  on-success: "#FFFFFF"
  success-container: "#D3F0DE"
  on-success-container: "#0B331C"
  background: "#FCF9F7"
  on-background: "#1B1C1B"
  surface: "#FCF9F7"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F6F3F1"
  surface-container: "#F0EDEB"
  surface-container-high: "#EAE8E6"
  surface-container-highest: "#E5E2E0"
  on-surface: "#1B1C1B"
  surface-variant: "#F1DEE3"
  on-surface-variant: "#504348"
  outline: "#827378"
  outline-variant: "#D4C2C7"
```

## Typography

A tipografia combina **Crimson Pro** nos títulos (calor editorial e elegância humana) com **Commissioner** no corpo e na interface (traços abertos e excelente legibilidade em telas pequenas com acentuação em português) e **Source Code Pro** para dados práticos como CEP, telefone e horários.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Commissioner"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

O layout segue uma grade fluida em dispositivos móveis (390px, margem lateral de 20px) e grade centralizada com largura máxima de `1200px` no desktop (1280px, 12 colunas com espaçamento de 24px). A escala de espaçamento parte de uma unidade base de `4px`, priorizando respiro generoso entre blocos de conteúdo para facilitar a leitura rápida.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  page-x-mobile: 20px
  page-x-desktop: 32px
```

## Elevation & Depth

A hierarquia visual é construída principalmente por **camadas tonais** (`surface` → `surface-container-low` → `surface-container-lowest`) combinadas com bordas sutis de `1px` em `outline-variant` e sombras ambientais muito difusas apenas em cartões interativos, modais e barras fixas de ação no mobile.

## Shapes

Formas orgânicas e táteis que suavizam a experiência clínica: botões principais em formato pílula (`9999px`), cartões de conteúdo com cantos generosos (`24px`), campos de formulário confortáveis (`16px`) e pequenos selos informativos (`12px`).

```yaml
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

As transições são serenas e previsíveis, sem animações decorativas contínuas. Mudanças de estado em botões e campos respondem rapidamente; painéis expansíveis (acordeões de atendimento e menu mobile) desaceleram suavemente para transmitir cuidado.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tom de voz:** Acolhedor, claro, respeitoso e direto ("Atendimento com conversa, escuta e cuidado em cada etapa"). Evita termos alarmistas, gírias de vendas ou promessas de resultado.
- **Capitalização:** Sentence case em títulos, botões e itens de menu.
- **Rótulos de ação:** Verbos claros que descrevem o destino ("Falar pelo WhatsApp", "Solicitar agendamento", "Ligar para o consultório", "Ver todos os atendimentos").
- **Estados e validações:** Mensagens de erro posicionadas junto ao campo correspondente, explicando com gentileza o que precisa ser preenchido. Formulários nunca solicitam dados clínicos sensíveis.
- **Formatação:** Telefone `(11) 94532-5894`, CEP `12995-000`, horário `Segunda a sábado, das 9h às 18h`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
