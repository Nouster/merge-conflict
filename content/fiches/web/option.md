---
mot: OPTION
titre: Option
niveau: 1
voir_aussi: [SELECT, INPUT]
docs:
  - titre: MDN – Élément option
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/option
defis:
  - affirmation: "Une balise option représente un choix dans une liste déroulante ou un datalist."
    reponse: vrai
    explication: "Elle se place dans un select ou un datalist, et porte le libellé du choix."
    phrase: "Placer une option hors d'un select ou d'un datalist : elle ne sert alors à rien."
  - affirmation: "Une option sans attribut value n'envoie rien au serveur quand elle est choisie."
    reponse: faux
    explication: "Son texte sert de valeur par défaut ; la valeur est donc bien envoyée."
    phrase: "Croire qu'une option sans value n'envoie rien : son texte devient la valeur envoyée."
---

## Définition

L'élément **option** représente un **choix** dans un select ou un datalist. Son texte est le libellé affiché ; sans attribut value, ce texte sert aussi de **valeur** envoyée au serveur.

## Analogie

Une case d'un formulaire papier déjà imprimée : elle porte le libellé, et ce qu'on coche est renvoyé.

## En pratique

```html
<select>
  <option value="fr">Français</option>
  <option value="en">English</option>
</select>
```

## Pièges courants

- Placer une option hors d'un select ou d'un datalist : elle ne sert alors à rien.
- Croire qu'une option sans value n'envoie rien : son texte devient la valeur envoyée.

## À retenir

- option = un choix avec un libellé.
- Sans value, le texte sert de valeur.
