---
mot: DECALAGE
titre: Décalage (cohérence à terme)
niveau: 3
voir_aussi: [CQRS, PROJECTION, ASYNCHRONE]
docs:
  - titre: Wikipédia – Cohérence à terme
    url: https://fr.wikipedia.org/wiki/Coh%C3%A9rence_%C3%A0_terme
defis:
  - affirmation: "En CQRS asynchrone, la vue de lecture est toujours à jour."
    reponse: faux
    explication: "Elle a un court retard sur l'écriture."
    phrase: "Une vue de lecture asynchrone a un court retard sur l'écriture."
  - affirmation: "L'écran peut afficher « en cours de traitement » pendant le décalage."
    reponse: vrai
    explication: "Plutôt que des données fausses."
    phrase: "L'interface tient compte du décalage."
---

## Définition

Quand la vue de lecture est mise à jour **en asynchrone**, il y a un **décalage** : pendant un court instant, elle ne montre pas encore la dernière écriture. C'est la **cohérence à terme**. On l'accepte, et l'interface doit en tenir compte.

## Analogie

Un virement : l'argent est parti, mais le compte du destinataire ne l'affiche qu'un peu plus tard.

## En Java

```java
class ApresCommande {
    // Juste après l'écriture, la vue de lecture peut ne pas encore contenir la commande
    static String message(boolean visibleDansLaVue) {
        return visibleDansLaVue ? "Commande enregistrée" : "Commande en cours de traitement…";
    }
}
```

## Pièges courants

- Relire la vue juste après avoir écrit et croire que la commande a disparu.
- Utiliser une vue de lecture décalée pour une règle qui exige l'état exact.

## À retenir

- Une vue de lecture asynchrone a un court retard sur l'écriture.
- L'interface tient compte du décalage.
