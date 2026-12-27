---
mot: ONBUILD
titre: "Instruction ONBUILD"
niveau: 3
voir_aussi: [EXPOSE, ADD]
docs:
  - titre: "Docker Docs – Instruction ONBUILD"
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "`ONBUILD` s'exécute dans l'image enfant."
    reponse: vrai
    explication: "**ONBUILD** enregistre une instruction exécutée quand l'image sert de base à une autre."
    phrase: "Différée."
  - affirmation: "`ONBUILD` s'exécute au build de sa propre image."
    reponse: faux
    explication: "L'effet surprend celui qui hérite."
    phrase: "Elle ne s'exécute pas au build de l'image courante."
---

## Définition

**ONBUILD** enregistre une instruction exécutée quand l'image sert de base à une autre.

## Analogie

Une consigne dans la boîte, lue par le suivant.

## En pratique

```dockerfile
FROM node:22-alpine
ONBUILD COPY . /app
```

## Pièges courants

- Elle ne s'exécute pas au build de l'image courante.
- L'effet surprend celui qui hérite.

## À retenir

- Différée.
- Rarement utile.
