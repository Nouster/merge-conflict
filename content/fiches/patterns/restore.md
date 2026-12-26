---
mot: "RESTORE"
titre: "Restaurer"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Restaurer exige que la sauvegarde n'ait pas changé."
    reponse: vrai
    explication: "D'où l'immuabilité."
    phrase: "Depuis un memento."
  - affirmation: "Restaurer crée une nouvelle classe."
    reponse: faux
    explication: "Il remet l'état."
    phrase: "Restaurer partiellement."
---

## Définition

**Restaurer** remet un objet **dans un état sauvegardé**.

## Analogie

Charger une partie enregistrée.

## En Java

```java
class Editor {
    String text = "";
    void restore(String saved) { text = saved; }   // retour à l'état
}
```

## Pièges courants

- Restaurer partiellement.
- Partager la référence de l'état sauvé.

## À retenir

- Depuis un memento.
- Copie immuable.
