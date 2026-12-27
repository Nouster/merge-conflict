---
mot: "RACE"
titre: "Course"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`n++` n'est pas atomique : trois étapes."
    reponse: vrai
    explication: "Lire, ajouter, écrire."
    phrase: "Verrou ou atomique."
  - affirmation: "`n++` est sûr entre threads."
    reponse: faux
    explication: "Il ne l'est pas."
    phrase: "Tester une fois et conclure."
---

## Définition

Une **condition de course** : le résultat **dépend de l'ordre** des threads.

## Analogie

Deux personnes prennent la dernière part.

## En Java

```java
class Race {
    int n;
    void inc() { n++; }   // non atomique
}
```

## Pièges courants

- Tester une fois et conclure.
- Lire puis écrire sans protection.

## À retenir

- Verrou ou atomique.
- Difficile à reproduire.
