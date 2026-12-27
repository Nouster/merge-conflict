---
mot: ROOT
titre: "Utilisateur root"
niveau: 2
voir_aussi: [USER, ENTRYPOINT, ADD]
docs:
  - titre: "Docker Docs – Utilisateur root"
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "Faire tourner un conteneur sans root limite les dégâts."
    reponse: vrai
    explication: "Un conteneur devrait s'en passer."
    phrase: "Tous les droits."
  - affirmation: "Être root dans un conteneur ne présente aucun risque."
    reponse: faux
    explication: "Beaucoup d'images le gardent par défaut."
    phrase: "Être root dans un conteneur n'est pas anodin : une évasion atteint l'hôte."
---

## Définition

**root** est le compte qui a tous les droits. Un conteneur devrait s'en passer.

## Analogie

Le passe-partout.

## En pratique

```dockerfile
FROM alpine:3.20
RUN adduser -D app
USER app
```

## Pièges courants

- Être root dans un conteneur n'est pas anodin : une évasion atteint l'hôte.
- Beaucoup d'images le gardent par défaut.

## À retenir

- Tous les droits.
- À éviter.
