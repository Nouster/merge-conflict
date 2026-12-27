---
mot: "FAIL"
titre: "Échouer"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Détecter tôt facilite le diagnostic."
    reponse: vrai
    explication: "La cause est proche."
    phrase: "Valider aux frontières."
  - affirmation: "Fail fast masque les erreurs."
    reponse: faux
    explication: "Il les révèle."
    phrase: "Avaler l'erreur et continuer."
---

## Définition

**Fail fast** : **échouer tôt** et clairement plutôt que continuer faux.

## Analogie

Refuser un billet faux à l'entrée.

## En Java

```java
class Check {
    Check(String name) { java.util.Objects.requireNonNull(name); }   // échec immédiat
}
```

## Pièges courants

- Avaler l'erreur et continuer.
- Vérifier trop tard.

## À retenir

- Valider aux frontières.
- Messages clairs.
