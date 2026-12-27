---
mot: CLASS
titre: Classe
niveau: 1
voir_aussi: [CASCADE, SELECTOR]
docs:
  - titre: MDN – Attribut class
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class
defis:
  - affirmation: "Plusieurs éléments peuvent partager la même classe dans une page."
    reponse: vrai
    explication: "Une classe n'a pas à être unique, contrairement à un id."
    phrase: "Confondre class et id : une classe peut se répéter sur toute la page, un id doit être unique."
  - affirmation: "Un élément ne peut porter qu'une seule classe."
    reponse: faux
    explication: "Les noms sont séparés par des espaces : on peut en mettre plusieurs."
    phrase: "Croire qu'un élément ne peut avoir qu'une classe : les noms sont séparés par des espaces."
---

## Définition

L'attribut **class** donne à un élément une ou plusieurs **étiquettes** que le CSS et le JavaScript peuvent cibler. Plusieurs éléments peuvent partager la même étiquette, et un élément peut en porter plusieurs.

## Analogie

Un badge « équipe bleue » porté par plusieurs joueurs : on peut les cibler tous ensemble sans les nommer un par un.

## En pratique

```html
<p class="alerte">Connexion perdue</p>
<button class="btn primaire">Réessayer</button>
```

## Pièges courants

- Confondre class et id : une classe peut se répéter sur toute la page, un id doit être unique.
- Croire qu'un élément ne peut avoir qu'une classe : les noms sont séparés par des espaces.

## À retenir

- Une classe peut être partagée par plusieurs éléments.
- Plusieurs classes s'écrivent séparées par des espaces.
