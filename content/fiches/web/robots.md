---
mot: ROBOTS
titre: robots.txt
niveau: 3
voir_aussi: []
docs:
- titre: Documentation robots.txt
  url: https://developers.google.com/search/docs/crawling-indexing/robots/intro
defis:
- affirmation: Une page interdite d'exploration peut quand même apparaître dans l'index.
  reponse: vrai
  explication: Le fichier robots.txt est public et ne fait que demander.
  phrase: Le fichier robots.txt est public et ne fait que demander.
- affirmation: Le fichier robots.txt protège efficacement une page secrète.
  reponse: faux
  explication: Utiliser une authentification.
  phrase: 'Protéger une page secrète avec robots.txt : utiliser une authentification.'
---

## Définition

Le fichier robots.txt **indique aux robots d'exploration les chemins à ne pas visiter**. Il se place à la racine du site et limite la charge inutile.

## Analogie

Un panneau « personnel uniquement » sur une porte non verrouillée, les visiteurs polis s'arrêtent.

## En pratique

```text
# fichier /robots.txt
User-agent: *
Disallow: /admin/  # demande de ne pas explorer ce dossier
Sitemap: https://exemple.com/sitemap.xml
```

## Pièges courants

- Protéger une page secrète avec robots.txt : utiliser une authentification.
- Croire que Disallow retire une page de Google : utiliser noindex sur une page explorable.

## À retenir

- Le fichier robots.txt est public et ne fait que demander.
- Il se place à la racine du site.
