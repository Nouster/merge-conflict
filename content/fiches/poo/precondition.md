---
mot: PRECONDITION
titre: Précondition
niveau: 3
voir_aussi: [CONTRAT, INVARIANT, LISKOV, ASSERT]
docs:
  - titre: Wikipédia – Programmation par contrat
    url: https://fr.wikipedia.org/wiki/Programmation_par_contrat
defis:
  - affirmation: "Si la précondition est fausse, c'est la faute de la méthode."
    reponse: faux
    explication: "C'est celle de l'appelant, qui n'a pas respecté le contrat."
    phrase: "Ne pas vérifier la précondition : l'erreur apparaît bien plus loin."
  - affirmation: "Une sous-classe ne doit pas renforcer la précondition de sa mère."
    reponse: vrai
    explication: "Elle casserait la substitution de Liskov."
    phrase: "Une sous-classe ne l'alourdit jamais."
---

## Définition

Une **précondition** est ce que l'**appelant doit garantir avant** d'appeler une méthode : `diviseur != 0`, `liste non vide`. Si elle est fausse, la méthode peut **refuser** l'appel, par exemple par une exception.

## Analogie

Le guichet : on doit apporter les papiers demandés avant de pouvoir être servi.

## En Java

```java
class Maths {
    /** Précondition : diviseur != 0 */
    static int diviser(int a, int diviseur) {
        if (diviseur == 0) {
            throw new IllegalArgumentException("diviseur nul");
        }
        return a / diviseur;
    }
}
```

## Pièges courants

- Ne pas vérifier la précondition : l'erreur apparaît bien plus loin.
- En exiger plus dans une sous-classe : elle ne peut plus remplacer sa mère.

## À retenir

- À la charge de l'appelant.
- Une sous-classe ne l'alourdit jamais.
