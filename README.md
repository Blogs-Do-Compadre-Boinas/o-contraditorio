# o-contraditorio

Portal editorial da **Compadre Boinas**, feito em Astro (PT, EN, DE, NL, ES).

- Publicacao: Cloudflare Pages (projeto `o-contraditorio`)
- Site: https://o-contraditorio.pages.dev
- Codigo: https://github.com/Blogs-Do-Compadre-Boinas/o-contraditorio

## Desenvolvimento

```
npm install
npm run dev
```

## Build

```
npm run build
```

## Publicar

```
.\publicar.ps1
```

O script faz `npm run build` e `wrangler pages deploy dist --project-name=o-contraditorio`.