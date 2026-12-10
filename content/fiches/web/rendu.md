---
mot: RENDU
titre: Rendu d'une page
niveau: 1
voir_aussi: [HTML, CSS, DOM]
docs:
  - titre: MDN – Comment fonctionne un navigateur
    url: https://developer.mozilla.org/fr/docs/Web/Performance/Guides/How_browsers_work
defis:
  - affirmation: "Le navigateur attend d'avoir tout reçu avant de dessiner quoi que ce soit."
    reponse: faux
    explication: "Il affiche dès qu'il peut, puis complète."
    phrase: "Croire que le navigateur attend la fin du téléchargement pour afficher la page."
  - affirmation: "Le rendu combine le DOM et les styles pour dessiner la page."
    reponse: vrai
    explication: "HTML pour la structure, CSS pour l'apparence."
    phrase: "Le rendu combine le DOM et les styles pour dessiner la page."
---

## Définition

Le **rendu**, c'est le travail du navigateur pour **dessiner** la page : il lit le HTML (structure), applique le CSS (apparence), calcule la place de chaque élément, puis peint les pixels. Il commence dès que possible, sans attendre la fin du téléchargement.

## Analogie

Un peintre qui reçoit le plan d'une pièce puis la liste des couleurs, et commence à peindre mur par mur.

## En pratique

```html
<!-- Un CSS placé dans <head> est lu avant le premier dessin -->
<head><link rel="stylesheet" href="style.css"></head>
<body><h1>Bonjour</h1></body>
```

## Pièges courants

- Croire que le navigateur attend la fin du téléchargement pour afficher la page.
- Placer un gros script bloquant en haut de page et retarder tout le rendu.

## À retenir

- Le rendu combine le DOM et les styles pour dessiner la page.
- Le navigateur dessine dès qu'il le peut, puis complète l'affichage.
