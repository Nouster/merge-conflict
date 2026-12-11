---
mot: ROLLBACK
titre: Rollback (retour arrière)
niveau: 3
voir_aussi: [CANARY, DEPLOIEMENT, ALERTE, KUBERNETES]
docs:
  - titre: Documentation Kubernetes – Deployments
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Une migration de base incompatible avec l'ancienne version ne gêne pas le rollback."
    reponse: faux
    explication: "Le rollback casse tout."
    phrase: "Une migration de base incompatible avec l'ancienne version : le rollback casse tout."
  - affirmation: "Un rollback se prépare et se teste à l'avance."
    reponse: vrai
    explication: "Pas le jour de la panne."
    phrase: "Préparé et testé à l'avance."
---

## Définition

Un **rollback** remet en service la **version précédente** quand un déploiement pose problème. Il doit être rapide et préparé : garder l'ancienne version disponible, et des migrations de base de données compatibles dans les deux sens. Kubernetes garde l'historique des déploiements pour revenir en une commande.

## Analogie

Le bouton « Annuler » d'un traitement de texte : le plus utile est de savoir qu'il est là et qu'il marche, avant d'en avoir besoin.

## En pratique

```bash
kubectl rollout history deployment/api
kubectl rollout undo deployment/api                 # version précédente
kubectl rollout undo deployment/api --to-revision=4
kubectl rollout status deployment/api
```

## Pièges courants

- Ne jamais avoir testé le retour arrière.
- Une migration de base incompatible avec l'ancienne version : le rollback casse tout.
- Chercher à corriger en production pendant une heure au lieu de revenir en arrière.
- Ne pas confondre avec le `ROLLBACK` SQL, qui annule une transaction en base : ici, on revient à la version précédente de l'application.

## À retenir

- Revenir vite à la version qui marchait.
- Préparé et testé à l'avance.
- Migrations compatibles avec l'ancienne version.
