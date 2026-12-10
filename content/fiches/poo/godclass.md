---
mot: GODCLASS
titre: God class
niveau: 3
voir_aussi: [COHESION, COUPLAGE, SMELL, ENCAPSULATION]
docs:
  - titre: Wikipédia – God object
    url: https://en.wikipedia.org/wiki/God_object
defis:
  - affirmation: "Une grosse classe est un signe de bonne conception, car tout est au même endroit."
    reponse: faux
    explication: "C'est un anti-patron : elle fait trop de choses et change pour trop de raisons."
    phrase: "La reconnaître trop tard : plus elle grossit, plus il est coûteux de la découper."
  - affirmation: "Découper une God class en classes plus petites améliore la cohésion."
    reponse: vrai
    explication: "Chaque classe n'a plus qu'une seule responsabilité."
    phrase: "Signe : très longue, nom vague (`Manager`, `Util`)."
---

## Définition

Une **God class** est une **classe énorme qui sait tout et fait tout** : elle mélange plusieurs responsabilités, dépend de beaucoup d'autres classes et change sans arrêt. C'est un **code smell** classique.

## Analogie

Un employé qui tient seul l'accueil, la compta, le courrier et l'informatique : tout s'arrête quand il est absent.

## En Java

```java
// Avant : une seule classe qui gère tout
class Gestionnaire {
    void creerClient() { }
    void facturer() { }
    void envoyerMail() { }
}

// Après : une responsabilité par classe
class ServiceClient { void creer() { } }
class ServiceFacture { void facturer() { } }
class ServiceMail { void envoyer() { } }
```

## Pièges courants

- La reconnaître trop tard : plus elle grossit, plus il est coûteux de la découper.
- La découper par fichiers sans changer les responsabilités : le problème reste le même.

## À retenir

- Une classe, une responsabilité.
- Signe : très longue, nom vague (`Manager`, `Util`).
