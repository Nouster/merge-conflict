---
mot: "HANDLER"
titre: "Gestionnaire"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "STEP"]
docs:
  - titre: "Refactoring.Guru – Chain Of Responsibility"
    url: https://refactoring.guru/fr/design-patterns/chain-of-responsibility
defis:
  - affirmation: "Une lambda peut servir de handler à une seule méthode."
    reponse: vrai
    explication: "L'interface est alors fonctionnelle."
    phrase: "Un handler traite un type de demande."
  - affirmation: "Un handler déclenche lui-même les événements."
    reponse: faux
    explication: "Il y réagit."
    phrase: "Faire un handler géant qui traite tous les cas."
---

## Définition

Un **handler** (gestionnaire) est l'objet ou la fonction qui **traite un événement ou une demande**.

## Analogie

Le guichet qui prend en charge un dossier précis.

## En Java

```java
interface Handler { void handle(String request); }
class Printer implements Handler {
    public void handle(String request) { System.out.println(request); }   // traite
}
```

## Pièges courants

- Faire un handler géant qui traite tous les cas.
- Avaler les erreurs sans les signaler.

## À retenir

- Un handler traite un type de demande.
- Il s'enregistre auprès d'une source.
