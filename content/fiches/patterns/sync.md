---
mot: "SYNC"
titre: "Synchrone"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Un appel synchrone lent bloque le thread appelant."
    reponse: vrai
    explication: "Il attend."
    phrase: "Simple à suivre."
  - affirmation: "Un appel synchrone continue sans attendre la réponse."
    reponse: faux
    explication: "Il l'attend."
    phrase: "Bloquer l'interface sur un appel lent."
---

## Définition

Un appel **synchrone** fait **attendre l'appelant** jusqu'à la réponse.

## Analogie

Un appel téléphonique : on reste en ligne.

## En Java

```java
class Sync {
    int length(String s) { return s.length(); }   // résultat immédiat, on attend
}
```

## Pièges courants

- Bloquer l'interface sur un appel lent.
- Enchaîner des appels lents.

## À retenir

- Simple à suivre.
- Mais bloquant.
