---
mot: "SHARE"
titre: "Partager"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un objet immuable se partage sans risque de modification."
    reponse: vrai
    explication: "Personne ne peut le changer."
    phrase: "Partager économise la mémoire."
  - affirmation: "Tout objet partagé peut être modifié sans précaution."
    reponse: faux
    explication: "C'est une source de bugs."
    phrase: "Partager un objet modifiable entre plusieurs."
---

## Définition

**Partager** un objet, c'est le **réutiliser à plusieurs endroits** ; il vaut mieux qu'il soit immuable.

## Analogie

Une police d'affichage lue par tous les spectateurs.

## En Java

```java
class Cells {
    static final String EMPTY = "";   // un seul objet partagé
}
```

## Pièges courants

- Partager un objet modifiable entre plusieurs.
- Oublier la concurrence.

## À retenir

- Partager économise la mémoire.
- L'immuabilité rend le partage sûr.
