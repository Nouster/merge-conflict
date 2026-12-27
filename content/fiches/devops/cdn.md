---
mot: CDN
titre: "CDN"
niveau: 2
voir_aussi: [OUTAGE, PROXY, SSL]
docs:
  - titre: "MDN – CDN"
    url: https://developer.mozilla.org/en-US/docs/Glossary/CDN
defis:
  - affirmation: "Un CDN sert des copies proches des visiteurs."
    reponse: vrai
    explication: "Le site charge plus vite et l'origine souffle."
    phrase: "Copies proches."
  - affirmation: "Un CDN se vide toujours tout seul après une mise en ligne."
    reponse: faux
    explication: "Oublier la purge laisse servir l'ancienne version."
    phrase: "Un CDN ne rend pas un site dynamique plus rapide tout seul."
---

## Définition

Un **CDN** garde des copies des fichiers près des visiteurs. Le site charge plus vite et l'origine souffle.

## Analogie

Des dépôts de quartier pour un magasin central.

## En pratique

```http
HTTP/1.1 200 OK
Cache-Control: public, max-age=31536000
```

## Pièges courants

- Un CDN ne rend pas un site dynamique plus rapide tout seul.
- Oublier la purge laisse servir l'ancienne version.

## À retenir

- Copies proches.
- Attention au cache.
