---
mot: CONTRACT
titre: Contract
niveau: 1
voir_aussi: []
docs:
- titre: docs.oracle.com
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html
defis:
- affirmation: Exigences et garanties.
  reponse: vrai
  explication: Le contrat d'une classe dit ce qu'elle exige et garantit.
  phrase: Exigences et garanties.
- affirmation: 'Bonne idée : redéfinir equals sans hashCode.'
  reponse: faux
  explication: Les collections perdent l'objet.
  phrase: 'Redéfinir equals sans hashCode : les collections perdent l''objet.'
---

## Définition

Le **contrat** d'une classe dit ce qu'elle exige et garantit. Les appelants s'y fient.

## Analogie

Un distributeur : une pièce correcte donne une boisson.

## En Java

```java
import java.util.Objects;

class Client {
    private final String nom;

    Client(String nom) {
        this.nom = Objects.requireNonNull(nom); // précondition vérifiée
    }
}
```

## Pièges courants

- Redéfinir equals sans hashCode : les collections perdent l'objet.
- Changer le comportement dans une sous-classe : le code appelant se trompe.

## À retenir

- Exigences et garanties.
- Une sous-classe le respecte.
