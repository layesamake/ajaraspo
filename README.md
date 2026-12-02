# RASPOS — Revue Africaine de Science Politique et Sociale

Site de la revue de l'Association des Juristes Africains (AJA), publié sur https://aja-raspos.com.

## Technique

- [Astro](https://astro.build) : site statique (pages HTML générées à l'avance).
- Contenus : `src/data/publications.json` pour l'instant ; ils viendront du CMS Sanity à l'étape 2
  (seul `src/lib/content.ts` changera).
- Recherche : [Pagefind](https://pagefind.app), index généré au build.
- Hébergement : OVH mutualisé (offre Perso), dossier `0athwpqn95` du multisite.
- Mise en ligne : `.github/workflows/deploy.yml` (build puis SFTP), dès que les secrets OVH sont créés.

## Commandes

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # site + index de recherche dans dist/
npm run preview   # sert dist/
npm run check     # vérification des types
```

## Thème

Couleurs tirées de la couverture du N°9 (`src/styles/global.css`). L'orange vif `#e8730c` sert
uniquement de décor : pour du texte sur fond clair, utiliser `--orange-texte` (`#a84c08`).
