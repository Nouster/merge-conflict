---
mot: DEGRADE
titre: Mode dégradé
niveau: 3
voir_aussi: [PALLIER, RESILIENCE, FEATUREFLAG]
docs:
  - titre: AWS Well-Architected – Graceful degradation
    url: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html
defis:
  - affirmation: "En mode dégradé, le service est arrêté."
    reponse: faux
    explication: "Il tourne, sans certaines fonctions."
    phrase: "En mode dégradé, le service tourne sans certaines fonctions."
  - affirmation: "Un mode dégradé se prévoit à l'avance."
    reponse: vrai
    explication: "On choisit ce qu'on peut couper."
    phrase: "Un mode dégradé se prévoit à l'avance."
---

## Définition

Le **mode dégradé** fait tourner le service **avec moins de fonctions** quand une partie tombe : sans recommandations mais avec le paiement, avec des prix en cache plutôt que rien.

## Analogie

Une voiture qui roule en mode secours : moins vite, mais elle vous ramène.

## En Java

```java
import java.util.List;

class Recommandations {
    List<String> pour(String client, boolean serviceDisponible) {
        if (!serviceDisponible) return List.of();   // mode dégradé : page sans suggestions
        return List.of("livre-42", "livre-7");
    }
}
```

## Pièges courants

- Ne rien prévoir : une petite panne fait tomber tout le site.
- Ne pas tester ce mode avant d'en avoir besoin.

## À retenir

- En mode dégradé, le service tourne sans certaines fonctions.
- Un mode dégradé se prévoit à l'avance.
