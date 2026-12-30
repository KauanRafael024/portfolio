# Portfólio Profissional — Kauan Rafael

Portfólio pessoal desenvolvido com **HTML5**, **CSS3** e **JavaScript puro** (sem frameworks), com tema escuro, destaques em dourado (`#ffbf00`) e botões do WhatsApp em verde (`#25D366`).

## Seções da página

1. **Início (`#hero`)** — Apresentação principal, selo de destaque, foto com cards flutuantes e atalhos para WhatsApp, Premiações e Palestras.
2. **Sobre Mim (`#sobre`)** — Foto de perfil à esquerda e resumo profissional à direita, com botão para download do currículo em PDF e link para contato.
3. **Premiações (`#premiacoes`)** — Conquista de 1º lugar no **Empreenda Senac 2025** com o projeto **Marmita Aqui**, lista de responsabilidades e galeria de fotos com ampliação em tela cheia.
4. **Palestras (`#palestras`)** — Ciclo de **7 palestras** no Senac São Bernardo do Campo (16/03 e 06/04) e Senac Jabaquara (18/03, 19/03 e 24/03), com galeria fotográfica.
5. **Projetos (`#projetos`)** — Grid responsivo (3 colunas no desktop, 2 no tablet, 1 no mobile) com:
   - **BritOps** — Sistema web para controle de inventário de TI, solicitações de equipamentos, gestão de usuários, departamentos e fornecedores ([acessar](https://britopsinv.social-networking.me/paginas/index.php)).
   - **Marcenaria Lajes** — Site institucional de móveis planejados e design personalizado com carrossel, sobre, projetos, avaliações e contato via WhatsApp ([acessar](https://kauanrafael024.github.io/marcenaria_lajes/)).
   - **Mercado Raro** — E-commerce de itens raros e de colecionador desenvolvido em HTML, CSS, JavaScript, PHP e MySQL ([acessar](https://mercadoraro.ifree.page/paginas/index/index.php)).
6. **Experiência (`#experiencias`)** — Linha do tempo com a trajetória de *Jovem Aprendiz em TI* até a efetivação como *Assistente de Suporte Técnico*.
7. **Formação (`#formacao`)** — Grid 2×2 com cards de formação acadêmica e técnica (*Ciência da Computação*, *Técnico em Informática*, *Técnico em Administração* e *Ensino Médio*).
8. **Habilidades (`#habilidades`)** — Cards centralizados cobrindo suporte técnico, infraestrutura e redes, administração do Office / Microsoft 365, automação com Blip, desenvolvimento web/software, bancos de dados e Docker, onboarding/segurança e oratória.
9. **Contato (`#contato`)** — Canais diretos para WhatsApp e e-mail, além do botão fixo do WhatsApp no canto inferior direito.

## Funcionalidades

- **Menu responsivo animado**: barra completa no desktop e menu hambúrguer (3 traços) a partir de telas de tablet (`≤ 1024px`), com animação de entrada/saída, transformação do ícone em **X** e fechamento ao clicar em um link ou fora do menu.
- **Indicador de seção ativa**: destaca automaticamente no menu a seção visível durante a rolagem.
- **Lightbox em tela cheia**: clique em qualquer foto das galerias ou imagem de projeto para ampliar, navegar pelas setas (`←` / `→`) ou fechar com `ESC` / clique fora.
- **Responsividade**: layout adaptado para desktop, tablet e celular, incluindo reordenação do Hero e de *Sobre Mim* no mobile (texto → foto → botões empilhados).
- **Currículo em PDF**: download direto a partir da barra de navegação e da seção *Sobre Mim*.

## Estrutura de arquivos

```text
Portifolio/
├── index.html                        # Estrutura semântica das seções e lightbox
├── style.css                         # Tema escuro, variáveis CSS, grids e animações
├── script.js                         # Menu mobile, scroll ativo e lightbox
├── perfil.jpg                        # Foto de perfil exibida na seção Sobre Mim
├── read.md                           # Documentação do projeto
├── curriculo/
│   └── Currículo_kauan_atualizado.pdf
├── empreenda/                        # Fotos do Empreenda Senac 2025
├── imagens/                          # Capturas dos projetos (BritOps, Marcenaria Lajes, Mercado Raro)
└── palestra/                         # Fotos das palestras no Senac
```

> **Observação:** na pasta `imagens/` também existe o arquivo `mercenaria  antes.png`, que no momento contém uma tela de login do BritOps e não está sendo exibido na página.

## Identidade visual

- **Fundo principal:** `#0c0d12` / **Alternado:** `#11131a` / **Cards:** `#141722`
- **Destaque principal:** `#ffbf00`
- **Botões WhatsApp:** `#25D366`
- **Tipografia:** `Open Sans` / `Roboto` / `Noto Rashi Hebrew` (Google Fonts) nos títulos e `Arial` nos textos.

## Como visualizar localmente

Não é necessário instalar dependências nem etapa de build:

1. Abra o arquivo `index.html` diretamente no navegador, **ou**
2. Sirva a pasta com uma extensão como o **Live Server** (VS Code) para recarregamento automático.

## Contato

- **WhatsApp:** (11) 94635-7723
- **E-mail:** kauanrafael024@gmail.com
- **Localização:** Diadema/SP
