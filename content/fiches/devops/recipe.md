---
mot: RECIPE
titre: "Recette de build"
niveau: 2
voir_aussi: [ROOT, DEBIAN, USER]
docs:
  - titre: "Docker Docs – Recette de build"
    url: https://docs.docker.com/reference/dockerfile/
defis:
  - affirmation: "Épingler les versions rend un build répétable."
    reponse: vrai
    explication: "Une **recette** de build liste les étapes exactes qui produisent l'image."
    phrase: "Étapes écrites."
  - affirmation: "Un Dockerfile donne toujours la même image quoi qu'il arrive."
    reponse: faux
    explication: "Ne pas épingler les versions rend le résultat variable."
    phrase: "La même recette ne donne pas toujours le même plat si les ingrédients changent."
---

## Définition

Une **recette** de build liste les étapes exactes qui produisent l'image.

## Analogie

La fiche de cuisine.

## En pratique

```dockerfile
FROM node:22-alpine
COPY . /app
RUN cd /app && npm ci
```

## Pièges courants

- La même recette ne donne pas toujours le même plat si les ingrédients changent.
- Ne pas épingler les versions rend le résultat variable.

## À retenir

- Étapes écrites.
- Épingler les versions.
