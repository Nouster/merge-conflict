---
mot: SCRIPT
titre: Script
niveau: 1
voir_aussi: [DOCTYPE, EVENT]
docs:
  - titre: MDN – Élément script
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script
defis:
  - affirmation: "L'attribut defer demande au navigateur d'exécuter le script après l'analyse du HTML."
    reponse: vrai
    explication: "Le script se télécharge sans bloquer l'analyse, puis s'exécute une fois le HTML lu."
    phrase: "Croire qu'un script sans attribut bloque seulement son exécution : il bloque aussi l'analyse du HTML."
  - affirmation: "Un script placé sans attribut ne bloque jamais l'analyse de la page."
    reponse: faux
    explication: "Par défaut, l'analyse s'arrête le temps du téléchargement et de l'exécution."
    phrase: "Placer un script lourd en tête sans defer : la page s'affiche plus tard."
---

## Définition

L'élément **script** charge ou contient du **JavaScript** exécuté par le navigateur. Sans attribut, il **bloque l'analyse** du HTML le temps de son téléchargement et de son exécution ; defer ou async évitent ce blocage.

## Analogie

Un ouvrier qui arrête le chantier pour lire une consigne : tant qu'il n'a pas fini, personne ne reprend.

## En pratique

```html
<script src="app.js" defer></script>
<script>console.log("prêt");</script>
```

## Pièges courants

- Croire qu'un script sans attribut bloque seulement son exécution : il bloque aussi l'analyse du HTML.
- Placer un script lourd en tête sans defer : la page s'affiche plus tard.

## À retenir

- script = JavaScript exécuté par le navigateur.
- defer retarde l'exécution après l'analyse du HTML.
