---
mot: GARBAGE
titre: Ramasse-miettes
niveau: 2
voir_aussi: [HEAP, REFERENCE, JVM, "NULL"]
docs:
  - titre: Oracle – Garbage Collection
    url: https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html
defis:
  - affirmation: "Appeler `System.gc()` force toujours le nettoyage immédiat."
    reponse: faux
    explication: "C'est seulement une suggestion : la JVM décide quand elle nettoie."
    phrase: "Croire qu'il supprime les fuites logiques : un objet encore référencé (cache, liste statique) n'est jamais nettoyé."
  - affirmation: "Un objet n'est supprimé que lorsque plus rien ne le référence."
    reponse: vrai
    explication: "Il devient alors inaccessible depuis le programme."
    phrase: "Ne supprime que l'inaccessible."
---

## Définition

Le **ramasse-miettes** (*garbage collector*) est le mécanisme de la **JVM** qui **libère automatiquement** la mémoire des objets **devenus inaccessibles**. On n'a pas à appeler de `delete` comme en C++.

## Analogie

Un agent d'entretien qui jette ce que plus personne n'utilise.

## En Java

```java
class Demo {
    void exemple() {
        Object o = new Object();     // objet dans le tas
        o = null;                    // plus aucune référence : récupérable
        // le ramasse-miettes le supprimera à un moment que l'on ne contrôle pas
    }
}
```

## Pièges courants

- Croire qu'il supprime les fuites logiques : un objet encore référencé (cache, liste statique) n'est jamais nettoyé.
- Compter sur `finalize()` pour libérer une ressource : il est obsolète.

## À retenir

- Automatique, mais imprévisible dans le temps.
- Ne supprime que l'inaccessible.
