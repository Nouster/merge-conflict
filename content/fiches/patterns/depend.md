---
mot: "DEPEND"
titre: "Dépendre"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Recevoir ses dépendances par le constructeur les rend visibles."
    reponse: vrai
    explication: "La signature les annonce."
    phrase: "Dépendre d'abstractions."
  - affirmation: "Le principe conseille de dépendre des classes concrètes."
    reponse: faux
    explication: "Il conseille les abstractions."
    phrase: "Dépendre de détails concrets depuis le métier."
---

## Définition

Une classe **dépend** d'une autre quand elle **en a besoin pour compiler ou fonctionner**.

## Analogie

Une lampe dépend d'une prise, pas d'une centrale précise.

## En Java

```java
interface Clock { long now(); }
class Session {
    private final Clock clock;               // dépend de l'abstraction
    Session(Clock clock) { this.clock = clock; }
}
```

## Pièges courants

- Dépendre de détails concrets depuis le métier.
- Créer des dépendances en boucle.

## À retenir

- Dépendre d'abstractions.
- Une dépendance explicite se voit au constructeur.
