---
mot: GRASP
titre: Grasp
niveau: 2
voir_aussi: []
docs:
- titre: en.wikipedia.org
  url: https://en.wikipedia.org/wiki/GRASP_(object-oriented_design)
defis:
- affirmation: Neuf principes.
  reponse: vrai
  explication: 'GRASP réunit neuf principes pour décider quelle classe fait quoi : expert, créateur, faible couplage….'
  phrase: Neuf principes.
- affirmation: 'Bonne idée : les voir comme des patrons à coder.'
  reponse: faux
  explication: Ce sont des critères de choix.
  phrase: 'Les voir comme des patrons à coder : ce sont des critères de choix.'
---

## Définition

**GRASP** réunit neuf principes pour décider quelle classe fait quoi : expert, créateur, faible couplage…

## Analogie

La répartition des rôles dans une équipe selon qui sait.

## En Java

```java
import java.util.List;

record Panier(List<Integer> prix) {
    int total() { // expert : il détient les données
        return prix.stream().mapToInt(Integer::intValue).sum();
    }
}
```

## Pièges courants

- Les voir comme des patrons à coder : ce sont des critères de choix.
- Tout confier à un contrôleur : il devient une classe fourre-tout.

## À retenir

- Neuf principes.
- L'information décide du responsable.
