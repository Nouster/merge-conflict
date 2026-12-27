---
mot: HATEOAS
titre: "HATEOAS"
niveau: 2
voir_aussi: ["MODEL", "PAGE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Un client HATEOAS suit les liens plutôt que des URL codées en dur."
    reponse: vrai
    explication: "Les liens guident la navigation dans l'API."
    phrase: "Spring HATEOAS produit ces liens depuis les contrôleurs."
  - affirmation: "HATEOAS impose un format de données unique, le XML."
    reponse: faux
    explication: "Il s'agit de liens, le format reste libre, souvent du JSON."
    phrase: "Ajouter quelques URL dans un JSON ne suffit pas à être HATEOAS au sens strict."
---

## Définition

Principe REST où chaque réponse contient des **liens** vers les actions suivantes, pour que le client n'ait pas d'URL codées en dur.

## Analogie

Comme un panneau à une intersection qui indique les directions possibles.

## En pratique

```json
{
  "id": 42,
  "_links": { "self": { "href": "/commandes/42" } }
}
```

## Pièges courants

- Ajouter quelques URL dans un JSON ne suffit pas à être HATEOAS au sens strict.
- Ce n'est pas un format imposé : le JSON reste courant.

## À retenir

- Spring HATEOAS produit ces liens depuis les contrôleurs.
- Les liens décrivent les actions possibles à l'instant T.
