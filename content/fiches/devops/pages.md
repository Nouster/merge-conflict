---
mot: PAGES
titre: "GitHub Pages"
niveau: 1
voir_aussi: [DNS, HTTPS, REMOTE]
docs:
  - titre: "GitHub Docs – GitHub Pages"
    url: https://docs.github.com/en/pages
defis:
  - affirmation: "GitHub Pages sert des fichiers statiques."
    reponse: vrai
    explication: "Aucun serveur à gérer."
    phrase: "Sites statiques."
  - affirmation: "GitHub Pages peut exécuter un serveur Java."
    reponse: faux
    explication: "Le site peut être public même si l'on croit le dépôt discret."
    phrase: "Pages n'exécute pas de code serveur : seulement des fichiers statiques."
---

## Définition

**GitHub Pages** publie un site statique à partir d'un dépôt. Aucun serveur à gérer.

## Analogie

Une vitrine prêtée avec le local.

## En pratique

```yaml
- uses: actions/deploy-pages@v4   # publie le site
```

## Pièges courants

- Pages n'exécute pas de code serveur : seulement des fichiers statiques.
- Le site peut être public même si l'on croit le dépôt discret.

## À retenir

- Sites statiques.
- Publié depuis le dépôt.
