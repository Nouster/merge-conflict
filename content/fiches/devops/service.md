---
mot: SERVICE
titre: Service Kubernetes
niveau: 3
voir_aussi: [POD, SELECTOR, INGRESS]
docs:
  - titre: Kubernetes – Service
    url: https://kubernetes.io/docs/concepts/services-networking/service/
defis:
  - affirmation: "Un Service a une adresse qui change à chaque redémarrage de pod."
    reponse: faux
    explication: "Il garde une adresse stable."
    phrase: "Le Service garde une adresse stable devant des pods qui changent."
  - affirmation: "Le Service choisit ses pods grâce à leurs étiquettes."
    reponse: vrai
    explication: "Avec un sélecteur."
    phrase: "Il choisit ses pods grâce à leurs étiquettes."
---

## Définition

Un **Service** donne une **adresse et un nom stables** à un groupe de pods qui, eux, changent sans cesse. Il répartit les requêtes entre les pods qui portent les bonnes étiquettes.

## Analogie

Le numéro d'accueil d'une entreprise : il reste le même, quel que soit l'employé qui décroche.

## En pratique

```yaml
apiVersion: v1
kind: Service
metadata:
  name: boutique
spec:
  selector:
    app: boutique
  ports:
    - port: 80
      targetPort: 8080
```

## Pièges courants

- Un sélecteur qui ne correspond à aucun pod : le Service ne répond pas.
- Appeler un pod par son IP au lieu du Service.

## À retenir

- Le Service garde une adresse stable devant des pods qui changent.
- Il choisit ses pods grâce à leurs étiquettes.
