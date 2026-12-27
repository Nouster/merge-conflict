---
mot: ANCHOR
titre: Ancre
niveau: 1
voir_aussi: [REFRESH, LOCATION]
docs:
  - titre: MDN – élément a (lien)
    url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a
defis:
  - affirmation: "Un lien vers #identifiant fait défiler la page jusqu'à l'élément de cet identifiant."
    reponse: vrai
    explication: "Le navigateur cherche l'élément dont l'attribut id correspond, sans recharger la page."
    phrase: "Une ancre se désigne par #identifiant."
  - affirmation: "Un lien dont l'adresse est juste # mène à un endroit précis de la page."
    reponse: faux
    explication: "Il remonte simplement en haut de la page."
    phrase: "Croire qu'un lien # mène à un endroit précis : il remonte simplement en haut."
---

## Définition

Une **ancre** est un point précis d'une page, repéré par un attribut `id`. Un lien qui pointe vers `#identifiant` fait défiler la page jusqu'à cet endroit, sans recharger le document.

## Analogie

Le marque-page dans un livre : on ouvre directement à l'endroit repéré.

## En pratique

```html
<h2 id="pratique">En pratique</h2>
<a href="#pratique">Aller à la section</a>
```

## Pièges courants

- Mettre le même id sur deux éléments : le lien ne saute qu'au premier.
- Croire qu'un lien # mène à un endroit précis : il remonte simplement en haut.

## À retenir

- Une ancre se désigne par #identifiant.
- L'attribut id crée la cible du lien.
