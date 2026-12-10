---
mot: INSPECTEUR
titre: Inspecteur d'éléments
niveau: 3
voir_aussi: [DEVTOOLS, DOM, CSS]
docs:
  - titre: Chrome – Inspecter le DOM
    url: https://developer.chrome.com/docs/devtools/dom?hl=fr
defis:
  - affirmation: "L'inspecteur affiche le fichier HTML tel qu'il a été reçu."
    reponse: faux
    explication: "Il montre le DOM actuel."
    phrase: "L'inspecteur montre le DOM actuel, pas le fichier reçu."
  - affirmation: "L'inspecteur montre quelles règles CSS s'appliquent et lesquelles sont barrées."
    reponse: vrai
    explication: "Pour comprendre la cascade."
    phrase: "Il montre les règles CSS appliquées et celles barrées."
---

## Définition

L'**inspecteur** est l'outil des DevTools qui montre le **DOM actuel** de la page (après JavaScript) et, pour chaque élément, les **règles CSS** appliquées, barrées ou héritées. Un clic droit « Inspecter » y mène directement.

## Analogie

Une loupe de bijoutier : on voit chaque détail, tel qu'il est maintenant.

## En pratique

```html
<!-- Clic droit > Inspecter sur ce bouton -->
<button class="principal" style="color: red">Payer</button>
```

## Pièges courants

- Chercher dans l'inspecteur un élément qui n'existe que dans le code source.
- Corriger un style dans l'inspecteur et oublier de le reporter dans le fichier.

## À retenir

- L'inspecteur montre le DOM actuel, pas le fichier reçu.
- Il montre les règles CSS appliquées et celles barrées.
