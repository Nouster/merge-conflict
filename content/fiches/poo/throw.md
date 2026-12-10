---
mot: THROW
titre: throw
niveau: 2
voir_aussi: [THROWS, EXCEPTION, TRY, CATCH]
docs:
  - titre: The Java Tutorials – Lancer des exceptions
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/throwing.html
defis:
  - affirmation: "`throw` et `throws` sont deux écritures du même mot-clé."
    reponse: faux
    explication: "`throw` lance une exception dans le corps ; `throws` l'annonce dans la signature."
    phrase: "Lancer `Exception` au lieu d'un type précis : l'appelant ne peut pas réagir finement."
  - affirmation: "On peut lancer une exception avec `throw new IllegalArgumentException(\"message\")`."
    reponse: vrai
    explication: "Une exception est un objet : on le crée avec `new`, puis on le lance."
    phrase: "Il lance un objet exception."
---

## Définition

**`throw`** **lance** une exception à l'endroit où il est écrit : l'exécution normale s'arrête et remonte jusqu'à un `catch`. On l'utilise pour **refuser une situation invalide**.

## Analogie

Lever la main pour signaler un problème : à quelqu'un d'autre de décider quoi faire.

## En Java

```java
class Compte {
    private int solde;

    void retirer(int montant) {
        if (montant > solde) {
            throw new IllegalStateException("Solde insuffisant");
        }
        solde -= montant;
    }
}
```

## Pièges courants

- Lancer `Exception` au lieu d'un type précis : l'appelant ne peut pas réagir finement.
- Écrire `throw` sans `new` : ce qu'on lance est un objet.

## À retenir

- Il lance un objet exception.
- Choisir un type précis et un message clair.
