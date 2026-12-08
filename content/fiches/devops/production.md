---
mot: PRODUCTION
titre: Production
niveau: 1
voir_aussi: [RECETTE, DEPLOIEMENT, SERVEUR]
docs:
  - titre: Martin Fowler – Deployment Pipeline
    url: https://martinfowler.com/bliki/DeploymentPipeline.html
defis:
  - affirmation: "Une correction faite directement sur le serveur de prod finira par disparaître."
    reponse: vrai
    explication: "Elle n'est dans aucun dépôt."
    phrase: "Corriger directement sur le serveur de prod : la correction n'est dans aucun dépôt et disparaîtra."
  - affirmation: "La production est le bon endroit pour tester une nouveauté pour la première fois."
    reponse: faux
    explication: "On y arrive après la recette."
    phrase: "On y arrive après la recette."
---

## Définition

La **production** (la « prod ») est l'environnement où tournent les **vrais utilisateurs** et les vraies données. Une version n'y arrive qu'après avoir passé les tests et la recette.

## Analogie

La salle de spectacle le soir de la première : les répétitions sont finies, le public est là.

## En pratique

```bash
git tag v1.4.0 && git push origin v1.4.0   # la CI déploie la version taguée
curl -s https://boutique.example/health     # {"status":"UP"}
```

## Pièges courants

- Corriger directement sur le serveur de prod : la correction n'est dans aucun dépôt et disparaîtra.
- Tester une nouveauté pour la première fois en prod.

## À retenir

- Là où sont les vrais utilisateurs.
- On y arrive après la recette.
