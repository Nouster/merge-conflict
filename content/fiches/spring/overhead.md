---
mot: OVERHEAD
titre: "Surcoût (overhead)"
niveau: 3
voir_aussi: ["LATENCY", "PESSIMIST"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un proxy comme celui de @Transactional ajoute un surcoût à chaque appel."
    reponse: vrai
    explication: "L'appel passe par un intermédiaire."
    phrase: "Coût ajouté par un intermédiaire"
  - affirmation: "Un proxy n'ajoute jamais aucun coût à l'exécution."
    reponse: faux
    explication: "Il introduit toujours un petit surcoût."
    phrase: "Croire un proxy gratuit : chaque appel fait un petit détour."
---

## Définition

Coût **supplémentaire** en temps ou en mémoire qu'ajoute un mécanisme intermédiaire.

## Analogie

Comme le péage d'une autoroute : on arrive plus tard, même sans embouteillage.

## En Java

```java
@Transactional
public void enregistrer() { }
```

## Pièges courants

- Croire un proxy gratuit : chaque appel fait un petit détour.
- Optimiser sans mesurer : ce coût est souvent minime face à un appel réseau.

## À retenir

- Coût ajouté par un intermédiaire
- À mesurer avant d'optimiser
