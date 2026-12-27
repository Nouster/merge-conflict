---
mot: SCALE
titre: "kubectl scale"
niveau: 3
voir_aussi: ["NODE", "CIRCUIT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "kubectl scale --replicas=3 fixe le nombre de pods à trois."
    reponse: vrai
    explication: "Les répliques sont le nombre d'instances voulues."
    phrase: "Répliques = instances"
  - affirmation: "kubectl scale modifie le code source de l'application."
    reponse: faux
    explication: "Il change seulement le nombre de répliques."
    phrase: "Scale modifie le code de l'application"
---

## Définition

Changer le **nombre de répliques** d'un déploiement pour absorber plus ou moins de charge.

## Analogie

Comme ouvrir des caisses supplémentaires au supermarché aux heures de pointe.

## En pratique

```bash
kubectl scale deployment app --replicas=3
kubectl get deployment app
```

## Pièges courants

- Scale modifie le code de l'application
- Scale supprime les anciennes versions

## À retenir

- Répliques = instances
- Ajuste la capacité
