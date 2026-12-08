---
mot: RECETTE
titre: Recette (staging)
niveau: 1
voir_aussi: [PRODUCTION, DEPLOIEMENT, VERSION]
docs:
  - titre: Martin Fowler – Deployment Pipeline
    url: https://martinfowler.com/bliki/DeploymentPipeline.html
defis:
  - affirmation: "On reconstruit la version entre la recette et la prod."
    reponse: faux
    explication: "Ce ne serait plus ce qui a été validé."
    phrase: "Reconstruire la version entre recette et prod : ce n'est plus ce qui a été validé."
  - affirmation: "Une recette trop différente de la prod laisse passer des bugs."
    reponse: vrai
    explication: "Ils n'apparaissent qu'en prod."
    phrase: "Une recette trop différente de la prod (autres versions, données vides) : les bugs n'apparaissent qu'en prod."
---

## Définition

La **recette** (*staging*) est un environnement **copie de la production** où l'on vérifie une version avant sa mise en ligne. Le client ou l'équipe y valide que tout fonctionne comme prévu.

## Analogie

La répétition générale : tout est en place comme le soir de la première, sauf le public.

## En pratique

```bash
./deploy.sh recette v1.4.0     # la version part d'abord en recette
# tests manuels, validation du client…
./deploy.sh production v1.4.0  # puis la même version, sans la reconstruire
```

## Pièges courants

- Une recette trop différente de la prod (autres versions, données vides) : les bugs n'apparaissent qu'en prod.
- Reconstruire la version entre recette et prod : ce n'est plus ce qui a été validé.

## À retenir

- Copie de la prod pour valider.
- La même version part ensuite en prod.
