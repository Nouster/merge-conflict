---
mot: LEAK
titre: "Fuite mémoire"
niveau: 3
voir_aussi: ["BOUND", "SANDBOX"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Une référence encore présente empêche le garbage collector de libérer un objet."
    reponse: vrai
    explication: "Il ne libère que les objets non référencés."
    phrase: "Une référence oubliée empêche la libération"
  - affirmation: "Le garbage collector libère toujours un objet inutile."
    reponse: faux
    explication: "Un objet encore référencé reste en mémoire."
    phrase: "Croire que le ramasse-miettes suffit : il garde tout objet encore référencé."
---

## Définition

Objets qui restent **référencés** alors qu'on n'en a plus besoin : le garbage collector ne peut pas les libérer et la mémoire grimpe. Une liste statique qui grossit en est un exemple typique.

## Analogie

Un entrepôt où l'on range sans jamais rien jeter.

## En Java

```java
private static final List<String> CACHE = new ArrayList<>(); // grossit sans fin
public void traiter(String x) {
    CACHE.add(x); // jamais retiré : fuite
}
```

## Pièges courants

- Croire que le ramasse-miettes suffit : il garde tout objet encore référencé.
- Attendre une erreur immédiate : la mémoire se remplit peu à peu, pendant des heures.

## À retenir

- Une référence oubliée empêche la libération
- Un heap dump aide à trouver la cause
