---
mot: ASYNCHRONE
titre: Asynchrone
niveau: 3
voir_aussi: [BUS, FILE, DECALAGE, OUTBOX]
docs:
  - titre: Documentation Java – CompletableFuture
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html
defis:
  - affirmation: "Un appel asynchrone renvoie son résultat immédiatement."
    reponse: faux
    explication: "Il rend la main tout de suite ; le résultat arrive plus tard."
    phrase: "Un appel asynchrone rend la main tout de suite ; le résultat arrive plus tard."
  - affirmation: "Une mise à jour asynchrone ne fait pas attendre celui qui a écrit."
    reponse: vrai
    explication: "Elle est faite plus tard, ailleurs."
    phrase: "Une mise à jour asynchrone ne fait pas attendre celui qui a écrit."
---

## Définition

Un traitement **asynchrone** est lancé **sans attendre** qu'il se termine : on rend la main tout de suite, le travail se fait **plus tard** ou ailleurs (une file, un bus, un autre fil). C'est plus réactif, mais le résultat n'est pas visible tout de suite.

## Analogie

Déposer une lettre à la poste : tu repars aussitôt, elle arrivera demain.

## En Java

```java
import java.util.concurrent.CompletableFuture;

class Vues {
    static void mettreAJour(long commandeId) { System.out.println("vue mise à jour : " + commandeId); }

    static void apresEcriture(long commandeId) {
        CompletableFuture.runAsync(() -> mettreAJour(commandeId));   // on n'attend pas
        System.out.println("réponse envoyée à l'utilisateur");        // souvent affiché avant
    }
}
```

## Pièges courants

- Croire qu'un appel asynchrone renvoie son résultat tout de suite.
- Ignorer les erreurs d'un traitement asynchrone : personne n'attend pour les voir.

## À retenir

- Un appel asynchrone rend la main tout de suite ; le résultat arrive plus tard.
- Une mise à jour asynchrone ne fait pas attendre celui qui a écrit.
