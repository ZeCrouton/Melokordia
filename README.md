# Melokordia

Application web pour apprendre la guitare acoustique depuis zéro, en pratiquant.
Gratuite, sans publicité, sans compte : la progression reste sur l'appareil.

## Développement

```bash
npm install
npm run dev      # serveur local
npm test         # tests unitaires
npm run build    # build de production (dossier dist/)
```

## Déploiement

Poussé sur `main`, le workflow `.github/workflows/deploy.yml` construit et publie sur GitHub Pages.
Réglage à faire une fois : *Settings > Pages > Source : GitHub Actions*.

Chemins relatifs (`base: ./`) : le site fonctionne quelle que soit la casse du nom du dépôt (`/Melokordia/`).

## Sons

Vrais enregistrements de guitare dans `public/sons/`, retouchés (coupe, accord, volume). Chaque dossier contient sa licence.

- `acier/` : Gary Campion (FlameStudios) et FreePats, GPL 3 ou ultérieure avec exception
- `nylon/` : quartertone (CC BY 4.0), préparés par Nicholaus Brosowsky (CC BY 3.0)

## Structure

```
src/
  app/          routes et mise en page
  components/   éléments réutilisables
  features/     écrans (accueil, parcours, exercices, progrès, réglages)
  content/      univers, notes, doigts
  engine/       niveaux, statistiques
  storage/      IndexedDB, format des sauvegardes (export/import JSON)
  state/        état global
```
