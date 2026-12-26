---
mot: "FRONTEND"
titre: "Frontend"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Tout code envoyé au navigateur peut être lu par l'utilisateur."
    reponse: vrai
    explication: "Rien de secret là."
    phrase: "Le navigateur est public."
  - affirmation: "Le frontend protège à lui seul les données."
    reponse: faux
    explication: "Le serveur doit le faire."
    phrase: "Y placer les secrets."
---

## Définition

Le **frontend** est la **partie visible** avec laquelle l'utilisateur interagit.

## Analogie

La salle d'un restaurant.

## En Java

```java
class Page {
    String render(String name) { return "<h1>" + name + "</h1>"; }   // ce qu'on voit
}
```

## Pièges courants

- Y placer les secrets.
- Se fier à sa validation seule.

## À retenir

- Le navigateur est public.
- Le serveur revalide tout.
