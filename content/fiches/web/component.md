---
mot: COMPONENT
titre: Brique réutilisable
niveau: 2
voir_aussi: [EMBED, DEFAULT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Element
defis:
  - reponse: vrai
    affirmation: "Un composant encapsule sa structure et son style, et se réutilise partout."
    explication: "Il reste isolé du reste de la page."
    phrase: "Un composant encapsule sa structure et son style, et se réutilise partout."
  - reponse: faux
    affirmation: "Un composant web exige obligatoirement un framework comme React."
    explication: "Un composant web fonctionne sans framework, grâce aux standards du navigateur."
    phrase: "Un composant web fonctionne sans framework, grâce aux standards du navigateur."
---

## Définition

Un **composant** est une brique d'interface isolée, avec sa structure et son style, réutilisée dans plusieurs pages. Les Web Components le réalisent avec les standards du navigateur.

## Analogie

C'est une prise électrique : on la pose où l'on veut, elle fonctionne de la même façon.

## En pratique

```javascript
class BoutonTop extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Haut';
  }
}
customElements.define('bouton-top', BoutonTop);
```

## Pièges courants

- Un composant web fonctionne sans framework, grâce aux standards du navigateur.
- Un composant partagé qui change impose de vérifier tous ses usages.

## À retenir

- Un composant encapsule sa structure et son style, et se réutilise partout.
- Un Web Component s'appuie sur les standards du navigateur.
