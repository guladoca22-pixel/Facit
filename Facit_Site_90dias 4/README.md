# Facit Imóveis · Site Estratégia 90 dias

Site estático com o plano editorial completo dos próximos 90 dias. 100% HTML + CSS + JS puro, sem build step, sem dependência de Node. Qualquer serviço de hospedagem estática roda.

## Estrutura

```
site/
├── index.html      · a página
├── styles.css      · design system (paleta Facit)
├── app.js          · filtros e render das tabelas
├── data.js         · dados (90 posts, 270 storys, 50 roteiros, hashtags)
├── vercel.json     · config Vercel
├── netlify.toml    · config Netlify
└── README.md       · este arquivo
```

## Abrir localmente

Só abrir `index.html` no navegador. Não precisa servidor.

Se quiser um servidor local:
```bash
cd site
python3 -m http.server 8000
# acessa http://localhost:8000
```

## Subir no Vercel (mais simples)

**Via CLI:**
```bash
npm i -g vercel
cd site
vercel         # segue o wizard · primeiro deploy cria o projeto
vercel --prod  # promove pra produção
```

**Via web:**
1. Sobe a pasta `site/` pro GitHub (novo repo).
2. Entra em [vercel.com/new](https://vercel.com/new) · importa o repo.
3. Framework preset: **Other** (site estático). Deixa tudo padrão e clica deploy.

Pra dominio custom: Vercel → Settings → Domains.

## Subir no Netlify

**Arrastar e soltar:**
1. Entra em [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrasta a pasta `site/` inteira.
3. Pronto · Netlify te dá um URL tipo `xxx-yyy.netlify.app`.

**Via Git (melhor pra atualizações):**
1. Sobe `site/` pro GitHub.
2. [app.netlify.com](https://app.netlify.com) · "Add new site" · "Import from Git".
3. Build command: deixa vazio. Publish directory: `.` (ou o nome da pasta).

## Atualizar os dados

Os dados vêm de `data.js`. Pra regenerar a partir do `build_xlsx.py`:

```bash
python3 extract_data.py
```

Isso reescreve `site/data.js` com o conteúdo atualizado.

## Paleta

- Navy #0E3E50 · pilar Imóveis
- Laranja #E27D3C · pilar Educacional (accent geral)
- Verde #3F8E5C · pilar Storytelling
- Amarelo #D9A441 · pilar Engajamento
- Roxo #6E4C9E · pilar Afiliado
- Creme #FAF6F0 · fundo
