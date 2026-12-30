---
mot: MEMORY
titre: "Limite mémoire"
niveau: 2
voir_aussi: [DEPENDS, ATTACH, TTY]
docs:
  - titre: "Docker Docs – Limite mémoire"
    url: https://docs.docker.com/engine/containers/resource_constraints/
defis:
  - affirmation: "Un conteneur qui dépasse sa limite de mémoire est tué."
    reponse: vrai
    explication: "La dépasser le fait tuer."
    phrase: "Ressource bornée."
  - affirmation: "Sans limite, un conteneur ne peut pas gêner l'hôte."
    reponse: faux
    explication: "Une JVM mal réglée peut dépasser la limite."
    phrase: "Sans limite, un conteneur peut affamer tout l'hôte."
---

## Définition

La limite de **mémoire** borne ce qu'un conteneur peut utiliser. La dépasser le fait tuer.

## Analogie

La taille du réservoir.

## En pratique

```bash
docker run -m 512m app:1.4
```

## Pièges courants

- Sans limite, un conteneur peut affamer tout l'hôte.
- Une JVM mal réglée peut dépasser la limite.

## À retenir

- Ressource bornée.
- 137 : souvent tué.
