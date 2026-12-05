# Badminton.ASV — Site Oficial

Site institucional e de captação de apoio/patrocínio para a equipe de badminton da **Associação Filantrópica Arte Salva Vidas (AFASV)**, no Caju, Rio de Janeiro/RJ (`CNPJ 28.786.425/0001-97`).

## Estrutura do Projeto (Modular + Cloudflare Pages)

```text
Site Badminton.asv/
├── public/                        # Diretório pronto para deploy na Cloudflare Pages
│   ├── index.html                 # Página principal (HTML5 semântico, SEO, Open Graph, JSON-LD)
│   ├── 404.html                   # Página de erro personalizada
│   ├── _headers                   # Cabeçalhos de cache e segurança para Cloudflare Pages
│   ├── _redirects                 # Redirecionamentos de rotas curtas para seções
│   ├── robots.txt                 # Diretivas para mecanismos de busca
│   ├── site.webmanifest           # Manifesto PWA com ícones 192×192 e 512×512
│   └── assets/
│       ├── css/
│       │   ├── tokens.css         # Tokens de design (cores, tipografia, espaçamento, tema)
│       │   ├── base.css           # Reset, foco acessível, superfícies e botões
│       │   └── components/        # CSS separado por componente (header, hero, results, about, values, gallery, support, plans, contact, footer, proposal-print)
│       ├── js/
│       │   ├── main.js            # Orquestrador ES Module
│       │   ├── data/album.js      # Lista das 24 fotos do álbum
│       │   └── components/        # Módulos independentes (navigation, podium, support-selector, gallery-lightbox, contact-form, clipboard)
│       └── images/                # Imagens otimizadas, ícones PWA e subpasta album/
├── .gitignore                     # Mantém arquivos brutos fora do repositório de deploy
├── FTS ALTA RESOLUÇÃO/            # Arquivo original em alta resolução (não vai para produção)
├── _legacy/                       # Arquivo monolítico original preservado para referência
└── README.md                      # Documentação do projeto e guia de publicação
```

## Publicação na Cloudflare Pages

O site não precisa de bundler nem etapa de build:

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

- **Números do pódio (`public/index.html`, `#resultados`)**: atualize os valores exibidos e o atributo `data-count="..."` (total `82`, `19`, `32`, `31`), `--h` nas colunas e o `aria-label`.
- **Ficha institucional (`public/index.html`, `#equipe` `.facts`)**: edite a lista `<dl class="facts">` para acrescentar treinador, atletas ativos ou nomes dos campeonatos.
- **Valores dos planos (`public/index.html`, `#planos`)**: os valores (`R$ 50`, `R$ 150`, `R$ 300`) estão marcados com o comentário `VALORES EDITÁVEIS`.
- **Galeria e Álbum (`public/assets/js/data/album.js`)**: salve novas imagens otimizadas em `public/assets/images/album/` e adicione novos itens `{ src, alt, credit }` no array `ALBUM_ITEMS`.

## Visualização local

Por usar ES Modules (`<script type="module">`), visualize sempre via servidor HTTP local (não via `file://`):

```bash
npx serve public
```
