---
mot: "SSG"
titre: "Génération statique"
niveau: 3
voir_aussi: [ISR, ISLAND]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/SSG
defis:
  - reponse: vrai
    affirmation: "Le SSG déplace le calcul du rendu du visiteur vers le moment du build."
    explication: "Le rendu se fait une fois, pas à chaque visite."
    phrase: "Le SSG déplace le calcul du rendu du visiteur vers le moment du build."
  - reponse: faux
    affirmation: "Un site généré recalcule chaque page à chaque visite."
    explication: "Un site généré se sert depuis un CDN, sans processus de rendu en production."
    phrase: "Un site généré se sert depuis un CDN, sans processus de rendu en production."
---

## Définition

La **génération statique** (SSG) produit toutes les pages HTML pendant le build, avant toute visite. Le serveur se contente alors de renvoyer des fichiers déjà prêts.

## Analogie

Comme un livre imprimé : le texte est figé à l'impression, il n'y a plus rien à calculer à la lecture.

## En pratique

```bash
npx astro build
ls dist/
```

## Pièges courants

- Les données qui changent souvent demandent un nouveau build ou une régénération.
- Un site statique n'a pas de logique serveur par défaut, comme un panier.

## À retenir

- Le SSG déplace le calcul du rendu du visiteur vers le moment du build.
- Un site généré se sert depuis un CDN, sans processus de rendu en production.
