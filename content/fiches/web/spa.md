---
mot: "SPA"
titre: "Single Page Application"
niveau: 3
voir_aussi: [CSR, SSG]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/SPA
defis:
  - reponse: vrai
    affirmation: "`history.pushState` change l'URL sans recharger la page."
    explication: "C'est ce qui permet la navigation sans rechargement."
    phrase: "`history.pushState` change l'URL sans recharger la page."
  - reponse: faux
    affirmation: "Une SPA recharge toute la page à chaque clic."
    explication: "Une SPA réécrit le contenu côté navigateur à partir d'un seul fichier HTML."
    phrase: "Une SPA réécrit le contenu côté navigateur à partir d'un seul fichier HTML."
---

## Définition

Une **SPA** (Single Page Application) charge une seule page HTML, puis le JavaScript réécrit le contenu au fil de la navigation. L'URL change grâce à l'API d'historique, sans rechargement complet.

## Analogie

Un journal à feuilles remplaçables : on change l'article sans réimprimer la une.

## En pratique

```html
<body>
  <div id="app"></div>
  <script type="module" src="/app.js"></script>
</body>
```

## Pièges courants

- Le premier chargement est plus lourd : tout le JavaScript arrive avant l'affichage utile.
- Le bouton Retour et le référencement demandent une gestion explicite de l'historique.

## À retenir

- `history.pushState` change l'URL sans recharger la page.
- Une SPA réécrit le contenu côté navigateur à partir d'un seul fichier HTML.
