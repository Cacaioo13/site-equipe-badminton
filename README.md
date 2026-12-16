# Badminton.ASV — Site Oficial

Site institucional e de captação de apoio/patrocínio para a equipe de badminton da **Associação Filantrópica Arte Salva Vidas (AFASV)**, no Caju, Rio de Janeiro/RJ (`CNPJ 28.786.425/0001-97`).

## Estrutura do Projeto (Multipágina + Cloudflare Pages)

```text
Site Badmintonasv/
├── public/                        # Diretório pronto para deploy na Cloudflare Pages
│   ├── index.html                 # Início: Hero, Resultados (Pódio + Balanço 2026), A equipe, Valores e Desafio
│   ├── galeria/index.html         # Galeria: Mosaico, álbum filtrável de 24 fotos e lightbox
│   ├── apoie/index.html           # Como apoiar: Vakinha, Pix e frentes de doação direta
│   ├── empresas/index.html        # Empresas: Cotas mensais, proposta sob medida e PDF imprimível
│   ├── contato/index.html         # Contato: Formulário PF/PJ, WhatsApp, telefone, e-mail e endereço
│   ├── 404.html                   # Página de erro personalizada
│   ├── _headers                   # Cabeçalhos de cache e segurança para Cloudflare Pages
│   ├── _redirects                 # Redirecionamentos de rotas curtas (/resultados, /equipe, /vakinha, /planos)
│   ├── robots.txt                 # Diretivas para mecanismos de busca
│   ├── sitemap.xml                # Mapa do site com todas as páginas
│   ├── site.webmanifest           # Manifesto PWA com ícones 192×192 e 512×512
│   └── assets/
│       ├── css/
│       │   ├── tokens.css         # Tokens de design (cores, tipografia, espaçamento, tema)
│       │   ├── base.css           # Reset, foco acessível, superfícies e botões
│       │   ├── components/        # CSS por componente (header, page-hero, hero, results, about, values, gallery, support, vakinha, plans, contact, footer, proposal-print)
│       │   └── pages/             # CSS específico por página (home, galeria, apoie, empresas, contato)
│       ├── js/
│       │   ├── main.js            # Orquestrador dos componentes carregados em cada página
│       │   ├── data/album.js      # Lista categorizada das 24 fotos do álbum
│       │   └── components/        # Scripts independentes (navigation, podium, about, support-selector, gallery-lightbox, contact-form, clipboard)
│       └── images/                # Imagens otimizadas, ícones PWA e subpasta album/
├── .gitignore                     # Mantém arquivos brutos fora do repositório de deploy
├── _legacy/                       # Arquivo monolítico original preservado para referência
└── README.md                      # Documentação do projeto e guia de publicação
```

## Publicação na Cloudflare Pages

O site é estático e não precisa de bundler nem etapa de build:

### Opção A — Via GitHub / GitLab (recomendado)
1. Conecte o repositório no painel da **Cloudflare Pages**.
2. Em **Build settings**:
   - **Framework preset:** `None`
   - **Build command:** *(deixe em branco)*
   - **Build output directory:** `public`
3. Clique em **Save and Deploy**. Os arquivos `public/_headers` e `public/_redirects` serão aplicados automaticamente pela Cloudflare.

### Opção B — Upload direto (sem Git)
- No painel da Cloudflare Pages (**Create application → Pages → Upload assets**) ou via CLI (`npx wrangler pages deploy public`), envie apenas a pasta **`public/`**.

## Como atualizar conteúdos

- **Números do pódio e Balanço 2026 (`public/index.html` e `public/assets/js/components/podium.js`)**: atualize `PODIUM_DATASETS` e os dados de categorias, modalidades e competições dentro de `#resultados`.
- **Galeria e Álbum (`public/assets/js/data/album.js`)**: salve novas imagens otimizadas em `public/assets/images/album/` e adicione novos itens `{ src, alt, credit, category }` em `ALBUM_ITEMS`.
- **Valores das cotas (`public/empresas/index.html`)**: atualize os valores (`R$ 100`, `R$ 180`, `R$ 300`) tanto nos cards quanto na folha de impressão `.proposal-sheet`.

## Visualização local

As páginas usam caminhos relativos e `<script defer>`, funcionando ao abrir `public/index.html` diretamente no navegador ou via servidor HTTP local:

```bash
npx serve public
```
