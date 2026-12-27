---
mot: DEPLOY
titre: "Déploiement (commande)"
niveau: 1
voir_aussi: [COMMIT, INPUT, PASS]
docs:
  - titre: "Kubernetes – Déploiement (commande)"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Après un déploiement, on vérifie que le service répond."
    reponse: vrai
    explication: "On le fait par script pour ne rien oublier."
    phrase: "Mettre une version en place."
  - affirmation: "Une commande de déploiement réussie prouve que le service marche."
    reponse: faux
    explication: "Déployer à la main mène aux oublis."
    phrase: "Une commande qui réussit ne prouve pas que le service répond."
---

## Définition

**Déployer** installe une version sur un environnement et la démarre. On le fait par script pour ne rien oublier.

## Analogie

Installer le nouveau menu dans la salle.

## En pratique

```bash
kubectl apply -f deploy.yaml
kubectl rollout status deploy/api
```

## Pièges courants

- Une commande qui réussit ne prouve pas que le service répond.
- Déployer à la main mène aux oublis.

## À retenir

- Mettre une version en place.
- Toujours vérifier après.
