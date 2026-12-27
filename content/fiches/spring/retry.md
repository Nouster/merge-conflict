---
mot: RETRY
titre: "Retry (nouvel essai)"
niveau: 2
voir_aussi: ["TIMEOUT", "THROTTLE"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Relancer une écriture non idempotente peut créer des doublons."
    reponse: vrai
    explication: "Le même ordre peut être exécuté deux fois."
    phrase: "Ne relancer que les erreurs transitoires."
  - affirmation: "Relancer une erreur 400 finit toujours par réussir."
    reponse: faux
    explication: "Une requête invalide reste invalide à chaque essai."
    phrase: "Relancer une écriture non idempotente peut la dupliquer."
---

## Définition

Mécanisme qui **relance** automatiquement un appel après un échec **transitoire**, selon un nombre d'essais et un délai.

## Analogie

Comme recomposer un numéro qui était occupé, après quelques secondes.

## En Java

```java
@Retryable(maxAttempts = 3, backoff = @Backoff(delay = 1000))
public String appeler() {
    return "ok"; // relancée jusqu'à 3 fois
}
```

## Pièges courants

- Relancer une écriture non idempotente peut la dupliquer.
- Une erreur de validation ne se résout pas en relançant.

## À retenir

- Ne relancer que les erreurs transitoires.
- Ajouter un délai entre les essais.
