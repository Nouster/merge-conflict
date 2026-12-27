---
mot: "PWA"
titre: "Progressive Web App"
niveau: 3
voir_aussi: [SPA, SSG]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps
defis:
  - reponse: vrai
    affirmation: "Le fichier manifeste décrit l'application : nom, icônes, mode d'affichage."
    explication: "C'est ce que le navigateur lit pour proposer l'installation."
    phrase: "Le fichier manifeste décrit l'application : nom, icônes, mode d'affichage."
  - reponse: faux
    affirmation: "Une PWA ne peut jamais fonctionner hors ligne."
    explication: "Sans service worker, la PWA n'est pas utilisable hors ligne."
    phrase: "Une PWA s'ouvre hors du cadre du navigateur quand `display` vaut `standalone`."
---

## Définition

Une **PWA** (Progressive Web App) est un site web qui peut s'installer comme une application : un manifeste décrit son nom et ses icônes, et un service worker permet le mode hors ligne.

## Analogie

Un raccourci d'application sur l'écran, qui ouvre le site dans sa propre fenêtre.

## En pratique

```json
{
  "name": "Ma liste",
  "start_url": "/",
  "display": "standalone",
  "icons": [{ "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }]
}
```

## Pièges courants

- Sans service worker, la PWA n'est pas utilisable hors ligne.
- L'installation dépend du navigateur et du contexte HTTPS.

## À retenir

- Le fichier manifeste décrit l'application : nom, icônes, mode d'affichage.
- Une PWA s'ouvre hors du cadre du navigateur quand `display` vaut `standalone`.
