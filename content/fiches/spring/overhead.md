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
    phrase: "Le proxy n'a aucun coût"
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

- Le proxy n'a aucun coût
- L'overhead est toujours négligeable

## À retenir

- Coût ajouté par un intermédiaire
- À mesurer avant d'optimiser
