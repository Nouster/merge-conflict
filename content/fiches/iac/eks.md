---
mot: EKS
titre: "Amazon EKS"
niveau: 3
voir_aussi: [VPC, RDS]
docs:
  - titre: "AWS – Qu'est-ce qu'Amazon EKS ?"
    url: https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html
defis:
  - affirmation: "Avec EKS, il faut installer soi-même le plan de contrôle."
    reponse: faux
    explication: "AWS l'héberge et le maintient."
    phrase: "Croire que tout est géré : tes applications et leurs droits restent à ta charge."
  - affirmation: "On utilise `kubectl` avec un cluster EKS."
    reponse: vrai
    explication: "C'est un Kubernetes standard."
    phrase: "Le même `kubectl` qu'ailleurs."
---

## Définition

**EKS** est le service **Kubernetes géré** d'AWS : le plan de contrôle est pris en charge, tu déploies tes applications.

## Analogie

Louer un atelier où les machines lourdes sont entretenues : tu apportes ton travail.

## En pratique

```bash
aws eks update-kubeconfig --name prod # configure kubectl
kubectl get nodes
```

## Pièges courants

- Croire que tout est géré : tes applications et leurs droits restent à ta charge.
- Oublier que les nœuds coûtent, même sans trafic.

## À retenir

- Le même `kubectl` qu'ailleurs.
- On le pilote avec `kubectl`.
