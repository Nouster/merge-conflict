---
mot: MEMORY
titre: "maxmemory (Redis)"
niveau: 3
voir_aussi: ["HIT", "TTL"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "maxmemory fixe la quantité de RAM utilisable par Redis."
    reponse: vrai
    explication: "Au-delà, Redis applique la politique d'éviction choisie."
    phrase: "Plafond de RAM pour Redis"
  - affirmation: "maxmemory limite la taille du fichier de sauvegarde sur disque."
    reponse: faux
    explication: "Cette directive concerne la mémoire vive."
    phrase: "Croire que `maxmemory` limite le disque : il ne concerne que la mémoire."
---

## Définition

Directive Redis qui **plafonne la mémoire** utilisée pour stocker les données.

## Analogie

Comme un seau de taille fixe : une fois plein, il faut décider quoi jeter.

## En pratique

```text
maxmemory 256mb
maxmemory-policy allkeys-lru
```

## Pièges courants

- Croire que `maxmemory` limite le disque : il ne concerne que la mémoire.
- Oublier la politique d'éviction : une fois plein, Redis peut refuser les écritures.

## À retenir

- Plafond de RAM pour Redis
- Une politique décide quoi retirer
