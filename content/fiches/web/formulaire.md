---
mot: FORMULAIRE
titre: Formulaire HTML
niveau: 1
voir_aussi: [POST, GET, HTML]
docs:
  - titre: MDN – L'élément form
    url: https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/form
defis:
  - affirmation: "Un formulaire HTML a besoin de JavaScript pour envoyer ses données."
    reponse: faux
    explication: "Le HTML seul sait le faire."
    phrase: "Un formulaire HTML envoie ses données sans JavaScript."
  - affirmation: "Avec `method=\"get\"`, les champs partent dans l'adresse."
    reponse: vrai
    explication: "Avec `post`, dans le corps."
    phrase: "En `get`, les champs partent dans l'adresse ; en `post`, dans le corps."
---

## Définition

Un **formulaire** (`<form>`) regroupe des champs à remplir. À l'envoi, le navigateur transmet chaque champ (nom et valeur) à l'adresse de `action`, avec la méthode de `method`. Il fonctionne **sans JavaScript**.

## Analogie

Un bon de commande papier : des cases à remplir, puis on le poste à l'adresse imprimée en bas.

## En pratique

```html
<form action="/inscription" method="post">
  <input name="email" type="email" required>
  <button>S'inscrire</button>
</form>
```

## Pièges courants

- Envoyer un mot de passe avec `method="get"` : il apparaît dans l'adresse et l'historique.
- Se fier à `required` côté navigateur sans revérifier sur le serveur.

## À retenir

- Un formulaire HTML envoie ses données sans JavaScript.
- En `get`, les champs partent dans l'adresse ; en `post`, dans le corps.
