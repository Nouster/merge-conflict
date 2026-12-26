---
mot: RETRY
titre: "Retry"
niveau: 2
voir_aussi: [RETROFIT, WEBCLIENT]
docs:
  - titre: "MDN – Retry-After (en-tête de réessai)"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After
defis:
  - affirmation: "Relancer un POST sans précaution peut créer deux fois la même ressource."
    reponse: vrai
    explication: "Un POST n'est pas idempotent : si la première réponse s'est perdue, le serveur peut avoir déjà tout créé."
    phrase: "Relancer un POST sans précaution peut créer deux fois la même ressource."
  - affirmation: "Un retry sans délai ni limite est toujours sans risque pour le serveur."
    reponse: faux
    explication: "Des relances immédiates et illimitées peuvent saturer un service déjà en difficulté."
    phrase: "Une relance sans délai ni limite peut saturer le service qu'on voulait aider."
---

## Définition

Un **retry** relance automatiquement une opération qui a échoué à cause d'une erreur passagère : réseau coupé, service surchargé, délai dépassé. Il ne doit viser que des opérations sûres à rejouer, avec une limite de tentatives.

## Analogie

Recomposer un numéro occupé après quelques secondes, plutôt que de raccrocher pour toujours.

## En pratique

```text
int tentatives = 0;
while (tentatives < 3) {
    try {
        return appelerApi();
    } catch (IOException e) {
        tentatives++;
    }
}
```

## Pièges courants

- Relancer un POST sans précaution peut créer deux fois la même ressource.
- Une relance sans délai ni limite peut saturer le service qu'on voulait aider.

## À retenir

- Retry = relancer une erreur passagère, avec une limite.
- Ajouter un délai croissant (backoff) entre deux essais.
