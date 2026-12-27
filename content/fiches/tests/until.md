---
mot: UNTIL
titre: Awaitility until
niveau: 2
voir_aussi: [ATMOST, POLLING, WAIT]
docs:
  - titre: "Awaitility – Usage"
    url: https://github.com/awaitility/awaitility/wiki/Usage
defis:
  - affirmation: "Par défaut, Awaitility abandonne au bout de 10 secondes."
    reponse: vrai
    explication: "`atMost` change ce délai."
    phrase: "Sans précision, le délai maximal est de 10 secondes."
  - affirmation: "La condition n'est évaluée qu'une seule fois."
    reponse: faux
    explication: "Elle est relue."
    phrase: "La condition est relue jusqu'à être vraie."
---

## Définition

Avec Awaitility, `until` **interroge une condition à répétition** jusqu'à ce qu'elle soit vraie, ou échoue au bout du délai. Il sert à tester l'asynchrone sans pause fixe.

## Analogie

Regarder par la fenêtre jusqu'à voir arriver le bus, sans attendre plus que prévu.

## En pratique

```text
// Awaitility : attendre le message au plus 5 secondes
await()
    .atMost(5, SECONDS)
    .until(() -> boiteDeReception.size() == 1);   // condition relue en boucle
```

## Pièges courants

- Passer une valeur déjà calculée au lieu d'une condition relue à chaque fois.
- Fixer un délai trop court pour la machine de CI.

## À retenir

- La condition est relue jusqu'à être vraie.
- Sans précision, le délai maximal est de 10 secondes.
